import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white  border-t border-gray-200 ">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <h3
              className="text-3xl font-agrandir font-bold tracking-tighter text-black "
              style={{ letterSpacing: "-0.04em" }}
            >
              16scents
            </h3>
            <p className="text-sm text-gray-600  font-light leading-relaxed max-w-xs">
              Luks i qetë. Parfume të krijuara me kujdes që flasin butë.
            </p>
          </div>

          {/* Collection */}
          <div>
            <h4 className="font-serif font-light mb-6 text-sm uppercase tracking-wide text-gray-900 ">
              Koleksioni
            </h4>
            <ul className="space-y-3 text-sm text-gray-600  font-light">
              <li>
                <Link
                  href="/fragrances"
                  className="hover:text-black  hover:pl-2 transition-all duration-300 block"
                >
                  Të gjitha parfumet
                </Link>
              </li>
              <li>
                <Link
                  href="/#featured-collection"
                  className="hover:text-black  hover:pl-2 transition-all duration-300 block"
                >
                  Koleksioni i zgjedhur
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-serif font-light mb-6 text-sm uppercase tracking-wide text-gray-900 ">
              Rreth nesh
            </h4>
            <ul className="space-y-3 text-sm text-gray-600  font-light">
              <li>
                <Link
                  href="/about"
                  className="hover:text-black  hover:pl-2 transition-all duration-300 block"
                >
                  Historia jonë
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-black  hover:pl-2 transition-all duration-300 block"
                >
                  Kontakt
                </Link>
              </li>
              <li>
                <Link
                  href="/policies"
                  className="hover:text-black  hover:pl-2 transition-all duration-300 block"
                >
                  Politikat
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-serif font-light mb-6 text-sm uppercase tracking-wide text-gray-900 ">
              Lidhu me ne
            </h4>
            <ul className="space-y-3 text-sm text-gray-600  font-light">
              <li>
                <a
                  href="https://www.instagram.com/16scents"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black  hover:pl-2 transition-all duration-300 block"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/16scents"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black  hover:pl-2 transition-all duration-300 block"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com/16scents"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black  hover:pl-2 transition-all duration-300 block"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-200  my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600  font-light">
          <p>
            &copy; 2026 <span className="font-agrandir">16scents</span>. Të gjitha
            të drejtat e rezervuara.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link
              href="/policies#showcase-terms"
              className="hover:text-black  transition-colors"
            >
              Kushtet
            </Link>
            <Link
              href="/policies#privacy-policy"
              className="hover:text-black  transition-colors"
            >
              Privatësia
            </Link>
            <Link
              href="/contact"
              className="hover:text-black  transition-colors"
            >
              Kontakt
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
