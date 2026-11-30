/**
 * CONTENIDO DE LA WEB
 * --------------------------------------------------------------
 * Todo lo que se ve en la web sale de este archivo.
 * Para cambiar un texto, un precio, una opinión o una pregunta frecuente,
 * editá este archivo y subí el cambio: Netlify publica solo.
 *
 * Regla general: si un dato está vacío ("" o lista vacía), el bloque
 * correspondiente NO se muestra en la web. Así nunca aparece información a medias.
 * Los datos marcados con "TODO confirmar" están pendientes.
 */

import type { Promo, Tarifa } from "@/lib/precio";

/* ------------------------------------------------------------------ */
/* Datos generales                                                     */
/* ------------------------------------------------------------------ */

export const negocio = {
  nombre: "Posada Horizonte",
  url: "https://posadahorizonteuy.com",
  // Un único número para toda la web
  telefonoVisible: "096 269 002",
  contacto: "Héctor Meringolo", // nombre que se muestra junto al teléfono
  telefonoInternacional: "+59896269002",
  whatsapp: "59896269002",
  direccion: "Av. 3 esq. Rambla",
  localidad: "Bello Horizonte",
  departamento: "Canelones",
  pais: "UY",
  codigoPostal: "16203",
  coordenadas: { lat: -34.7749375, lng: -55.6438125 },
  email: "", // TODO confirmar: email de contacto público (opcional)
};

export const enlaces = {
  googleMaps: "https://maps.app.goo.gl/j3tj24Wzw9FqBkm8A",
  mapaEmbed:
    "https://maps.google.com/maps?q=Posada%20Horizonte%2C%20Bello%20Horizonte%2C%20Canelones&ll=-34.7749375,-55.6438125&z=16&hl=es&output=embed",
  comoLlegar: "https://www.google.com/maps/dir/?api=1&destination=-34.7749375,-55.6438125",
  // TODO confirmar: link de "Pedir opiniones" del Perfil de Empresa de Google
  escribirOpinionGoogle: "",
  instagram: "https://www.instagram.com/posadahorizonte/", // TODO confirmar que siga activo
  facebook: "https://www.facebook.com/posadahorizonte", // TODO confirmar que siga activo
  airbnb: "https://www.airbnb.com.ar/rooms/707961511570571728", // TODO confirmar que siga activo
  appReservas: "https://reservas.posadahorizonteuy.com",
};

/** Mensaje que se precarga al abrir WhatsApp desde los botones generales. */
export const mensajeWhatsAppGeneral =
  "Hola! Quiero consultar disponibilidad. Fecha de entrada: … Fecha de salida: … Cantidad de personas: …";

/* ------------------------------------------------------------------ */
/* Supabase (consulta de disponibilidad)                               */
/* La clave "anon" es pública por diseño (la usa también la app).      */
/* Se pueden reemplazar con variables de entorno en Netlify.           */
/* ------------------------------------------------------------------ */

export const supabase = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL || "https://gcxarqjzqpfwzhrkvlir.supabase.co",
  anonKey:
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdjeGFycWp6cXBmd3pocmt2bGlyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI4NTY4MTUsImV4cCI6MjEwODQzMjgxNX0.INWCgPQl2uWrcR8FE4lyB-esvlpShJaOxAct78EzKjY",
};

/* ------------------------------------------------------------------ */
/* Casas                                                               */
/* ------------------------------------------------------------------ */

export type TipoCasa = "1dorm" | "mostaza";
export type CasaId = "roja" | "azul" | "verde" | "mostaza";

export const casas: { id: CasaId; nombre: string; tipo: TipoCasa; color: string }[] = [
  { id: "roja", nombre: "Roja", tipo: "1dorm", color: "#C8372D" },
  { id: "azul", nombre: "Azul", tipo: "1dorm", color: "#1F63C6" },
  { id: "verde", nombre: "Verde", tipo: "1dorm", color: "#3C9A3C" },
  { id: "mostaza", nombre: "Mostaza", tipo: "mostaza", color: "#D9A21B" },
];

export const tiposDeCasa: Record<
  TipoCasa,
  {
    titulo: string;
    subtitulo: string;
    resumen: string[];
    camas: string[];
    descripcion: string;
    foto: string;
    fotoAlt: string;
  }
