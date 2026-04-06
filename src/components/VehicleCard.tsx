import Image from "next/image";
import Link from "next/link";
import { Gauge, Calendar, Fuel } from "lucide-react";
import { Vehicle } from "@/lib/types";
import { formatPrice, formatMileage } from "@/data/vehicles";

interface VehicleCardProps {
  vehicle: Vehicle;
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const title = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;

  return (
    <Link
      href={`/inventory/${vehicle.slug}`}
      className="vehicle-card group block bg-white rounded-2xl overflow-hidden shadow-vehicle hover:shadow-vehicle-hover transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        {/* Placeholder gradient as skeleton/fallback */}
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-800 to-charcoal-950 flex items-center justify-center">
          <div className="text-center">
            <p className="font-heading font-bold text-white/90 text-lg">
              {vehicle.make}
            </p>
            <p className="font-heading text-brandPurple-400 text-sm">
              {vehicle.model}
            </p>
          </div>
        </div>
        
        {/* Actual Image */}
        {vehicle.images?.[0] && (
          <Image
            src={vehicle.images[0]}
            alt={title}
            fill
            className="object-cover z-10 transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}

        {/* Status badge */}
        {vehicle.status === "pending" && (
          <div className="absolute top-3 left-3 z-20 px-3 py-1 bg-amber-500 text-white text-xs font-bold rounded-full uppercase tracking-wider shadow-lg">
            Sale Pending
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title + Price */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="font-heading font-bold text-lg text-charcoal-900 leading-tight group-hover:text-charcoal-700 transition-colors">
              {title}
            </h3>
            <p className="text-sm text-slate-500 mt-0.5">{vehicle.trim}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-heading font-bold text-xl text-brandPurple-600">
              {formatPrice(vehicle.price)}
            </p>
          </div>
        </div>

        {/* Specs Row */}
        <div className="flex items-center gap-4 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-slate-500 text-sm">
            <Gauge className="w-4 h-4" />
            <span>{formatMileage(vehicle.mileage)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500 text-sm">
            <Calendar className="w-4 h-4" />
            <span>{vehicle.year}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500 text-sm">
            <Fuel className="w-4 h-4" />
            <span>{vehicle.fuelType}</span>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-4">
          <span className="inline-flex items-center text-sm font-semibold text-charcoal-800 group-hover:text-brandPurple-600 transition-colors">
            View Details
            <svg
              className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
