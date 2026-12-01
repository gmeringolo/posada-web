"use client";

import {
  Check,
  ChevronLeft,
  CircleHelp,
  Copy,
  House,
  KeyRound,
  LifeBuoy,
  LogOut,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Star,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { casas, enlaces, negocio, type CasaId } from "@/data/site";
import { dondeComer, dondeComprar, dudas, ingreso, normas, salida, utiles, wifi, type Lugar } from "@/data/guia";
import { linkWhatsApp } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon, InstagramIcon } from "@/components/ui/IconosMarca";

type Seccion = "bienvenida" | "ingreso" | "wifi" | "salida" | "normas" | "dudas" | "comprar" | "comer" | "util";

const SECCIONES: { id: Seccion; titulo: string; boton: string; icono: LucideIcon }[] = [
  { id: "bienvenida", titulo: "Te damos la bienvenida", boton: "Bienvenida", icono: House },
  { id: "ingreso", titulo: "Ingreso", boton: "Ingreso", icono: KeyRound },
  { id: "wifi", titulo: "Wi-Fi", boton: "Wi-Fi", icono: Wifi },
  { id: "salida", titulo: "Al irte", boton: "Al irte", icono: LogOut },
  { id: "normas", titulo: "Normas de convivencia", boton: "Normas", icono: ShieldCheck },
  { id: "dudas", titulo: "Dudas frecuentes", boton: "Dudas", icono: CircleHelp },
  { id: "comprar", titulo: "Dónde comprar", boton: "Comercios", icono: ShoppingCart },
  { id: "comer", titulo: "Dónde comer", boton: "Gastronomía", icono: UtensilsCrossed },
  { id: "util", titulo: "Útil y emergencias", boton: "Útil y SOS", icono: LifeBuoy },
];

/* La sección abierta vive en el "#" de la dirección: así el botón Atrás del celular vuelve al menú. */
function suscribir(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}
function seccionActual(): Seccion | null {
  const h = window.location.hash.slice(1);
  return SECCIONES.some((s) => s.id === h) ? (h as Seccion) : null;
}

const porCercania = (a: Lugar, b: Lugar) => a.metros - b.metros;
const linkMaps = (l: Lugar) => l.maps || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.nombre}, Bello Horizonte, Canelones`)}`;

/* ------------------------------ Piezas ------------------------------ */

