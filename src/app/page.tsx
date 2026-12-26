"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import BottleStage, { BottleShadow } from "@/components/BottleStage";
import BrandMark from "@/components/BrandMark";
import FragranceCard, {
  type FragranceSummary,
} from "@/components/FragranceCard";
import LabelWave from "@/components/LabelWave";
import NewsletterForm from "@/components/NewsletterForm";
import { usePageContent } from "@/hooks/usePageContent";
import { normalizeCategory } from "@/lib/category";

// The sixteen names shown on the home page, in order. If one is hidden or
// deleted in the admin panel, the next available perfume takes its place.
const SIXTEEN = [
  "coco-vanille",
  "tom-ford-black-orchid",
  "libre",
  "sauvage",
  "lost-cherry",
  "angels-share",
  "alien",
  "creed-aventus",
  "black-opium",
  "givenchy-gentleman",
  "good-girl",
  "ombre-nomade",
  "la-vie-est-belle",
  "naxos",
  "miss-dior",
  "bleu-de-chanel",
];

function pickSixteen(products: FragranceSummary[]) {
  const byId = new Map(products.map((item) => [item.id, item]));
  const picked = SIXTEEN.map((id) => byId.get(id)).filter(
    (item): item is FragranceSummary => Boolean(item),
  );
  const rest = products.filter((item) => !SIXTEEN.includes(item.id));
  return [...picked, ...rest].slice(0, 16);
}

export default function HomePage() {
  const text = usePageContent("Home");
  const [products, setProducts] = useState<FragranceSummary[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/products", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.products)) {
          setProducts(data.products);
        }
      })
      .catch(() => {
        // The rest of the page works without the list.
      });
    return () => {
      cancelled = true;
      // Coming back to the home page should not replay the opening.
      document.documentElement.dataset.intro = "done";
    };
  }, []);

  const womenCount = products.filter(
    (item) => normalizeCategory(item.category) === "women",
  ).length;
  const menCount = products.filter(
    (item) => normalizeCategory(item.category) === "men",
  ).length;

  // Only the first sentence is set large, however long the edited text is.
  const quote = text(
    "Philosophy",
    "Quote",
    "Ne besojmë se një parfum duhet të ndihet, jo të bërtasë.",
  )
    .trim()
    .match(/^.*?[.!?](?=\s|$)|^.+$/)?.[0];

  return (
    <main>
      <Hero />

      {/* Sixteen names */}
      <section id="featured-collection" className="scroll-mt-16 py-20 lg:py-32">
        <div className="shell">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl">
            {text("Featured Collection", "Title", "Përzgjedhja jonë")}
          </h2>
          <p className="mt-4 max-w-[64ch] text-lg text-ink-soft">
            {text(
              "Featured Collection",
              "Subtitle",
              "Gjashtëmbëdhjetë parfume për të nisur.",
            )}
          </p>
        </div>
        <SixteenNames items={pickSixteen(products)} total={products.length} />
      </section>

      {/* The two bottles */}
      <section
        id="packaging"
        aria-label="Dy shishet tona"
        className="shell grid scroll-mt-20 gap-3 md:grid-cols-2 md:gap-5"
      >
        <BottlePanel
          href="/fragrances?category=women"
          title="Për femra"
          detail="Shishja e rrumbullakët, 30 ml"
          action={
            womenCount ? `Shiko të ${womenCount} parfumet` : "Shiko parfumet"
          }
          image="/assets/packaging/coco-vanilla-30ml.webp"
          alt="Shishja e rrumbullakët 16 Scents Coco Vanilla, 30 ml"
          width={814}
          height={1118}
          tone="rose"
        />
        <BottlePanel
          href="/fragrances?category=men"
          title="Për meshkuj"
          detail="Shishja katrore, Extrait de Parfum, 50 ml"
          action={
            menCount ? `Shiko të ${menCount} parfumet` : "Shiko parfumet"
          }
          image="/assets/packaging/black-orchid-50ml.webp"
          alt="Shishja katrore 16 Scents Black Orchid, Extrait de Parfum, 50 ml"
          width={627}
          height={1190}
          tone="noir"
        />
      </section>

      {/* Philosophy and craft */}
      <section className="shell py-24 lg:py-40">
        <p className="max-w-[24ch] display text-balance text-4xl leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-7xl lg:leading-none">
          {quote}
        </p>
        <div className="mt-14 grid gap-8 lg:mt-24 lg:grid-cols-12">
          <h2 className="text-3xl lg:col-span-4 lg:col-start-5">
            {text("Craftsmanship", "Title", "Krijuar me kujdes")}
          </h2>
          <div className="space-y-5 text-lg lg:col-span-7 lg:col-start-5">
            <p>
              {text(
                "Craftsmanship",
                "Description 1",
                "Çdo shishe është rezultat i një vlerësimi të kujdesshëm. Ne punojmë me mjeshtër të parfumerisë për të krijuar aroma që janë njëkohësisht të përjetshme dhe bashkëkohore.",
              )}
            </p>
            <p>
              {text(
                "Craftsmanship",
                "Description 2",
                "Përkushtimi ynë ndaj cilësisë do të thotë të përdorim vetëm përbërësit më të mirë, në përqendrime të sakta, që aroma të zgjasë sa më gjatë.",
              )}
            </p>
            <Link href="/about" className="link inline-block py-2 font-medium">
              Lexo historinë tonë
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-rose py-20 lg:py-28">
        <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl">
              {text("Stay Updated", "Title", "Qëndroni në kontakt")}
            </h2>
            <p className="mt-4 max-w-[44ch] text-lg">
              {text(
                "Stay Updated",
                "Description",
                "Ju shkruajmë vetëm kur kemi parfume dhe lajme të reja.",
              )}
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </main>
  );
}

