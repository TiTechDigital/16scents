export type Category = "women" | "men" | "uni";

/** Maps the free-text category stored on a product to one of three groups. */
export function normalizeCategory(value?: string | null): Category | null {
  const category = (value || "").toLowerCase().trim();
  if (!category) return null;
  if (/uni|both/.test(category)) return "uni";
  if (/women|woman|female|lady|femra|\bher\b/.test(category)) return "women";
  if (/men|male|man|meshkuj|\bhim\b/.test(category)) return "men";
  return null;
}

export const categoryLabels: Record<Category, string> = {
  women: "Për femra",
  men: "Për meshkuj",
  uni: "Unisex",
};
