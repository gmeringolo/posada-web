# Email de confirmación al huésped

Cuando alguien pide una reserva desde la web (botón **Enviar pedido de reserva**), le llega un
email desde **posadahorizonte@gmail.com** con:

- agradecimiento y detalle del pedido: casa, entrada y salida, noches, huéspedes y total estimado;
- check-in a partir de las 15 h y check-out hasta las 12 h;
- aviso de que Héctor se va a comunicar por WhatsApp para confirmar y pasar el número de cuenta de la seña;
- recordatorio de que las casas no tienen sábanas ni toallas;
- dirección, mapa, guía para huéspedes y WhatsApp.

## Cómo funciona

1. La web guarda la pre-reserva en Supabase con el email del huésped (como ya hacía con nombre y teléfono).
2. Supabase llama a un script de Google (**Apps Script**) que vive en la cuenta posadahorizonte@gmail.com.
3. El script arma el email y lo envía desde esa cuenta de Gmail. Las respuestas del huésped llegan ahí.

Es gratis. Gmail permite unos 100 emails por día desde un script, de sobra para la posada.

Hay una **clave compartida** entre Supabase y el script, para que nadie más pueda usar el script
para mandar emails. Inventá una clave larga (por ejemplo 30 letras y números al azar) y guardala
solo en los dos lugares que se indican abajo: nunca en el código ni en el chat.

## Configuración (una sola vez)

### 1. Crear el script en Gmail

1. Entrá a <https://script.google.com> con la cuenta **posadahorizonte@gmail.com**.
2. **Nuevo proyecto**. Arriba a la izquierda, cambiale el nombre a *Email de reservas*.
3. Borrá lo que aparece en el editor y pegá todo el contenido de `supabase/email-apps-script.gs`.
   Tocá el ícono de guardar.
4. A la izquierda, el engranaje **Configuración del proyecto** → abajo, **Propiedades de la
   secuencia de comandos** → **Agregar propiedad**:
   - Propiedad: `SECRETO`
   - Valor: tu clave compartida

   **Guardar propiedades de la secuencia de comandos.**

### 2. Probar el email

1. Volvé al editor (ícono `< >`). Arriba, en el menú de funciones, elegí **probar** y tocá **Ejecutar**.
2. La primera vez Google pide permiso: **Revisar permisos** → elegí la cuenta → si dice
   *"Google no verificó esta app"*, tocá **Configuración avanzada** → **Ir a Email de reservas** →
   **Permitir**. (Es tu propio script; el aviso es normal.)
3. Te tiene que llegar a posadahorizonte@gmail.com un email de prueba. Fijate cómo se ve.

### 3. Publicar el script

1. Arriba a la derecha: **Implementar** → **Nueva implementación**.
2. En el engranaje junto a *Seleccionar tipo*, elegí **Aplicación web**.
3. Completá:
   - Descripción: *Email de reservas*
   - Ejecutar como: **Yo (posadahorizonte@gmail.com)**
   - Quién tiene acceso: **Cualquier usuario**
4. **Implementar**. Copiá la **URL de la aplicación web** (termina en `/exec`).

> Si más adelante cambiás el código del script: **Implementar** → **Gestionar implementaciones** →
> lápiz → Versión: **Nueva versión** → **Implementar**. Así la URL no cambia.

### 4. Preparar Supabase

1. En Supabase (proyecto de la app de reservas): **SQL Editor → New query**, pegá todo
   `supabase/email-confirmacion.sql` y **Run**.
2. En una consulta nueva, guardá la URL y la clave en el Vault (reemplazá los textos en mayúsculas):

   ```sql
   select vault.create_secret('URL-DEL-SCRIPT', 'email_script_url');
   select vault.create_secret('CLAVE-COMPARTIDA', 'email_script_secreto');
   ```

   Después borrá ese texto del editor (no lo guardes como consulta).

   Para cambiarlos más adelante: **Project Settings → Vault → Secrets**.

### 5. Probar todo junto

1. En la web, pedí una reserva de prueba con fechas libres y **tu propio email**.
2. Tiene que llegarte el email de confirmación (puede tardar un minuto; mirá también Spam).
3. Rechazala desde la app de reservas para liberar las fechas.

## Si algo no anda

- **No llega el email:** en Supabase → **SQL Editor**, mirá los últimos intentos:
  `select status_code, content from net._http_response order by created desc limit 5;`
  - `"no autorizado"`: la clave del Vault (`email_script_secreto`) no es igual a la propiedad
    `SECRETO` del script.
  - Un error de Google o una página de inicio de sesión: revisá que la implementación diga
    **Cualquier usuario** y que la URL del Vault sea la que termina en `/exec`.
- **En el script:** **Ejecuciones** (ícono de lista, a la izquierda) muestra cada envío y sus errores.
- **La web sigue sin pedir el email:** esperá a que Netlify termine de publicar la web y recargá.
- Si el email falla, **la pre-reserva se guarda igual** y el aviso por Telegram llega igual.
