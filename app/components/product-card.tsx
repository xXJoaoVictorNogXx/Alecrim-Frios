import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPrice } from "../lib/format";
import { FotoProduto } from "./foto-produto";

export type Product = {
  id: number;
  name: string;
  price: number | string;
  image: string;
};

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  return (
    <Link
      href={`/produto/${product.id}`}
      style={{ animationDelay: `${index * 70}ms` }}
      className="group flex animate-fade-up flex-col overflow-hidden rounded-3xl bg-cream shadow-lg shadow-black/25 ring-1 ring-beige/30 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/40 motion-reduce:animate-none"
    >
      <div className="relative aspect-3/4 w-full overflow-hidden bg-olive/10">
        <FotoProduto
          src={product.image}
          alt={product.name}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/40 to-transparent"
        />
        <span className="absolute bottom-4 left-4 max-w-[80%] rounded-full bg-cream/95 px-4 py-1.5 text-sm font-semibold text-olive-dark shadow-md">
          {formatPrice(product.price)}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 p-5">
        <h3 className="font-display text-2xl font-semibold leading-tight text-olive">
          {product.name}
        </h3>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-olive text-cream transition group-hover:bg-beige group-hover:text-olive-dark">
          <ArrowUpRight size={18} aria-hidden />
        </span>
      </div>
    </Link>
  );
}
