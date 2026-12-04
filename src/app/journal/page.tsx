"use client";

import Button from "@/components/Button";
import { useState } from "react";
import Image from "next/image";

interface Article {
  id: number;
  title: string;
  excerpt: string;
  image: string;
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
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=400&fit=crop",
    date: "10 Janar 2024",
    category: "Teknika",
    readTime: "5 min lexim",
  },
  {
    id: 2,
    title: "Të kuptojmë notat e parfumit",
    excerpt:
      "Një zhytje e thellë në poezinë e parfumerisë. Mësoni si notat e sipërme, të zemrës dhe bazë krijojnë një simfoni aromatike që evoluon me kalimin e kohës.",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=400&fit=crop",
    date: "5 Janar 2024",
    category: "Edukim",
    readTime: "7 min lexim",
  },
  {
    id: 3,
    title: "Burimi i luksit: udhëtimi i përbërësve tanë",
    excerpt:
      "Pas çdo shishe qëndron një histori zejtarie. Eksploroni nga vijnë përbërësit tanë më të çmuar dhe pse cilësia ka rëndësi.",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=400&fit=crop",
    date: "28 Dhjetor 2023",
    category: "Prapa skenave",
    readTime: "6 min lexim",
  },
  {
    id: 4,
    title: "Aroma sezonale: parfum për çdo stinë",
    excerpt:
      "Si të zgjidhni parfume që përshtaten me stinët. Nga lulet e freskëta në pranverë te drurët e ngrohtë në dimër.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
    date: "20 Dhjetor 2023",
    category: "Udhëzues",
    readTime: "4 min lexim",
  },
  {
    id: 5,
    title: "Kujtesa nuhatëse",
    excerpt:
      "Pse disa aroma zgjojnë kujtime të gjalla. Eksploroni lidhjen e thellë mes parfumit dhe mendjes njerëzore.",
    image:
      "https://images.unsplash.com/photo-1595955707802-6b2ecef7cc14?w=600&h=400&fit=crop",
    date: "15 Dhjetor 2023",
    category: "Shkencë",
    readTime: "8 min lexim",
  },
  {
    id: 6,
    title: "Qëndrueshmëria e parfumit: si ta bëni aromën të zgjasë",
    excerpt:
      "Këshilla nga ekspertët për të maksimizuar qëndrueshmërinë e parfumit tuaj. Mësoni shkencën pas projeksionit dhe mbajtjes së aromës.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400&fit=crop",
    date: "8 Dhjetor 2023",
    category: "Këshilla",
    readTime: "5 min lexim",
  },
];

