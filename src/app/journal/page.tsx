"use client";

import { useState } from "react";
import NewsletterForm from "@/components/NewsletterForm";

interface Article {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
}

const articles: Article[] = [
  {
    id: 1,
    title: "Arti i shtresimit të parfumeve",
    excerpt:
      "Zbuloni si të krijoni aromën tuaj firmë përmes artit të lashtë të shtresimit të parfumeve. Eksploroni teknikat e përdorura nga shtëpitë e luksit në mbarë botën.",
    date: "10 Janar 2024",
    category: "Teknika",
    readTime: "5 min lexim",
  },
  {
    id: 2,
    title: "Të kuptojmë notat e parfumit",
    excerpt:
      "Një zhytje e thellë në poezinë e parfumerisë. Mësoni si notat e sipërme, të zemrës dhe bazë krijojnë një simfoni aromatike që evoluon me kalimin e kohës.",
    date: "5 Janar 2024",
    category: "Edukim",
    readTime: "7 min lexim",
  },
  {
    id: 3,
    title: "Burimi i luksit: udhëtimi i përbërësve tanë",
    excerpt:
      "Pas çdo shishe qëndron një histori zejtarie. Eksploroni nga vijnë përbërësit tanë më të çmuar dhe pse cilësia ka rëndësi.",
    date: "28 Dhjetor 2023",
    category: "Prapa skenave",
    readTime: "6 min lexim",
  },
  {
    id: 4,
    title: "Aroma sezonale: parfum për çdo stinë",
    excerpt:
      "Si të zgjidhni parfume që përshtaten me stinët. Nga lulet e freskëta në pranverë te drurët e ngrohtë në dimër.",
    date: "20 Dhjetor 2023",
    category: "Udhëzues",
    readTime: "4 min lexim",
  },
  {
    id: 5,
    title: "Kujtesa nuhatëse",
    excerpt:
      "Pse disa aroma zgjojnë kujtime të gjalla. Eksploroni lidhjen e thellë mes parfumit dhe mendjes njerëzore.",
    date: "15 Dhjetor 2023",
    category: "Shkencë",
    readTime: "8 min lexim",
  },
  {
    id: 6,
    title: "Qëndrueshmëria e parfumit: si ta bëni aromën të zgjasë",
    excerpt:
      "Këshilla nga ekspertët për të maksimizuar qëndrueshmërinë e parfumit tuaj. Mësoni shkencën pas projeksionit dhe mbajtjes së aromës.",
    date: "8 Dhjetor 2023",
    category: "Këshilla",
    readTime: "5 min lexim",
  },
];

const categories = [
  "Të gjitha",
  ...Array.from(new Set(articles.map((article) => article.category))),
];

export default function JournalPage() {
  const [selected, setSelected] = useState(categories[0]);
  const visible =
    selected === categories[0]
      ? articles
      : articles.filter((article) => article.category === selected);

  return (
    <main>
      <div className="shell pb-24 pt-28 lg:pb-36 lg:pt-40">
        <h1 className="text-6xl sm:text-7xl lg:text-8xl">Ditari</h1>
        <p className="mt-5 max-w-[44ch] text-lg">
          Histori, njohuri dhe eksplorime të parfumit, zejtarisë dhe artit të
          jetesës me qëllim.
        </p>

        <div
          role="group"
          aria-label="Filtro sipas temës"
          className="hide-scrollbar -mx-5 mt-10 flex gap-6 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selected === category}
              onClick={() => setSelected(category)}
              className={`shrink-0 whitespace-nowrap border-b-2 py-2 text-lg focus-visible:outline-offset-0 ${
                selected === category
                  ? "border-ink"
                  : "border-transparent text-ink-soft hover:text-ink"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <ul className="mt-14 grid gap-x-16 gap-y-14 lg:mt-20 lg:grid-cols-2 lg:gap-y-20">
          {visible.map((article) => (
            <li key={article.id}>
              <h2 className="text-3xl lg:text-4xl">{article.title}</h2>
              <p className="mt-3 max-w-[56ch]">{article.excerpt}</p>
              <p className="mt-3 text-sm text-ink-soft">
                {article.date}, {article.readTime}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <section className="bg-rose py-20 lg:py-28">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <h2 className="text-4xl lg:text-6xl">Abonohuni në ditarin tonë</h2>
            <p className="mt-4 max-w-[44ch] text-lg">
              Historitë më të reja dhe njohuritë për parfumet, në emailin tuaj.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </main>
  );
}
