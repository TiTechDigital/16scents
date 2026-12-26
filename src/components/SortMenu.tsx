"use client";

import { useEffect, useRef, useState } from "react";

interface SortMenuProps<T extends string> {
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
}

/** Sort control drawn by the site, so it looks the same on every phone. */
export default function SortMenu<T extends string>({
  options,
  value,
  onChange,
}: SortMenuProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const current = options.find((option) => option.value === value);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="flex items-center gap-2 py-2"
      >
        <span className="text-ink-soft">Rendit:</span>
        <span className="font-medium">{current?.label}</span>
        <svg
          viewBox="0 0 12 8"
          className={`w-3 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m1.5 1.75 4.5 4.5 4.5-4.5" />
        </svg>
      </button>

      {isOpen ? (
        <div
          role="group"
          aria-label="Rendit parfumet"
          className="sort-panel absolute right-0 top-full z-20 mt-1 w-60 rounded-3xl bg-white p-2 shadow-[0_16px_48px_rgba(33,22,27,0.28)]"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={option.value === value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
                trigger.current?.focus();
              }}
              className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left hover:bg-petal focus-visible:outline-offset-[-2px]"
            >
              {option.label}
              {option.value === value ? (
                <svg
                  viewBox="0 0 16 12"
                  className="w-4 text-rose-deep"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m1.5 6.5 4 4 9-9" />
                </svg>
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
