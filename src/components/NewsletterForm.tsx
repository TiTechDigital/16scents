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
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="field sm:flex-1"
          />
          <button type="submit" disabled={isSubmitting} className="btn">
            {isSubmitting ? "Duke u abonuar…" : "Abonohu"}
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
