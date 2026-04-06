import { ShieldCheck, CreditCard, MapPin, Heart } from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    text: "Auction-Sourced Vehicles",
  },
  {
    icon: CreditCard,
    text: "Credit Assistance Available",
  },
  {
    icon: MapPin,
    text: "New Fort Lauderdale Location Coming Soon",
  },
  {
    icon: Heart,
    text: "Family-Owned & Operated Since 2009",
  },
];

export default function TrustBar() {
  return (
    <section className="bg-charcoal-900 py-5 relative overflow-hidden">
      {/* Subtle shimmer accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-800 to-charcoal-950 opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {trustItems.map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-3 justify-center sm:justify-start"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-brandPurple-500/15 shrink-0">
                <item.icon className="w-4 h-4 text-brandPurple-400" />
              </div>
              <span className="text-white/90 text-sm font-medium">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
