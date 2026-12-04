import {
  StarIcon as StarOutlineIcon,
} from "@heroicons/react/24/outline";
import { StarIcon as StarSolidIcon } from "@heroicons/react/24/solid";

export type ScentProfileData = {
  family?: string;
  concentration?: string;
  year?: number;
  perfumer?: string;
  rating?: number;
  longevity?: number;
  sillage?: number;
  projection?: number;
  seasons?: string[];
  occasions?: string[];
  composition?: string;
};

const LONGESTANCY_HOURS: Record<number, string> = {
  1: "2–3 orë",
  2: "4–5 orë",
  3: "6–7 orë",
  4: "8–10 orë",
  5: "12+ orë",
};

const PERFORMANCE_LABELS: Record<number, string> = {
  1: "Intime",
  2: "E butë",
  3: "Mesatare",
  4: "E fortë",
  5: "E jashtëzakonshme",
};

const LEVEL_COLORS: Record<number, string> = {
  1: "bg-emerald-500",
  2: "bg-emerald-500",
  3: "bg-amber-500",
  4: "bg-orange-500",
  5: "bg-red-500",
};

const LEVEL_TEXT: Record<number, string> = {
  1: "Intime",
  2: "E butë",
  3: "Mesatare",
  4: "Mesatare e lartë",
  5: "E fuqishme",
};