export default function JournalPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categories = [
    { value: "all", label: "Të gjitha" },
    { value: "edukim", label: "Edukim" },
    { value: "teknika", label: "Teknika" },
    { value: "udhezues", label: "Udhëzues" },
    { value: "shkence", label: "Shkencë" },
    { value: "keshilla", label: "Këshilla" },
    { value: "prapa skenave", label: "Prapa skenave" },
  ];

  const filteredArticles = selectedCategory === "all"
    ? articles
    : articles.filter(
        (article) =>
          article.category
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "") ===
          selectedCategory
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, ""),
      );

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-transparent to-gray-50 opacity-50" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center py-20">
          <div className="mb-8">
            <span className="text-xs tracking-widest text-gray-500 font-agrandir uppercase">
              16scents
            </span>
          </div>

          <h1 className="text-6xl sm:text-7xl md:text-8xl font-serif font-light mb-8 tracking-tight">
            Ditari
          </h1>

          <div className="w-24 h-px bg-gray-300 mx-auto mb-8" />

          <p className="text-lg sm:text-xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
            Histori, njohuri dhe eksplorime të parfumit, zejtarisë dhe artit të
            jetesës me qëllim.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b border-gray-200 py-6 bg-white sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-5 py-2 text-xs uppercase tracking-widest font-light border rounded-full transition-all duration-300 ${
                  selectedCategory === category.value
                    ? "bg-black text-white border-black"
                    : "bg-white text-gray-600 border-gray-300 hover:border-gray-400"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {selectedCategory === "all" && (
      <section className="py-16 sm:py-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <span className="inline-block px-4 py-1 bg-black text-white text-xs tracking-widest font-light uppercase">
              Zgjedhur
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <div className="flex items-center gap-4 text-xs text-gray-500 font-light">
                <span>{articles[0].date}</span>
                <span>•</span>
                <span>{articles[0].readTime}</span>
                <span>•</span>
                <span className="px-3 py-1 border border-gray-300 rounded-full">
                  {articles[0].category}
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light leading-tight">
                {articles[0].title}
              </h2>

              <p className="text-lg text-gray-700 font-light leading-relaxed">
                {articles[0].excerpt}
              </p>

              <button className="inline-flex items-center gap-2 text-sm font-light border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-all uppercase tracking-wide">
                Lexoni artikullin e plotë
                <span>→</span>
              </button>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative overflow-hidden rounded-lg group aspect-[4/3]">
                <Image
                  src={articles[0].image}
                  alt={articles[0].title}
                  fill
                  objectFit="cover"
                  className="group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-500" />
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Articles Grid */}
      <section className="py-20 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl sm:text-5xl font-serif font-light mb-6">
              Historitë më të reja
            </h2>
            <div className="w-20 h-px bg-gray-300 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            {(selectedCategory === "all"
              ? filteredArticles.slice(1)
              : filteredArticles
            ).map((article, index) => (
              <ArticleCard key={article.id} article={article} delay={index * 100} />
            ))}
          </div>

          {selectedCategory !== "all" && filteredArticles.length === 0 && (
            <p className="text-center text-gray-500 font-light">
              Nuk ka artikuj në këtë kategori.
            </p>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-b from-gray-50 to-white border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="mb-8">
            <div className="inline-block border border-gray-300 rounded-full px-6 py-2 mb-6">
              <span className="text-xs tracking-widest text-gray-600 font-light uppercase">
                Qëndroni të lidhur
              </span>
            </div>
          </div>

          <h2 className="text-4xl sm:text-5xl font-serif font-light mb-6">
            Abonohuni në ditarin tonë
          </h2>

          <div className="w-20 h-px bg-gray-300 mx-auto mb-8" />

          <p className="text-gray-600 font-light mb-10 leading-relaxed text-lg">
            Merrni historitë më të reja, njohuritë për parfumet dhe njoftimet
            ekskluzive drejtpërdrejt në kutinë tuaj.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Shkruani adresën tuaj të emailit"
              className="flex-1 px-6 py-4 border border-gray-300 focus:outline-none focus:border-black transition-colors font-light rounded"
            />
            <Button variant="primary">Abonohu</Button>
          </div>

          <p className="text-xs text-gray-500 font-light mt-6">
            Bashkohuni me mbi 10,000 lexues që besojnë 16scents
          </p>
        </div>
      </section>
    </div>
  );
}

// Article Card Component
function ArticleCard({ article, delay }: { article: Article; delay: number }) {
  return (
    <div
      className="group cursor-pointer hover:-translate-y-2 transition-transform duration-500"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative overflow-hidden rounded-xl mb-6 bg-gray-50 shadow-sm group-hover:shadow-xl transition-shadow duration-500 aspect-[4/3]">
        <Image
          src={article.image}
          alt={article.title}
          fill
          objectFit="cover"
          className="group-hover:scale-110 transition-transform duration-1000 ease-out"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs tracking-wider font-light uppercase rounded-full border border-gray-100 shadow-sm">
            {article.category}
          </span>
        </div>
      </div>

      <div className="space-y-4 px-2">
        <div className="flex items-center gap-3 text-xs text-gray-400 font-light tracking-wide uppercase">
          <span>{article.date}</span>
          <span>•</span>
          <span>{article.readTime}</span>
        </div>

        <h3 className="text-2xl font-serif font-light group-hover:text-gray-600 transition-colors leading-tight">
          {article.title}
        </h3>

        <p className="text-sm text-gray-600 font-light leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>

        <button className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-gray-900 group-hover:text-gray-600 transition-colors pt-2 border-b border-transparent group-hover:border-gray-200 pb-0.5">
          Lexo më shumë
          <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
        </button>
      </div>
    </div>
  );
}
