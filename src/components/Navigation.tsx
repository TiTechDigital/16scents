"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Bars2Icon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import BrandMark from "./BrandMark";

type SearchProduct = {
  id: string;
  name: string;
  tagline: string;
};

const links = [
  { name: "Parfumet", href: "/fragrances" },
  { name: "Rreth nesh", href: "/about" },
  { name: "Kontakt", href: "/contact" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchProduct[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const searchDialog = useRef<HTMLDialogElement>(null);
  const menuDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openSearch = () => {
    searchDialog.current?.showModal();
    setIsSearchOpen(true);
  };
  const closeSearch = () => searchDialog.current?.close();
  const onSearchClosed = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  const openMenu = () => {
    menuDialog.current?.showModal();
    setIsMenuOpen(true);
  };
  const closeMenu = () => menuDialog.current?.close();

  useEffect(() => {
    if (!isSearchOpen) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }

    const query = searchQuery.trim();
    if (!query) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }

    let cancelled = false;
    setIsSearching(true);

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/products?q=${encodeURIComponent(query)}`,
          { cache: "no-store" },
        );
        const data = await res.json().catch(() => ({}));

        if (cancelled) return;

        const products = Array.isArray(data.products)
          ? (data.products as Array<Record<string, unknown>>)
          : [];

        const mapped = products
          .map((item) => ({
            id: String(item.id ?? ""),
            name: String(item.name ?? ""),
            tagline: String(item.tagline ?? ""),
          }))
          .filter((item) => item.id && item.name)
          .slice(0, 6);

        setSearchResults(mapped);
      } catch {
        if (cancelled) return;
        setSearchResults([]);
      } finally {
        if (!cancelled) {
          setIsSearching(false);
        }
      }
    }, 220);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [isSearchOpen, searchQuery]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen || isSearchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, isSearchOpen]);

  const query = searchQuery.trim();

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          isScrolled ? "bg-white" : "bg-transparent"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between lg:h-20">
          <Link href="/" className="flex items-center gap-3">
            <BrandMark className="h-9 w-auto lg:h-10" />
            <span className="text-lg font-semibold leading-none">
              16 Scents
            </span>
          </Link>

          <div className="flex items-center gap-1 md:gap-8">
            <nav aria-label="Kryesore" className="hidden gap-8 md:flex">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={
                    pathname.startsWith(link.href) ? "page" : undefined
                  }
                  className="py-2 decoration-1 underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <button
              type="button"
              onClick={openSearch}
              className="grid h-11 w-11 place-items-center"
              aria-label="Kërko parfume"
            >
              <MagnifyingGlassIcon className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={openMenu}
              className="-mr-2 grid h-11 w-11 place-items-center md:hidden"
              aria-label="Hap menynë"
            >
              <Bars2Icon className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <dialog
        ref={menuDialog}
        onClose={() => setIsMenuOpen(false)}
        aria-label="Menyja"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-rose text-ink"
      >
        <div className="flex h-full flex-col">
          <div className="shell flex h-16 shrink-0 items-center justify-between">
            <BrandMark className="h-9 w-auto" />
            <button
              type="button"
              onClick={closeMenu}
              className="-mr-2 grid h-11 w-11 place-items-center"
              aria-label="Mbyll menynë"
            >
              <XMarkIcon className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>
          <nav
            aria-label="Menyja"
            className="shell mt-auto flex flex-col pb-14 font-display text-5xl leading-tight"
          >
            {[{ name: "Kryefaqja", href: "/" }, ...links].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="py-2"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </dialog>

      {/* Search */}
      <dialog
        ref={searchDialog}
        onClose={onSearchClosed}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeSearch();
        }}
        aria-label="Kërko parfume"
        className="m-0 w-full max-w-none bg-white text-ink backdrop:bg-ink/50"
      >
        <div className="shell pb-10 pt-6 lg:pb-14 lg:pt-8">
          <div className="flex items-end gap-4">
            <label className="flex-1">
              <span className="block text-sm text-ink-soft">
                Kërko sipas emrit ose përshkrimit
              </span>
              <input
                type="text"
                enterKeyHint="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                autoComplete="off"
                className="mt-1 w-full border-b border-ink bg-transparent pb-2 font-display text-4xl focus:outline-none focus-visible:border-b-2 lg:text-6xl"
              />
            </label>
            <button
              type="button"
              onClick={closeSearch}
              className="-mr-2 grid h-11 w-11 shrink-0 place-items-center"
              aria-label="Mbyll kërkimin"
            >
              <XMarkIcon className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 min-h-[8rem]" aria-live="polite">
            {query === "" ? null : isSearching ? (
              <p className="text-ink-soft">Duke kërkuar…</p>
            ) : searchResults.length === 0 ? (
              <p className="text-ink-soft">
                Asnjë parfum nuk përputhet me “{query}”. Provoni një emër ose
                një notë tjetër.
              </p>
            ) : (
              <>
                <ul className="grid gap-x-12 md:grid-cols-2">
                  {searchResults.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/product/${product.id}`}
                        onClick={closeSearch}
                        className="group block py-3"
                      >
                        <span className="font-display text-2xl decoration-1 underline-offset-4 group-hover:underline">
                          {product.name}
                        </span>
                        <span className="block text-ink-soft">
                          {product.tagline}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/fragrances?q=${encodeURIComponent(query)}`}
                  onClick={closeSearch}
                  className="link mt-4 inline-block py-2"
                >
                  Shiko të gjitha rezultatet
                </Link>
              </>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
