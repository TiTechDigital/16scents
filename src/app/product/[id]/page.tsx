"use client";

import type { Fragrance } from "@/data/fragrances";
import ScrollReveal from "@/components/ScrollReveal";
import PerfumeBottle from "@/components/PerfumeBottle";
import ScentProfile, {
  type ScentProfileData,
} from "@/components/ScentProfile";
import {
  StarIcon as StarOutlineIcon,
} from "@heroicons/react/24/outline";
import { StarIcon as StarSolidIcon } from "@heroicons/react/24/solid";
import { notFound } from "next/navigation";
import { useEffect, useRef, useState, use } from "react";
import Link from "next/link";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

type ReviewItem = {
  id: string;
  rating: number;
  comment: string;
  name: string;
  createdAt: string;
};

type ProductDetail = Fragrance & {
  category?: string;
  showOnWebsite?: boolean;
  scentProfile?: ScentProfileData | null;
};

type RelatedFragrance = {
  id: string;
  name: string;
  tagline: string;
  image?: string;
  category?: string;
};

const normalizeReview = (item: any, index: number): ReviewItem => ({
  id: String(item?.id ?? `review-${index}`),
  rating: Math.max(1, Math.min(5, Number(item?.rating) || 1)),
  comment: typeof item?.comment === "string" ? item.comment : "",
  name: typeof item?.name === "string" ? item.name : "Anonim",
  createdAt: item?.createdAt
    ? new Date(item.createdAt).toISOString()
    : new Date().toISOString(),
});

const formatReviewDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("sq-AL", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

function normalizeProductId(value: string) {
  let next = String(value || "").trim();

  for (let index = 0; index < 3; index += 1) {
    try {
      const decoded = decodeURIComponent(next);
      if (decoded === next) break;
      next = decoded;
    } catch {
      break;
    }
  }

  return next;
}

function Stars({
  rating,
  sizeClass = "h-5 w-5",
}: {
  rating: number;
  sizeClass?: string;
}) {
  return (
    <div
      className="inline-flex items-center gap-1 leading-none shrink-0"
      aria-label={`Vlerësimi ${rating} nga 5`}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const starValue = index + 1;
        const ActiveStar =
          rating >= starValue ? StarSolidIcon : StarOutlineIcon;

        return (
          <ActiveStar
            key={starValue}
            className={`block align-middle ${sizeClass} ${rating >= starValue ? "text-amber-500" : "text-gray-300"}`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const productId = normalizeProductId(id);
  const [fragrance, setFragrance] = useState<ProductDetail | null>(null);
  const [relatedFragrances, setRelatedFragrances] = useState<
    RelatedFragrance[]
  >([]);

  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [averageRating, setAverageRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewName, setReviewName] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewMessage, setReviewMessage] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);

  const relatedCarouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!productId) return;
    let cancelled = false;

    async function load() {
      try {
        const [productRes, listRes, reviewsRes] = await Promise.all([
          fetch(`/api/products/${encodeURIComponent(productId)}`, {
            cache: "no-store",
          }),
          fetch("/api/products", { cache: "no-store" }),
          fetch(`/api/products/${encodeURIComponent(productId)}/reviews`, {
            cache: "no-store",
          }),
        ]);

        const productData = await productRes.json().catch(() => ({}));
        const listData = await listRes.json().catch(() => ({}));
        const reviewsData = await reviewsRes.json().catch(() => ({}));

        if (cancelled) return;

        if (productRes.ok && productData.product) {
          const currentProduct: ProductDetail = {
            id: productData.product.id,
            name: productData.product.name,
            tagline: productData.product.tagline ?? "",
            image: productData.product.image ?? "",
            images:
              Array.isArray(productData.product.images) &&
              productData.product.images.length > 0
                ? productData.product.images
                : [productData.product.image ?? ""].filter(Boolean),
            topNotes: Array.isArray(productData.product.topNotes)
              ? productData.product.topNotes
              : [],
            heartNotes: Array.isArray(productData.product.heartNotes)
              ? productData.product.heartNotes
              : [],
            baseNotes: Array.isArray(productData.product.baseNotes)
              ? productData.product.baseNotes
              : [],
            fullDescription: productData.product.fullDescription ?? "",
            category: productData.product.category ?? "",
            showOnWebsite: productData.product.showOnWebsite !== false,
            scentProfile: productData.product.scentProfile ?? null,
          };

          setFragrance(currentProduct);

          const allProducts =
            listRes.ok && Array.isArray(listData.products)
              ? listData.products
              : [];
          const currentCategory = (currentProduct.category || "")
            .toLowerCase()
            .trim();
          const nameTokens = currentProduct.name
            .toLowerCase()
            .split(/\s+/)
            .filter((token: string) => token.length > 3);

          const scoredRelated: Array<{
            score: number;
            product: RelatedFragrance;
          }> = allProducts
            .filter((item: any) => item?.id && item.id !== currentProduct.id)
            .map((item: any) => {
              const itemCategory = String(item?.category || "")
                .toLowerCase()
                .trim();
              const itemText =
                `${String(item?.name || "")} ${String(item?.tagline || "")}`.toLowerCase();

              let score = 0;
              if (currentCategory && itemCategory === currentCategory) {
                score += 4;
              }
              if (nameTokens.some((token) => itemText.includes(token))) {
                score += 1;
              }

              return {
                score,
                product: {
                  id: String(item.id),
                  name: String(item.name || "Unnamed"),
                  tagline: String(item.tagline || ""),
                  image: typeof item.image === "string" ? item.image : "",
                  category: typeof item.category === "string" ? item.category : "",
                } as RelatedFragrance,
              };
            });

          const related = scoredRelated
            .sort((a, b) => b.score - a.score)
            .slice(0, 4)
            .map((entry) => entry.product);

          setRelatedFragrances(related);
        } else {
          setFragrance(null);
          setRelatedFragrances([]);
        }

        if (
          reviewsRes.ok &&
          reviewsData.success &&
          Array.isArray(reviewsData.reviews)
        ) {
          const normalizedReviews = reviewsData.reviews.map(normalizeReview);
          setReviews(normalizedReviews);
          setAverageRating(Number(reviewsData.averageRating) || 0);
          setReviewCount(
            Number(reviewsData.reviewCount) || normalizedReviews.length,
          );
        } else {
          setReviews([]);
          setAverageRating(0);
          setReviewCount(0);
        }
      } catch {
        if (cancelled) return;
        setFragrance(null);
        setRelatedFragrances([]);
        setReviews([]);
        setAverageRating(0);
        setReviewCount(0);
      } finally {
        if (cancelled) return;
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [productId]);

  if (loading) {
    return (
      <div className="bg-white  min-h-screen flex items-center justify-center">
        <p className="text-gray-500 ">Duke u ngarkuar…</p>
      </div>
    );
  }

  if (!fragrance) {
    notFound();
  }

  const scrollRelatedCarousel = (direction: "prev" | "next") => {
    const container = relatedCarouselRef.current;
    if (!container) return;

    const firstCard = container.querySelector<HTMLElement>(
      '[data-related-card="true"]',
    );
    const cardWidth = firstCard?.offsetWidth || 280;
    const gap = 20;
    const distance = cardWidth + gap;

    container.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  const orderedReviews = reviews.slice().sort((a, b) => {
    const aTime = new Date(a.createdAt).getTime();
    const bTime = new Date(b.createdAt).getTime();
    return bTime - aTime;
  });

  const handleReviewSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!fragrance) return;

    if (selectedRating < 1 || selectedRating > 5) {
      setReviewMessage("Ju lutemi zgjidhni një vlerësim me yje përpara se të dërgoni.");
      return;
    }

    setIsSubmittingReview(true);
    setReviewMessage(null);

    try {
      const res = await fetch(
        `/api/products/${encodeURIComponent(fragrance.id)}/reviews`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            rating: selectedRating,
            comment: reviewText,
            name: reviewName || "Anonim",
          }),
        },
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || "Dërgimi i vlerësimit dështoi.");
      }

      const normalizedReviews = Array.isArray(data.reviews)
        ? data.reviews.map(normalizeReview)
        : [];

      setReviews(normalizedReviews);
      setAverageRating(Number(data.averageRating) || 0);
      setReviewCount(Number(data.reviewCount) || normalizedReviews.length);
      setSelectedRating(0);
      setReviewText("");
      setReviewName("");
      setReviewMessage("Faleminderit. Vlerësimi juaj u shtua.");
    } catch (error: any) {
      setReviewMessage(error?.message || "Dërgimi i vlerësimit dështoi.");
    } finally {
      setIsSubmittingReview(false);
    }
  };

  return (
    <div className="bg-white  min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-gray-200 ">
        <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-gray-500  font-light">
          <Link href="/" className="hover:text-black ">
            Kryefaqja
          </Link>
          <span className="mx-2">/</span>
          <Link href="/fragrances" className="hover:text-black ">
            Koleksioni
          </Link>
          <span className="mx-2">/</span>
          <span className="text-black ">{fragrance.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* IMAGE */}
        <ScrollReveal>
          <div className="sticky top-24">
            <div className="relative">
              <div className="flex items-center justify-center rounded-3xl border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 px-6 py-10 sm:py-14">
                <PerfumeBottle
                  name={fragrance.name}
                  category={fragrance.category}
                  priority
                  className="w-[62%] max-w-[320px] drop-shadow-[0_24px_30px_rgba(0,0,0,0.2)]"
                  sizes="(max-width: 1024px) 60vw, 30vw"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* DETAILS */}
        <ScrollReveal delay={100}>
          <div className="space-y-10 animate-fade-in-up">
            <div>
              <p className="text-xs tracking-[0.2em] text-gray-500  mb-4 uppercase">
                {fragrance.scentProfile?.concentration ?? "Eau de Parfum"}
              </p>
              <h1 className="text-5xl md:text-6xl font-serif font-light mb-4 tracking-tight text-gray-900 ">
                {fragrance.name}
              </h1>
              <p className="text-xl text-gray-600  font-light italic">
                {fragrance.tagline}
              </p>
              {reviewCount > 0 && (
                <div className="mt-5 inline-flex items-center gap-2.5 leading-none">
                  <Stars
                    rating={Math.round(averageRating)}
                    sizeClass="h-5 w-5"
                  />
                  <p className="text-sm text-gray-600 font-light leading-none">
                    {`${averageRating.toFixed(1)} mesatarisht (${reviewCount} vlerësim${reviewCount === 1 ? "" : "e"})`}
                  </p>
                </div>
              )}
            </div>

            <div>
              <h2 className="text-sm tracking-[0.2em] uppercase mb-4 font-medium text-gray-900 ">
                Përshkrimi
              </h2>
              <p className="text-gray-600  font-light leading-relaxed text-lg">
                {fragrance.fullDescription}
              </p>
            </div>

            {fragrance.scentProfile ? (
              <ScentProfile
                profile={fragrance.scentProfile}
                topNotes={fragrance.topNotes}
                heartNotes={fragrance.heartNotes}
                baseNotes={fragrance.baseNotes}
              />
            ) : (
            <div className="rounded-2xl border border-gray-200 bg-gray-50/60 p-6">
              <h2 className="text-sm tracking-[0.2em] uppercase mb-4 font-medium text-gray-900">
                Notat e parfumit
              </h2>

              {fragrance.topNotes.length > 0 ||
              fragrance.heartNotes.length > 0 ||
              fragrance.baseNotes.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: "Notat e sipërme", notes: fragrance.topNotes },
                    { label: "Notat e zemrës", notes: fragrance.heartNotes },
                    { label: "Notat bazë", notes: fragrance.baseNotes },
                  ].map((group) => (
                    <div
                      key={group.label}
                      className="rounded-xl border border-gray-200 bg-white p-4"
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-3">
                        {group.label}
                      </p>
                      <p className="text-sm text-gray-700 font-light leading-relaxed">
                        {group.notes.length > 0
                          ? group.notes.join(" • ")
                          : "Nuk është specifikuar"}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 font-light">
                  Notat e parfumit do të përditësohen së shpejti.
                </p>
              )}
            </div>
            )}

            {/* VETRINE ACTIONS */}
            <div className="flex gap-4 flex-col sm:flex-row">
              <Link
                href="/contact"
                className="flex-1 text-center bg-black text-white rounded-full py-4 px-8 uppercase text-sm tracking-widest border border-black hover:bg-white hover:text-black transition-all duration-500 ease-out"
              >
                Na kontaktoni
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* REVIEWS */}
      <section className="border-t border-gray-200 py-16 lg:py-20 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <ScrollReveal>
              <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 space-y-5">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase mb-2 font-medium text-gray-500">
                    Vlerësimi juaj
                  </p>
                  <h2 className="text-2xl font-serif font-light text-gray-900">
                    Vlerësoni këtë aromë
                  </h2>
                  <p className="text-sm text-gray-500 font-light mt-2">
                    Shtoni një vlerësim me yje dhe një koment opsional.
                  </p>
                </div>

                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="Emri juaj (opsional)..."
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-colors"
                  />

                  <div className="flex items-center gap-2">
                    {Array.from({ length: 5 }, (_, index) => {
                      const value = index + 1;
                      const ActiveStar =
                        selectedRating >= value
                          ? StarSolidIcon
                          : StarOutlineIcon;

                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setSelectedRating(value)}
                          className="p-1 text-amber-500 hover:scale-110 transition-transform"
                          aria-label={`Vlerëso me ${value} yje`}
                        >
                          <ActiveStar className="h-7 w-7" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>

                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Shkruani përshtypjen tuaj (opsionale)..."
                    rows={4}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-colors"
                  />

                  <button
                    type="submit"
                    disabled={isSubmittingReview}
                    className="rounded-full px-6 py-3 bg-gray-900 text-white text-sm font-medium hover:bg-black transition-colors disabled:opacity-60"
                  >
                    {isSubmittingReview ? "Duke dërguar..." : "Dërgo vlerësimin"}
                  </button>
                </form>

                {reviewMessage && (
                  <p className="text-sm text-gray-600 font-light">
                    {reviewMessage}
                  </p>
                )}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase font-medium text-gray-500 mb-2">
                      Vlerësimet e përdoruesve
                    </p>
                    <h3 className="text-2xl font-serif font-light text-gray-900">
                      Përshtypjet e klientëve
                    </h3>
                  </div>
                  {reviewCount > 0 && (
                    <div className="inline-flex items-center gap-2.5 leading-none">
                      <Stars
                        rating={Math.round(averageRating)}
                        sizeClass="h-4 w-4"
                      />
                      <p className="text-sm text-gray-600 font-light leading-none">
                        {`${averageRating.toFixed(1)} / 5 (${reviewCount})`}
                      </p>
                    </div>
                  )}
                </div>

                {orderedReviews.length > 0 ? (
                  <div className="max-h-[460px] overflow-y-auto pr-1">
                    <ul className="space-y-3">
                      {orderedReviews.map((review) => (
                        <li
                          key={review.id}
                          className="rounded-xl border border-gray-200 p-4 bg-gray-50/60"
                        >
                          <div className="flex items-center justify-between gap-3 mb-3">
                            <div className="flex items-center gap-3">
                              <p className="text-sm font-medium text-gray-900">
                                {review.name}
                              </p>
                              <Stars
                                rating={review.rating}
                                sizeClass="h-4 w-4"
                              />
                            </div>
                            <span className="text-xs text-gray-500 font-light whitespace-nowrap">
                              {formatReviewDate(review.createdAt)}
                            </span>
                          </div>
                          {review.comment ? (
                            <p className="text-sm text-gray-700 font-light leading-relaxed">
                              {review.comment}
                            </p>
                          ) : (
                            <p className="text-sm text-gray-500 font-light italic">
                              Pa koment të shkruar.
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 font-light">
                    Nuk ka vlerësime ende. Bëhuni i pari që ndan përshtypjen tuaj.
                  </p>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {relatedFragrances.length > 0 && (
        <section className="border-t border-gray-200 py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <ScrollReveal>
              <div className="mb-8">
                <p className="text-xs tracking-[0.25em] uppercase text-gray-500 font-medium mb-3">
                  Aroma të ngjashme
                </p>
                <h2 className="text-3xl md:text-4xl font-serif font-light text-gray-900">
                  Aroma të tjera që mund t'ju pëlqejnë
                </h2>
              </div>
            </ScrollReveal>

            <div className="relative">
              <button
                type="button"
                onClick={() => scrollRelatedCarousel("prev")}
                className="hidden md:flex absolute left-0 top-1/2 z-10 -translate-y-1/2 -translate-x-1/2 h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm text-gray-700 hover:text-black hover:border-black transition-colors"
                aria-label="Rrëshqit aromat e ngjashme majtas"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={() => scrollRelatedCarousel("next")}
                className="hidden md:flex absolute right-0 top-1/2 z-10 -translate-y-1/2 translate-x-1/2 h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm text-gray-700 hover:text-black hover:border-black transition-colors"
                aria-label="Rrëshqit aromat e ngjashme djathtas"
              >
                ›
              </button>

              <div
                ref={relatedCarouselRef}
                className="flex gap-4 overflow-x-auto scroll-smooth pb-2 pr-1 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {relatedFragrances.map((item, index) => (
                  <ScrollReveal key={item.id} delay={index * 90}>
                    <Link
                      href={`/product/${item.id}`}
                      data-related-card="true"
                      className="group block shrink-0 snap-start rounded-2xl border border-gray-200 bg-white overflow-hidden hover:shadow-lg transition-all duration-300 w-[260px] sm:w-[280px] lg:w-[300px]"
                    >
                      <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center p-6">
                          <PerfumeBottle
                            name={item.name}
                            category={item.category}
                            className="h-full max-w-full transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_12px_18px_rgba(0,0,0,0.15)]"
                            sizes="260px"
                          />
                        </div>
                      </div>

                      <div className="p-4 space-y-2">
                        <h3 className="text-lg font-serif font-medium text-gray-900 leading-tight">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600 font-light line-clamp-2 min-h-[2.5rem]">
                          {item.tagline || "Eau de Parfum"}
                        </p>
                      </div>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
