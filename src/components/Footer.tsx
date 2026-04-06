import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { FacebookIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <div className="relative w-56 h-28">
                <Image
                  src="/assets/client-logo.png"
                  alt="Cabriolet Motors LLC"
                  fill
                  className="object-contain object-left drop-shadow-md"
                />
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              South Florida&apos;s trusted source for quality pre-owned
              vehicles. Auction-sourced, competitively priced, and backed by
              years of automotive expertise.
            </p>
            {/* Social: Facebook Marketplace */}
            <a
              href="https://www.facebook.com/marketplace"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-brandPurple-400 transition-colors"
              aria-label="Find us on Facebook Marketplace"
            >
              <FacebookIcon className="w-5 h-5" />
              <span>Facebook Marketplace</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-brandPurple-400 mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/inventory", label: "View Inventory" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
                {
                  href: "/contact?subject=credit",
                  label: "Credit Assistance",
                },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-brandPurple-400 mb-6">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:9548164669"
                  className="flex items-start gap-3 text-slate-400 hover:text-white text-sm transition-colors group"
                >
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-brandPurple-500 group-hover:text-brandPurple-400" />
                  (954) 816-4669
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@cabrioletmotorsfl.com"
                  className="flex items-start gap-3 text-slate-400 hover:text-white text-sm transition-colors group"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-brandPurple-500 group-hover:text-brandPurple-400" />
                  info@cabrioletmotorsfl.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-slate-400 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-brandPurple-500" />
                  {/* TODO: Update with confirmed Fort Lauderdale address */}
                  <span>
                    Fort Lauderdale, FL
                    <br />
                    <span className="text-xs text-slate-500">
                      New location coming soon
                    </span>
                  </span>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-slate-400 text-sm">
                  <Clock className="w-4 h-4 mt-0.5 shrink-0 text-brandPurple-500" />
                  {/* TODO: Confirm business hours with client */}
                  <span>
                    Mon – Sat: 9:00 AM – 7:00 PM
                    <br />
                    Sun: By Appointment
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* CTA Column */}
          <div>
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-brandPurple-400 mb-6">
              Get Started
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Looking for a specific vehicle? Let us know what you need and
              we&apos;ll source it from auction for you.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-brandPurple-500 hover:bg-brandPurple-600 text-charcoal-900 font-semibold text-sm rounded-lg transition-all duration-200 shadow-sm hover:shadow-brandPurple"
            >
              Contact Us Today
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            &copy; {new Date().getFullYear()} Cabriolet Motors LLC. All Rights
            Reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Serving Fort Lauderdale &amp; South Florida
          </p>
        </div>
      </div>
    </footer>
  );
}
