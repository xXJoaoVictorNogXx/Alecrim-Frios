import Image from "next/image";
import { MessageCircle, ChevronDown } from "lucide-react";
import { products } from "./data/produtos";
import { whatsappLink } from "./data/contato";
import { Catalogo } from "./components/catalogo";
import { SectionTitle } from "./components/section-title";
import { Ornament } from "./components/ornament";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";

export default function Home() {
  // Fotos do topo: usa os 3 primeiros produtos, então acompanha o que você cadastrar.
  const [a, b, c] = products;
  const destaques = [b, a, c].filter(Boolean);

  return (
    <>
      <SiteHeader />

      <main className="bg-linear-to-b from-olive via-[#2b3519] to-olive-dark">
        {/* Hero */}
        <section className="relative overflow-hidden px-4 pb-20 pt-14 text-center sm:pb-28 sm:pt-20">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-[44rem] -translate-x-1/2 rounded-full bg-beige/10 blur-3xl"
          />
          <div className="relative mx-auto max-w-3xl">
            <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.3em] text-beige motion-reduce:animate-none">
              Tábuas e cestas artesanais
            </p>
            <h1 className="mt-5 animate-fade-up font-display text-5xl font-semibold leading-[1.05] text-cream [animation-delay:100ms] motion-reduce:animate-none sm:text-7xl">
              Momentos que merecem ser compartilhados
            </h1>
            <p className="mx-auto mt-6 max-w-xl animate-fade-up text-base text-cream/75 [animation-delay:200ms] motion-reduce:animate-none sm:text-lg">
              Montadas à mão, com ingredientes selecionados e muito carinho.
            </p>

            <div className="mt-9 flex animate-fade-up flex-col justify-center gap-3 [animation-delay:300ms] motion-reduce:animate-none sm:flex-row">
              <a
                href="#cardapio"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-beige px-8 py-3.5 text-sm font-semibold text-olive-dark transition hover:bg-cream"
              >
                Ver cardápio
                <ChevronDown size={16} aria-hidden />
              </a>
              <a
                href={whatsappLink("Olá, gostaria de fazer um pedido!")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-beige/50 px-8 py-3.5 text-sm font-semibold text-beige transition hover:bg-beige/10"
              >
                <MessageCircle size={16} aria-hidden />
                Falar no WhatsApp
              </a>
            </div>
          </div>

          {destaques.length > 0 && (
            <div className="relative mx-auto mt-16 grid max-w-3xl animate-fade-up grid-cols-3 items-end gap-3 [animation-delay:450ms] motion-reduce:animate-none sm:gap-6">
              {destaques.map((p, i) => {
                const centro = destaques.length === 3 && i === 1;
                return (
                  <div
                    key={p.id}
                    className={`relative overflow-hidden rounded-t-full ring-1 ring-beige/40 shadow-2xl shadow-black/40 ${
                      centro ? "aspect-[3/4.5]" : "aspect-3/4"
                    }`}
                  >
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(min-width: 768px) 240px, 30vw"
                      className="object-cover"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Cardápio */}
        <section
          id="cardapio"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-24 sm:pb-32"
        >
          <SectionTitle eyebrow="Escolha a sua" title="Nosso cardápio" />
          <Catalogo products={products} />
        </section>

        {/* Quem somos */}
        <section
          id="quem-somos"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-24 sm:pb-32"
        >
          <SectionTitle eyebrow="Nossa história" title="Quem somos" />

          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
            <div className="relative mx-auto w-full max-w-md">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border border-beige/50"
              />
              <div className="relative aspect-4/5 overflow-hidden rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-beige/30">
                <Image
                  src="/quem somos.jpg"
                  alt="Tábua montada pela Conceição, da Alecrim Frios"
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="text-center md:text-left">
              <h3 className="font-display text-3xl font-semibold leading-tight text-cream sm:text-4xl">
                Aqui, cada detalhe importa
              </h3>
              <Ornament className="mt-5 md:justify-start md:[&>span:first-child]:hidden" />
              <p className="mt-6 text-lg leading-relaxed text-cream/80">
                Por trás de cada tábua montada, existe o carinho e a dedicação
                da Conceição, que seleciona pessoalmente os melhores
                ingredientes para tornar o seu momento especial.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-cream/80">
                Mais do que frios, servimos experiências para você compartilhar
                com quem ama.
              </p>
              <a
                href="#cardapio"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-beige/50 px-7 py-3 text-sm font-semibold text-beige transition hover:bg-beige/10"
              >
                Conheça o cardápio
              </a>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