> = {
  "1dorm": {
    titulo: "Casas Roja, Azul y Verde",
    subtitulo: "Tres casas iguales por dentro",
    resumen: ["1 dormitorio", "Hasta 4 personas", "50 m² techados"],
    camas: ["Dormitorio: cama de 2 plazas (140 × 180)", "Living: cama marinera"],
    descripcion:
      "Casas independientes con cocina integrada, aire acondicionado y deck techado con parrillero propio.",
    foto: "/images/exterior/casas-colores-sm.webp",
    fotoAlt: "Casas roja, azul y verde con deck techado",
  },
  mostaza: {
    titulo: "Casa Mostaza",
    subtitulo: "La más amplia, con barbacoa cerrada",
    resumen: ["2 dormitorios", "Hasta 4 personas", "Estufa a leña"],
    camas: ["Dormitorio 1: cama de 2 plazas", "Dormitorio 2: cama marinera"],
    descripcion:
      "Living con biblioteca y estufa a leña, cocina equipada y una barbacoa cerrada con parrillero y mesa para 6, rodeada de verde.",
    foto: "/images/mostaza/living-sm.webp",
    fotoAlt: "Living con sillones y biblioteca en la casa Mostaza",
  },
};

/* ------------------------------------------------------------------ */
/* Comodidades                                                         */
/* El campo `icono` es el nombre de un ícono de lucide-react.          */
/* ------------------------------------------------------------------ */

export const comodidades: { icono: string; titulo: string; detalle?: string; destacada?: boolean }[] = [
  { icono: "Waves", titulo: "A media cuadra de la playa", destacada: true },
  { icono: "PawPrint", titulo: "Aceptamos mascotas", detalle: "Son parte de la familia", destacada: true },
  { icono: "Trees", titulo: "Entorno verde y tranquilo", destacada: true },
  { icono: "Bath", titulo: "Baño completo con calefón" },
  {
    icono: "CookingPot",
    titulo: "Cocina completa",
    detalle: "Vajilla para 6, cocina a gas, heladera con freezer, microondas y jarra eléctrica",
  },
  { icono: "AirVent", titulo: "Aire acondicionado" },
  { icono: "Tv", titulo: "TV cable (DirecTV)" },
  { icono: "Wifi", titulo: "Wi-Fi" },
  { icono: "Flame", titulo: "Parrillero techado individual" },
  { icono: "Umbrella", titulo: "Sillas de playa" },
  { icono: "Car", titulo: "Estacionamiento al frente" },
  { icono: "Users", titulo: "Para hasta 4 personas" },
];

export const notaRopaBlanca = "No incluyen sábanas ni toallas.";

export const idealPara: { icono: string; titulo: string; texto: string }[] = [
  { icono: "Users", titulo: "Familias", texto: "Casas independientes, parrillero propio y la playa a media cuadra." },
  { icono: "PawPrint", titulo: "Con mascotas", texto: "Las mascotas son parte de la familia: nos encanta que las traigan." },
  { icono: "Sun", titulo: "Escapadas de fin de semana", texto: "Precio especial para fines de semana en temporada baja." },
  { icono: "Laptop", titulo: "Teletrabajo", texto: "Wi-Fi y tranquilidad todo el año." },
];

/* ------------------------------------------------------------------ */
/* Tarifas temporada verano 2026–2027                                  */
/* Fechas en formato "MM-DD" (mes-día), inclusive.                      */
/* La misma lista sirve para la sección Tarifas y para el precio        */
/* estimado de la consulta de disponibilidad.                           */
/* ------------------------------------------------------------------ */

export const temporada = "Temporada verano 2026–2027";

