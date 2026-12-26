"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import FragranceCard, {
  type FragranceSummary,
} from "@/components/FragranceCard";
import { type Category, normalizeCategory } from "@/lib/category";

type CategoryFilter = "all" | Category;
type SortOption = "featured" | "name-asc" | "name-desc";

const categoryOptions: Array<{ value: CategoryFilter; label: string }> = [
  { value: "all", label: "Të gjitha" },
  { value: "women", label: "Femra" },
  { value: "men", label: "Meshkuj" },
  { value: "uni", label: "Unisex" },
];

const sortOptions: Array<{ value: SortOption; label: string }> = [
  { value: "featured", label: "Më të rejat" },
  { value: "name-asc", label: "Emri A–Z" },
  { value: "name-desc", label: "Emri Z–A" },
];

const gridClass =
  "grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-3 lg:gap-y-14 xl:grid-cols-4";

export default function FragrancesPage() {
  return (
    <main className="shell min-h-screen pb-24 pt-28 lg:pb-36 lg:pt-40">
      <h1 className="text-6xl sm:text-7xl lg:text-8xl">Parfumet</h1>
      <Suspense fallback={<LoadingGrid />}>
        <Catalogue />
      </Suspense>
    </main>
  );
}

function LoadingGrid() {
  return (
    <div className={gridClass} role="status" aria-label="Duke ngarkuar parfumet">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="aspect-[4/5] animate-pulse bg-petal" />
      ))}
    </div>
  );
}

// Keeps each group's own order but alternates the two bottles, so the full list
// does not open with rows of the same one.
function alternateBottles(items: FragranceSummary[]) {
  const rose = items.filter((i) => normalizeCategory(i.category) === "women");
  const noir = items.filter((i) => normalizeCategory(i.category) !== "women");
  return Array.from({ length: Math.max(rose.length, noir.length) }, (_, i) =>
    [rose[i], noir[i]],
  )
    .flat()
    .filter(Boolean);
}

function Catalogue() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") || "").trim();
  const requested = searchParams.get("category");
  const category: CategoryFilter =
    categoryOptions.find((option) => option.value === requested)?.value ??
    "all";

  const [list, setList] = useState<FragranceSummary[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    fetch(`/api/products${query ? `?q=${encodeURIComponent(query)}` : ""}`, {
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (cancelled) return;
        setList(Array.isArray(data.products) ? data.products : []);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [query]);

  // The filter lives in the address so it can be linked to and shared.
  const selectCategory = (value: CategoryFilter) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") params.delete("category");
    else params.set("category", value);
    const next = params.toString();
    router.replace(next ? `/fragrances?${next}` : "/fragrances", {
      scroll: false,
    });
  };

  const inCategory = (item: FragranceSummary, value: CategoryFilter) =>
    value === "all" || normalizeCategory(item.category) === value;

  let visible = list.filter((item) => inCategory(item, category));
  if (sortBy === "featured") {
    if (category === "all" && !query) visible = alternateBottles(visible);
  } else {
    visible.sort(
      (a, b) =>
        a.name.localeCompare(b.name, "sq") * (sortBy === "name-asc" ? 1 : -1),
    );
  }

  return (
    <>
      {query ? (
        <p className="mt-6 text-lg">
          Rezultatet për “{query}”.{" "}
          <Link href="/fragrances" className="link">
            Hiqe kërkimin
          </Link>
        </p>
      ) : null}

      <div className="mb-10 mt-10 flex flex-col gap-5 lg:mb-14 lg:mt-14 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filtro sipas kategorisë"
          className="hide-scrollbar -mx-5 flex gap-6 overflow-x-auto px-5 sm:mx-0 sm:gap-9 sm:px-0"
        >
          {categoryOptions.map((option) => {
            const isActive = category === option.value;
            const count = list.filter((item) =>
              inCategory(item, option.value),
            ).length;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => selectCategory(option.value)}
                className={`shrink-0 whitespace-nowrap border-b-2 py-2 text-lg focus-visible:outline-offset-0 sm:text-xl ${
                  isActive
                    ? "border-ink"
                    : "border-transparent text-ink-soft hover:text-ink"
                }`}
              >
                {option.label}
                {status === "ready" ? (
                  <span className="ml-1.5 text-sm tabular-nums text-ink-soft">
                    {count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <label className="flex items-center gap-3">
          <span className="text-ink-soft">Rendit</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="border-b border-ink/50 bg-white py-2 pr-1"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {status === "loading" ? (
        <LoadingGrid />
      ) : status === "error" ? (
        <p className="py-16 text-lg">
          Parfumet nuk u ngarkuan. Rifreskoni faqen për të provuar përsëri.
        </p>
      ) : visible.length === 0 ? (
        <p className="py-16 text-lg">
          Nuk u gjet asnjë parfum. Provoni një kategori tjetër ose{" "}
          <Link href="/fragrances" className="link">
            shihni të gjithë koleksionin
          </Link>
          .
        </p>
      ) : (
        <ul className={gridClass}>
          {visible.map((fragrance) => (
            <li key={fragrance.id}>
              <FragranceCard fragrance={fragrance} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
