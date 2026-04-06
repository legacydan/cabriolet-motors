import Link from "next/link";
import {
  ArrowRight,
  CreditCard,
  Star,
  Shield,
  Handshake,
} from "lucide-react";
import { FacebookIcon } from "@/components/icons";
import TrustBar from "@/components/TrustBar";
import VehicleCard from "@/components/VehicleCard";
import { AutoDealerJsonLd } from "@/components/JsonLd";
import { getFeaturedVehicles } from "@/data/vehicles";
import Image from "next/image";

export default function HomePage() {
  const featured = getFeaturedVehicles(6);

  return (
    <>
      <AutoDealerJsonLd />

      {/* ═══════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-charcoal-800" />
          {/* Decorative light blurs */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brandPurple-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brandPurple-500/3 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
          {/* Subtle diagonal accents */}
          <div className="absolute inset-0 opacity-[0.03]">
            <svg
              className="w-full h-full"
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
            >
              <line x1="0" y1="900" x2="1440" y2="200" stroke="white" strokeWidth="1" />
              <line x1="0" y1="700" x2="1440" y2="0" stroke="white" strokeWidth="0.5" />
              <line x1="200" y1="900" x2="1440" y2="400" stroke="white" strokeWidth="0.5" />
            </svg>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="max-w-3xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8 animate-fade-in">
                <Star className="w-4 h-4 text-brandPurple-400" />
                <span className="text-brandPurple-300 text-sm font-medium">
                  Serving South Florida Since 2009
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.05] mb-6 animate-slide-up">
                South Florida&apos;s Trusted
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandPurple-400 to-brandPurple-300">
                  Pre-Owned Vehicle
                </span>
                <br />
                Source
              </h1>

              {/* Subheadline */}
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-xl animate-slide-up stagger-1 opacity-0">
                Quality vehicles sourced directly from auction. Browse our current
                inventory or inquire about a specific make and model.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 animate-slide-up stagger-2 opacity-0">
                <Link
                  href="/inventory"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brandPurple-500 hover:bg-brandPurple-400 text-charcoal-950 font-bold text-base rounded-xl transition-all duration-200 shadow-brandPurple hover:shadow-lg hover:-translate-y-0.5"
                >
                  View Inventory
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/15 backdrop-blur-sm text-white font-semibold text-base rounded-xl border border-white/20 transition-all duration-200 hover:-translate-y-0.5"
                >
                  Contact Us
                </Link>
              </div>

              {/* Quick stats */}
              <div className="flex gap-8 mt-14 animate-fade-in stagger-3 opacity-0">
                <div>
                  <p className="font-heading font-bold text-3xl text-white">15+</p>
                  <p className="text-sm text-slate-400 mt-1">Years in Business</p>
                </div>
                <div className="w-px bg-white/15" />
                <div>
                  <p className="font-heading font-bold text-3xl text-white">100%</p>
                  <p className="text-sm text-slate-400 mt-1">Auction Verified</p>
                </div>
                <div className="w-px bg-white/15" />
                <div>
                  <p className="font-heading font-bold text-3xl text-white">A+</p>
                  <p className="text-sm text-slate-400 mt-1">Customer Service</p>
                </div>
              </div>
            </div>

            {/* Hero Image Container */}
            <div className="hidden lg:block relative w-full h-[500px] lg:h-[650px] animate-fade-in group">
              <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(11,8,16,0.5)]">
                  {/* Subtle gradient overlay to blend perfectly into the charcoal background */}
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-charcoal-950/90 z-10 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent z-10 pointer-events-none opacity-80" />
                  
                  <Image
                    src="/assets/hero-graphic-car.png"
                    alt="Premium Pre-Owned Vehicle"
                    fill
                    className="object-cover object-right-bottom group-hover:scale-105 transition-transform duration-1000 ease-out mix-blend-multiply"
                    priority
                  />
              </div>
              
              {/* Floating Transparent Logo Overlay */}
              <div className="absolute bottom-8 lg:bottom-16 -left-8 lg:-left-16 z-20 w-64 h-24 lg:w-80 lg:h-32 transform group-hover:-translate-y-2 transition-transform duration-700 drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
                 <Image
                   src="/assets/client-logo.png"
                   alt="Cabriolet Motors Official Logo"
                   fill
                   className="object-contain"
                 />
              </div>
            </div>

          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Trust Bar */}
      <TrustBar />

      {/* ═══════════════════════════════════════════
          FEATURED INVENTORY
          ═══════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-heading font-semibold text-sm uppercase tracking-widest text-brandPurple-600 mb-3">
              Our Selection
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-charcoal-900 purple-underline">
              Current Vehicles
            </h2>
            <p className="mt-6 text-slate-500 max-w-xl mx-auto">
              Each vehicle is hand-selected from reputable auctions and priced
              competitively for the South Florida market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featured.map((vehicle) => (
              <VehicleCard key={vehicle.slug} vehicle={vehicle} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/inventory"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-charcoal-900 hover:bg-charcoal-800 text-white font-semibold rounded-xl transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              View All Inventory
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          WHY CHOOSE US
          ═══════════════════════════════════════════ */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-heading font-semibold text-sm uppercase tracking-widest text-brandPurple-600 mb-3">
                Why Cabriolet Motors
              </p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-charcoal-900 mb-6 leading-tight">
                More Than a Dealership.
                <br />
                <span className="text-brandPurple-600">A Relationship.</span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                Cabriolet Motors has been in the vehicle business since 2009. We
                specialize in quality pre-owned vehicles sourced from reputable
                auctions across South Florida. We&apos;re not just selling cars
                — we&apos;re building relationships.
              </p>

              <div className="space-y-5">
                {[
                  {
                    icon: Shield,
                    title: "Auction-Verified Quality",
                    desc: "Every vehicle comes from a reputable auction source with full history transparency.",
                  },
                  {
                    icon: CreditCard,
                    title: "Credit Assistance",
                    desc: "We work with trusted credit partners to help you get approved — even with less-than-perfect credit.",
                  },
                  {
                    icon: Handshake,
                    title: "Personal Service",
                    desc: "Family-owned means you work directly with the owner. No runaround, no pressure.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="shrink-0 w-11 h-11 rounded-xl bg-brandPurple-50 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-brandPurple-600" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-base text-charcoal-900 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-charcoal-900 to-charcoal-950 rounded-3xl p-10 lg:p-14 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-brandPurple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
                <div className="relative">
                  <p className="font-heading font-semibold text-sm uppercase tracking-widest text-brandPurple-400 mb-4">
                    Our Story
                  </p>
                  <h3 className="font-heading font-bold text-2xl lg:text-3xl mb-4 leading-tight">
                    Built on Trust.
                    <br />
                    Driven by Service.
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-8">
                    From Witter Global Motors in 2009 to Cabriolet Motors today,
                    our mission has remained the same: provide quality vehicles
                    at fair prices with honest, personal service.
                  </p>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-brandPurple-400 hover:text-brandPurple-300 font-semibold text-sm transition-colors"
                  >
                    Read Our Full Story
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div className="absolute -bottom-4 left-8 right-8 h-8 bg-charcoal-900/20 rounded-3xl blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CREDIT ASSISTANCE
          ═══════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-brandPurple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brandPurple-100 mb-6">
              <CreditCard className="w-8 h-8 text-brandPurple-600" />
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-charcoal-900 mb-4">
              Credit Assistance Available
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Don&apos;t let credit hold you back. We work with trusted credit
              partners to help you get behind the wheel. Whether you&apos;re
              rebuilding credit or starting fresh, we can help find a path to
              approval.
            </p>
            <Link
              href="/contact?subject=credit"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brandPurple-500 hover:bg-brandPurple-600 text-charcoal-900 font-bold text-base rounded-xl transition-all duration-200 shadow-brandPurple hover:shadow-lg hover:-translate-y-0.5"
            >
              Learn More About Credit Help
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FACEBOOK MARKETPLACE CTA
          ═══════════════════════════════════════════ */}
      <section className="py-16 bg-charcoal-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <FacebookIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-white">
                  Also Find Us on Facebook Marketplace
                </h3>
                <p className="text-slate-400 text-sm">
                  Browse our latest listings and message us directly.
                </p>
              </div>
            </div>
            {/* TODO: Replace with actual Facebook Marketplace profile link */}
            <a
              href="https://www.facebook.com/marketplace"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm rounded-xl border border-white/20 transition-all"
            >
              <FacebookIcon className="w-4 h-4" />
              View Marketplace Listings
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
