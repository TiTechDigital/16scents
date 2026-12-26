"use client";

import Image from "next/image";
import Link from "next/link";
import { BottleShadow } from "@/components/BottleStage";
import LabelWave from "@/components/LabelWave";
import { usePageContent } from "@/hooks/usePageContent";

export default function AboutPage() {
  const text = usePageContent("About");

  const values = [
    {
      title: text("Values", "Card 1 Title", "Zejtaria"),
      description: text(
        "Values",
        "Card 1 Description",
        "Vëmendje e përpiktë ndaj çdo detaji. Ne punojmë me parfumerë mjeshtër për të krijuar aroma që zgjasin.",
      ),
    },
    {
      title: text("Values", "Card 2 Title", "Minimalizmi"),
      description: text(
        "Values",
        "Card 2 Description",
        "Më pak është më shumë. Dizajnet tona janë të pastra dhe të përjetshme. Ne besojmë se eleganca flet me zë të lartë në heshtje.",
      ),
    },
    {
      title: text("Values", "Card 3 Title", "Autenticiteti"),
      description: text(
        "Values",
        "Card 3 Description",
        "Pa shkurtore. Pa shtesa të panevojshme. Vetëm aromë e pastër dhe e përqendruar që tregon një histori.",
      ),
    },
  ];

  const features = [
    {
      title: text("Commitment", "Feature 1 Title", "Burim etik"),
      description: text(
        "Commitment",
        "Feature 1 Description",
        "Përbërës të buruar me respekt për natyrën dhe komunitetet.",
      ),
    },
    {
      title: text("Commitment", "Feature 2 Title", "Krijim i qëndrueshëm"),
      description: text(
        "Commitment",
        "Feature 2 Description",
        "Procese të dizajnuara për të minimizuar ndikimin mjedisor.",
      ),
    },
  ];

  return (
    <main>
      <section className="grid overflow-hidden bg-petal lg:min-h-svh lg:grid-cols-2">
        <div className="pl-shell relative z-10 flex flex-col justify-center pb-12 pr-5 pt-32 lg:py-40">
          <h1 className="text-6xl sm:text-7xl xl:text-8xl">
            {text("Hero", "Title", "Historia jonë")}
          </h1>
          <p className="mt-6 max-w-[34ch] text-xl">
            {text(
              "Hero",
              "Description",
              "Ne besojmë në luksin e qetë, dizajnin e menduar dhe aromën e përjetshme.",
            )}
          </p>
        </div>
        <div className="relative h-[106vw] lg:h-auto">
          <div className="absolute left-1/2 top-[2%] w-[70%] -translate-x-1/2 lg:top-auto lg:bottom-[7svh] lg:w-[min(68%,56svh)]">
            <LabelWave className="text-rose" />
            <BottleShadow />
            <Image
              src="/assets/packaging/coco-vanilla-30ml.webp"
              alt={text(
                "Our Story",
                "Image Alt Text",
                "Shishja 16 Scents Coco Vanilla, 30 ml",
              )}
              width={814}
              height={1118}
              priority
              sizes="(max-width: 1024px) 76vw, 40vw"
              className="relative w-full"
            />
          </div>
        </div>
      </section>

      <section className="shell grid gap-8 py-24 lg:grid-cols-12 lg:py-36">
        <h2 className="text-4xl lg:col-span-4 lg:text-5xl">
          {text("Our Story", "Title", "Filozofia jonë")}
        </h2>
        <div className="space-y-6 text-lg lg:col-span-7 lg:col-start-6 lg:text-xl lg:leading-relaxed">
          <p>
            {text(
              "Our Story",
              "Paragraph 1",
              "16scents lindi nga një bindje e thjeshtë: se eleganca e vërtetë kërkon përmbajtje. Në një botë teprice, ne zgjodhëm thjeshtësinë. Në një kulturë zhurme, ne zgjodhëm qetësinë.",
            )}
          </p>
          <p>
            {text(
              "Our Story",
              "Paragraph 2",
              "Çdo aromë krijohet me qëllim, duke përdorur vetëm përbërësit më të mirë. Ne besojmë se një aromë duhet të evoluojë me ju gjatë ditës, duke u bërë pjesë e historisë tuaj pa e mbuluar atë.",
            )}
          </p>
          <p>
            {text(
              "Our Story",
              "Paragraph 3",
              "Nga koncepti në shishe, çdo detaj pasqyron përkushtimin tonë ndaj cilësisë dhe autenticitetit. 16scents nuk është thjesht një aromë, është një filozofi.",
            )}
          </p>
        </div>
      </section>

      {/* Set out like the black label: a frame inside a frame */}
      <section className="bg-ink p-4 text-petal sm:p-6 lg:p-8">
        <div className="border border-petal/50 py-20 lg:py-28">
          <div className="shell">
            <h2 className="text-4xl lg:text-5xl">
              {text("Values", "Title", "Vlerat tona")}
            </h2>
            <dl className="mt-12 grid gap-12 md:grid-cols-3 lg:mt-20 lg:gap-16">
              {values.map((value) => (
                <div key={value.title}>
                  <dt className="font-display text-3xl">{value.title}</dt>
                  <dd className="mt-3 max-w-[40ch] text-petal/85">
                    {value.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="grid bg-straw lg:grid-cols-2">
        <div className="relative order-last flex justify-center pt-4 lg:order-first lg:pt-24">
          <Image
            src="/assets/packaging/black-orchid-50ml.webp"
            alt={text(
              "Commitment",
              "Image Alt Text",
              "Shishja 16 Scents Black Orchid, Extrait de Parfum, 50 ml",
            )}
            width={627}
            height={1190}
            sizes="(max-width: 1024px) 62vw, 30vw"
            className="-mb-[12%] w-[62%] self-end lg:w-[56%]"
          />
        </div>
        <div className="shell py-20 lg:ml-0 lg:max-w-[42rem] lg:self-center lg:py-32">
          <h2 className="text-4xl lg:text-5xl">
            {text("Commitment", "Title", "Përkushtimi ynë")}
          </h2>
          <p className="mt-6 text-lg">
            {text(
              "Commitment",
              "Paragraph 1",
              "Në një botë që feston tepricën, ne festojmë përmbajtjen. Çdo aromë 16scents është një bisedë mes jush dhe aromës: intime, personale, kurrë kërkuese.",
            )}
          </p>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature.title}>
                <dt className="font-display text-2xl">{feature.title}</dt>
                <dd className="mt-2">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="relative bg-rose py-24 lg:py-32">
        <div className="shell">
          <h2 className="text-5xl lg:text-7xl">
            {text("CTA", "Title", "Përjetoni thelbin")}
          </h2>
          <p className="mt-5 max-w-[44ch] text-lg">
            {text(
              "CTA",
              "Description",
              "Zbuloni parfumet që përcaktojnë luksin e qetë dhe gjeni aromën tuaj firmë.",
            )}
          </p>
          <Link href="/fragrances" className="btn mt-8">
            {text("CTA", "Button Text", "Zbuloni koleksionin")}
          </Link>
        </div>
      </section>
    </main>
  );
}
