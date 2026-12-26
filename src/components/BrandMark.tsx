/** The 16C mark, redrawn as a vector from the bottle label. */
export const BRAND_MARK_PATH =
  "M143 30H270L103 380H24L163 110H116ZM297 30H417L337 200A217 217 0 0 1 506 271L471 317A160 160 0 1 0 471 515L514 553A217 217 0 0 1 147 327ZM217 415C240 382 272 370 308 379C346 389 356 419 396 419C430 419 455 404 473 383C484 446 455 541 362 541C286 541 236 486 217 415Z";

export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="22 28 494 608"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={BRAND_MARK_PATH} />
    </svg>
  );
}
