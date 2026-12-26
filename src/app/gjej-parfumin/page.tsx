"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import BottleStage from "@/components/BottleStage";
import type { FragranceSummary } from "@/components/FragranceCard";
import { normalizeCategory } from "@/lib/category";
import {
  type Candidate,
  findPerfumes,
  matchingNotes,
  occasionOptions,
  scentOptions,
  whoOptions,
} from "@/lib/finder";
import { whatsappLink } from "@/lib/whatsapp";

type Product = FragranceSummary & {
  topNotes?: string[];
  heartNotes?: string[];
  baseNotes?: string[];
  scentProfile?: { family?: string; occasions?: string[] } | null;
};

type Match = Candidate & { id: string; name: string; tagline?: string };

const PAGE_SIZE = 3;

export default function FinderPage() {
  return (
    <main className="shell min-h-screen pb-24 pt-28 lg:pb-36 lg:pt-40">
      <h1 className="text-6xl sm:text-7xl lg:text-8xl">Gjej parfumin</h1>
      <p className="mt-5 max-w-[44ch] text-lg">
        Zgjidhni si e doni dhe ne ju tregojmë parfumet që ju përshtaten.
      </p>
      <Suspense fallback={null}>
        <Finder />
      </Suspense>
    </main>
  );
}

function Finder() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Match[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [shown, setShown] = useState(PAGE_SIZE);

  // The answers live in the address, so they survive a visit to a perfume.
  const who = whoOptions.find((o) => o.value === searchParams.get("kush"));
  const scent = scentOptions.find((o) => o.value === searchParams.get("aroma"));
  const occasion = occasionOptions.find(
    (o) => o.value === searchParams.get("kur"),
  );

  useEffect(() => {
    let cancelled = false;
    fetch("/api/products", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (cancelled) return;
        const list: Product[] = Array.isArray(data.products)
          ? data.products
          : [];
        setProducts(
          list.map((item) => ({
            id: item.id,
            name: item.name,
            tagline: item.tagline,
            category: normalizeCategory(item.category),
            notes: [
              ...(item.topNotes ?? []),
              ...(item.heartNotes ?? []),
              ...(item.baseNotes ?? []),
            ],
            family: item.scentProfile?.family ?? "",
            occasions: item.scentProfile?.occasions ?? [],
          })),
        );
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const answer = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null || params.get(key) === value) params.delete(key);
    else params.set(key, value);
    const next = params.toString();
    setShown(PAGE_SIZE);
    router.replace(`/gjej-parfumin${next ? `?${next}` : ""}`, {
      scroll: false,
    });
  };

  const answered = Boolean(who || scent || occasion);
  const matches =
    products && answered
      ? findPerfumes(products, {
          who: who?.value,
          scent: scent?.value,
          occasion: occasion?.value,
        })
      : [];

  const wishes = [who, scent, occasion]
    .filter((option) => option !== undefined)
    .map((option) => option.label.toLowerCase())
    .join(", ");

  return (
    <>
      <div className="mt-12 space-y-9 lg:mt-20 lg:space-y-12">
        <Question
          title="Për kë është?"
          options={whoOptions}
          value={who?.value}
          onAnswer={(value) => answer("kush", value)}
        />
        <Question
          title="Çfarë arome?"
          options={scentOptions}
          value={scent?.value}
          onAnswer={(value) => answer("aroma", value)}
        />
        <Question
          title="Për kur?"
          options={occasionOptions}
          value={occasion?.value}
          onAnswer={(value) => answer("kur", value)}
        />
      </div>

      <section className="mt-16 lg:mt-24" aria-label="Parfumet e gjetura">
        <div aria-live="polite">
          {failed ? (
            <p className="text-lg">
              Parfumet nuk u ngarkuan. Rifreskoni faqen dhe provoni përsëri.
            </p>
          ) : !answered ? (
            <p className="text-lg text-ink-soft">
              Zgjidhni të paktën një përgjigje dhe parfumet shfaqen këtu.
            </p>
          ) : products === null ? (
            <p className="text-lg text-ink-soft">Po kërkojmë…</p>
          ) : matches.length === 0 ? (
            <p className="text-lg">
              Asnjë parfum nuk i plotëson të gjitha bashkë.
            </p>
          ) : (
            <h2 className="text-3xl lg:text-5xl">
              {matches.length === 1
                ? "Një parfum ju përshtatet"
                : `${matches.length} parfume ju përshtaten`}
            </h2>
          )}
        </div>

        {products && answered && matches.length === 0 ? (
          <button
            type="button"
            onClick={() =>
              answer(occasion ? "kur" : scent ? "aroma" : "kush", null)
            }
            className="action mt-3"
          >
            {occasion ? "Provo pa rastin" : "Hiq një përgjigje"}
          </button>
        ) : null}

        {matches.length > 0 ? (
          <>
            <ul className="mt-8 grid gap-x-5 gap-y-4 md:grid-cols-3 md:gap-y-14 lg:mt-12">
              {matches.slice(0, shown).map((item) => {
                const notes = matchingNotes(item.notes, scent?.value);
                return (
                  <li key={item.id}>
                    <Link
                      href={`/product/${item.id}`}
                      className="tile grid grid-cols-[2fr_3fr] items-center gap-5 md:block"
                    >
                      <BottleStage
                        name={item.name}
                        category={item.category}
                        large
                        sizes="(max-width: 768px) 32vw, 24vw"
                        className="aspect-[4/5]"
                      />
                      <div className="md:mt-5">
                        <h3 className="text-2xl lg:text-3xl">{item.name}</h3>
                        <p className="mt-1.5 leading-snug text-ink-soft">
                          {item.tagline}
                        </p>
                        {notes.length > 0 ? (
                          <p className="mt-3 leading-snug">
                            Ka {joinNotes(notes.slice(0, 3))}
                          </p>
                        ) : null}
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:gap-12 lg:mt-14">
              {matches.length > shown ? (
                <button
                  type="button"
                  onClick={() => setShown((count) => count + PAGE_SIZE)}
                  className="action"
                >
                  Shiko më shumë
                </button>
              ) : null}
              <a
                href={whatsappLink(
                  `Përshëndetje! Po kërkoj një parfum: ${wishes}. Çfarë më sugjeroni?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="action"
              >
                Pyet në WhatsApp
              </a>
            </div>
          </>
        ) : null}
      </section>
    </>
  );
}

function joinNotes(notes: string[]) {
  const names = notes.map((note) => note.toLowerCase());
  const last = names.pop();
  return names.length ? `${names.join(", ")} dhe ${last}` : last;
}

function Question<T extends string>({
  title,
  options,
  value,
  onAnswer,
}: {
  title: string;
  options: Array<{ value: T; label: string }>;
  value?: T;
  onAnswer: (value: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={title}
      className="grid gap-x-8 gap-y-1 lg:grid-cols-[12rem_1fr] lg:items-baseline"
    >
      <h2 className="font-sans text-lg font-normal tracking-normal text-ink-soft">
        {title}
      </h2>
      <div className="flex flex-wrap gap-x-7 gap-y-1 lg:gap-x-10">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onAnswer(option.value)}
              className={`display py-1.5 text-3xl leading-tight decoration-2 underline-offset-[0.2em] transition-colors duration-200 lg:text-5xl lg:leading-tight ${
                selected
                  ? "text-rose-deep underline"
                  : value
                    ? "text-ink/55 hover:text-ink"
                    : "text-ink hover:text-rose-deep"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