function Tarjeta({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white p-4 shadow-card ring-1 ring-primary-100/70 ${className}`}>{children}</div>;
}

function Pasos({ items }: { items: { titulo: string; texto: string }[] }) {
  return (
    <Tarjeta className="divide-y divide-primary-100 p-0">
      {items.map((p, i) => (
        <div key={p.titulo} className="flex gap-3 p-4">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-50 text-sm font-bold text-primary-700">{i + 1}</span>
          <div>
            <p className="font-bold text-primary-900">{p.titulo}</p>
            <p className="text-muted">{p.texto}</p>
          </div>
        </div>
      ))}
    </Tarjeta>
  );
}

function Dato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-sand p-3">
      <div className="min-w-0">
        <p className="text-xs text-muted">{etiqueta}</p>
        <p className="truncate text-lg font-bold text-primary-900">{valor}</p>
      </div>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(valor).then(() => {
            setCopiado(true);
            setTimeout(() => setCopiado(false), 1800);
          });
        }}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary-600 px-3.5 py-2 text-sm font-bold text-white"
      >
        {copiado ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        {copiado ? "Copiado" : "Copiar"}
      </button>
    </div>
  );
}

function BotonWhatsApp({ mensaje, children, ubicacion }: { mensaje: string; children: ReactNode; ubicacion: string }) {
  return (
    <a
      href={linkWhatsApp(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { ubicacion })}
      className="flex items-center justify-center gap-2 rounded-xl bg-whatsapp-dark px-4 py-3 font-bold text-white"
    >
      <WhatsAppIcon className="size-5" />
      {children}
    </a>
  );
}

function ListaLugares({ lugares }: { lugares: Lugar[] }) {
  return (
    <div className="space-y-3">
      {[...lugares].sort(porCercania).map((l) => (
        <Tarjeta key={l.nombre}>
          <div className="flex items-start justify-between gap-3">
            <p className="font-bold text-primary-900">{l.nombre}</p>
            <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 text-sm font-semibold text-primary-900">{l.distancia}</span>
          </div>
          {l.detalle && <p className="mt-1 text-muted">{l.detalle}</p>}
          <a
            href={linkMaps(l)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-semibold text-primary-700 ring-1 ring-primary-100"
          >
            <MapPin className="size-4" aria-hidden="true" /> Ver en Maps
          </a>
        </Tarjeta>
      ))}
    </div>
  );
}

/* ------------------------------ Secciones ------------------------------ */

function Bienvenida() {
  return (
    <div className="space-y-3">
      <Tarjeta>
        <p className="text-muted">
          ¡Qué bueno tenerte en {negocio.nombre}! Acá tenés todo lo que necesitás para tu estadía. Si te surge cualquier duda, escribinos por
          WhatsApp y te respondemos a la brevedad.
        </p>
      </Tarjeta>
      <Tarjeta>
        <p className="text-xs text-muted">Dirección</p>
        <p className="text-lg font-bold text-primary-900">{negocio.direccion}</p>
        <p className="text-muted">
          {negocio.localidad}, {negocio.departamento}
        </p>
      </Tarjeta>
      <div className="grid grid-cols-2 gap-3">
        <BotonWhatsApp mensaje="Hola! Estoy alojado en la posada y tengo una consulta: " ubicacion="guia-bienvenida">
          WhatsApp
        </BotonWhatsApp>
        <a
          href={enlaces.comoLlegar}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 font-bold text-white"
        >
          <Navigation className="size-5" aria-hidden="true" /> Cómo llegar
        </a>
        {enlaces.instagram && (
          <a
            href={enlaces.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-semibold text-primary-900 ring-1 ring-primary-100"
          >
            <InstagramIcon className="size-5" color="#1e5077" /> Seguinos en Instagram
          </a>
        )}
        {enlaces.escribirOpinionGoogle && (
          <a
            href={enlaces.escribirOpinionGoogle}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-semibold text-primary-900 ring-1 ring-primary-100"
          >
            <Star className="size-5 text-accent-hover" aria-hidden="true" /> Dejanos tu reseña
          </a>
        )}
      </div>
      <Tarjeta className="flex items-center justify-between">
        <span className="text-muted">Teléfono</span>
        <a href={`tel:${negocio.telefonoInternacional}`} className="font-bold text-primary-900">
          {negocio.telefonoVisible}
        </a>
      </Tarjeta>
    </div>
  );
}

function Ingreso() {
  return (
    <div className="space-y-3">
      <Tarjeta className="divide-y divide-primary-100 p-0">
        {[
          ["Check-in", `Desde las ${ingreso.checkIn}`],
          ["Check-out", `Hasta las ${ingreso.checkOut}`],
          ["Estacionamiento", "Al frente"],
        ].map(([a, b]) => (
          <div key={a} className="flex items-center justify-between p-4">
            <span className="text-muted">{a}</span>
            <span className="font-bold text-primary-900">{b}</span>
          </div>
        ))}
      </Tarjeta>
      <Tarjeta className="space-y-2 bg-primary-50">
        <p className="flex items-center gap-2 font-bold text-primary-900">
          <KeyRound className="size-5 text-primary-600" aria-hidden="true" /> Ingreso autónomo
        </p>
        {ingreso.texto.map((t) => (
          <p key={t} className="text-primary-900">
            {t}
          </p>
        ))}
      </Tarjeta>
      <BotonWhatsApp mensaje="Hola! Les aviso que mi horario aproximado de llegada es a las " ubicacion="guia-llegada">
        Avisar mi horario de llegada
      </BotonWhatsApp>
      <p className="px-1 text-sm text-muted">Estacionamiento: {ingreso.estacionamiento}</p>
    </div>
  );
}

function WifiSeccion() {
  const [casa, setCasa] = useState<CasaId | null>(null);
  const [alternativa, setAlternativa] = useState(false);
  const datos = casa ? wifi.casas[casa] : null;
  return (
    <div className="space-y-3">
      <Tarjeta>
        <p className="font-bold text-primary-900">¿En qué casa estás?</p>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {casas.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCasa(c.id)}
              aria-pressed={casa === c.id}
              className={`flex flex-col items-center gap-1.5 rounded-xl p-2 text-sm font-bold ring-1 ${casa === c.id ? "bg-primary-50 ring-2 ring-primary-600" : "ring-primary-100"}`}
            >
              <span className="size-5 rounded-md" style={{ background: c.color }} />
              {c.nombre}
            </button>
          ))}
        </div>
      </Tarjeta>
      {casa && datos && (
        <Tarjeta className="space-y-2">
          {datos.red ? (
            <>
              <Dato etiqueta="Red" valor={datos.red} />
              {datos.clave && <Dato etiqueta="Contraseña" valor={datos.clave} />}
            </>
          ) : (
            <BotonWhatsApp mensaje={`Hola! Estoy en la casa ${casas.find((c) => c.id === casa)?.nombre}, ¿me pasan los datos del Wi-Fi?`} ubicacion="guia-wifi">
              Pedir los datos del Wi-Fi
            </BotonWhatsApp>
          )}
        </Tarjeta>
      )}
      <Tarjeta className="bg-primary-50">
        <p className="font-bold text-primary-900">¿No te podés conectar?</p>
        <p className="mt-1 text-primary-900">Desenchufá el router unos segundos y volvé a enchufarlo. Si sigue sin andar, usá la red alternativa.</p>
        {wifi.alternativa.red ? (
          alternativa ? (
            <div className="mt-3 space-y-2">
              <Dato etiqueta="Red alternativa" valor={wifi.alternativa.red} />
              {wifi.alternativa.clave && <Dato etiqueta="Contraseña" valor={wifi.alternativa.clave} />}
            </div>
          ) : (
            <button type="button" onClick={() => setAlternativa(true)} className="mt-3 w-full rounded-xl bg-white px-4 py-2.5 font-semibold text-primary-700 ring-1 ring-primary-100">
              Ver red alternativa
            </button>
          )
        ) : (
          <div className="mt-3">
            <BotonWhatsApp mensaje="Hola! No me puedo conectar al Wi-Fi, ¿me pasan la red alternativa?" ubicacion="guia-wifi-alternativa">
              Pedir la red alternativa
            </BotonWhatsApp>
          </div>
        )}
      </Tarjeta>
    </div>
  );
}

function Util() {
  return (
    <div className="space-y-3">
      {utiles.map((u) => (
        <Tarjeta key={u.nombre} className="flex items-center justify-between gap-3">
          <div>
            <p className="font-bold text-primary-900">{u.nombre}</p>
            <p className="text-sm text-muted">{u.detalle}</p>
          </div>
          <a href={`tel:${u.telefono}`} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-red-700 px-4 py-2 font-bold text-white">
            <Phone className="size-4" aria-hidden="true" /> {u.telefono}
          </a>
        </Tarjeta>
      ))}
      <Tarjeta className="flex items-center justify-between gap-3">
        <div>
          <p className="font-bold text-primary-900">Posada Horizonte</p>
          <p className="text-sm text-muted">{negocio.contacto}</p>
        </div>
        <a href={`tel:${negocio.telefonoInternacional}`} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary-600 px-4 py-2 font-bold text-white">
          <Phone className="size-4" aria-hidden="true" /> {negocio.telefonoVisible}
        </a>
      </Tarjeta>
    </div>
  );
}

function Contenido({ id }: { id: Seccion }) {
  switch (id) {
    case "bienvenida":
      return <Bienvenida />;
    case "ingreso":
      return <Ingreso />;
    case "wifi":
      return <WifiSeccion />;
    case "salida":
      return <Pasos items={salida} />;
    case "normas":
      return <Pasos items={normas} />;
    case "dudas":
      return (
        <div className="space-y-3">
          {dudas.map((d) => (
            <Tarjeta key={d.pregunta}>
              <p className="font-bold text-primary-900">{d.pregunta}</p>
              <p className="mt-1 text-muted">{d.respuesta}</p>
            </Tarjeta>
          ))}
        </div>
      );
    case "comprar":
      return <ListaLugares lugares={dondeComprar} />;
    case "comer":
      return <ListaLugares lugares={dondeComer} />;
    case "util":
      return <Util />;
  }
}

/* ------------------------------ Guía ------------------------------ */

/** Guía para huéspedes, pensada para el celular: menú de botones y una sección por pantalla. */
export function Guia() {
  const actual = useSyncExternalStore(suscribir, seccionActual, () => null);
  const seccion = SECCIONES.find((s) => s.id === actual);

  return (
    <div className="min-h-dvh bg-sand">
      <div className="mx-auto max-w-md pb-28">
        {seccion ? (
          <>
            <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-primary-100 bg-sand/95 px-4 py-3 backdrop-blur">
              <a href="#" className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 font-semibold text-primary-700 ring-1 ring-primary-100">
                <ChevronLeft className="size-5" aria-hidden="true" /> Menú
              </a>
              <h1 className="font-sans text-xl font-bold text-primary-900">{seccion.titulo}</h1>
            </header>
            <main id="contenido" className="px-4 pt-4">
              <Contenido id={seccion.id} />
            </main>
          </>
        ) : (
          <main id="contenido" className="px-4 pt-4">
            <div className="relative overflow-hidden rounded-3xl">
              <img src="/images/exterior/casas-colores-sm.webp" alt="" className="h-52 w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/85 via-primary-950/40 to-primary-950/10" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center p-5 text-center">
                <Logo variante="blanco" tamano="grande" />
                <p className="mt-2 font-semibold tracking-wide text-white">Guía para huéspedes</p>
              </div>
            </div>
            <h1 className="sr-only">Guía para huéspedes de Posada Horizonte</h1>
            <nav className="mt-4 grid grid-cols-3 gap-3" aria-label="Secciones de la guía">
              {SECCIONES.map(({ id, boton, icono: Icono }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl bg-white p-2 text-center text-sm font-semibold text-primary-900 shadow-card ring-1 ring-primary-100/70 active:bg-primary-50"
                >
                  <Icono className="size-7 text-primary-600" strokeWidth={1.8} aria-hidden="true" />
                  {boton}
                </a>
              ))}
            </nav>
          </main>
        )}
      </div>

      {/* WhatsApp siempre a mano */}
      <div className="fixed inset-x-0 bottom-0 z-20 bg-gradient-to-t from-sand via-sand/90 to-transparent px-4 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-md">
          <BotonWhatsApp mensaje="Hola! Estoy alojado en la posada y tengo una consulta: " ubicacion="guia-fijo">
            Escribinos por WhatsApp
          </BotonWhatsApp>
        </div>
      </div>
    </div>
  );
}
