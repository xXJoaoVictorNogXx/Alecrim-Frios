import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { products } from "../../data/produtos";
import { whatsappLink } from "../../data/contato";
import { formatPrice } from "../../lib/format";
import { FormasPagamento } from "@/app/components/formas-pagamento";
import { SiteHeader } from "@/app/components/site-header";
import { SiteFooter } from "@/app/components/site-footer";
import { FotoProduto } from "@/app/components/foto-produto";
import { ProductCard } from "@/app/components/product-card";
import { SectionTitle } from "@/app/components/section-title";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((prod) => prod.id === parseInt(id));
  return {
    title: product
      ? `${product.name} | Alecrim Frios`
      : "Produto não encontrado | Alecrim Frios",
  };
}

export default async function ProdutoPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((prod) => prod.id === parseInt(id));

  if (!product) {
    return (
      <main className="flex min-h-screen flex-col bg-olive-dark">
        <SiteHeader />
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
          <h1 className="font-display text-3xl text-cream">
            Produto não encontrado
          </h1>
          <Link href="/#cardapio" className="text-beige underline">
            Voltar ao cardápio
          </Link>
        </div>
      </main>
    );
  }

  const isQuote = typeof product.price === "string";
  const paragraphs = product.description
    .split("\n")
    .map((p) => p.trim())
    .filter(Boolean);
  const disclaimer = paragraphs.filter((p) => p.startsWith("Foto ilustrativa"));
  const body = paragraphs.filter((p) => !p.startsWith("Foto ilustrativa"));

  type Block = { type: "p"; text: string } | { type: "list"; items: string[] };
  const blocks = body.reduce<Block[]>((acc, line) => {
    if (line.startsWith("•")) {
      const item = line.replace(/^•\s*/, "");
      const last = acc[acc.length - 1];
      if (last?.type === "list") last.items.push(item);
      else acc.push({ type: "list", items: [item] });
    } else {
      acc.push({ type: "p", text: line });
    }
    return acc;
  }, []);

  const idx = products.findIndex((prod) => prod.id === product.id);
  const related = Array.from(
    { length: Math.min(3, products.length - 1) },
    (_, i) => products[(idx + 1 + i) % products.length],
  );

  const message = isQuote
    ? `Olá, gostaria de solicitar um orçamento: ${product.name}`
    : `Olá, gostaria de fazer um pedido do produto: ${product.name}`;

  return (
    <main className="min-h-screen bg-linear-to-b from-olive via-[#2b3519] to-olive-dark">
      <SiteHeader />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
        <Link
          href="/#cardapio"
          className="mb-6 inline-flex items-center gap-2 text-sm text-beige transition hover:text-cream"
        >
          <ArrowLeft size={16} aria-hidden />
          Voltar ao cardápio
        </Link>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="group relative aspect-3/4 w-full animate-fade-up overflow-hidden rounded-3xl shadow-xl shadow-black/30 ring-1 ring-beige/30 lg:sticky lg:top-8 lg:self-start">
            <FotoProduto
              src={product.image}
              alt={product.name}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>

          <div className="rounded-3xl bg-cream p-6 text-olive-dark shadow-xl shadow-black/25 ring-1 ring-beige/30 sm:p-10">

            <h1 className="font-display text-4xl font-semibold leading-tight text-olive sm:text-5xl">
              {product.name}
            </h1>

            <p
              className={
                isQuote
                  ? "mt-3 text-lg font-medium text-gold"
                  : "mt-3 text-3xl font-semibold text-gold"
              }
            >
              {formatPrice(product.price)}
            </p>

            <div className="mt-6 space-y-3 leading-relaxed text-olive-dark/80">
              {blocks.map((block, i) =>
                block.type === "list" ? (
                  <ul key={i} className="space-y-1.5">
                    {block.items.map((item, j) => (
                      <li key={j} className="flex gap-3">
                        <span aria-hidden className="text-gold">
                          •
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p key={i}>{block.text}</p>
                ),
              )}
            </div>

            {disclaimer.length > 0 && (
              <p className="mt-5 text-xs italic text-olive-dark/50">
                {disclaimer.join(" ")}
              </p>
            )}

            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-olive px-6 py-4 font-medium text-cream transition hover:bg-olive-dark"
            >
              <MessageCircle size={18} aria-hidden />
              {isQuote ? "Solicitar orçamento no WhatsApp" : "Pedir no WhatsApp"}
            </a>

            <FormasPagamento />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-24 pt-8">
          <SectionTitle eyebrow="Veja também" title="Outras opções" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

      <SiteFooter />
    </main>
  );
}
