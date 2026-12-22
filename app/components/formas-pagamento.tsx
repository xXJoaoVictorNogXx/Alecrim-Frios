import { CreditCard } from "lucide-react";
import { PixIcon } from "./icons/pix";

export function FormasPagamento() {
  return (
    <div className="mt-8 border-t border-olive/15 pt-5">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-olive/70">
        Formas de pagamento
      </h3>

      <ul className="flex flex-wrap gap-3">
        <li className="inline-flex items-center gap-2 rounded-full bg-olive/10 px-4 py-2 text-sm font-medium text-olive">
          <PixIcon size={18} />
          Pix
        </li>
        <li className="inline-flex items-center gap-2 rounded-full bg-olive/10 px-4 py-2 text-sm font-medium text-olive">
          <CreditCard size={18} aria-hidden />
          Crédito via link
        </li>
      </ul>
    </div>
  );
}
