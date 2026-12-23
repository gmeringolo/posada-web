"use client";

import {
  ArrowLeft,
  BedDouble,
  Bus,
  Car,
  Check,
  CircleHelp,
  Copy,
  House,
  KeyRound,
  LogOut,
  MapPin,
  Navigation,
  Phone,
  Siren,
  ShieldCheck,
  ShoppingCart,
  Star,
  UtensilsCrossed,
  Wallet,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { casas, enlaces, negocio, zona, type CasaId } from "@/data/site";
import { dondeComer, dondeComprar, dudas, ingreso, normas, salida, utiles, wifi, type Lugar } from "@/data/guia";
import { Logo } from "@/components/ui/Logo";
import { BotonWhatsAppFlotante } from "@/components/layout/BotonWhatsAppFlotante";
import { FacebookIcon, InstagramIcon } from "@/components/ui/IconosMarca";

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
  { id: "util", titulo: "Emergencias", boton: "SOS", icono: Siren },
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
        <p className="truncate text-lg font-bold text-primary-900">{valor || "—"}</p>
      </div>
      <button
        type="button"
        disabled={!valor}
        onClick={() => {
          navigator.clipboard?.writeText(valor).then(() => {
            setCopiado(true);
            setTimeout(() => setCopiado(false), 1800);
          });
        }}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary-600 px-3.5 py-2 text-sm font-bold text-white disabled:opacity-40"
      >
        {copiado ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        {copiado ? "Copiado" : "Copiar"}
      </button>
    </div>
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
        <p className="font-bold text-primary-900">¡Hola! Soy {negocio.contacto}.</p>
        <p className="mt-1 text-muted">
          Te doy la bienvenida a {negocio.nombre}. Acá tenés todo lo que necesitás para tu estadía. Si te surge cualquier duda,
          escribime por WhatsApp y te respondo a la brevedad.
        </p>
      </Tarjeta>
      <Tarjeta className="overflow-hidden p-0">
        <div className="p-4">
          <p className="text-xs text-muted">Dirección</p>
          <p className="text-lg font-bold text-primary-900">{negocio.direccion}</p>
          <p className="text-muted">
            {negocio.localidad}, {negocio.departamento}
          </p>
        </div>
        <iframe
          src={enlaces.mapaEmbed}
          title="Ubicación de Posada Horizonte en el mapa"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-48 w-full border-0"
        />
        <div className="p-3">
          <a
            href={enlaces.comoLlegar}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 font-bold text-white"
          >
            <Navigation className="size-5" aria-hidden="true" /> Cómo llegar
          </a>
        </div>
      </Tarjeta>
      <div className="grid grid-cols-2 gap-3">
        {enlaces.instagram && (
          <a
            href={enlaces.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-3 font-semibold text-primary-900 ring-1 ring-primary-100"
          >
            <InstagramIcon className="size-5" color="#1e5077" /> Instagram
          </a>
        )}
        {enlaces.facebook && (
          <a
            href={enlaces.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-3 font-semibold text-primary-900 ring-1 ring-primary-100"
          >
            <FacebookIcon className="size-5" color="#1e5077" /> Facebook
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
      <Tarjeta className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-muted">Teléfono</p>
          <p className="font-bold text-primary-900">{negocio.contacto}</p>
        </div>
        <a href={`tel:${negocio.telefonoInternacional}`} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-2 font-bold text-primary-700">
          <Phone className="size-4" aria-hidden="true" /> {negocio.telefonoVisible}
        </a>
      </Tarjeta>
    </div>
  );
}

function Ingreso() {
  return (
    <div className="space-y-3">
      <div role="note" className="flex items-start gap-3 rounded-2xl bg-accent p-4 text-ink shadow-card">
        <BedDouble className="mt-0.5 size-6 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-extrabold">Importante: traé sábanas y toallas</p>
          <p className="mt-0.5 text-sm font-semibold">Las casas no incluyen ropa de cama ni toallas. ¡Que no se te olviden!</p>
        </div>
      </div>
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
      <Tarjeta className="space-y-3">
        <p className="font-bold text-primary-900">Cómo llegar</p>
        <div>
          <p className="flex items-center gap-2 font-semibold text-primary-900">
            <Car className="size-5 text-primary-600" aria-hidden="true" /> En auto
          </p>
          <p className="mt-1 text-muted">{zona.comoLlegar.auto}</p>
        </div>
        {zona.comoLlegar.omnibus && (
          <div>
            <p className="flex items-center gap-2 font-semibold text-primary-900">
              <Bus className="size-5 text-primary-600" aria-hidden="true" /> En bus
            </p>
            <p className="mt-1 text-muted">{zona.comoLlegar.omnibus}</p>
          </div>
        )}
        <a href="/images/mapa-como-llegar.webp" target="_blank" rel="noopener noreferrer" className="block">
          <img
            src="/images/mapa-como-llegar.webp"
            alt="Mapa de cómo llegar: desde la entrada de Bello Horizonte por Avenida 1 hasta la Rambla y Avenida 3, y desde la parada del 711 Costa Azul"
            loading="lazy"
            className="w-full rounded-xl ring-1 ring-primary-100"
          />
          <span className="mt-1 block text-center text-xs text-muted">Tocá el mapa para verlo más grande</span>
        </a>
      </Tarjeta>
      <Tarjeta className="space-y-2">
        <p className="flex items-center gap-2 font-bold text-primary-900">
          <Wallet className="size-5 text-primary-600" aria-hidden="true" /> Pago
        </p>
        {ingreso.pago.map((t) => (
          <p key={t} className="text-muted">
            {t}
          </p>
        ))}
      </Tarjeta>
      <p className="px-1 text-sm text-muted">Estacionamiento: {ingreso.estacionamiento}</p>
    </div>
  );
}

function DatosRed({ red, clave }: { red: string; clave: string }) {
  return (
    <div className="space-y-2">
      <Dato etiqueta="Red" valor={red} />
      <Dato etiqueta="Contraseña" valor={clave} />
    </div>
  );
}

function WifiSeccion() {
  const [casa, setCasa] = useState<CasaId | null>(null);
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
        {casa && (
          <div className="mt-3">
            <DatosRed {...wifi.casas[casa]} />
          </div>
        )}
      </Tarjeta>
      <Tarjeta>
        <p className="font-bold text-primary-900">Red alternativa</p>
        <p className="mt-1 text-muted">
          Si no podés conectarte a la red de la casa en la que estás hospedado, pedinos por WhatsApp el acceso a la red alternativa y te lo
          enviamos.
        </p>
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

// true si la sección se abrió desde el menú (así "Volver" usa el Atrás del navegador y no suma historial)
let abiertaDesdeMenu = false;

function volver() {
  if (abiertaDesdeMenu) {
    abiertaDesdeMenu = false;
    history.back();
  } else {
    history.replaceState(null, "", window.location.pathname);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }
}

/** Guía para huéspedes, pensada para el celular: menú de botones y cada sección en una hoja que sube desde abajo. */
export function Guia() {
  const actual = useSyncExternalStore(suscribir, seccionActual, () => null);
  const seccion = SECCIONES.find((s) => s.id === actual);

  // Con la hoja abierta, la página de atrás no se desplaza; Escape la cierra
  useEffect(() => {
    if (!seccion) return;
    document.body.style.overflow = "hidden";
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && volver();
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", tecla);
    };
  }, [seccion]);

  return (
    <div className="min-h-dvh bg-sand">
      <main id="contenido" className="mx-auto max-w-md px-4 pt-4 pb-20">
        <div className="relative overflow-hidden rounded-3xl">
          <img src="/images/exterior/casa-verde-deck-sm.webp" alt="" className="h-52 w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-950/85 via-primary-950/25 to-primary-950/55" />
          <Logo variante="blanco" className="absolute top-4 left-1/2 -translate-x-1/2" />
          <p className="absolute inset-x-0 bottom-0 p-5 text-center text-[1.7rem] leading-tight font-bold text-white">Guía para huéspedes</p>
        </div>
        <h1 className="sr-only">Guía para huéspedes de Posada Horizonte</h1>
        <nav className="mt-4 grid grid-cols-3 gap-3" aria-label="Secciones de la guía">
          {SECCIONES.map(({ id, boton, icono: Icono }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => (abiertaDesdeMenu = true)}
              className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl bg-white p-2 text-center text-sm font-semibold text-primary-900 shadow-card ring-1 ring-primary-100/70 active:bg-primary-50"
            >
              <Icono className="size-7 text-primary-600" strokeWidth={1.8} aria-hidden="true" />
              {boton}
            </a>
          ))}
        </nav>
      </main>

      {/* Sección abierta: hoja que sube desde abajo */}
      {seccion && (
        <div className="fixed inset-0 z-30">
          <div className="guia-fondo absolute inset-0 bg-primary-950/45" onClick={volver} aria-hidden="true" />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="guia-titulo"
            className="guia-hoja absolute inset-x-0 bottom-0 mx-auto flex max-h-[92dvh] max-w-md flex-col rounded-t-3xl bg-sand shadow-soft"
          >
            <div className="mx-auto mt-2.5 h-1.5 w-12 shrink-0 rounded-full bg-primary-100" aria-hidden="true" />
            <header className="flex shrink-0 items-center gap-2 px-3 pt-2 pb-3">
              <button
                type="button"
                onClick={volver}
                aria-label="Volver"
                className="grid size-10 shrink-0 place-items-center rounded-full text-primary-700 hover:bg-primary-50"
              >
                <ArrowLeft className="size-6" aria-hidden="true" />
              </button>
              <h2 id="guia-titulo" className="font-sans text-xl font-bold text-primary-900">
                {seccion.titulo}
              </h2>
            </header>
            <div className="overflow-y-auto overscroll-contain px-4 pb-20">
              <Contenido id={seccion.id} />
            </div>
          </section>
        </div>
      )}

      {/* WhatsApp siempre a mano: el mismo botón flotante de la web */}
      {/* Alineado al borde derecho de la columna de la guía (no al de la pantalla) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40">
        <div className="mx-auto flex max-w-md justify-end px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <BotonWhatsAppFlotante className="pointer-events-auto" mensaje="" ubicacion="guia" />
        </div>
      </div>
    </div>
  );
}
