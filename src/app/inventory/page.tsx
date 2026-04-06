import type { Metadata } from "next";
import { vehicles } from "@/data/vehicles";
import VehicleFilter from "@/components/VehicleFilter";

export const metadata: Metadata = {
  title: "Inventory | Pre-Owned Vehicles",
  description:
    "Browse our current inventory of quality pre-owned vehicles. Auction-sourced, competitively priced. Search by make, model, year, and price. Cabriolet Motors, Fort Lauderdale FL.",
  openGraph: {
    title: "Vehicle Inventory | Cabriolet Motors LLC",
    description:
      "Browse quality pre-owned vehicles at Cabriolet Motors. Auction-sourced, competitively priced in Fort Lauderdale.",
  },
};

export default function InventoryPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-charcoal-800 py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brandPurple-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-heading font-semibold text-sm uppercase tracking-widest text-brandPurple-400 mb-3">
            Our Selection
          </p>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white mb-4">
            Vehicle Inventory
          </h1>
          <p className="text-lg text-slate-300 max-w-xl mx-auto">
            Every vehicle is sourced from reputable auctions, inspected, and
            priced competitively for the South Florida market.
          </p>
        </div>
      </section>

      {/* Inventory Section */}
      <section className="py-12 lg:py-16 bg-slate-50 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Phase 2: Connect to a vehicle inventory API (e.g., DealerSocket, vAuto, or a simple Supabase table) for real-time inventory management */}
          <VehicleFilter vehicles={vehicles} />
        </div>
      </section>
    </>
  );
}
