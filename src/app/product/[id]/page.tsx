"use client";

import type { Fragrance } from "@/data/fragrances";
import BottleStage from "@/components/BottleStage";
import FragranceCard from "@/components/FragranceCard";
import ScentProfile, { type ScentProfileData } from "@/components/ScentProfile";
import { StarIcon as StarOutlineIcon } from "@heroicons/react/24/outline";
import { StarIcon as StarSolidIcon } from "@heroicons/react/24/solid";
import { notFound } from "next/navigation";
import { useEffect, useState, use } from "react";
import Link from "next/link";
import { categoryLabels, normalizeCategory } from "@/lib/category";
import { whatsappLink } from "@/lib/whatsapp";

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
            className={`block align-middle ${sizeClass} ${rating >= starValue ? "text-brass" : "text-ink/30"}`}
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
                  name: String(item.name || "Pa emër"),
                  tagline: String(item.tagline || ""),
                  image: typeof item.image === "string" ? item.image : "",
                  category:
                    typeof item.category === "string" ? item.category : "",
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
      <main className="grid min-h-screen lg:grid-cols-2">
        <div className="h-[80svh] animate-pulse bg-petal lg:h-svh" />
        <p className="shell py-10 text-ink-soft lg:pt-40" role="status">
          Duke u ngarkuar…
        </p>
      </main>
    );
  }

  if (!fragrance) {
    notFound();
  }

  const orderedReviews = reviews.slice().sort((a, b) => {
    const aTime = new Date(a.createdAt).getTime();
    const bTime = new Date(b.createdAt).getTime();
    return bTime - aTime;
  });

  const handleReviewSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!fragrance) return;

    if (selectedRating < 1 || selectedRating > 5) {
      setReviewMessage(
        "Ju lutemi zgjidhni një vlerësim me yje përpara se të dërgoni.",
      );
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

  const category = normalizeCategory(fragrance.category);

  return (
    <main>
      <div className="grid lg:grid-cols-2">
        <div className="lg:sticky lg:top-0 lg:h-svh">
          <BottleStage
            name={fragrance.name}
            category={fragrance.category}
            priority
            sizes="(max-width: 1024px) 78vw, 36vw"
            rounded="rounded-[2rem]"
            className="mx-3 mt-16 h-[62svh] max-h-[130vw] lg:m-4 lg:max-h-none lg:h-[calc(100svh-2rem)]"
          />
        </div>

        <div className="px-5 pb-20 pt-10 sm:px-8 lg:px-16 lg:pb-32 lg:pt-40 xl:px-24">
          <p className="text-ink-soft">
            <Link href="/fragrances" className="link">
              Parfumet
            </Link>
            {category ? (
              <>
                {" / "}
                <Link
                  href={`/fragrances?category=${category}`}
                  className="link"
                >
                  {categoryLabels[category]}
                </Link>
              </>
            ) : null}
          </p>
          <h1 className="mt-5 text-5xl sm:text-6xl xl:text-7xl">
            {fragrance.name}
          </h1>
          <p className="mt-3 text-xl">{fragrance.tagline}</p>

          {reviewCount > 0 && (
            <div className="mt-5 flex items-center gap-2.5">
              <Stars rating={Math.round(averageRating)} />
              <p>
                {`${averageRating.toFixed(1)} nga ${reviewCount} vlerësim${reviewCount === 1 ? "" : "e"}`}
              </p>
            </div>
          )}

          <p className="mt-8 max-w-[58ch] text-lg">
            {fragrance.fullDescription}
          </p>

          <a
            href={whatsappLink(
              `Përshëndetje! Dua të di më shumë për parfumin ${fragrance.name}.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="action mt-8"
          >
            Pyet në WhatsApp
          </a>

          <div className="mt-16">
            <ScentProfile
              profile={fragrance.scentProfile}
              topNotes={fragrance.topNotes}
              heartNotes={fragrance.heartNotes}
              baseNotes={fragrance.baseNotes}
            />
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="bg-petal py-20 lg:py-28">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="text-4xl lg:text-5xl">Vlerësimet</h2>
            {orderedReviews.length > 0 ? (
              <ul className="mt-8 space-y-8">
                {orderedReviews.map((review) => (
                  <li key={review.id}>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <p className="font-semibold">{review.name}</p>
                      <Stars rating={review.rating} sizeClass="h-4 w-4" />
                      <span className="text-sm text-ink-soft">
                        {formatReviewDate(review.createdAt)}
                      </span>
                    </div>
                    {review.comment ? (
                      <p className="mt-2 max-w-[58ch]">{review.comment}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-lg">
                Nuk ka vlerësime ende. Shkruani të parin.
              </p>
            )}
          </div>

          <form onSubmit={handleReviewSubmit} className="space-y-6">
            <h3 className="text-3xl">Vlerësoni {fragrance.name}</h3>

            <div
              role="group"
              aria-label="Vlerësimi me yje"
              className="-ml-2 flex"
            >
              {Array.from({ length: 5 }, (_, index) => {
                const value = index + 1;
                const ActiveStar =
                  selectedRating >= value ? StarSolidIcon : StarOutlineIcon;

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setSelectedRating(value)}
                    aria-pressed={selectedRating === value}
                    className="p-2 text-brass focus-visible:outline-offset-0"
                    aria-label={`Vlerëso me ${value} yje`}
                  >
                    <ActiveStar className="h-8 w-8" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div>
              <label htmlFor="review-name" className="mb-2 block font-medium">
                Emri (opsional)
              </label>
              <input
                id="review-name"
                type="text"
                autoComplete="name"
                value={reviewName}
                onChange={(e) => setReviewName(e.target.value)}
                className="field"
              />
            </div>

            <div>
              <label htmlFor="review-text" className="mb-2 block font-medium">
                Përshtypja juaj (opsionale)
              </label>
              <textarea
                id="review-text"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                rows={4}
                className="field"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmittingReview}
              className="action"
            >
              {isSubmittingReview ? "Duke dërguar…" : "Dërgo vlerësimin"}
            </button>
            <p role="status" className="min-h-[1.6em] font-medium">
              {reviewMessage}
            </p>
          </form>
        </div>
      </section>

      {relatedFragrances.length > 0 && (
        <section className="shell py-20 lg:py-28">
          <h2 className="text-4xl lg:text-5xl">Mund t&apos;ju pëlqejnë edhe</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
            {relatedFragrances.map((item) => (
              <li key={item.id}>
                <FragranceCard fragrance={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
