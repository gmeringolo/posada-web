/* ------------------------------------------------------------------ */
/* Guía para huéspedes (posadahorizonteuy.com/guia)                    */
/*                                                                    */
/* Es una página pública (cualquiera con el link la puede abrir):     */
/* NUNCA poner acá el código de la cajita de las llaves. Ese código   */
/* se manda solo por WhatsApp, el día antes de la llegada.            */
/* ------------------------------------------------------------------ */

import type { CasaId } from "./site";

/** Wi-Fi de cada casa: completar `red` (nombre de la red) y `clave` (contraseña). La red alternativa se pasa por WhatsApp. */
export const wifi: { casas: Record<CasaId, { red: string; clave: string }> } = {
  casas: {
    // Red de cada casa y su contraseña (la guía es pública: usar una clave que sea solo para el Wi-Fi)
    roja: { red: "Rojo", clave: "16161616" },
    azul: { red: "Azul", clave: "16161616" },
    verde: { red: "Verde", clave: "16161616" },
    mostaza: { red: "Posada horizonte", clave: "16161616" },
  },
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
  // Pago (sin números de cuenta: se pasan por WhatsApp)
  pago: [
    "Para confirmar la reserva pedimos una seña del 50 % del total.",
    "El saldo se paga el día del ingreso, en efectivo o por transferencia bancaria (pesos o dólares).",
    "Pedinos los datos de la cuenta por WhatsApp y te los enviamos.",
  ],
};

/** Pasos al irse (en orden). */
export const salida: { titulo: string; texto: string }[] = [
  { titulo: "Basura", texto: "Tirá la basura en el contenedor de la esquina." },
  { titulo: "Cerrar la casa", texto: "Cerrá la casa con llave y con el candado." },
  { titulo: "Llave", texto: "Dejá la llave en la misma cajita donde la encontraste al llegar." },
  { titulo: "Avisanos", texto: "Escribinos por WhatsApp cuando te retires, así sabemos que la casa quedó libre." },
];

export const normas: { titulo: string; texto: string }[] = [
  {
    titulo: "Descanso y tranquilidad",
    texto:
      "Evitá ruidos fuertes y música alta que molesten a los demás huéspedes y a los vecinos. Horario de silencio de 23 a 9 h.",
  },
  { titulo: "No fumar adentro", texto: "No se puede fumar dentro de las casas. Podés hacerlo afuera." },
  {
    titulo: "Cuando salgas",
    texto: "Si no vas a estar en la casa, cerrá el postigón con llave y apagá el aire acondicionado.",
  },
  {
    titulo: "Mesa del televisor",
    texto: "No te apoyes ni pongas peso sobre la mesa que está debajo del televisor: no está hecha para soportarlo.",
  },
  {
    titulo: "Polares y frazadas",
    texto:
      "Son para usar dentro de la casa. Por favor, no los saques afuera ni los pongas sobre el pasto o la arena.",
  },
  { titulo: "Mascotas", texto: "Son bienvenidas. Las mascotas son responsabilidad de sus dueños." },
  {
    titulo: "Objetos de valor",
    texto: "La posada no se responsabiliza por pérdidas o robos. Te recomendamos no dejar objetos de valor a la vista.",
  },
  {
    titulo: "Pago",
    texto:
      "El saldo de la estadía se abona al ingresar, por transferencia o en efectivo. Avisanos cómo vas a abonar para coordinar.",
  },
];

export const dudas: { pregunta: string; respuesta: string }[] = [
  { pregunta: "¿Dónde dejo la basura?", respuesta: "En el contenedor ubicado en la esquina." },
  { pregunta: "¿Dónde estaciono?", respuesta: "Al frente del complejo, junto a la portera." },
  { pregunta: "¿Hay sábanas y toallas?", respuesta: "No, las casas no incluyen sábanas ni toallas." },
  { pregunta: "¿A qué hora es la salida?", respuesta: "El check-out es a las 12 h." },
  {
    pregunta: "¿Qué hago si me quedo sin gas?",
    respuesta: "Avisanos por WhatsApp que se terminó la garrafa y coordinamos para que te lleven una llena.",
  },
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

/**
 * Dónde comprar y dónde comer, con el link de Google Maps de cada lugar.
 * La guía los ordena sola por `metros` (del más cerca al más lejos).
 * Distancias aproximadas caminando desde la posada (1 cuadra ≈ 100 m).
 */
export const dondeComprar: Lugar[] = [
  { nombre: "Almacén Rey Lagarto", metros: 50, distancia: "Media cuadra", maps: "https://maps.app.goo.gl/R8sREPsTmqSC9mgR9" },
  { nombre: "Minimercado Pedro", metros: 200, distancia: "2 cuadras", maps: "https://maps.app.goo.gl/jXGdi4MmbPgeR5Jx6" },
  { nombre: "Barraca Bello Horizonte", metros: 770, distancia: "≈ 8 cuadras", maps: "https://maps.app.goo.gl/KvvLU6JSLgDANZvo7" },
  { nombre: "Supermercado Bello Horizonte", metros: 1000, distancia: "10 cuadras", maps: "https://maps.app.goo.gl/bkpbbnWjbBKhxCCN9" },
  { nombre: "Supermercado Express Costa Verde", metros: 1570, distancia: "≈ 16 cuadras", maps: "https://maps.app.goo.gl/BQP88vdtPGZMVXJ98" },
  { nombre: "Farmacosta", metros: 1590, distancia: "≈ 16 cuadras", detalle: "Farmacia", maps: "https://maps.app.goo.gl/9BZmDPZDGYjCyWKf8" },
];

export const dondeComer: Lugar[] = [
  { nombre: "El Chiringuito", metros: 50, distancia: "Media cuadra", detalle: "Restaurante, delivery y take away", maps: "https://maps.app.goo.gl/1LSTNqqGgbf2Wf629" },
  { nombre: "Club Social y Deportivo Costa Azul", metros: 970, distancia: "≈ 10 cuadras", detalle: "Restaurante", maps: "https://maps.app.goo.gl/kWVgCsi3NeGvMEhv7" },
  { nombre: "Bizcochos La Yoli", metros: 1440, distancia: "≈ 14 cuadras", detalle: "Bizcochos", maps: "https://maps.app.goo.gl/KSjouwMrf2qqRxJA6" },
  { nombre: "El Crepúsculo", metros: 1500, distancia: "≈ 15 cuadras", maps: "https://maps.app.goo.gl/H8jGAeTSoKd9A75MA" },
  { nombre: "Ricotta y Nuez", metros: 1800, distancia: "≈ 18 cuadras", detalle: "Fábrica de pastas", maps: "https://maps.app.goo.gl/8NQJq7biHrXwmurW8" },
  { nombre: "Artehelado", metros: 1815, distancia: "≈ 18 cuadras", detalle: "Heladería", maps: "https://maps.app.goo.gl/6UWms1ehhQZB1ZB19" },
  { nombre: "Toto Panadería Artesanal", metros: 2360, distancia: "≈ 2,4 km", detalle: "Panadería", maps: "https://maps.app.goo.gl/CGRqAAbDnz5GMq1Q6" },
  { nombre: "La Barra", metros: 3100, distancia: "≈ 3 km", detalle: "Pizzería y delivery", maps: "https://maps.app.goo.gl/39qZDcWN7Jj74L4G6" },
];

/** Teléfonos útiles. */
export const utiles: { nombre: string; detalle: string; telefono: string }[] = [
  { nombre: "Emergencias", detalle: "Policía, bomberos y ambulancia", telefono: "911" },
  { nombre: "SAME 105", detalle: "Emergencia médica", telefono: "105" },
];
