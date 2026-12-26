import LabelWave from "./LabelWave";
import PerfumeBottle, { BOTTLES, getBottleVariant } from "./PerfumeBottle";

interface BottleStageProps {
  name: string;
  category?: string | null;
  className?: string;
  /** Corner radius class. */
  rounded?: string;
  /** Show the label colour all the time, or only when the tile is pointed at. */
  wave?: "always" | "hover";
  /** Fill more of the panel; for small tiles. */
  large?: boolean;
  priority?: boolean;
  sizes?: string;
}

/** A bottle standing against its own two colours. */
export default function BottleStage({
  name,
  category,
  className = "",
  rounded = "rounded-3xl",
  wave = "always",
  large = false,
  priority,
  sizes,
}: BottleStageProps) {
  const variant = getBottleVariant(category);
  const { w, h } = BOTTLES[variant];
  const rose = variant === "rose";
  const height = large
    ? rose
      ? "h-[74%]"
      : "h-[84%]"
    : rose
      ? "h-[66%]"
      : "h-[77%]";

  return (
    <div
      className={`relative isolate overflow-hidden ${rounded} ${rose ? "bg-petal" : "bg-straw"} ${className}`}
    >
      <div
        className={`absolute ${large ? "bottom-[8%]" : "bottom-[9%]"} left-1/2 -translate-x-1/2 ${height}`}
        style={{ aspectRatio: `${w} / ${h}` }}
      >
        <LabelWave
          className={`${rose ? "text-rose" : "text-ink"} ${wave === "hover" ? "wave-on-hover" : ""}`}
        />
        <BottleShadow />
        <PerfumeBottle
          name={name}
          category={category}
          priority={priority}
          sizes={sizes}
          className="w-full"
        />
      </div>
    </div>
  );
}

export function BottleShadow() {
  return (
    <div
      aria-hidden="true"
      className="absolute -bottom-[3%] left-[2%] h-[7%] w-[96%] bg-[radial-gradient(closest-side,rgba(33,22,27,0.5),rgba(33,22,27,0.18)_55%,transparent)]"
    />
  );
}
