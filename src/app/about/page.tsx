import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Shield,
  CreditCard,
  Users,
  MapPin,
  Award,
  Car,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Cabriolet Motors LLC — founded by Antoine N. Witter, serving South Florida since 2009. Quality pre-owned vehicles sourced from reputable auctions. New Fort Lauderdale location coming soon.",
  openGraph: {
    title: "About Cabriolet Motors LLC",
    description:
      "Family-owned pre-owned vehicle dealer serving South Florida since 2009. Quality, trust, and personal service.",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-charcoal-800 py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brandPurple-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-heading font-semibold text-sm uppercase tracking-widest text-brandPurple-400 mb-3">
            Our Story
          </p>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white mb-4">
            About Cabriolet Motors
          </h1>
          <p className="text-lg text-slate-300 max-w-xl mx-auto">
            Built on trust. Driven by service. Proudly serving South Florida
            since 2009.
          </p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-heading font-semibold text-sm uppercase tracking-widest text-brandPurple-600 mb-3">
                Our Heritage
              </p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-charcoal-900 mb-6 leading-tight">
                From Witter Global Motors
                <br />
                <span className="text-brandPurple-600">
                  to Cabriolet Motors
                </span>
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Founded by Antoine N. Witter, Cabriolet Motors has roots going
                  back to 2009 when Antoine opened his first dealership under
                  Witter Global Motors. With a passion for the automotive
                  industry and a commitment to honest, personal service, he
                  built a reputation in the South Florida community for
                  trustworthy vehicle sales.
                </p>
                <p>
                  Today, Cabriolet Motors continues that legacy with a refined
                  approach to the pre-owned vehicle market. We specialize in
                  sourcing quality vehicles from reputable auction networks,
                  ensuring every car that reaches our customers meets our high
                  standards for quality and value.
                </p>
                <p>
                  Our philosophy is simple: treat every customer like family.
                  When you buy from Cabriolet Motors, you&apos;re not just
                  getting a vehicle — you&apos;re getting a partner who stands
                  behind every sale and is just a phone call away whenever you
                  need us.
                </p>
              </div>
            </div>

            {/* Timeline visual */}
            <div className="space-y-6">
              {[
                {
                  year: "2009",
                  title: "Witter Global Motors Founded",
                  desc: "Antoine N. Witter opens his first dealership, laying the foundation for a trusted automotive business in South Florida.",
                  icon: Award,
                },
                {
                  year: "2009–2023",
                  title: "Building Relationships",
                  desc: "Years of serving the community, developing auction sourcing expertise, and building lasting customer relationships.",
                  icon: Users,
                },
                {
                  year: "2024",
                  title: "Cabriolet Motors LLC",
                  desc: "The business evolves into Cabriolet Motors LLC — same values, refined approach, and a focus on full ownership of the customer experience.",
                  icon: Car,
                },
                {
                  year: "Coming Soon",
                  title: "New Fort Lauderdale Location",
                  desc: "A new brick-and-mortar showroom in Fort Lauderdale to better serve our growing South Florida customer base.",
                  icon: MapPin,
                },
              ].map((item, i) => (
                <div key={item.year} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-xl bg-brandPurple-50 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-brandPurple-600" />
                    </div>
                    {i < 3 && (
                      <div className="w-px h-full bg-brandPurple-200 my-2" />
                    )}
                  </div>
                  <div className="pb-6">
                    <p className="text-xs font-bold text-brandPurple-600 uppercase tracking-wider mb-1">
                      {item.year}
                    </p>
                    <h3 className="font-heading font-bold text-lg text-charcoal-900 mb-1">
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
        </div>
      </section>

      {/* How We Source */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-heading font-semibold text-sm uppercase tracking-widest text-brandPurple-600 mb-3">
              Our Process
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-charcoal-900 purple-underline">
              How We Source Our Vehicles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Auction Selection",
                desc: "We attend reputable auction networks across South Florida, selecting only vehicles that meet our quality standards. We look at history, condition, and value.",
                icon: Shield,
              },
              {
                step: "02",
                title: "Quality Review",
                desc: "Every vehicle goes through our review process. We verify auction records, assess condition, and ensure the vehicle represents genuine value for our customers.",
                icon: Award,
              },
              {
                step: "03",
                title: "Competitive Pricing",
                desc: "We price every vehicle competitively for the South Florida market. No hidden fees, no games — just fair, transparent pricing you can trust.",
                icon: Car,
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-8 shadow-vehicle hover:shadow-vehicle-hover transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-heading font-black text-3xl text-brandPurple-200">
                    {item.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-brandPurple-50 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-brandPurple-600" />
                  </div>
                </div>
                <h3 className="font-heading font-bold text-xl text-charcoal-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credit Assistance */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-charcoal-900 to-charcoal-950 rounded-3xl p-10 lg:p-16 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brandPurple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brandPurple-500/15 mb-6">
                  <CreditCard className="w-7 h-7 text-brandPurple-400" />
                </div>
                <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-4 leading-tight">
                  Credit Assistance
                  <br />
                  <span className="text-brandPurple-400">Available</span>
                </h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                  We understand that credit challenges shouldn&apos;t keep you
                  from reliable transportation. That&apos;s why we work with
                  trusted credit repair partners who can help you improve your
                  score and get approved for financing.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Whether you&apos;re rebuilding after a setback or building
                  credit for the first time, our partners offer personalized
                  guidance to help you get behind the wheel.
                </p>
              </div>
              <div className="flex justify-center lg:justify-end">
                <Link
                  href="/contact?subject=credit"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-brandPurple-500 hover:bg-brandPurple-400 text-charcoal-950 font-bold text-base rounded-xl transition-all duration-200 shadow-brandPurple hover:shadow-lg hover:-translate-y-0.5"
                >
                  Ask About Credit Help
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Location Announcement */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-brandPurple-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brandPurple-100 mb-6">
            <MapPin className="w-8 h-8 text-brandPurple-600" />
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-charcoal-900 mb-4">
            New Location Coming Soon
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            Exciting news — we&apos;re opening a new brick-and-mortar location
            in Fort Lauderdale. A dedicated showroom where you can browse
            vehicles in person and experience the Cabriolet Motors difference
            firsthand. Stay tuned for our grand opening announcement.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-brandPurple-600 hover:text-brandPurple-700 font-semibold transition-colors"
          >
            Get Notified When We Open
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
