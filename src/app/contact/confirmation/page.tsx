"use client";

import Confirmation from "@/components/Confirmation";

export default function ContactConfirmationPage() {
  return (
    <Confirmation
      title="Mesazhi u prit"
      message="Faleminderit që na kontaktuat. Mesazhi juaj u prit dhe do t'ju përgjigjemi brenda 24 orëve."
      details={
        <p className="text-sm font-light">
          Faleminderit për interesimin tuaj për{" "}
          <span className="font-agrandir">16scents</span>. Ekipi ynë po shqyrton
          mesazhin tuaj.
        </p>
      }
      primaryAction={{ label: "Kthehu në kryefaqe", href: "/" }}
      secondaryAction={{ label: "Kthehu te kontakti", href: "/contact" }}
    />
  );
}
