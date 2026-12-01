/* ------------------------------------------------------------------ */
/* Guía para huéspedes (posadahorizonteuy.com/guia)                    */
/*                                                                    */
/* Es una página pública (cualquiera con el link la puede abrir):     */
/* NUNCA poner acá el código de la cajita de las llaves. Ese código   */
/* se manda solo por WhatsApp, el día antes de la llegada.            */
/* ------------------------------------------------------------------ */

import type { CasaId } from "./site";

/** Wi-Fi de cada casa. Si `red` está vacío, la guía pide los datos por WhatsApp. */
export const wifi: { casas: Record<CasaId, { red: string; clave: string }>; alternativa: { red: string; clave: string } } = {
  casas: {
    // TODO completar con la red y la contraseña de cada casa
    roja: { red: "", clave: "" },
    azul: { red: "", clave: "" },
    verde: { red: "", clave: "" },
    mostaza: { red: "", clave: "" },
  },
  // Red alternativa, por si no se pueden conectar a la de su casa. TODO completar
  alternativa: { red: "", clave: "" },
};

export const ingreso = {
  checkIn: "15 h",
  checkOut: "12 h",
  texto: [
    "El ingreso es autónomo: podés llegar a cualquier hora a partir de las 15 h.",
    "El día antes de tu llegada te enviamos por WhatsApp el color de tu casa y el código de la cajita donde está la llave.",
    "Para estar atentos, contanos por WhatsApp tu horario aproximado de llegada.",
  ],
  estacionamiento: "Al frente del complejo, junto a la portera.",
};

/** Pasos al irse (en orden). */
export const salida: { titulo: string; texto: string }[] = [
  { titulo: "Basura", texto: "Tirá la basura en el contenedor de la esquina." },
  { titulo: "Cerrar la casa", texto: "Cerrá la casa con llave y con el candado." },
  { titulo: "Llave", texto: "Dejá la llave en la misma cajita donde la encontraste al llegar." },
];

export const normas: { titulo: string; texto: string }[] = [
  { titulo: "Descanso", texto: "Respetemos el sueño de quienes se alojan en las otras casas: horario de silencio de 23 a 9 h." },
  { titulo: "No fumar adentro", texto: "No se puede fumar dentro de las casas. Podés hacerlo afuera." },
  { titulo: "Mascotas", texto: "Son bienvenidas. Las mascotas son responsabilidad de sus dueños." },
];

export const dudas: { pregunta: string; respuesta: string }[] = [
  { pregunta: "¿Dónde dejo la basura?", respuesta: "En el contenedor ubicado en la esquina." },
  { pregunta: "¿Dónde estaciono?", respuesta: "Al frente del complejo, junto a la portera." },
  { pregunta: "¿Hay sábanas y toallas?", respuesta: "No, las casas no incluyen sábanas ni toallas." },
  { pregunta: "¿A qué hora es la salida?", respuesta: "El check-out es a las 12 h." },
];

export type Lugar = {
  nombre: string;
  /** Distancia en metros, para ordenar del más cerca al más lejos (1 cuadra ≈ 100 m). */
  metros: number;
  distancia: string;
  detalle?: string;
  /** Link de Google Maps. Si falta, se busca por nombre. */
  maps?: string;
};

/** Dónde comprar. TODO sumar los links de Google Maps de cada lugar. */
export const dondeComprar: Lugar[] = [
  { nombre: "Almacén Rey Lagarto", metros: 50, distancia: "Media cuadra" },
  { nombre: "Minimercado Pedro", metros: 200, distancia: "2 cuadras" },
  { nombre: "Supermercado Bello Horizonte", metros: 1000, distancia: "10 cuadras" },
];

/** Dónde comer. TODO sumar los lugares recomendados (nombre, distancia y link de Maps). */
export const dondeComer: Lugar[] = [{ nombre: "El Chiringuito", metros: 50, distancia: "Media cuadra" }];

/** Teléfonos útiles. */
export const utiles: { nombre: string; detalle: string; telefono: string }[] = [
  { nombre: "Emergencias", detalle: "Policía, bomberos y ambulancia", telefono: "911" },
];
