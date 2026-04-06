import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Gauge,
  Palette,
  Cog,
  Fuel,
  Car,
  Hash,
  Calendar,
  CircleDot,
  CheckCircle2,
} from "lucide-react";
import { vehicles, getVehicleBySlug, formatPrice, formatMileage } from "@/data/vehicles";
import { VehicleJsonLd } from "@/components/JsonLd";
import VehicleCard from "@/components/VehicleCard";
import InquiryForm from "@/components/InquiryForm";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const vehicle = getVehicleBySlug(params.slug);
  if (!vehicle) return { title: "Vehicle Not Found" };

  const title = `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`;
  return {
    title,
    description: `${title} — ${formatMileage(vehicle.mileage)}, ${vehicle.exteriorColor}, ${formatPrice(vehicle.price)}. ${vehicle.description.slice(0, 120)}...`,
    openGraph: {
      title: `${title} | Cabriolet Motors LLC`,
      description: `${formatPrice(vehicle.price)} — ${formatMileage(vehicle.mileage)}. ${vehicle.description.slice(0, 120)}...`,
      images: [{ url: vehicle.images[0], width: 1200, height: 630 }],
    },
  };
}

export default function VehicleDetailPage({ params }: PageProps) {
  const vehicle = getVehicleBySlug(params.slug);
  if (!vehicle) notFound();

  const title = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
  const fullTitle = `${title} ${vehicle.trim}`;

  // Get related vehicles (same make or similar price range, excluding current)
  const related = vehicles
    .filter(
      (v) =>
        v.slug !== vehicle.slug &&
        (v.make === vehicle.make ||
          Math.abs(v.price - vehicle.price) < 10000)
    )
    .slice(0, 3);

  const specs = [
    { label: "Year", value: vehicle.year.toString(), icon: Calendar },
    { label: "Make", value: vehicle.make, icon: Car },
    { label: "Model", value: `${vehicle.model} ${vehicle.trim}`, icon: Car },
    { label: "Mileage", value: formatMileage(vehicle.mileage), icon: Gauge },
    { label: "Exterior Color", value: vehicle.exteriorColor, icon: Palette },
    { label: "Interior Color", value: vehicle.interiorColor, icon: CircleDot },
    { label: "Transmission", value: vehicle.transmission, icon: Cog },
    { label: "Engine", value: vehicle.engine, icon: Cog },
    { label: "Drivetrain", value: vehicle.drivetrain, icon: Car },
    { label: "Fuel Type", value: vehicle.fuelType, icon: Fuel },
    { label: "VIN", value: vehicle.vin, icon: Hash },
  ];

  return (
    <>
      <VehicleJsonLd
        name={fullTitle}
        description={vehicle.description}
        image={`https://cabrioletmotorsfl.com${vehicle.images[0]}`}
        price={vehicle.price}
        mileage={vehicle.mileage}
        year={vehicle.year}
        make={vehicle.make}
        model={vehicle.model}
        vin={vehicle.vin}
        color={vehicle.exteriorColor}
        url={`https://cabrioletmotorsfl.com/inventory/${vehicle.slug}`}
      />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/inventory"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-navy-800 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Inventory
          </Link>
        </div>
      </div>

      {/* Vehicle Detail */}
      <section className="py-8 lg:py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Left: Images + Specs */}
            <div className="lg:col-span-3">
              {/* Main Image / Gallery Placeholder */}
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-navy-800 to-navy-950 aspect-[16/10] relative mb-4">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="font-heading font-bold text-white/90 text-2xl">
                      {vehicle.make}
                    </p>
                    <p className="font-heading text-champagne-400 text-lg">
                      {vehicle.model} {vehicle.trim}
                    </p>
                    <p className="text-white/40 text-sm mt-3">
                      Vehicle photos coming soon
                    </p>
                  </div>
                </div>
              </div>

              {/* Thumbnail Grid */}
              <div className="grid grid-cols-4 gap-3 mb-10">
                {vehicle.images.map((_, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 aspect-[4/3] flex items-center justify-center"
                  >
                    <span className="text-white/30 text-xs font-medium">
                      Photo {i + 1}
                    </span>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="mb-10">
                <h2 className="font-heading font-bold text-xl text-navy-900 mb-3">
                  About This Vehicle
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  {vehicle.description}
                </p>
              </div>

              {/* Specs Table */}
              <div className="mb-10">
                <h2 className="font-heading font-bold text-xl text-navy-900 mb-4">
                  Specifications
                </h2>
                <div className="bg-white rounded-2xl shadow-vehicle overflow-hidden">
                  {specs.map((spec, i) => (
                    <div
                      key={spec.label}
                      className={`flex items-center justify-between px-6 py-4 ${
                        i < specs.length - 1 ? "border-b border-slate-50" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <spec.icon className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-500 font-medium">
                          {spec.label}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-navy-900">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              {vehicle.features.length > 0 && (
                <div>
                  <h2 className="font-heading font-bold text-xl text-navy-900 mb-4">
                    Key Features
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {vehicle.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2.5 px-4 py-3 bg-white rounded-xl shadow-sm"
                      >
                        <CheckCircle2 className="w-4 h-4 text-champagne-500 shrink-0" />
                        <span className="text-sm text-slate-700 font-medium">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Price + Inquiry Form */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 space-y-6">
                {/* Price Card */}
                <div className="bg-white rounded-2xl shadow-vehicle p-6 lg:p-8">
                  <h1 className="font-heading font-bold text-2xl text-navy-900 mb-1">
                    {fullTitle}
                  </h1>
                  <div className="flex items-center gap-3 text-sm text-slate-500 mb-5">
                    <span>{formatMileage(vehicle.mileage)}</span>
                    <span className="text-slate-300">|</span>
                    <span>{vehicle.exteriorColor}</span>
                    <span className="text-slate-300">|</span>
                    <span>{vehicle.drivetrain}</span>
                  </div>

                  <div className="flex items-end gap-2 mb-6 pb-6 border-b border-slate-100">
                    <span className="font-heading font-black text-4xl text-champagne-600">
                      {formatPrice(vehicle.price)}
                    </span>
                  </div>

                  {/* Quick contact */}
                  <div className="space-y-3">
                    <a
                      href="tel:9548164669"
                      className="flex items-center justify-center gap-2 w-full py-3.5 bg-navy-900 hover:bg-navy-800 text-white font-semibold rounded-xl transition-colors"
                    >
                      Call (954) 816-4669
                    </a>
                    <a
                      href={`mailto:info@cabrioletmotorsfl.com?subject=Inquiry: ${fullTitle}&body=I'm interested in the ${fullTitle} (${formatPrice(vehicle.price)}). Please contact me with more details.`}
                      className="flex items-center justify-center gap-2 w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-navy-900 font-semibold rounded-xl transition-colors"
                    >
                      Email Us
                    </a>
                  </div>
                </div>

                {/* Inquiry Form */}
                <div className="bg-white rounded-2xl shadow-vehicle p-6 lg:p-8">
                  <h2 className="font-heading font-bold text-xl text-navy-900 mb-2">
                    Inquire About This Vehicle
                  </h2>
                  <p className="text-slate-500 text-sm mb-6">
                    Interested? Send us a message and we&apos;ll get back to you
                    right away.
                  </p>
                  <InquiryForm
                    defaultSubject="Vehicle Inquiry"
                    defaultMessage={`I'm interested in the ${fullTitle} listed at ${formatPrice(vehicle.price)}. Please contact me with more details.`}
                    vehicleName={fullTitle}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Vehicles */}
      {related.length > 0 && (
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-bold text-2xl text-navy-900 mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((v) => (
                <VehicleCard key={v.slug} vehicle={v} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
