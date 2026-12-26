import Link from "next/link";
import BrandMark from "./BrandMark";

const groups = [
  {
    title: "Koleksioni",
    links: [
      { name: "Të gjitha parfumet", href: "/fragrances" },
      { name: "Për femra", href: "/fragrances?category=women" },
      { name: "Për meshkuj", href: "/fragrances?category=men" },
      { name: "Unisex", href: "/fragrances?category=uni" },
      { name: "Gjej parfumin", href: "/gjej-parfumin" },
    ],
  },
  {
    title: "16 Scents",
    links: [
      { name: "Kontakt", href: "/contact" },
      { name: "Kushtet", href: "/policies#showcase-terms" },
      { name: "Privatësia", href: "/policies#privacy-policy" },
    ],
  },
  {
    title: "Na ndiqni",
    links: [
      { name: "Instagram", href: "https://www.instagram.com/16scents" },
      { name: "Facebook", href: "https://www.facebook.com/16scents" },
      { name: "Twitter", href: "https://twitter.com/16scents" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-petal">
      <div className="shell pb-10 pt-16 lg:pt-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <BrandMark className="h-24 w-auto text-brass-light lg:h-32" />
            <p className="mt-6 max-w-[26ch]">
              Luks i qetë. Parfume të krijuara me kujdes që flasin butë.
            </p>
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="text-xl">{group.title}</h2>
              <ul className="mt-3">
                {group.links.map((link) => {
                  const className =
                    "inline-block py-1.5 text-petal/80 decoration-1 underline-offset-4 hover:text-white hover:underline";
                  return (
                    <li key={link.href}>
                      {link.href.startsWith("http") ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={className}
                        >
                          {link.name}
                        </a>
                      ) : (
                        <Link href={link.href} className={className}>
                          {link.name}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 text-petal/80">
          <p>© 2026 16 Scents. Të gjitha të drejtat e rezervuara.</p>
          <a
            href="#"
            className="py-1.5 decoration-1 underline-offset-4 hover:text-white hover:underline"
          >
            Kthehu lart
          </a>
        </div>
      </div>
    </footer>
  );
}
