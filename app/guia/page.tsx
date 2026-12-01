import type { Metadata } from "next";
import { Guia } from "@/components/guia/Guia";

export const metadata: Metadata = {
  title: "Guía para huéspedes · Posada Horizonte",
  description: "Todo lo que necesitás durante tu estadía en Posada Horizonte: ingreso, Wi-Fi, normas y lugares cerca.",
  alternates: { canonical: "/guia" },
  // La guía es para huéspedes: no tiene que aparecer en Google
  robots: { index: false, follow: false },
};

export default function PaginaGuia() {
  return <Guia />;
}
