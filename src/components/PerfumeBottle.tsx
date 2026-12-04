import Image from "next/image";

/**
 * Every 16scents perfume uses the same packaging; only the name on the label
 * changes. Two label designs exist: the pink "Libre" bottle (women) and the
 * black "Gentleman" bottle (men and unisex).
 */
type Variant = "women" | "men";

const BOTTLES: Record<
  Variant,
  {
    src: string;
    w: number;
    h: number;
    cx: number; // label text centre, as a fraction of the image
    cy: number;
    maxWidth: number; // label text width budget, in % of the image width
    maxFont: number; // largest font size, in % of the image width
    charWidth: number; // average glyph width, in em
  }
> = {
  women: {
    src: "/assets/packaging/bottle-women.webp",
    w: 1788,
    h: 2500,
    cx: 0.6163,
    cy: 0.792,
    maxWidth: 33,
    maxFont: 11,
    charWidth: 0.5,
  },
  men: {
    src: "/assets/packaging/bottle-men.webp",
    w: 980,
    h: 1756,
    cx: 0.5143,
    cy: 0.7267,
    maxWidth: 50,
    maxFont: 7,
    charWidth: 0.78,
  },
};

export function getBottleVariant(category?: string | null): Variant {
  const value = (category || "").toLowerCase();
  if (/women|woman|female|lady|femra|for her/.test(value)) return "women";
  return "men";
}

// Splits long names over two lines at the space closest to the middle.
function splitName(name: string): string[] {
  const clean = name.trim();
  if (clean.length <= 11 || !clean.includes(" ")) return [clean];
  const mid = clean.length / 2;
  let best = -1;
  for (let i = 0; i < clean.length; i++) {
    if (clean[i] === " " && (best === -1 || Math.abs(i - mid) < Math.abs(best - mid))) {
      best = i;
    }
  }
  return [clean.slice(0, best), clean.slice(best + 1)];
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
  sizes = "(max-width: 640px) 70vw, 30vw",
}: PerfumeBottleProps) {
  const variant = getBottleVariant(category);
  const b = BOTTLES[variant];
  const lines = splitName(name);
  const longest = Math.max(...lines.map((l) => l.length), 1);
  const font = Math.min(b.maxFont, b.maxWidth / (longest * b.charWidth));

  return (
    <div
      className={`relative ${className}`}
      style={{
        aspectRatio: `${b.w} / ${b.h}`,
        containerType: "inline-size",
      }}
    >
      <Image
        src={b.src}
        alt={`Shishja e parfumit 16 Scents ${name}`}
        width={b.w}
        height={b.h}
        priority={priority}
        sizes={sizes}
        className="h-full w-full object-contain"
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute text-center leading-[1.15] ${
          variant === "women"
            ? "font-serif italic text-white drop-shadow-sm"
            : "font-serif uppercase tracking-[0.08em] text-[#e6d9cc]"
        }`}
        style={{
          left: `${b.cx * 100}%`,
          top: `${b.cy * 100}%`,
          width: `${b.maxWidth + 6}%`,
          transform: "translate(-50%, -50%)",
          fontSize: `${font}cqw`,
        }}
      >
        {lines.map((line, i) => (
          <span key={i} className="block whitespace-nowrap">
            {line}
          </span>
        ))}
      </span>
    </div>
  );
}
