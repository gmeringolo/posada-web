-- =====================================================================
--  Email de confirmación al huésped cuando pide una reserva desde la web
--  Ejecutar en Supabase → SQL Editor → New query → Run, DESPUÉS de
--  prereservas.sql. Se puede volver a ejecutar sin perder datos.
--  Guía paso a paso: docs/email-confirmacion.md
--
--  Qué hace:
--  1. Agrega a la tabla `reservas` la columna `email` (opcional).
--  2. Vuelve a crear `solicitar_reserva` con el parámetro p_email.
--     Las llamadas sin email siguen funcionando igual que antes.
--  3. Después de cada pre-reserva con email, llama al script de Google
--     (Apps Script) de la cuenta posadahorizonte@gmail.com, que le manda
--     al huésped un email con el detalle. La dirección del script y la
--     clave compartida se guardan en el Vault de Supabase (nunca en el
--     código). Si no están cargadas, o si el envío falla, la pre-reserva
--     se guarda igual.
-- =====================================================================

-- 1) Email del huésped
alter table public.reservas add column if not exists email text;

-- 2) Pre-reserva desde la web, ahora con email
--    (se borra la versión anterior para no tener dos funciones con el mismo nombre)
drop function if exists public.solicitar_reserva(text, date, date, text, text, integer, integer, integer, text, numeric, numeric, text);

create or replace function public.solicitar_reserva(
  p_tipo         text,     -- '1dorm' o 'mostaza'
  p_inicio       date,
  p_fin          date,
  p_nombre       text,
  p_telefono     text,
  p_adultos      integer,
  p_ninos        integer,
  p_mascotas     integer,
  p_moneda       text    default null,  -- precio estimado por la web (se puede corregir al confirmar)
  p_precio_noche numeric default null,
  p_total        numeric default null,
  p_comentarios  text    default null,
  p_email        text    default null
)
returns text            -- casa asignada: 'verde', 'azul', 'roja' o 'mostaza'
language plpgsql
security definer
set search_path = public
as $$
declare
  v_casas  text[];
  v_casa   text;
  v_nombre text := btrim(coalesce(p_nombre, ''));
  v_tel    text := btrim(coalesce(p_telefono, ''));
  v_digitos text := regexp_replace(coalesce(p_telefono, ''), '\D', '', 'g');
  v_moneda text := case when p_moneda in ('USD', 'UYU') then p_moneda else 'USD' end;
  v_email  text := lower(nullif(btrim(coalesce(p_email, '')), ''));
