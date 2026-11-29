import { diaSemana, enRangoAnual, feriadoMovil, listaNoches, noches, type FeriadoMovil, type ISODate } from "./fechas";

export type Moneda = "USD" | "UYU";
export type Tipo = "1dorm" | "mostaza";

export type Tarifa = {
  tipo: Tipo;
  nombre: string; // "Enero", "Fin de año y enero"…
  fechas?: string; // texto opcional con las fechas, ej. "23/12 al 31/01"
  desde: string; // "MM-DD", inclusive (no se usa si tiene `feriados`)
  hasta: string; // "MM-DD", inclusive (puede cruzar el año)
  /** Tarifa de feriados móviles (Carnaval, Turismo): tiene prioridad sobre la del mes. */
  feriados?: FeriadoMovil[];
  precioNoche: number;
  moneda: Moneda;
  minimoNoches?: number;
  temporadaAlta?: boolean;
  /** true = se usa para calcular el precio pero no se muestra en la sección Tarifas. */
  oculta?: boolean;
};

export type Promo = {
  tipo: Tipo;
  nombre: string;
  desde: string; // "MM-DD"
  hasta: string; // "MM-DD"
  noches: number;
  precioTotal: number;
  moneda: Moneda;
  soloFinDeSemana: boolean; // entrada viernes, salida domingo (si no se indican `dias`)
  /** Días de entrada y salida permitidos (0 domingo … 6 sábado), ej. [[5, 0], [6, 1]]. */
  dias?: [number, number][];
  /** true = no vale si alguna noche cae en Carnaval o Semana de Turismo. */
  sinFeriados?: boolean;
};

/** Tarifa de una noche: primero la de feriados móviles, si corresponde; si no, la del período del año. */
function tarifaDeNoche(noche: ISODate, delTipo: Tarifa[]): Tarifa | undefined {
  const feriado = feriadoMovil(noche);
  if (feriado) {
    const especial = delTipo.find((t) => t.feriados?.includes(feriado));
    if (especial) return especial;
  }
  return delTipo.find((t) => !t.feriados && enRangoAnual(noche, t.desde, t.hasta));
}

/** Promo que aplica a esa estadía (o null). Las promos pueden permitir menos noches que la estadía mínima. */
export function promoQueAplica(tipo: Tipo, entrada: ISODate, salida: ISODate, promos: Promo[]): Promo | null {
  const n = noches(entrada, salida);
  if (!entrada || !salida || n <= 0) return null;
  for (const p of promos.filter((p) => p.tipo === tipo)) {
    if (n !== p.noches) continue;
    const dias = p.dias ?? (p.soloFinDeSemana ? [[5, 0] as [number, number]] : null);
    if (dias && !dias.some(([e, s]) => diaSemana(entrada) === e && diaSemana(salida) === s)) continue;
    const lista = listaNoches(entrada, salida);
    if (!lista.every((d) => enRangoAnual(d, p.desde, p.hasta))) continue;
    if (p.sinFeriados && lista.some((d) => feriadoMovil(d))) continue;
    return p;
  }
  return null;
}

export type TramoPrecio = { periodo: string; noches: number; precioNoche: number; subtotal: number };

export type ResultadoPrecio =
  | { estado: "ok"; total: number; moneda: Moneda; desglose: TramoPrecio[]; promo?: string; noches: number }
  | { estado: "consultar"; motivo: "sin-tarifa" | "monedas-distintas"; noches: number }
  | { estado: "minimo"; minimo: number; noches: number }
  | { estado: "invalido"; noches: number };

/**
 * Calcula el precio estimado de una estadía, noche por noche.
 * - Cada noche toma el precio del período en que cae (la noche del día de salida no se cobra).
 * - Si alguna noche no tiene tarifa o se mezclan monedas: "a consultar" (nunca se inventa un precio).
 * - La promo aplica si la estadía coincide exactamente con sus condiciones.
 */
export function calcularPrecio(
  tipo: Tipo,
  entrada: ISODate,
  salida: ISODate,
  tarifas: Tarifa[],
  promos: Promo[] = [],
): ResultadoPrecio {
  const n = noches(entrada, salida);
  if (!entrada || !salida || n <= 0) return { estado: "invalido", noches: Math.max(0, n) };

  const delTipo = tarifas.filter((t) => t.tipo === tipo);

  // Promo (ej. fin de semana de 2 noches): va antes que la estadía mínima, porque puede permitir menos noches
  const p = promoQueAplica(tipo, entrada, salida, promos);
  if (p) {
    return {
      estado: "ok",
      total: p.precioTotal,
      moneda: p.moneda,
      desglose: [{ periodo: p.nombre, noches: n, precioNoche: p.precioTotal / n, subtotal: p.precioTotal }],
      promo: p.nombre,
      noches: n,
    };
  }

  const minimo = Math.max(0, ...delTipo.map((t) => t.minimoNoches ?? 0));
  if (minimo > 0 && n < minimo) return { estado: "minimo", minimo, noches: n };

  const desglose: TramoPrecio[] = [];
  let moneda: Moneda | null = null;
  for (const noche of listaNoches(entrada, salida)) {
    const t = tarifaDeNoche(noche, delTipo);
    if (!t) return { estado: "consultar", motivo: "sin-tarifa", noches: n };
    if (moneda && moneda !== t.moneda) return { estado: "consultar", motivo: "monedas-distintas", noches: n };
    moneda = t.moneda;
    const ultimo = desglose[desglose.length - 1];
    if (ultimo && ultimo.periodo === t.nombre && ultimo.precioNoche === t.precioNoche) {
      ultimo.noches += 1;
      ultimo.subtotal += t.precioNoche;
    } else {
      desglose.push({ periodo: t.nombre, noches: 1, precioNoche: t.precioNoche, subtotal: t.precioNoche });
    }
  }

  const total = desglose.reduce((s, d) => s + d.subtotal, 0);
  return { estado: "ok", total, moneda: moneda ?? "USD", desglose, noches: n };
}

/** "US$ 470" o "$ 4.500" */
export function formatoPrecio(monto: number, moneda: Moneda): string {
  const n = new Intl.NumberFormat("es-UY", { maximumFractionDigits: 0 }).format(monto);
  return moneda === "USD" ? `US$ ${n}` : `$ ${n}`;
}

/**
 * Precio por noche más bajo de un tipo de casa (para "desde US$ X").
 * Solo mira las tarifas que se anuncian (no las ocultas) y, si hay en dólares, compara solo esas
 * para no mezclar monedas.
 */
export function precioDesde(tipo: Tipo, tarifas: Tarifa[]): { precio: number; moneda: Moneda } | null {
  const visibles = tarifas.filter((t) => t.tipo === tipo && !t.oculta && !t.feriados);
  const enDolares = visibles.filter((t) => t.moneda === "USD");
  const lista = enDolares.length ? enDolares : visibles;
  if (!lista.length) return null;
  const min = lista.reduce((a, b) => (b.precioNoche < a.precioNoche ? b : a));
  return { precio: min.precioNoche, moneda: min.moneda };
}

/** Texto del desglose: "5 noches de enero × US$ 70 + 2 noches de febrero × US$ 60" */
export function textoDesglose(r: Extract<ResultadoPrecio, { estado: "ok" }>): string {
  if (r.promo) return `${r.promo}: ${r.noches} noches`;
  return r.desglose
    .map((d) => `${d.noches} ${d.noches === 1 ? "noche" : "noches"} (${d.periodo}) × ${formatoPrecio(d.precioNoche, r.moneda)}`)
    .join(" + ");
}
