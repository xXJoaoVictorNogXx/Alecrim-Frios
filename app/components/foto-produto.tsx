import Image from "next/image";

// Mostra a foto inteira (sem cortar), qualquer que seja a proporção dela.
// As sobras ao redor são preenchidas com a própria foto desfocada.
// O elemento pai precisa ser `relative` e ter `overflow-hidden`.
export function FotoProduto({
  src,
  alt,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <>
      <Image
        src={src}
        alt=""
        aria-hidden
        fill
        sizes="25vw"
        className="scale-125 object-cover blur-2xl brightness-75"
      />
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-contain transition duration-700 group-hover:scale-[1.03]"
      />
    </>
  );
}