export const tarifas: Tarifa[] = [
  // Casas de 1 dormitorio
  { tipo: "1dorm", nombre: "Diciembre", desde: "12-01", hasta: "12-22", precioNoche: 50, moneda: "USD" },
  { tipo: "1dorm", nombre: "Enero", desde: "12-23", hasta: "01-31", precioNoche: 70, moneda: "USD", temporadaAlta: true },
  { tipo: "1dorm", nombre: "Febrero", desde: "02-01", hasta: "02-29", precioNoche: 60, moneda: "USD", temporadaAlta: true },
  { tipo: "1dorm", nombre: "Marzo a Nov.", desde: "03-01", hasta: "11-30", precioNoche: 50, moneda: "USD" },
  // Carnaval y Semana de Turismo (fechas que cambian cada año; se calculan solas a partir de la Pascua)
  { tipo: "1dorm", nombre: "Carnaval y Turismo", desde: "", hasta: "", feriados: ["carnaval", "turismo"], precioNoche: 60, moneda: "USD", oculta: true },
  // Casa Mostaza (mínimo 15 noches)
  // Diciembre: se cotiza en Disponibilidad pero no se muestra en Tarifas (oculta)
  { tipo: "mostaza", nombre: "Diciembre", desde: "12-01", hasta: "12-22", precioNoche: 80, moneda: "USD", minimoNoches: 15, oculta: true },
  { tipo: "mostaza", nombre: "Fin de año", desde: "12-23", hasta: "12-31", precioNoche: 100, moneda: "USD", minimoNoches: 15, oculta: true },
  { tipo: "mostaza", nombre: "Enero", desde: "01-01", hasta: "01-31", precioNoche: 100, moneda: "USD", minimoNoches: 15, temporadaAlta: true },
  { tipo: "mostaza", nombre: "Febrero", desde: "02-01", hasta: "02-29", precioNoche: 90, moneda: "USD", minimoNoches: 15, temporadaAlta: true },
  { tipo: "mostaza", nombre: "Marzo a Nov.", desde: "03-01", hasta: "11-30", precioNoche: 80, moneda: "USD", minimoNoches: 15 },
];

/** Estadía mínima (en noches) de cada tipo de casa. */
export const minimoNoches: Record<TipoCasa, number> = { "1dorm": 3, mostaza: 15 };

export const promos: Promo[] = [
  // Fin de semana de 2 noches en temporada baja (1 de marzo al 30 de noviembre): viernes a domingo o sábado a lunes.
  // Es la única forma de reservar menos de 3 noches. No vale en Carnaval ni en Semana de Turismo.
  {
    tipo: "1dorm",
    nombre: "Promo fin de semana",
    desde: "03-01",
    hasta: "11-30",
    noches: 2,
    precioTotal: 4500,
    moneda: "UYU",
    soloFinDeSemana: true,
    dias: [
      [5, 0], // viernes a domingo
      [6, 1], // sábado a lunes
    ],
    sinFeriados: true,
  },
];

/** Temporada baja, entre semana: precio por noche en las casas de 1 dormitorio (recuadro azul de Tarifas). */
export const tarifaEntreSemana: { tipo: TipoCasa; precioNoche: number; moneda: "USD" | "UYU" } = {
  tipo: "1dorm",
  precioNoche: 50,
  moneda: "USD",
};

/* ------------------------------------------------------------------ */
/* Antes de reservar (vacío = no se muestra)                           */
/* ------------------------------------------------------------------ */

export const antesDeReservar: { icono: string; titulo: string; texto: string }[] = [
  { icono: "Clock", titulo: "Entrada y salida", texto: "Check-in a las 15 h\nCheck-out a las 12 h" },
  { icono: "Wallet", titulo: "Seña", texto: "Para confirmar la reserva pedimos una seña del 50 % del total." },
  { icono: "PawPrint", titulo: "Mascotas", texto: "Aceptamos todas las mascotas." },
  { icono: "Car", titulo: "Estacionamiento", texto: "Al frente del complejo, junto a la portera." },
  { icono: "BedDouble", titulo: "Ropa de cama", texto: "No incluyen sábanas ni toallas." },
  { icono: "KeyRound", titulo: "Ingreso autónomo", texto: "Un día antes te enviamos por WhatsApp la casa y el código." },
];

/* ------------------------------------------------------------------ */
/* Opiniones                                                           */
/* Solo opiniones REALES, copiadas de Google o Airbnb.                 */
/* Se corrigen únicamente errores de tipeo.                             */
/* ------------------------------------------------------------------ */

export type Opinion = {
  nombre: string;
  plataforma: "google" | "airbnb";
  estrellas?: number;
  fecha: string; // año o "mes año"
  texto: string;
};

