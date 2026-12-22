import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../data/contato";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-beige/15 bg-olive-dark/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" aria-label="Alecrim Frios - página inicial">
          <Image
            src="/logo.png"
            alt="Alecrim Frios - Tábuas e Cestas"
            width={120}
            height={54}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <nav className="flex items-center gap-1 text-sm sm:gap-3">
          <Link
            href="/#cardapio"
            className="rounded-full px-3 py-2 text-cream/80 transition hover:text-beige"
          >
            Cardápio
          </Link>
          <Link
            href="/#quem-somos"
            className="hidden rounded-full px-3 py-2 text-cream/80 transition hover:text-beige sm:block"
          >
            Quem somos
          </Link>
          <a
            href={whatsappLink("Olá, gostaria de fazer um pedido!")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-beige px-4 py-2 font-semibold text-olive-dark transition hover:bg-cream"
          >
            <MessageCircle size={16} aria-hidden />
            Pedir
          </a>
        </nav>
      </div>
    </header>
  );
}
