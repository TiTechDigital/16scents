"use client";

import BottleStage from "@/components/BottleStage";
import { usePageContent } from "@/hooks/usePageContent";
import { phone, whatsappLink } from "@/lib/whatsapp";

export default function ContactPage() {
  const text = usePageContent("Contact");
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
    <main className="grid lg:min-h-svh lg:grid-cols-2">
      <div className="pl-shell pb-14 pr-5 pt-28 sm:pr-8 lg:pb-24 lg:pt-40">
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

        <a
          href={whatsappLink("Përshëndetje! Kam një pyetje për parfumet tuaja.")}
          target="_blank"
          rel="noopener noreferrer"
          className="action mt-8"
        >
          Na shkruani në WhatsApp
        </a>
        <p className="mt-2 text-ink-soft">
          Zakonisht përgjigjemi brenda 24 orëve.
        </p>

        <dl className="mt-12 space-y-7">
          <div>
            <dt className="text-ink-soft">
              {text("Contact Info", "Phone Label", "Telefon")}
            </dt>
            <dd className="display text-2xl">
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="link">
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

      <BottleStage
        name="Coco Vanilla"
        category="women"
        large
        sizes="(max-width: 1024px) 78vw, 36vw"
        rounded="rounded-[2rem]"
        className="mx-3 mb-3 h-[62svh] max-h-[130vw] lg:m-4 lg:max-h-none lg:h-[calc(100svh-2rem)]"
      />
    </main>
  );
}
