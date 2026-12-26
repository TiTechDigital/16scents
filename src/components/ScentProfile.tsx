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

const LONGEVITY_HOURS: Record<number, string> = {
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

function Meter({
  label,
  score = 0,
  value,
}: {
  label: string;
  score?: number;
  value: string;
}) {
  const level = Math.max(0, Math.min(5, Math.round(score)));
  return (
    <div className="flex flex-col">
      <dt className="text-ink-soft">{label}</dt>
      <dd className="flex flex-1 flex-col">
        <span className="block pb-3 display text-2xl leading-tight sm:text-xl xl:text-2xl xl:leading-tight">
          {value}
        </span>
        <span aria-hidden="true" className="mt-auto flex gap-1">
          {[1, 2, 3, 4, 5].map((step) => (
            <span
              key={step}
              className={`h-1.5 flex-1 ${step <= level ? "bg-rose" : "bg-ink/10"}`}
            />
          ))}
        </span>
      </dd>
    </div>
  );
}

export default function ScentProfile({
  profile,
  topNotes = [],
  heartNotes = [],
  baseNotes = [],
}: {
  profile?: ScentProfileData | null;
  topNotes?: string[];
  heartNotes?: string[];
  baseNotes?: string[];
}) {
  // In the order you smell them.
  const layers = [
    { label: "Në fillim", notes: topNotes },
    { label: "Në zemër", notes: heartNotes },
    { label: "Në fund", notes: baseNotes },
  ].filter((layer) => layer.notes.length > 0);

  const facts = [
    { label: "Familja", value: profile?.family },
    { label: "Krijuar nga", value: profile?.perfumer?.trim() },
    { label: "Viti", value: profile?.year ? String(profile.year) : undefined },
    { label: "Stina", value: profile?.seasons?.join(", ") },
    { label: "Rastet", value: profile?.occasions?.join(", ") },
  ].filter((fact) => fact.value);

  const hasPerformance =
    profile?.longevity || profile?.sillage || profile?.projection;

  return (
    <div className="space-y-14">
      <section>
        <h2 className="text-3xl">Notat</h2>
        {layers.length > 0 ? (
          <dl className="mt-5 space-y-5">
            {layers.map((layer) => (
              <div
                key={layer.label}
                className="grid gap-x-6 sm:grid-cols-[7rem_1fr] sm:items-baseline"
              >
                <dt className="text-ink-soft">{layer.label}</dt>
                <dd className="display text-2xl leading-snug">
                  {layer.notes.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-4 text-ink-soft">
            Notat e këtij parfumi do të shtohen së shpejti.
          </p>
        )}
      </section>

      {hasPerformance ? (
        <section>
          <h2 className="text-3xl">Sa zgjat dhe sa ndihet</h2>
          <dl className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-3">
            <Meter
              label="Qëndrueshmëria"
              score={profile?.longevity}
              value={LONGEVITY_HOURS[profile?.longevity ?? 0] ?? "–"}
            />
            <Meter
              label="Gjurma"
              score={profile?.sillage}
              value={PERFORMANCE_LABELS[profile?.sillage ?? 0] ?? "–"}
            />
            <Meter
              label="Përhapja"
              score={profile?.projection}
              value={PERFORMANCE_LABELS[profile?.projection ?? 0] ?? "–"}
            />
          </dl>
        </section>
      ) : null}

      {profile?.composition || facts.length > 0 ? (
        <section>
          <h2 className="text-3xl">Kompozimi</h2>
          {profile?.composition ? (
            <p className="mt-4 max-w-[62ch]">{profile.composition}</p>
          ) : null}
          {facts.length > 0 ? (
            <dl className="mt-6 space-y-2">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[7rem_1fr] gap-x-6"
                >
                  <dt className="text-ink-soft">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