function Hero() {
  return (
    <section className="hero relative h-svh min-h-[600px] overflow-hidden bg-petal">
      {/* Bottles, with the page's rose running out of the label */}
      <div className="absolute bottom-[21svh] left-1/2 flex -translate-x-1/2 items-end gap-[calc(var(--b)*0.03)] lg:bottom-[9svh] lg:left-auto lg:right-[7vw] lg:translate-x-0">
        <div className="relative w-[var(--b)] shrink-0">
          <div className="hero-wave absolute inset-0">
            <LabelWave className="text-rose" />
          </div>
          <div className="hero-bottles relative">
            <BottleShadow />
            <Image
              src="/assets/packaging/coco-vanilla-30ml.webp"
              alt="Shishja 16 Scents Coco Vanilla, 30 ml"
              width={814}
              height={1118}
              priority
              sizes="(max-width: 1024px) 46vw, 25vw"
              quality={90}
              className="relative w-full"
            />
          </div>
        </div>
        <div className="hero-bottles relative w-[calc(var(--b)*0.84)] shrink-0">
          <BottleShadow />
          <Image
            src="/assets/packaging/black-orchid-50ml.webp"
            alt="Shishja 16 Scents Black Orchid, Extrait de Parfum, 50 ml"
            width={627}
            height={1190}
            priority
            sizes="(max-width: 1024px) 39vw, 21vw"
            quality={90}
            className="relative w-full"
          />
        </div>
      </div>

      <div className="hero-copy shell relative flex h-full flex-col justify-between pb-[5svh] pt-[calc(4rem+4svh)] lg:pb-[5svh] lg:pt-[calc(5rem+9svh)]">
        <h1 className="text-[clamp(2.75rem,min(13vw,8.2svh),4.5rem)] leading-[0.98] lg:text-[clamp(4rem,min(7.1vw,13.5svh),6.4rem)]">
          E qetë, <br />
          por e <br />
          paharrueshme
        </h1>
        <div className="lg:max-w-[25rem]">
          <p className="hidden text-lg leading-snug xl:[@media(min-height:820px)]:block">
            Parfume që bien butë mbi lëkurë dhe lënë gjurmë, pa u imponuar.
          </p>
          <Link href="/fragrances" className="action lg:mt-3">
            Zbulo koleksionin
          </Link>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hero-mark pointer-events-none absolute inset-0 grid place-items-center text-[#f3d28a]"
      >
        <BrandMark className="h-[34svh] w-auto" />
      </div>
    </section>
  );
}

function SixteenNames({
  items,
  total,
}: {
  items: FragranceSummary[];
  total: number;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = items.find((item) => item.id === activeId) ?? items[0];

  if (!active) {
    // Hold the space so the page does not jump when the list arrives.
    return <div className="min-h-[36rem] lg:min-h-[70rem]" />;
  }

  return (
    <>
      {/* Phones and tablets: whole cards only, swiped a screenful at a time */}
      <Shelf items={items} />

      {/* Desktop: point at a name and it is printed on the bottle */}
      <div className="shell mt-16 hidden grid-cols-12 gap-12 lg:grid">
        <div className="col-span-5">
          <div className="sticky top-28">
            <BottleStage
              name={active.name}
              category={active.category}
              sizes="26vw"
              className="h-[min(72svh,44rem)]"
            />
            <p className="mt-4 text-lg">{active.tagline}</p>
          </div>
        </div>
        <ul className="col-span-7">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={`/product/${item.id}`}
                onMouseEnter={() => setActiveId(item.id)}
                onFocus={() => setActiveId(item.id)}
                className={`display block py-1.5 text-5xl leading-[1.1] tracking-[-0.045em] transition-colors duration-200 xl:text-6xl xl:leading-[1.1] ${
                  item.id === active.id ? "text-ink" : "text-ink/55"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="shell mt-10 lg:mt-16">
        <Link href="/fragrances" className="action">
          Shiko të {total} parfumet
        </Link>
      </div>
    </>
  );
}

function Shelf({ items }: { items: FragranceSummary[] }) {
  const [progress, setProgress] = useState({ start: 0, size: 0 });

  const measure = (el: HTMLUListElement | null) => {
    if (!el || !el.scrollWidth) return;
    const next = {
      start: el.scrollLeft / el.scrollWidth,
      size: el.clientWidth / el.scrollWidth,
    };
    setProgress((prev) =>
      prev.start === next.start && prev.size === next.size ? prev : next,
    );
  };

  return (
    <div className="shell mt-10 lg:hidden">
      <ul
        ref={measure}
        onScroll={(e) => measure(e.currentTarget)}
        className="hide-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto"
      >
        {items.map((item) => (
          <li
            key={item.id}
            className="w-[calc((100%-0.75rem)/2)] shrink-0 snap-start odd:snap-always md:w-[calc((100%-2.25rem)/4)]"
          >
            <FragranceCard fragrance={item} />
          </li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="relative mt-8 h-[3px] overflow-hidden rounded-full bg-petal"
      >
        <div
          className="absolute inset-y-0 rounded-full bg-ink"
          style={{
            left: `${progress.start * 100}%`,
            width: `${progress.size * 100}%`,
          }}
        />
      </div>
    </div>
  );
}

function BottlePanel({
  href,
  title,
  detail,
  action,
  image,
  alt,
  width,
  height,
  tone,
}: {
  href: string;
  title: string;
  detail: string;
  action: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  tone: "rose" | "noir";
}) {
  const rose = tone === "rose";
  return (
    <Link
      href={href}
      className={`group relative isolate block h-[calc(var(--h)+12rem)] overflow-hidden rounded-[2rem] [--h:88vw] md:[--h:min(46vw,38rem)] lg:h-[calc(var(--h)+16rem)] ${
        rose ? "bg-petal text-ink" : "bg-straw text-petal"
      }`}
    >
      <div
        className="absolute left-1/2 top-8 h-[var(--h)] -translate-x-1/2 lg:top-12"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        <LabelWave className={rose ? "text-rose" : "text-ink"} />
        <BottleShadow />
        <Image
          src={image}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 768px) 66vw, 34vw"
          quality={90}
          className="relative h-full w-full"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 px-6 pb-7 lg:px-10 lg:pb-10">
        <h2 className="text-3xl lg:text-5xl">{title}</h2>
        <p className="mt-2">{detail}</p>
        <p className="link mt-3 inline-block font-medium group-hover:decoration-2">
          {action}
        </p>
      </div>
    </Link>
  );
}
