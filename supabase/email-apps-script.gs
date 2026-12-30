/**
 * EMAIL DE CONFIRMACIÓN DE PEDIDO DE RESERVA — Posada Horizonte
 *
 * Este código va en Google Apps Script, en la cuenta posadahorizonte@gmail.com
 * (script.google.com → Nuevo proyecto). Paso a paso en docs/email-confirmacion.md.
 *
 * Supabase lo llama cada vez que alguien pide una reserva desde la web
 * (ver supabase/email-confirmacion.sql) y este script le manda al huésped,
 * desde posadahorizonte@gmail.com, un email con el detalle del pedido.
 *
 * La clave compartida NO va acá: se guarda en Configuración del proyecto →
 * Propiedades de la secuencia de comandos, con el nombre SECRETO.
 */

const DATOS = {
  nombre: "Posada Horizonte",
  contacto: "Héctor",
  whatsappVisible: "096 269 002",
  whatsappLink: "https://wa.me/59896269002",
  direccion: "Av. 3 esq. Rambla, Bello Horizonte, Canelones",
  mapa: "https://maps.app.goo.gl/j3tj24Wzw9FqBkm8A",
  guia: "https://posadahorizonteuy.com/guia",
  web: "https://posadahorizonteuy.com",
  checkIn: "a partir de las 15 h",
  checkOut: "hasta las 12 h",
  colorPrincipal: "#1e5077",
  colorAcento: "#e0a43a",
};

const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

function doPost(e) {
  try {
    const datos = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const secreto = PropertiesService.getScriptProperties().getProperty("SECRETO");
    if (!secreto || datos.secreto !== secreto) return respuesta({ ok: false, error: "no autorizado" });

    const email = String(datos.email || "").trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 200) return respuesta({ ok: false, error: "email no válido" });

    const p = armarPedido(datos);
    GmailApp.sendEmail(email, "Recibimos tu pedido de reserva · " + DATOS.nombre, textoPlano(p), {
      htmlBody: html(p),
      name: DATOS.nombre,
    });
    return respuesta({ ok: true });
  } catch (err) {
    console.error(err);
    return respuesta({ ok: false, error: String(err) });
  }
}

/** Para probar desde el editor: cambiá el email y tocá Ejecutar con esta función elegida. */
function probar() {
  const p = armarPedido({
    nombre: "Prueba", tipo: "1dorm", entrada: "2027-01-05", salida: "2027-01-08", noches: 3,
    adultos: 2, menores: 1, mascotas: 0, moneda: "USD", precio_noche: 70, total: 210,
  });
  GmailApp.sendEmail(Session.getActiveUser().getEmail(), "Recibimos tu pedido de reserva · " + DATOS.nombre, textoPlano(p), {
    htmlBody: html(p),
    name: DATOS.nombre,
  });
}

function armarPedido(d) {
  const num = (v) => Math.max(0, Math.min(20, parseInt(v, 10) || 0));
  const noches = num(d.noches);
  const adultos = num(d.adultos), menores = num(d.menores), mascotas = num(d.mascotas);
  const plural = (n, uno, varios) => n + " " + (n === 1 ? uno : varios);
  const huespedes = [plural(adultos, "adulto", "adultos")];
  if (menores) huespedes.push(plural(menores, "menor", "menores"));
  if (mascotas) huespedes.push(plural(mascotas, "mascota", "mascotas"));
  const total = Number(d.total);
  return {
    nombre: String(d.nombre || "").trim().split(/\s+/)[0].slice(0, 40) || "",
    casa: d.tipo === "mostaza" ? "Casa Mostaza (2 dormitorios)" : "Casa de 1 dormitorio",
    entrada: fechaLarga(d.entrada),
    salida: fechaLarga(d.salida),
    noches: plural(noches, "noche", "noches"),
    huespedes: huespedes.join(", "),
    total: total > 0 ? (d.moneda === "UYU" ? "$ " : "US$ ") + total.toLocaleString("es-UY") : "",
  };
}

