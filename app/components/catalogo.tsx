"use client";

import { useState } from "react";
import { ProductCard, type Product } from "./product-card";
import { TIPOS, getTipo, type Tipo } from "../lib/tipo";

export function Catalogo({ products }: { products: Product[] }) {
  const [filtro, setFiltro] = useState<Tipo | "Todos">("Todos");

  const tiposDisponiveis = TIPOS.filter((t) =>
    products.some((p) => getTipo(p.name) === t),
  );
  const visiveis =
    filtro === "Todos"
      ? products
      : products.filter((p) => getTipo(p.name) === filtro);

  return (
    <div>
      {tiposDisponiveis.length > 1 && (
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {(["Todos", ...tiposDisponiveis] as const).map((tipo) => {
            const ativo = filtro === tipo;
            return (
              <button
                key={tipo}
                type="button"
                aria-pressed={ativo}
                onClick={() => setFiltro(tipo)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  ativo
                    ? "bg-beige text-olive-dark"
                    : "border border-beige/40 text-beige hover:bg-beige/10"
                }`}
              >
                {tipo}
              </button>
            );
          })}
        </div>
      )}

      <div
        key={filtro}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
      >
        {visiveis.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </div>
  );
}
