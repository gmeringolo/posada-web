/**
 * Utilidades de fechas sin zonas horarias.
 * Todas las fechas se manejan como texto "YYYY-MM-DD" y se calculan en UTC,
 * así un día nunca "se corre" por la hora del dispositivo.
 */

export type ISODate = string; // "YYYY-MM-DD"

const MS_DIA = 86_400_000;

export function aUTC(fecha: ISODate): number {
  const [y, m, d] = fecha.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

export function desdeUTC(ms: number): ISODate {
  return new Date(ms).toISOString().slice(0, 10);
}

export function sumarDias(fecha: ISODate, dias: number): ISODate {
  return desdeUTC(aUTC(fecha) + dias * MS_DIA);
}

/** Cantidad de noches entre entrada y salida (salida exclusiva). */
export function noches(entrada: ISODate, salida: ISODate): number {
  return Math.round((aUTC(salida) - aUTC(entrada)) / MS_DIA);
}

/** Lista de noches de una estadía: cada elemento es la fecha en que empieza esa noche. */
export function listaNoches(entrada: ISODate, salida: ISODate): ISODate[] {
  const n = noches(entrada, salida);
  return Array.from({ length: Math.max(0, n) }, (_, i) => sumarDias(entrada, i));
}

/** Día de la semana: 0 domingo … 6 sábado. */
export function diaSemana(fecha: ISODate): number {
  return new Date(aUTC(fecha)).getUTCDay();
}

/** "MM-DD" de una fecha. */
export function mesDia(fecha: ISODate): string {
  return fecha.slice(5, 10);
}

/** ¿La fecha cae dentro del rango "MM-DD" (inclusive)? El rango puede cruzar el año (ej. 12-20 → 01-31). */
export function enRangoAnual(fecha: ISODate, desde: string, hasta: string): boolean {
  const md = mesDia(fecha);
  if (desde <= hasta) return md >= desde && md <= hasta;
  return md >= desde || md <= hasta;
}

export function hoyISO(): ISODate {
  // Fecha local del visitante (Uruguay), no UTC.
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

export function nombreMes(mes: number): string {
  return MESES[mes];
}

/** "vie 12 de diciembre" */
export function formatoLargo(fecha: ISODate): string {
  const [, m, d] = fecha.split("-").map(Number);
  return `${DIAS[diaSemana(fecha)].slice(0, 3)} ${d} de ${MESES[m - 1]}`;
}

/** "12/12/2026" */
export function formatoCorto(fecha: ISODate): string {
  const [y, m, d] = fecha.split("-");
  return `${d}/${m}/${y}`;
}

/** Domingo de Pascua (calendario gregoriano, algoritmo de Meeus/Jones/Butcher). */
export function pascua(anio: number): ISODate {
  const a = anio % 19, b = Math.floor(anio / 100), c = anio % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
  return `${anio}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

export type FeriadoMovil = "carnaval" | "turismo";

/**
 * Noches de Carnaval y de Semana de Turismo de un año (desde y hasta, inclusive).
 * - Carnaval: del sábado anterior al martes de Carnaval (se sale el Miércoles de Ceniza).
 * - Turismo: del sábado anterior a la semana hasta el sábado de Gloria (se sale el domingo de Pascua).
 */
export function feriadosMoviles(anio: number): Record<FeriadoMovil, { desde: ISODate; hasta: ISODate }> {
  const p = pascua(anio);
  return {
    carnaval: { desde: sumarDias(p, -50), hasta: sumarDias(p, -47) },
    turismo: { desde: sumarDias(p, -8), hasta: sumarDias(p, -1) },
  };
}

/** ¿Esa noche cae en Carnaval o en Semana de Turismo? */
export function feriadoMovil(noche: ISODate): FeriadoMovil | null {
  const f = feriadosMoviles(Number(noche.slice(0, 4)));
  for (const k of ["carnaval", "turismo"] as const) if (noche >= f[k].desde && noche <= f[k].hasta) return k;
  return null;
}

