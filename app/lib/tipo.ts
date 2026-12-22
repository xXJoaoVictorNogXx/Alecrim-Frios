// Agrupa os produtos pelo começo do nome ("Tábua P" -> Tábuas, "Cesta Wine" -> Cestas).
// Tudo que não começar com "Tábua" ou "Cesta" cai em "Especiais".
export const TIPOS = ["Tábuas", "Cestas", "Especiais"] as const;
export type Tipo = (typeof TIPOS)[number];

export function getTipo(name: string): Tipo {
  if (/^t[áa]bua/i.test(name)) return "Tábuas";
  if (/^cesta/i.test(name)) return "Cestas";
  return "Especiais";
}
