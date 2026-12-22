export function formatPrice(price: number | string) {
  if (typeof price === "string") return price;
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
