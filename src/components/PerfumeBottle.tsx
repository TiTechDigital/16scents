import Image from "next/image";
import { normalizeCategory } from "@/lib/category";

/**
 * Every 16scents perfume uses the same packaging; only the name on the label
 * changes. Two bottles exist: the round one with the rose label (women) and
 * the square one with the black label (men and unisex).
 */
export type BottleVariant = "rose" | "noir";

export const BOTTLES: Record<
  BottleVariant,
  { src: string; w: number; h: number }
> = {
  rose: { src: "/assets/packaging/bottle-rose.webp", w: 814, h: 1118 },
  noir: { src: "/assets/packaging/bottle-noir.webp", w: 627, h: 1190 },
};

export function getBottleVariant(category?: string | null): BottleVariant {
  return normalizeCategory(category) === "women" ? "rose" : "noir";
}

// Splits a name in two at the space closest to its middle.
function splitName(name: string): string[] {
  const words = name.trim().split(/\s+/);
  if (words.length < 2) return words;
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(
      words.slice(0, i).join(" ").length - words.slice(i).join(" ").length,
    );
    if (diff < bestDiff) {
      best = i;
      bestDiff = diff;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

// Largest size (in % of bottle width) at which the text fits the label.
const fit = (text: string, emPerChar: number, width: number, max: number) =>
  Math.min(max, width / (Math.max(text.length, 1) * emPerChar));

function LabelName({ name, variant }: { name: string; variant: BottleVariant }) {
  if (variant === "rose") {
    // As printed: first part in script, the rest in flared capitals.
    const [script, caps] = splitName(name);
    return (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[63.5%] top-[76.4%] flex w-[40%] -translate-x-1/2 -translate-y-1/2 flex-col items-center whitespace-nowrap text-center text-[#fbf3f1]"
      >
        <span
          className="font-label-script leading-[0.8]"
          style={{ fontSize: `${fit(script, 0.36, 37, caps ? 17 : 20)}cqw` }}
        >
          {script}
        </span>
        {caps ? (
          <span
            className="font-label-caps uppercase leading-none"
            style={{ fontSize: `${fit(caps, 0.63, 35, 8.4)}cqw` }}
          >
            {caps}
          </span>
        ) : null}
      </span>
    );
  }

  const lines = name.trim().length > 10 ? splitName(name) : [name.trim()];
  const size = Math.min(
    ...lines.map((line) => fit(line, 0.74, 45, 7.6)),
  );
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-[50.3%] top-[71.2%] w-[50%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center font-label-serif uppercase leading-[1.35] tracking-[0.03em] text-[#d9d3d4]"
      style={{ fontSize: `${size}cqw` }}
    >
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </span>
  );
}

interface PerfumeBottleProps {
  name: string;
  category?: string | null;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export default function PerfumeBottle({
  name,
  category,
  className = "",
  priority = false,
  sizes = "(max-width: 640px) 40vw, 20vw",
}: PerfumeBottleProps) {
  const variant = getBottleVariant(category);
  const bottle = BOTTLES[variant];

  return (
    <div
      className={`relative ${className}`}
      style={{
        aspectRatio: `${bottle.w} / ${bottle.h}`,
        containerType: "inline-size",
      }}
    >
      <Image
        src={bottle.src}
        alt={`Shishja e parfumit 16 Scents ${name}`}
        width={bottle.w}
        height={bottle.h}
        priority={priority}
        sizes={sizes}
        quality={90}
        className="h-full w-full object-contain"
      />
      <LabelName name={name} variant={variant} />
    </div>
  );
}
