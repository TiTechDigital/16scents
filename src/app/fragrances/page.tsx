"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import PerfumeBottle from "@/components/PerfumeBottle";

function useDebounce(value: string, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

type FragranceItem = {
  id: string;
  name: string;
  tagline: string;
  image?: string;
  category?: string;
  showOnWebsite?: boolean;
  scentProfile?: {
    family?: string;
    concentration?: string;
  } | null;
};

type CategoryFilter = "all" | "men" | "women" | "uni";
type SortOption = "featured" | "name-asc" | "name-desc";

const categoryOptions: Array<{ value: CategoryFilter; label: string }> = [
  { value: "all", label: "Të gjitha" },
  { value: "men", label: "Meshkuj" },
  { value: "women", label: "Femra" },
  { value: "uni", label: "Unisex" },
];

const sortOptions: Array<{ value: SortOption; label: string }> = [
  { value: "featured", label: "Më të rejat" },
  { value: "name-asc", label: "Emri A–Z" },
  { value: "name-desc", label: "Emri Z–A" },
];

function normalizeCategory(value?: string): CategoryFilter | null {
  const category = (value || "").toLowerCase().trim();

  if (!category) return null;
  if (
    category.includes("uni") ||
    category.includes("unisex") ||
    category.includes("both")
  ) {
    return "uni";
  }
  if (
    category.includes("women") ||
    category.includes("woman") ||
    category.includes("female") ||
    category.includes("lady") ||
    category.includes("for her") ||
    category.includes(" her ")
  ) {
    return "women";
  }
  if (
    category.includes("men") ||
    category.includes("male") ||
    category.includes("man") ||
    category.includes("for him") ||
    category.includes(" him ")
  ) {
    return "men";
  }

  return null;
}

export default function FragrancesPage() {
  return (
    <Suspense fallback={<FragrancesLoading />}>
      <FragrancesContent />
    </Suspense>
  );
}

function FragrancesLoading() {
  return (
    <main className="min-h-screen w-full bg-[#fafafa] overflow-visible">
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 text-center px-6 border-b border-gray-100 overflow-hidden">
        <div className="relative z-10">
          <span className="inline-block text-[10px] md:text-xs tracking-[0.35em] uppercase text-gray-400 font-medium animate-pulse">
            Koleksioni
          </span>
          <h1 className="mt-4 md:mt-6 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-light tracking-tight text-gray-900 animate-pulse">
            Parfumet
          </h1>
        </div>
      </section>
    </main>
  );
}

function FragrancesContent() {
  const searchParams = useSearchParams();
  const [list, setList] = useState<FragranceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const searchQuery = searchParams.get("q") || "";
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const filteredList = list.filter((item) => {
    if (selectedCategory === "all") return true;

    const categorySource = [item.category, item.tagline, item.name]
      .filter(Boolean)
      .join(" ");

    return normalizeCategory(categorySource) === selectedCategory;
  });

  const visibleCategoryOptions = categoryOptions.filter(
    (option) =>
      option.value === "all" ||
      list.some(
        (item) =>
          normalizeCategory(
            [item.category, item.tagline, item.name].filter(Boolean).join(" "),
          ) === option.value,
      ),
  );

  const sortedList = [...filteredList].sort((a, b) => {
    switch (sortBy) {
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "name-desc":
        return b.name.localeCompare(a.name);
      case "featured":
      default:
        return 0;
    }
  });

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const url = new URL("/api/products", window.location.origin);
        if (debouncedSearchQuery) {
          url.searchParams.set("q", debouncedSearchQuery);
        }
        const res = await fetch(url.toString(), { cache: "no-store" });
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (res.ok && Array.isArray(data.products)) {
          setList(data.products as FragranceItem[]);
        } else {
          setList([]);
        }
      } catch {
        if (cancelled) return;
        setList([]);
      } finally {
        if (cancelled) return;
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [debouncedSearchQuery]);

  return (
    <main className="min-h-screen w-full bg-[#fafafa] overflow-visible">
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 text-center px-6 border-b border-gray-100 overflow-hidden">
        <div className="relative z-10">
          <span className="inline-block text-[10px] md:text-xs tracking-[0.35em] uppercase text-gray-400 font-medium">
            Koleksioni
          </span>
          <h1 className="mt-4 md:mt-6 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-light tracking-tight text-gray-900">
            Parfumet
          </h1>
          <p className="mt-4 text-sm md:text-base text-gray-500 font-light max-w-xl mx-auto">
            Zbuloni koleksionin tonë të përzgjedhur të parfumeve të qeta dhe të
            qëndrueshme.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              {visibleCategoryOptions.map((option) => {
                const isActive = selectedCategory === option.value;
                return (
                  <button
                    key={option.value}
                    onClick={() => setSelectedCategory(option.value)}
                    className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm tracking-wide transition-all duration-300 ${
                      isActive
                        ? "border-gray-900 bg-gray-900 text-white"
                        : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-3">
              <span className="text-xs uppercase tracking-widest text-gray-500">
                Rendit
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 focus:outline-none focus:border-gray-900"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 items-stretch lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="animate-pulse bg-white rounded-2xl border border-gray-100 overflow-hidden"
                >
                  <div className="aspect-[5/6] bg-gray-100" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-gray-100 rounded w-3/4" />
                    <div className="h-3 bg-gray-50 rounded w-full" />
                    <div className="h-4 bg-gray-50 rounded w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : sortedList.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-gray-500 font-light">
                {list.length === 0
                  ? "Nuk ka parfume ende."
                  : "Nuk u gjet asnjë parfum në këtë kategori."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 items-stretch lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {sortedList.map((fragrance) => (
                <FragranceCard key={fragrance.id} fragrance={fragrance} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function FragranceCard({ fragrance }: { fragrance: FragranceItem }) {
  return (
    <article className="group flex h-full flex-col bg-white/90 backdrop-blur-sm rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
      <Link
        href={`/product/${fragrance.id}`}
        className="flex flex-col flex-1 relative overflow-hidden"
      >
        <div className="relative aspect-[5/6] w-full overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-6">
            <PerfumeBottle
              name={fragrance.name}
              category={fragrance.category}
              className="h-full max-w-full transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_14px_20px_rgba(0,0,0,0.15)]"
              sizes="(max-width: 640px) 60vw, 25vw"
            />
          </div>
        </div>

        <div className="p-4 md:p-5 flex flex-1 flex-col text-center relative">
          <h3 className="text-lg md:text-xl font-serif font-semibold tracking-wide text-gray-900 transition-colors duration-300">
            {fragrance.name}
          </h3>
          {fragrance.scentProfile?.family ? (
            <p className="mt-2 text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-500 font-medium">
              {fragrance.scentProfile.family}
            </p>
          ) : null}
          <p className="mt-3 text-sm text-gray-500 leading-relaxed line-clamp-2 font-light">
            {fragrance.tagline || "Eau de Parfum"}
          </p>
          <div className="mt-auto pt-4 flex flex-col items-center gap-3">
            <span className="w-full max-w-[180px] py-2 px-4 text-[11px] sm:text-xs tracking-[0.12em] sm:tracking-[0.2em] uppercase rounded-full whitespace-nowrap transition-all duration-300 bg-white/90 backdrop-blur-sm text-black border border-gray-200 hover:border-black hover:bg-black hover:text-white shadow-sm text-center">
              Shiko detajet
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}