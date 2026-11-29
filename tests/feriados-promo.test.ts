import { describe, expect, it } from "vitest";
import { feriadoMovil, feriadosMoviles, pascua } from "@/lib/fechas";
import { calcularPrecio, precioDesde, promoQueAplica } from "@/lib/precio";
import { minimoNoches, promos, tarifas } from "@/data/site";

describe("feriados móviles", () => {
  it("calcula la Pascua", () => {
    expect(pascua(2026)).toBe("2026-04-05");
    expect(pascua(2027)).toBe("2027-03-28");
    expect(pascua(2028)).toBe("2028-04-16");
    expect(pascua(2030)).toBe("2030-04-21");
  });

  it("Carnaval: sábado a martes; Turismo: sábado anterior a sábado de Gloria", () => {
    expect(feriadosMoviles(2027)).toEqual({
      carnaval: { desde: "2027-02-06", hasta: "2027-02-09" },
      turismo: { desde: "2027-03-20", hasta: "2027-03-27" },
    });
    expect(feriadoMovil("2027-03-20")).toBe("turismo");
    expect(feriadoMovil("2027-03-28")).toBeNull(); // domingo de Pascua: día de salida
    expect(feriadoMovil("2030-03-04")).toBe("carnaval"); // en 2030 el Carnaval cae en marzo
  });
});

describe("casas de 1 dormitorio: temporada baja", () => {
  const precio = (e: string, s: string) => calcularPrecio("1dorm", e, s, tarifas, promos);

  it("estadía mínima de 3 noches", () => {
    expect(minimoNoches["1dorm"]).toBe(3);
  });

  it("entre semana de marzo a noviembre: US$ 50 la noche", () => {
    expect(precio("2027-05-11", "2027-05-14")).toMatchObject({ estado: "ok", total: 150, moneda: "USD" });
  });

  it("Semana de Turismo: US$ 60 la noche, como febrero", () => {
    expect(precio("2027-03-22", "2027-03-25")).toMatchObject({ estado: "ok", total: 180, moneda: "USD" });
    // 2 noches normales de marzo + 2 de Turismo
    expect(precio("2027-03-18", "2027-03-22")).toMatchObject({ estado: "ok", total: 50 + 50 + 60 + 60 });
  });

  it("promo de 2 noches: viernes a domingo y sábado a lunes", () => {
    expect(precio("2027-05-07", "2027-05-09")).toMatchObject({ estado: "ok", total: 4500, moneda: "UYU", promo: "Promo fin de semana" });
    expect(precio("2027-05-08", "2027-05-10")).toMatchObject({ estado: "ok", total: 4500, moneda: "UYU", promo: "Promo fin de semana" });
  });

  it("la promo no vale entre semana, en Turismo ni en temporada alta", () => {
    expect(promoQueAplica("1dorm", "2027-05-11", "2027-05-13", promos)).toBeNull(); // martes a jueves
    expect(promoQueAplica("1dorm", "2027-03-26", "2027-03-28", promos)).toBeNull(); // viernes a domingo de Turismo
    expect(precio("2027-03-26", "2027-03-28")).toMatchObject({ estado: "ok", total: 120, moneda: "USD" });
    expect(promoQueAplica("1dorm", "2027-01-08", "2027-01-10", promos)).toBeNull(); // enero
  });

  it("el 'desde' de las casas sigue en US$ 50 (no cuenta la tarifa de feriados)", () => {
    expect(precioDesde("1dorm", tarifas)).toEqual({ precio: 50, moneda: "USD" });
  });
});
