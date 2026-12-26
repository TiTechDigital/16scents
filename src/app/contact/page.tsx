"use client";

import { useState } from "react";
import { usePageContent } from "@/hooks/usePageContent";

export default function ContactPage() {
  const text = usePageContent("Contact");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    if (!name) newErrors.name = "Shkruani emrin tuaj.";
    if (!email) newErrors.email = "Shkruani adresën e emailit.";
    if (!message) newErrors.message = "Shkruani mesazhin tuaj.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        throw new Error("Dërgimi i mesazhit dështoi");
      }

      window.location.href = "/contact/confirmation";
    } catch (error) {
      console.error("Error sending message:", error);
      setErrors({ form: "Mesazhi nuk u dërgua. Provoni përsëri ose na shkruani me email." });
      setIsSubmitting(false);
    }
  };

  const email = text("Contact Info", "Email Address", "hello@16scents.com");
  const phone = text("Contact Info", "Phone Number", "+355 69 317 9995");
  const instagram = text(
    "Contact Info",
    "Instagram Link",
    "https://www.instagram.com/16scents",
  );
  const twitter = text(
    "Contact Info",
    "Twitter Link",
    "https://twitter.com/16scents",
  );

  return (
    <main className="grid lg:min-h-svh lg:grid-cols-[5fr_6fr]">
      <div className="pl-shell bg-petal pb-16 pr-5 pt-32 sm:pr-8 lg:pb-24 lg:pt-40">
        <h1 className="text-6xl sm:text-7xl">
          {text("Header", "Title", "Na kontaktoni")}
        </h1>
        <p className="mt-6 max-w-[40ch] text-lg">
          {text(
            "Header",
            "Description",
            "Keni një pyetje për parfumet tona ose doni të na tregoni përvojën tuaj? Na shkruani.",
          )}
        </p>

        <dl className="mt-12 space-y-7">
          <div>
            <dt className="text-ink-soft">
              {text("Contact Info", "Email Label", "Email")}
            </dt>
            <dd className="display text-2xl">
              <a href={`mailto:${email}`} className="link">
                {email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-ink-soft">
              {text("Contact Info", "Phone Label", "Telefon")}
            </dt>
            <dd className="display text-2xl">
              <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="link">
                {phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-ink-soft">
              {text("Contact Info", "Hours Label", "Orari")}
            </dt>
            <dd>
              {text("Contact Info", "Hours Mon-Fri", "E hënë – e premte: 9:00–18:00")}
              <br />
              {text("Contact Info", "Hours Sat-Sun", "E shtunë – e diel: 10:00–16:00")}{" "}
              {text("Contact Info", "Hours Timezone", "(CET)")}
            </dd>
          </div>
          <div>
            <dt className="text-ink-soft">
              {text("Contact Info", "Social Label", "Rrjetet sociale")}
            </dt>
            <dd className="flex gap-6">
              <a href={instagram} className="link py-1">
                {text("Contact Info", "Instagram Text", "Instagram")}
              </a>
              <a href={twitter} className="link py-1">
                {text("Contact Info", "Twitter Text", "Twitter")}
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div className="px-5 py-16 sm:px-8 lg:px-16 lg:pb-24 lg:pt-40 xl:px-24">
        <h2 className="text-4xl">
          {text("Contact Form", "Title", "Dërgoni një mesazh")}
        </h2>
        <p className="mt-2 text-ink-soft">
          {text(
            "Contact Form",
            "Description",
            "Zakonisht përgjigjemi brenda 24 orëve.",
          )}
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-7">
          <Field label="Emri i plotë" name="name" error={errors.name}>
            {(props) => <input type="text" autoComplete="name" {...props} />}
          </Field>
          <Field label="Adresa e emailit" name="email" error={errors.email}>
            {(props) => <input type="email" autoComplete="email" {...props} />}
          </Field>
          <Field label="Mesazhi" name="message" error={errors.message}>
            {(props) => <textarea rows={6} {...props} />}
          </Field>

          <button
            type="submit"
            disabled={isSubmitting}
            className="action"
          >
            {isSubmitting ? "Duke dërguar…" : "Dërgo mesazhin"}
          </button>
          {errors.form ? (
            <p role="alert" className="font-medium text-rose-deep">
              {errors.form}
            </p>
          ) : null}
        </form>
      </div>
    </main>
  );
}

type FieldProps = {
  id: string;
  name: string;
  className: string;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
};

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: (props: FieldProps) => React.ReactNode;
}) {
  const id = `contact-${name}`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      {children({
        id,
        name,
        className: "field",
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? `${id}-error` : undefined,
      })}
      {error ? (
        <p id={`${id}-error`} className="mt-2 font-medium text-rose-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}
