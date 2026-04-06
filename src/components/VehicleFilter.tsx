"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Vehicle } from "@/lib/types";
import VehicleCard from "./VehicleCard";

interface VehicleFilterProps {
  vehicles: Vehicle[];
}

export default function VehicleFilter({ vehicles }: VehicleFilterProps) {
  const [search, setSearch] = useState("");
  const [make, setMake] = useState("");
  const [yearRange, setYearRange] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const uniqueMakes = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.make))).sort(),
    [vehicles]
  );

  const filtered = useMemo(() => {
    return vehicles.filter((v) => {
      const searchLower = search.toLowerCase();
      const matchesSearch =
        !search ||
        `${v.year} ${v.make} ${v.model} ${v.trim}`
          .toLowerCase()
          .includes(searchLower);

      const matchesMake = !make || v.make === make;

      let matchesYear = true;
      if (yearRange) {
        const [min, max] = yearRange.split("-").map(Number);
        matchesYear = v.year >= min && v.year <= max;
      }

      let matchesPrice = true;
      if (priceRange) {
        const [min, max] = priceRange.split("-").map(Number);
        matchesPrice = v.price >= min && (max ? v.price <= max : true);
      }

      return matchesSearch && matchesMake && matchesYear && matchesPrice;
    });
  }, [vehicles, search, make, yearRange, priceRange]);

  const hasActiveFilters = search || make || yearRange || priceRange;

  const clearFilters = () => {
    setSearch("");
    setMake("");
    setYearRange("");
    setPriceRange("");
  };

  return (
    <div>
      {/* Search Bar */}
      <div className="bg-white rounded-2xl shadow-vehicle p-4 sm:p-6 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by make, model, or year..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brandPurple-400 focus:border-transparent transition-all"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
              showFilters
                ? "bg-charcoal-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-100 animate-fade-in">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">
                Make
              </label>
              <select
                value={make}
                onChange={(e) => setMake(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brandPurple-400 focus:border-transparent"
              >
                <option value="">All Makes</option>
                {uniqueMakes.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">
                Year Range
              </label>
              <select
                value={yearRange}
                onChange={(e) => setYearRange(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brandPurple-400 focus:border-transparent"
              >
                <option value="">All Years</option>
                <option value="2023-2026">2023+</option>
                <option value="2021-2022">2021 – 2022</option>
                <option value="2018-2020">2018 – 2020</option>
                <option value="2015-2017">2015 – 2017</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">
                Price Range
              </label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brandPurple-400 focus:border-transparent"
              >
                <option value="">All Prices</option>
                <option value="0-25000">Under $25,000</option>
                <option value="25000-35000">$25,000 – $35,000</option>
                <option value="35000-50000">$35,000 – $50,000</option>
                <option value="50000-0">$50,000+</option>
              </select>
            </div>
          </div>
        )}

        {/* Active Filter Tags */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100">
            <span className="text-xs text-slate-500 font-medium">Active:</span>
            {search && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-charcoal-50 text-charcoal-800 text-xs font-medium rounded-full">
                &ldquo;{search}&rdquo;
                <button
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {make && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-charcoal-50 text-charcoal-800 text-xs font-medium rounded-full">
                {make}
                <button onClick={() => setMake("")} aria-label="Clear make">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              onClick={clearFilters}
              className="text-xs text-brandPurple-600 hover:text-brandPurple-700 font-medium underline"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-slate-500">
          Showing{" "}
          <span className="font-semibold text-charcoal-900">{filtered.length}</span>{" "}
          vehicle{filtered.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Vehicle Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((vehicle) => (
            <VehicleCard key={vehicle.slug} vehicle={vehicle} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-50 rounded-2xl">
          <p className="text-lg font-heading font-semibold text-slate-700 mb-2">
            No vehicles match your search
          </p>
          <p className="text-sm text-slate-500 mb-6">
            Try adjusting your filters or search terms.
          </p>
          <button
            onClick={clearFilters}
            className="inline-flex items-center px-5 py-2.5 bg-charcoal-900 text-white font-medium text-sm rounded-lg hover:bg-charcoal-800 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
