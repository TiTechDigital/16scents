"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResult(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error();
      setResult({ ok: true, text: data.message || "U abonuat me sukses." });
      setEmail("");
    } catch {
      setResult({
        ok: false,
        text: "Abonimi nuk u krye. Kontrolloni adresën dhe provoni përsëri.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="newsletter-email" className="block font-medium">
          Adresa e emailit
        </label>
        <div className="flex items-end gap-6 border-b border-ink focus-within:shadow-[0_2px_0_theme(colors.ink.DEFAULT)]">
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full min-w-0 flex-1 bg-transparent py-3 text-2xl focus:outline-none"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="py-3 text-2xl font-medium tracking-[-0.03em] hover:underline disabled:opacity-60"
          >
            {isSubmitting ? "Një çast…" : "Abonohu"}
          </button>
        </div>
      </form>
      <p
        role={result && !result.ok ? "alert" : "status"}
        className="mt-3 min-h-[1.6em] font-medium"
      >
        {result?.text}
      </p>
    </div>
  );
}
