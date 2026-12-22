import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../data/contato";
import { Ornament } from "./ornament";

export function SiteFooter() {
  return (
    <footer className="border-t border-beige/15 bg-olive-dark">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-12 text-center">
        <Image
          src="/logo.png"
          alt="Alecrim Frios - Tábuas e Cestas"
          width={140}
          height={63}
          className="h-auto w-32"
        />
        <Ornament />
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-cream/70">
          <Link href="/#cardapio" className="transition hover:text-beige">
            Cardápio
          </Link>
          <Link href="/#quem-somos" className="transition hover:text-beige">
            Quem somos
          </Link>
          <a
            href={whatsappLink("Olá, gostaria de falar com a Alecrim Frios!")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-beige transition hover:text-cream"
          >
            <MessageCircle size={16} aria-hidden />
            WhatsApp
          </a>
        </nav>
        <p className="text-xs text-cream/50">
          © {new Date().getFullYear()} Alecrim Frios. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
