/**
 * The curve along the top of the rose label, carried on past the bottle.
 * Units are thousandths of the bottle's width, so when this fills the same box
 * as the bottle the colour lines up with the label's own edge.
 */
export default function LabelWave({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 1372"
      preserveAspectRatio="xMidYMin meet"
      className={`pointer-events-none absolute left-0 top-0 h-auto w-full overflow-visible ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M-9000 880C-6000 700-4200 700-3000 860C-2000 990-1100 1130-500 1075C-240 1050-70 985 50 866C140 776 230 728 330 728C490 728 590 856 750 858C850 858 895 805 944 748C1040 640 1180 585 1340 600C1800 640 2100 880 2800 880C3700 880 4600 700 9000 760V16000H-9000Z" />
    </svg>
  );
}
