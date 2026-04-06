"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "Inventory" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="relative w-56 h-16">
              <Image
                src="/assets/client-logo.png"
                alt="Cabriolet Motors LLC"
                fill
                className="object-contain object-left drop-shadow-md"
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-[15px] font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-charcoal-800 bg-charcoal-50"
                      : "text-slate-600 hover:text-charcoal-800 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:9548164669"
              className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-charcoal-800 transition-colors"
            >
              <Phone className="w-4 h-4" />
              (954) 816-4669
            </a>
            <Link
              href="/contact?subject=credit"
              className="inline-flex items-center px-5 py-2.5 bg-brandPurple-500 hover:bg-brandPurple-600 text-charcoal-900 font-semibold text-sm rounded-lg transition-all duration-200 shadow-sm hover:shadow-brandPurple"
            >
              Get Credit Help
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden pb-6 pt-2 border-t border-slate-100 animate-fade-in">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? "text-charcoal-800 bg-charcoal-50"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3">
              <a
                href="tel:9548164669"
                className="flex items-center gap-2 px-4 py-2 text-slate-700 font-medium"
              >
                <Phone className="w-4 h-4" />
                (954) 816-4669
              </a>
              <Link
                href="/contact?subject=credit"
                onClick={() => setMobileOpen(false)}
                className="mx-4 text-center px-5 py-3 bg-brandPurple-500 hover:bg-brandPurple-600 text-charcoal-900 font-semibold rounded-lg transition-colors"
              >
                Get Credit Help
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