function StrengthBar({ value }: { value: number }) {
  const score = Math.max(0, Math.min(5, Math.round(value || 0)));
  const pct = score > 0 ? Math.max(12, (score / 5) * 100) : 0;
  const color = LEVEL_COLORS[score] ?? "bg-gray-300";

  return (
    <div className="w-full" aria-label={`Fuqia ${score} nga 5`}>
      <div className="h-2.5 w-full rounded-full bg-gray-100 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function Stars({ rating, sizeClass = "h-4 w-4" }: { rating: number; sizeClass?: string }) {
  const rounded = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div
      className="inline-flex items-center gap-1 leading-none shrink-0"
      aria-label={`Vlerësimi ${rounded} nga 5`}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const starValue = index + 1;
        const ActiveStar =
          rounded >= starValue ? StarSolidIcon : StarOutlineIcon;
        return (
          <ActiveStar
            key={starValue}
            className={`block align-middle ${sizeClass} ${
              rounded >= starValue ? "text-amber-500" : "text-gray-300"
            }`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

export default function ScentProfile({
  profile,
  topNotes = [],
  heartNotes = [],
  baseNotes = [],
}: {
  profile: ScentProfileData | null | undefined;
  topNotes?: string[];
  heartNotes?: string[];
  baseNotes?: string[];
}) {
  if (!profile) return null;

  const seasons = profile.seasons && profile.seasons.length > 0
    ? profile.seasons
    : ["Gjithë vitin"];
  const occasions =
    profile.occasions && profile.occasions.length > 0
      ? profile.occasions
      : ["Përditshëm"];

  const metrics = [
    {
      key: "Qëndrueshmëria",
      score: profile.longevity ?? 0,
      value: LONGESTANCY_HOURS[profile.longevity ?? 0] ?? "Nuk është specifikuar",
      hint: profile.longevity
        ? `Zgjat rreth ${LONGESTANCY_HOURS[profile.longevity] ?? ""}`
        : undefined,
    },
    {
      key: "Gjurma",
      score: profile.sillage ?? 0,
      value: PERFORMANCE_LABELS[profile.sillage ?? 0] ?? "Nuk është specifikuar",
    },
    {
      key: "Projeksioni",
      score: profile.projection ?? 0,
      value: PERFORMANCE_LABELS[profile.projection ?? 0] ?? "Nuk është specifikuar",
    },
  ];

  const layers = [
    { label: "Notat e sipërme", notes: topNotes },
    { label: "Notat e zemrës", notes: heartNotes },
    { label: "Notat bazë", notes: baseNotes },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50/60 p-6">
      {/* PROFILE SUMMARY */}
      <div>
        <h2 className="text-sm tracking-[0.2em] uppercase mb-4 font-medium text-gray-900">
          Profili aromatik
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          {profile.family ? (
            <span className="inline-flex items-center rounded-full bg-white border border-gray-200 px-3 py-1 text-xs uppercase tracking-[0.15em] text-gray-700 font-medium">
              {profile.family}
            </span>
          ) : null}
          {profile.concentration ? (
            <span className="inline-flex items-center rounded-full bg-white border border-gray-200 px-3 py-1 text-xs uppercase tracking-[0.15em] text-gray-700 font-medium">
              {profile.concentration}
            </span>
          ) : null}
          {typeof profile.year === "number" ? (
            <span className="inline-flex items-center rounded-full bg-white border border-gray-200 px-3 py-1 text-xs uppercase tracking-[0.15em] text-gray-700 font-medium">
              {profile.year}
            </span>
          ) : null}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          {typeof profile.perfumer === "string" && profile.perfumer.trim() ? (
            <p className="text-sm text-gray-600 font-light">
              Parfumer: <span className="text-gray-900">{profile.perfumer}</span>
            </p>
          ) : null}
          {typeof profile.rating === "number" && profile.rating > 0 ? (
            <div className="inline-flex items-center gap-2">
              <Stars rating={profile.rating} />
              <p className="text-sm text-gray-600 font-light">
                {profile.rating.toFixed(1)} / 5
              </p>
            </div>
          ) : null}
        </div>
      </div>

      {/* NOTE PYRAMID */}
      <div className="mt-8">
        <h3 className="text-sm tracking-[0.2em] uppercase mb-4 font-medium text-gray-900">
          Notat aromatike
        </h3>
        <div className="space-y-3">
          {layers.map((layer) => (
            <div
              key={layer.label}
              className="rounded-xl border border-gray-200 bg-white p-4"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-3">
                {layer.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {layer.notes.length > 0 ? (
                  layer.notes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full bg-gray-50 border border-gray-200 px-3 py-1 text-sm text-gray-800 font-light"
                    >
                      {note}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 font-light">Nuk është specifikuar</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PERFORMANCE */}
      <div className="mt-8">
        <h3 className="text-sm tracking-[0.2em] uppercase mb-4 font-medium text-gray-900">
          Fuqia dhe performanca
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {metrics.map((metric) => (
            <div
              key={metric.key}
              className="rounded-xl border border-gray-200 bg-white p-4 text-center"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-3">
                {metric.key}
              </p>
              <StrengthBar value={metric.score} />
              <p className="mt-3 text-sm text-gray-800 font-medium">
                {metric.value}
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-gray-400">
                Niveli: {LEVEL_TEXT[metric.score] ?? "Nuk është specifikuar"}
              </p>
              {metric.hint ? (
                <p className="mt-1 text-xs text-gray-500 font-light">
                  {metric.hint}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      {/* WEAR */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-3">
            Stina më e mirë
          </p>
          <div className="flex flex-wrap gap-2">
            {seasons.map((season) => (
              <span
                key={season}
                className="rounded-full bg-gray-50 border border-gray-200 px-3 py-1 text-xs text-gray-700 font-medium"
              >
                {season}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-3">
            Rastet
          </p>
          <div className="flex flex-wrap gap-2">
            {occasions.map((occasion) => (
              <span
                key={occasion}
                className="rounded-full bg-gray-50 border border-gray-200 px-3 py-1 text-xs text-gray-700 font-medium"
              >
                {occasion}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* COMPOSITION */}
      {profile.composition ? (
        <div className="mt-8">
          <h3 className="text-sm tracking-[0.2em] uppercase mb-3 font-medium text-gray-900">
            Kompozimi
          </h3>
          <p className="text-sm md:text-base text-gray-700 font-light leading-relaxed">
            {profile.composition}
          </p>
        </div>
      ) : null}
    </div>
  );
}
