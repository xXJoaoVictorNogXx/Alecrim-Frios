import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../data/contato";

export function WhatsappFab() {
  return (
    <a
      href={whatsappLink("Olá, gostaria de fazer um pedido!")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/40 transition hover:scale-110"
    >
      <span
        aria-hidden
        className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s] motion-reduce:hidden"
      />
      <MessageCircle size={26} className="relative" aria-hidden />
    </a>
  );
}
