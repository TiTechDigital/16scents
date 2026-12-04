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
    <main className="min-h-screen bg-[#fafafa] pt-28 pb-20">
      <section className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-xs tracking-[0.3em] uppercase text-gray-500 font-medium mb-4">
            16scents
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-light text-gray-900 tracking-tight mb-4">
            Kushtet dhe politikat
          </h1>
          <p className="max-w-2xl mx-auto text-gray-600 font-light leading-relaxed">
            Kjo është një faqe prezantuese për koleksionin e parfumeve 16scents.
            Këto udhëzime shpjegojnë si funksionon vetrina, si i trajtojmë
            kërkesat dhe si trajtohen të dhënat tuaja.
          </p>
        </div>

        <div className="space-y-5">
          {policySections.map((section) => (
            <article
              id={section.id}
              key={section.title}
              className="scroll-mt-32 rounded-2xl border border-gray-200 bg-white p-6 md:p-7"
            >
              <h2 className="text-2xl font-serif font-light text-gray-900 mb-4">
                {section.title}
              </h2>
              <ul className="space-y-3 text-gray-700 font-light leading-relaxed text-sm md:text-base">
                {section.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gray-400 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 text-center">
          <p className="text-sm text-gray-600 font-light mb-4">
            Keni një pyetje rreth koleksionit?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-gray-300 px-6 py-3 text-sm font-medium text-gray-900 hover:border-black hover:bg-gray-50 transition-all duration-300"
          >
            Na kontaktoni
          </Link>
        </div>
      </section>
    </main>
  );
}
