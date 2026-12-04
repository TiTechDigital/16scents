"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Bars3Icon,
  XMarkIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

type SearchProduct = {
  id: string;
  name: string;
  tagline: string;
  image?: string;
};

function isValidImageUrl(value?: string): boolean {
  return Boolean(
    value &&
    (value.startsWith("http") ||
      value.startsWith("/") ||
      value.startsWith("./")),
  );
}

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileAnimating, setIsMobileAnimating] = useState(false);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchProduct[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileAnimating(false);
    setTimeout(() => setIsMobileMenuOpen(false), 300);
  };

  const openMobileMenu = () => {
    setIsMobileMenuOpen(true);
    setTimeout(() => setIsMobileAnimating(true), 10);
  };

  const toggleMobileMenu = () => {
    if (isMobileMenuOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  };

  const closeSearchModal = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  const openSearchModal = () => {
    if (isMobileMenuOpen) {
      closeMobileMenu();
    }
    setIsSearchOpen(true);
  };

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
            image: typeof item.image === "string" ? item.image : undefined,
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
    if (isMobileAnimating || isSearchOpen) {
      document.body.style.overflow = "hidden";
      return;
    }

    document.body.style.overflow = "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileAnimating, isSearchOpen]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80  backdrop-blur-md border-b border-gray-100  transition-all duration-300 animate-slide-down">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-agrandir font-semibold tracking-tighter hover:opacity-80 transition-opacity duration-300 text-black "
            style={{ letterSpacing: "-0.04em" }}
          >
            16scents
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex gap-10 items-center text-sm font-medium tracking-wide">
            {[
              { name: "Kryefaqja", href: "/" },
              { name: "Parfumet", href: "/fragrances" },
              { name: "Rreth nesh", href: "/about" },
              { name: "Kontakt", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative py-1 text-gray-600  hover:text-black  transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-black  transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Search & Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              onClick={openSearchModal}
              className="p-1 text-gray-600  hover:text-black  transition-colors duration-200"
              aria-label="Kërko parfume"
            >
              <MagnifyingGlassIcon className="h-6 w-6" aria-hidden="true" />
            </button>

            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="text-gray-600  hover:text-black  focus:outline-none"
              >
                {isMobileMenuOpen ? (
                  <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className={`fixed inset-0 z-[999] bg-black bg-opacity-50 md:hidden transition-opacity duration-300 ${
            isMobileAnimating ? "opacity-100" : "opacity-0"
          }`}
          onClick={toggleMobileMenu}
        ></div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className={`fixed inset-y-0 right-0 w-full max-w-xs bg-white/90  backdrop-blur-md z-[1000] flex flex-col shadow-lg transform transition-transform duration-300 ease-out ${
            isMobileAnimating ? "translate-x-0" : "translate-x-full"
          } overflow-y-auto`}
        >
          <div className="flex justify-between items-center p-4">
            <span aria-hidden="true" className="h-6 w-6" />
            <button
              onClick={toggleMobileMenu}
              className="text-gray-600  hover:text-black  focus:outline-none"
            >
              <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="flex flex-col items-center justify-center flex-grow space-y-8 pb-8">
            {[
              { name: "Kryefaqja", href: "/" },
              { name: "Parfumet", href: "/fragrances" },
              { name: "Rreth nesh", href: "/about" },
              { name: "Kontakt", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-2xl font-agrandir font-bold text-gray-800  hover:text-black  transition-colors duration-300"
                onClick={toggleMobileMenu}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="p-4 text-center border-t border-gray-200 ">
            <Link
              href="/"
              className="text-2xl font-agrandir font-semibold tracking-tighter hover:opacity-80 transition-opacity duration-300 text-black "
              style={{ letterSpacing: "-0.04em" }}
              onClick={toggleMobileMenu}
            >
              16scents
            </Link>
          </div>
        </div>
      )}

      {/* Search Modal Overlay */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[1000] bg-black/30 transition-opacity duration-300"
          onClick={closeSearchModal}
        />
      )}

      {/* Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[1001] flex items-center justify-center px-4 py-8">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl w-full max-w-lg border border-gray-200 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between gap-4">
              <h3 className="text-lg font-serif font-light text-gray-900">
                Kërko parfume
              </h3>
              <button
                onClick={closeSearchModal}
                className="p-1 text-gray-500 hover:text-black transition-colors"
                aria-label="Mbyll kërkimin"
              >
                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="relative group">
                <MagnifyingGlassIcon
                  className="h-5 w-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      closeSearchModal();
                    }
                  }}
                  placeholder="Kërko sipas emrit ose përshkrimit..."
                  autoFocus
                  className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-black bg-white text-gray-900 placeholder:text-gray-400 transition-all duration-300"
                />
              </div>

              <div className="max-h-[300px] overflow-y-auto rounded-xl border border-gray-200 bg-white">
                {searchQuery.trim() === "" ? (
                  <p className="px-4 py-5 text-sm text-gray-500 font-light">
                    Filloni të shkruani për sugjerime parfumesh.
                  </p>
                ) : isSearching ? (
                  <p className="px-4 py-5 text-sm text-gray-500 font-light">
                    Duke kërkuar...
                  </p>
                ) : searchResults.length === 0 ? (
                  <p className="px-4 py-5 text-sm text-gray-500 font-light">
                    Nuk u gjet asnjë parfum.
                  </p>
                ) : (
                  <ul className="divide-y divide-gray-100">
                    {searchResults.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/product/${product.id}`}
                          onClick={closeSearchModal}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                        >
                          <div className="relative h-12 w-12 rounded-lg border border-gray-200 bg-gray-50 overflow-hidden shrink-0">
                            {isValidImageUrl(product.image) ? (
                              <Image
                                src={product.image!}
                                alt={product.name}
                                fill
                                className="object-cover"
                                sizes="48px"
                              />
                            ) : (
                              <div className="h-full w-full flex items-center justify-center text-gray-500 text-sm font-serif">
                                {product.name.charAt(0).toUpperCase()}
                              </div>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-gray-500 truncate">
                              {product.tagline || "Eau de parfum"}
                            </p>
                          </div>


                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={closeSearchModal}
                  className="py-3 rounded-full border border-gray-300 text-gray-700 font-medium text-sm hover:border-gray-900 hover:text-black transition-colors duration-300"
                >
                  Mbyll
                </button>
                <Link
                  href={`/fragrances${searchQuery.trim() ? `?q=${encodeURIComponent(searchQuery)}` : ""}`}
                  onClick={closeSearchModal}
                  className="py-3 rounded-full bg-gray-900 text-white font-medium text-sm hover:bg-black transition-colors duration-300 text-center"
                >
                  Shiko të gjitha
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
