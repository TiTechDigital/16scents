import Link from "next/link";
import BottleStage from "./BottleStage";

export type FragranceSummary = {
  id: string;
  name: string;
  tagline?: string;
  category?: string;
  scentProfile?: { family?: string; concentration?: string } | null;
};

export default function FragranceCard({
  fragrance,
  sizes = "(max-width: 640px) 34vw, (max-width: 1024px) 22vw, 16vw",
}: {
  fragrance: FragranceSummary;
  sizes?: string;
}) {
  return (
    <Link href={`/product/${fragrance.id}`} className="tile block">
      <BottleStage
        name={fragrance.name}
        category={fragrance.category}
        wave="hover"
        large
        sizes={sizes}
        className="aspect-[4/5]"
      />
      <h3 className="mt-4 text-xl sm:text-2xl">{fragrance.name}</h3>
      <p className="mt-1 text-sm leading-snug text-ink-soft sm:text-base sm:leading-snug">
        {fragrance.tagline || fragrance.scentProfile?.family}
      </p>
    </Link>
  );
}