export const opiniones: Opinion[] = [
  {
    nombre: "Patricia C.",
    plataforma: "google",
    estrellas: 5,
    fecha: "2025",
    texto:
      "Excelente, súper tranquilo y cerquita de la playa, las cabañas tienen todo lo que uno necesita, gran lugar para el descanso. Excelente atención",
  },
  {
    nombre: "Sandra L.",
    plataforma: "google",
    estrellas: 5,
    fecha: "2024",
    texto:
      "Confortable, equipado solo traé tus sábanas y toallas. A media cuadra de la rambla. Cruzás y tenés la escalerilla hacia la playa. A media cuadra el Chiringuito. Comercios cerca. Hermoso y una gran Paz. Lo recomiendo.",
  },
  {
    nombre: "Mónica P.",
    plataforma: "google",
    estrellas: 5,
    fecha: "2022",
    texto:
      "Muy lindo lugar, si buscás tranquilidad es el lugar ideal para descansar, cerquita del mar, súper recomendable",
  },
];

/** Calificación promedio por plataforma. `promedio: 0` = no se muestra. */
export const calificaciones: Record<"google" | "airbnb", { promedio: number; cantidad: number; url: string }> = {
  google: { promedio: 0, cantidad: 0, url: "https://maps.app.goo.gl/j3tj24Wzw9FqBkm8A" }, // TODO confirmar promedio y cantidad
  airbnb: { promedio: 0, cantidad: 0, url: "https://www.airbnb.com.ar/rooms/707961511570571728" }, // TODO confirmar
};

/* ------------------------------------------------------------------ */
/* La zona                                                             */
/* ------------------------------------------------------------------ */

export const zona = {
  intro:
    "Bello Horizonte es un balneario tranquilo de la Costa de Oro, en Canelones, sobre el kilómetro 57 de la Ruta Interbalnearia. Tiene calles arboladas, poco tránsito y una playa amplia a la que se baja por una pasarela de madera entre los médanos. Es ideal para descansar sin alejarse demasiado: está a una hora de Montevideo, a 35 minutos del Aeropuerto de Carrasco y a unos 15 minutos de Atlántida.",
  // Texto debajo de las tarjetas (un párrafo por elemento)
  texto: [
    "En el barrio tenés todo lo necesario para la estadía: almacenes y minimercados a pocas cuadras, el Supermercado Bello Horizonte y el Club Bello Horizonte. A media cuadra de la playa está El Chiringuito, y las casas quedan en Av. 3 esquina Rambla. Si llegás en ómnibus, el 711 Costa Azul te deja a solo 2 cuadras.",
    "Es un lugar para caminar por la playa, ver el atardecer y disfrutar de la calma de la costa todo el año. En verano, con días largos de mar y noches de parrilla en el deck de tu casa; en temporada baja, como escapada de fin de semana con tu familia, tu pareja o tu mascota.",
  ],
  // Distancias aproximadas en auto. TODO confirmar Atlántida, aeropuerto y Montevideo. Almacén vacío = no se muestra.
  distancias: [
    { icono: "Waves", lugar: "Playa", distancia: "Media cuadra" },
    { icono: "ShoppingBasket", lugar: "Almacén", distancia: "" },
    { icono: "Bus", lugar: "Parada del 711 (Club Bello Horizonte)", distancia: "2 cuadras" },
    { icono: "MapPin", lugar: "Atlántida", distancia: "≈ 15 min" },
    { icono: "Plane", lugar: "Aeropuerto de Carrasco", distancia: "≈ 35 min" },
    { icono: "Building2", lugar: "Montevideo", distancia: "≈ 1 h" },
  ],
  // Comercios cercanos (recuadro azul de La zona), del más cerca al más lejos. 1 km ≈ 10 cuadras.
  comercios: [
    { icono: "Martini", nombre: "El Chiringuito", distancia: "Media cuadra" },
    { icono: "Store", nombre: "Almacén Rey Lagarto", distancia: "Media cuadra" },
    { icono: "Trophy", nombre: "Club Bello Horizonte", distancia: "2 cuadras" },
    { icono: "ShoppingBasket", nombre: "Minimercado Pedro", distancia: "2 cuadras" },
    { icono: "ShoppingCart", nombre: "Supermercado Bello Horizonte", distancia: "10 cuadras" },
  ],
  // Qué hacer cerca (vacío = no se muestra). TODO confirmar con la posada.
  queHacer: [] as { titulo: string; texto: string; foto?: string }[],
  comoLlegar: {
    auto: "Por la Ruta Interbalnearia hasta el km 57, entrada a Bello Horizonte. Seguí hacia la rambla: estamos en Av. 3 esquina Rambla.",
    omnibus:
      "Tomá el 711 Costa Azul y bajate en la parada del Club Bello Horizonte: desde ahí son 2 cuadras caminando.",
  },
};

