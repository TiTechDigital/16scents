import Link from "next/link";

const policySections = [
  {
    id: "showcase-terms",
    title: "Kushtet e vetrinës",
    points: [
      "Kjo faqe është një vetrinë parfumesh për 16scents. Ajo nuk shet produkte dhe nuk kryen pagesa online.",
      "Të gjitha emrat, përshkrimet dhe notat e parfumeve paraqiten vetëm për informacion dhe zbulim.",
      "Disponueshmëria dhe prezantimi i produkteve mund të përditësohen në çdo kohë pa njoftim paraprak.",
    ],
  },
  {
    id: "product-information",
    title: "Informacioni i produktit",
    points: [
      "Notat dhe përshkrimet e parfumeve ofrohen si udhëzues për profilin aromatik të secilit parfum.",
      "Përvoja individuale mund të ndryshojë në varësi të lëkurës, klimës dhe preferencave personale.",
      "Imazhet dhe ambalazhi i paraqitur në faqe janë ilustruese dhe mund të ndryshojnë nga prezantimi final.",
    ],
  },
  {
    id: "privacy-policy",
    title: "Politika e privatësisë",
    points: [
      "Ne mbledhim vetëm të dhënat e kontaktit që ju zgjidhni të dërgoni përmes formularit tonë të kontaktit.",
      "Të dhënat tuaja përdoren vetëm për t'iu përgjigjur kërkesës suaj dhe nuk shiten kurrë palëve të treta.",
      "Ju mund të kërkoni përditësim ose fshirje të të dhënave tuaja duke na kontaktuar drejtpërdrejt.",
    ],
  },
  {
    id: "contact-information",
    title: "Kontakt dhe kërkesa",
    points: [
      "Për pyetje rreth një parfumi, disponueshmërisë ose koleksionit 16scents, ju lutemi përdorni faqen e kontaktit.",
      "Ne synojmë t'u përgjigjemi të gjitha kërkesave sa më shpejt të jetë e mundur.",
      "Lidhjet e jashtme ofrohen për lehtësi dhe nuk kontrollohen nga 16scents.",
    ],
  },
];

export default function PoliciesPage() {
  return (
    <main className="shell pb-24 pt-28 lg:pb-36 lg:pt-40">
      <h1 className="max-w-[12ch] text-6xl sm:text-7xl lg:text-8xl">
        Kushtet dhe politikat
      </h1>
      <p className="mt-6 max-w-[58ch] text-lg">
        Kjo është një faqe prezantuese për koleksionin e parfumeve 16scents.
        Këto udhëzime shpjegojnë si funksionon vetrina, si i trajtojmë kërkesat
        dhe si trajtohen të dhënat tuaja.
      </p>

      <div className="mt-16 space-y-16 lg:mt-24 lg:space-y-20">
        {policySections.map((section) => (
          <section
            id={section.id}
            key={section.id}
            className="grid scroll-mt-28 gap-5 lg:grid-cols-12"
          >
            <h2 className="text-3xl lg:col-span-4">{section.title}</h2>
            <ul className="max-w-[64ch] list-disc space-y-3 pl-5 marker:text-rose lg:col-span-7 lg:col-start-6">
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-20 text-lg">
        Keni një pyetje rreth koleksionit?{" "}
        <Link href="/contact" className="link font-medium">
          Na kontaktoni
        </Link>
      </p>
    </main>
  );
}