begin
  -- Orden en que se asignan las casas
  if p_tipo = '1dorm' then
    v_casas := array['verde', 'azul', 'roja'];
  elsif p_tipo = 'mostaza' then
    v_casas := array['mostaza'];
  else
    raise exception 'Tipo de casa no válido' using errcode = 'PH011';
  end if;

  -- Datos válidos (la web ya los controla; esto es por si alguien llama a la función a mano)
  if p_inicio is null or p_fin is null or p_fin <= p_inicio or p_inicio < current_date
     or p_fin - p_inicio > 90 or p_inicio > current_date + 548 then
    raise exception 'Fechas no válidas' using errcode = 'PH011';
  end if;
  if length(v_nombre) not between 2 and 120 or length(v_digitos) not between 6 and 20 then
    raise exception 'Nombre o teléfono no válidos' using errcode = 'PH011';
  end if;
  if coalesce(p_adultos, 0) < 1 or coalesce(p_ninos, 0) < 0 or coalesce(p_mascotas, 0) < 0
     or coalesce(p_adultos, 0) + coalesce(p_ninos, 0) > 4 or coalesce(p_mascotas, 0) > 5 then
    raise exception 'Cantidad de personas no válida' using errcode = 'PH011';
  end if;
  -- Un email mal escrito no frena la pre-reserva: simplemente no se guarda ni se le escribe
  if v_email is not null and (length(v_email) > 200 or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$') then
    v_email := null;
  end if;

  -- Contra el abuso: hasta 3 pendientes por teléfono, 3 por email y 30 en total
  if (select count(*) from public.reservas
      where estado = 'pendiente' and regexp_replace(telefono, '\D', '', 'g') = v_digitos) >= 3
     or (v_email is not null and (select count(*) from public.reservas
      where estado = 'pendiente' and email = v_email) >= 3)
     or (select count(*) from public.reservas where estado = 'pendiente') >= 30 then
    raise exception 'Demasiadas pre-reservas pendientes' using errcode = 'PH012';
  end if;

  -- Primera casa libre, en orden. Si otra reserva ocupa esas fechas, la regla
  -- sin_superposicion rechaza el insert y se prueba con la siguiente casa.
  foreach v_casa in array v_casas loop
    begin
      insert into public.reservas
        (casa, inicio, fin, nombre, apellido, telefono, email, moneda, precio_noche, total,
         adultos, ninos, mascotas, comentarios, estado)
      values
        (v_casa, p_inicio, p_fin, v_nombre, null, v_tel, v_email, v_moneda,
         case when p_precio_noche > 0 then p_precio_noche end,
         case when p_total > 0 then p_total end,
         p_adultos, coalesce(p_ninos, 0), coalesce(p_mascotas, 0),
         left(nullif(btrim(coalesce(p_comentarios, '')), ''), 1000), 'pendiente');
      return v_casa;
    exception when exclusion_violation then
      null; -- ocupada: probar la siguiente
    end;
  end loop;

  raise exception 'No hay casas libres en esas fechas' using errcode = 'PH020';
end
$$;

revoke all on function public.solicitar_reserva(text, date, date, text, text, integer, integer, integer, text, numeric, numeric, text, text) from public;
grant execute on function public.solicitar_reserva(text, date, date, text, text, integer, integer, integer, text, numeric, numeric, text, text) to anon, authenticated;

-- 3) Email al huésped (lo arma y lo envía el Apps Script de posadahorizonte@gmail.com)
create extension if not exists pg_net;

create or replace function public.email_prereserva()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_url     text;
  v_secreto text;
begin
  begin
    select decrypted_secret into v_url     from vault.decrypted_secrets where name = 'email_script_url';
    select decrypted_secret into v_secreto from vault.decrypted_secrets where name = 'email_script_secreto';
    if v_url is null or v_secreto is null then
      return new;
    end if;

    perform net.http_post(
      url     := v_url,
      body    := jsonb_build_object(
        'secreto',      v_secreto,
        'email',        new.email,
        'nombre',       new.nombre,
        'tipo',         case when new.casa = 'mostaza' then 'mostaza' else '1dorm' end,
        'entrada',      new.inicio,
        'salida',       new.fin,
        'noches',       new.fin - new.inicio,
        'adultos',      new.adultos,
        'menores',      new.ninos,
        'mascotas',     new.mascotas,
        'moneda',       new.moneda,
        'precio_noche', new.precio_noche,
        'total',        new.total
      ),
      headers := '{"Content-Type": "application/json"}'::jsonb,
      timeout_milliseconds := 15000
    );
  exception when others then
    raise warning 'No se pudo enviar el email de confirmación: %', sqlerrm;
  end;
  return new;
end
$$;

revoke all on function public.email_prereserva() from public, anon, authenticated;

drop trigger if exists email_prereserva on public.reservas;
create trigger email_prereserva
  after insert on public.reservas
  for each row when (new.estado = 'pendiente' and new.email is not null)
  execute function public.email_prereserva();

-- Para probar (con una fecha futura libre y tu propio email); después borrala desde la app:
-- select public.solicitar_reserva('1dorm', current_date + 30, current_date + 33, 'Prueba', '099123456', 2, 0, 0, 'USD', 50, 150, null, 'tu@email.com');