function fechaLarga(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ""));
  if (!m) return "";
  const f = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  const dia = DIAS[f.getUTCDay()];
  return dia.charAt(0).toUpperCase() + dia.slice(1) + " " + f.getUTCDate() + " de " + MESES[f.getUTCMonth()] + " de " + f.getUTCFullYear();
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function textoPlano(p) {
  return [
    "¡Hola" + (p.nombre ? " " + p.nombre : "") + "!",
    "",
    "Gracias por elegir " + DATOS.nombre + ". Recibimos tu pedido de reserva:",
    "",
    "Casa: " + p.casa,
    "Entrada: " + p.entrada + " (check-in " + DATOS.checkIn + ")",
    "Salida: " + p.salida + " (check-out " + DATOS.checkOut + ")",
    "Estadía: " + p.noches,
    "Huéspedes: " + p.huespedes,
    p.total ? "Total estimado: " + p.total : "",
    "",
    "En breve " + DATOS.contacto + " se va a poner en contacto con vos por WhatsApp para confirmar la reserva y enviarte el número de cuenta para el pago de la seña (50 % del total).",
    "",
    "Importante: las casas no cuentan con servicio de sábanas ni toallas. Acordate de traerlas.",
    "",
    "Dirección: " + DATOS.direccion + " · " + DATOS.mapa,
    "Guía para huéspedes: " + DATOS.guia,
    "WhatsApp: " + DATOS.whatsappVisible,
    "",
    "¡Te esperamos!",
    DATOS.nombre,
  ].filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
}

function html(p) {
  const fila = (etiqueta, valor) =>
    '<tr><td style="padding:8px 0;color:#5f6b76;font-size:14px;width:120px;vertical-align:top">' + etiqueta +
    '</td><td style="padding:8px 0;color:#1c2b36;font-size:15px;font-weight:600">' + valor + "</td></tr>";
  return (
    '<div style="margin:0;padding:24px 12px;background:#f6f1e8;font-family:Arial,Helvetica,sans-serif">' +
    '<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden">' +
    '<div style="background:' + DATOS.colorPrincipal + ';padding:24px 28px;color:#ffffff">' +
    '<div style="font-size:13px;letter-spacing:2px;text-transform:uppercase;opacity:.85">' + DATOS.nombre + "</div>" +
    '<div style="font-size:24px;font-weight:bold;margin-top:6px">¡Gracias por tu pedido de reserva!</div>' +
    "</div>" +
    '<div style="padding:24px 28px;color:#1c2b36;font-size:15px;line-height:1.55">' +
    "<p style=\"margin:0 0 16px\">¡Hola" + (p.nombre ? " " + esc(p.nombre) : "") + "! Gracias por elegir " + DATOS.nombre + ". Recibimos tu pedido con este detalle:</p>" +
    '<table style="width:100%;border-collapse:collapse;border-top:1px solid #e6e1d8;border-bottom:1px solid #e6e1d8">' +
    fila("Casa", esc(p.casa)) +
    fila("Entrada", esc(p.entrada) + '<br><span style="font-weight:400;color:#5f6b76;font-size:13px">Check-in ' + DATOS.checkIn + "</span>") +
    fila("Salida", esc(p.salida) + '<br><span style="font-weight:400;color:#5f6b76;font-size:13px">Check-out ' + DATOS.checkOut + "</span>") +
    fila("Estadía", esc(p.noches)) +
    fila("Huéspedes", esc(p.huespedes)) +
    (p.total ? fila("Total estimado", esc(p.total)) : "") +
    "</table>" +
    '<p style="margin:20px 0 0">En breve <b>' + DATOS.contacto + "</b> se va a poner en contacto con vos por WhatsApp para <b>confirmar la reserva</b> y enviarte el <b>número de cuenta para el pago de la seña</b> (50 % del total).</p>" +
    '<div style="margin:20px 0 0;padding:14px 16px;background:#fdf3e0;border-left:4px solid ' + DATOS.colorAcento + ';border-radius:8px">' +
    "<b>Importante:</b> las casas no cuentan con servicio de sábanas ni toallas. Acordate de traerlas.</div>" +
    '<p style="margin:20px 0 0;font-size:14px;color:#5f6b76;line-height:1.7">' +
    "<b>Dirección:</b> " + DATOS.direccion + ' · <a href="' + DATOS.mapa + '" style="color:' + DATOS.colorPrincipal + '">Ver en el mapa</a><br>' +
    '<b>Guía para huéspedes:</b> <a href="' + DATOS.guia + '" style="color:' + DATOS.colorPrincipal + '">posadahorizonteuy.com/guia</a><br>' +
    '<b>WhatsApp:</b> <a href="' + DATOS.whatsappLink + '" style="color:' + DATOS.colorPrincipal + '">' + DATOS.whatsappVisible + "</a></p>" +
    '<p style="margin:24px 0 0">¡Te esperamos!<br><b>' + DATOS.nombre + "</b></p>" +
    "</div></div>" +
    '<p style="max-width:560px;margin:12px auto 0;text-align:center;font-size:12px;color:#8a8f94">Recibiste este email porque pediste una reserva en <a href="' + DATOS.web + '" style="color:#8a8f94">posadahorizonteuy.com</a>.</p>' +
    "</div>"
  );
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
