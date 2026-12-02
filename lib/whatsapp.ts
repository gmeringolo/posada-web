import { negocio } from "@/data/site";

/** Link de WhatsApp con un mensaje ya escrito (sin mensaje, abre el chat vacío). */
export function linkWhatsApp(mensaje: string): string {
  const base = `https://wa.me/${negocio.whatsapp}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}
