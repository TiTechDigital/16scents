"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-svh items-center bg-petal">
      <div className="shell py-32">
        <h1 className="text-6xl lg:text-8xl">Diçka shkoi keq</h1>
        <p className="mt-6 max-w-[44ch] text-lg">
          Faqja nuk u ngarkua. Provoni përsëri, ose kthehuni pas pak.
        </p>
        <button type="button" onClick={() => reset()} className="action mt-10">
          Provo përsëri
        </button>
      </div>
    </main>
  );
}
