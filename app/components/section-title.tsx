import { Ornament } from "./ornament";

export function SectionTitle({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-12 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-beige">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-4xl font-semibold text-cream sm:text-5xl">
        {title}
      </h2>
      <Ornament className="mt-5" />
    </div>
  );
}