/* ------------------------------------------------------------------ */
/* Preguntas frecuentes (sin respuesta = no se muestra)                */
/* ------------------------------------------------------------------ */

export const preguntasFrecuentes: { pregunta: string; respuesta: string }[] = [
  {
    pregunta: "¿Puedo ir con mi mascota?",
    respuesta: "Sí, aceptamos todas las mascotas: son parte de la familia.",
  },
  {
    pregunta: "¿Las casas tienen sábanas y toallas?",
    respuesta: "No, las casas no incluyen sábanas ni toallas. Todo lo demás está equipado: cocina, vajilla para 6, heladera, microondas y parrillero.",
  },
  { pregunta: "¿Cuál es el horario de entrada y salida?", respuesta: "El check-in es a las 15 h y el check-out a las 12 h." },
  {
    pregunta: "¿Cómo es el ingreso a la casa?",
    respuesta:
      "El ingreso es autónomo. El día antes de tu llegada te enviamos por WhatsApp el color de la casa donde te vas a alojar y el código de la cajita donde está la llave. Así podés llegar a cualquier hora a partir de las 15 h. Solo te pedimos que nos avises tu horario aproximado de llegada, para estar atentos por cualquier cosa que necesites.",
  },
  {
    pregunta: "¿Cómo reservo?",
    respuesta:
      "Consultá disponibilidad por WhatsApp o con el formulario. Para confirmar la reserva pedimos una seña del 50 % del total.",
  },
  {
    pregunta: "¿Alquilan fuera de temporada?",
    respuesta:
      "Sí, estamos abiertos todo el año. En temporada baja (marzo a noviembre), en las casas de 1 dormitorio la noche sale US$ 50 (mínimo 3 noches) y tenemos una promo de fin de semana: 2 noches por $ 4.500, de viernes a domingo o de sábado a lunes, con late check-out sujeto a disponibilidad. En Carnaval y Semana de Turismo la noche sale US$ 60. La casa Mostaza sale US$ 80 la noche (mínimo 15 noches).",
  },
  { pregunta: "¿Hay estacionamiento?", respuesta: "Sí, se puede estacionar al frente del complejo, junto a la portera." },
  {
    pregunta: "¿Cómo llego en ómnibus?",
    respuesta: "Con el 711 Costa Azul: bajate en la parada del Club Bello Horizonte, que queda a 2 cuadras.",
  },
  {
    pregunta: "¿Son cabañas o casas?",
    respuesta:
      "Son casas independientes, como cabañas: cada una tiene su propia entrada, deck techado con parrillero y todo el equipamiento, a media cuadra de la playa en Bello Horizonte.",
  },
  {
    pregunta: "¿Cuántas personas entran en cada casa?",
    respuesta:
      "Todas las casas son para hasta 4 personas. Las casas Roja, Azul y Verde tienen un dormitorio con cama de 2 plazas y una cama marinera en el living. La casa Mostaza tiene dos dormitorios: uno con cama de 2 plazas y otro con cama marinera.",
  },
  {
    pregunta: "¿Hay Wi-Fi?",
    respuesta: "Sí, todas las casas tienen Wi-Fi y TV cable (DirecTV).",
  },
];

/* ------------------------------------------------------------------ */
/* Videos                                                              */
/* ------------------------------------------------------------------ */

export const videos: { src: string; poster: string; titulo: string }[] = [
  { src: "/videos/recorrido.mp4", poster: "/videos/recorrido-poster.webp", titulo: "Recorrido completo por las casas" },
];
