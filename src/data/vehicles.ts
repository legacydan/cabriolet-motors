import { Vehicle } from "@/lib/types";

/**
 * Placeholder vehicle inventory data.
 * In Phase 2, connect to a vehicle inventory API (e.g., DealerSocket, vAuto,
 * or a simple Supabase table) for real-time inventory management.
 */
export const vehicles: Vehicle[] = [
  {
    slug: "1968-mercedes-280se",
    year: 1968,
    make: "Mercedes-Benz",
    model: "280SE",
    trim: "Base",
    price: 68000,
    mileage: 45000,
    exteriorColor: "Black",
    interiorColor: "Tan Leather",
    transmission: "Automatic",
    engine: "2.8L Inline-6",
    drivetrain: "Rear-Wheel Drive",
    fuelType: "Gasoline",
    vin: "W11102412",
    description:
      "A stunning example of German engineering. This 1968 Mercedes-Benz 280SE is finished in a mirror-like deep black over tan leather. Meticulously maintained and looking absolutely prestigious under our showroom lights. A true multi-millionaire collector's vibe.",
    features: [
      "Original Air Conditioning",
      "Power Steering",
      "Original Becker Radio",
      "Wood Trim",
      "Leather Seats",
      "Restored Chrome",
    ],
    images: [
      "/assets/vehicles/car1.png",
      "/assets/vehicles/car1.png",
      "/assets/vehicles/car1.png",
      "/assets/vehicles/car1.png",
    ],
    status: "available",
  },
  {
    slug: "1964-cadillac-eldorado",
    year: 1964,
    make: "Cadillac",
    model: "Eldorado",
    trim: "Biarritz",
    price: 85500,
    mileage: 38200,
    exteriorColor: "Deep Dark Purple",
    interiorColor: "White Leather",
    transmission: "Automatic",
    engine: "429 cu in V8",
    drivetrain: "Rear-Wheel Drive",
    fuelType: "Gasoline",
    vin: "64E123456",
    description:
      "Classic 1964 Cadillac Eldorado Biarritz Convertible customized in an elegant deep dark purple color. Drop the top and cruise down South Florida with style and unmatched presence. Studio lighting highlights its perfect curves.",
    features: [
      "Power Convertible Top",
      "Power Windows",
      "Original V8 Engine",
      "Custom Purple Paint",
      "White Leather Interior",
      "Whitewall Tires",
    ],
    images: [
      "/assets/vehicles/car2.png",
      "/assets/vehicles/car2.png",
      "/assets/vehicles/car2.png",
      "/assets/vehicles/car2.png",
    ],
    status: "available",
  },
  {
    slug: "1969-ford-mustang",
    year: 1969,
    make: "Ford",
    model: "Mustang",
    trim: "Mach 1",
    price: 72000,
    mileage: 12100,
    exteriorColor: "Gunmetal Grey",
    interiorColor: "Black Vinyl",
    transmission: "4-Speed Manual",
    engine: "351 Windsor V8",
    drivetrain: "Rear-Wheel Drive",
    fuelType: "Gasoline",
    vin: "9F02M123456",
    description:
      "Polished to perfection, this vintage 1969 Mustang Mach 1 in Gunmetal Grey is a certified head-turner. Featuring a powerful V8, premium features, and an expensive dealership aura.",
    features: [
      "351 Windsor V8",
      "4-Speed Manual Transmission",
      "Mach 1 Striping",
      "Front Chin Spoiler",
      "Hood Scoop",
      "American Racing Wheels",
    ],
    images: [
      "/assets/vehicles/car3.png",
      "/assets/vehicles/car3.png",
      "/assets/vehicles/car3.png",
      "/assets/vehicles/car3.png",
    ],
    status: "available",
  },
  {
    slug: "1972-aston-martin-v8",
    year: 1972,
    make: "Aston Martin",
    model: "V8",
    trim: "Vantage",
    price: 155900,
    mileage: 42800,
    exteriorColor: "Metallic Silver",
    interiorColor: "Black Leather",
    transmission: "5-Speed Manual",
    engine: "5.3L V8",
    drivetrain: "Rear-Wheel Drive",
    fuelType: "Gasoline",
    vin: "V8/11234/RCA",
    description:
      "A pristine classic grand tourer from the 1970s. This Aston Martin V8 Vantage is finished in metallic silver, glowing under our high-end lighting. A true gentleman's luxury sports car.",
    features: [
      "5.3L V8 Engine",
      "Webber Carburetors",
      "Connolly Leather Seats",
      "Alloy Wheels",
      "Air Conditioning",
    ],
    images: [
      "/assets/vehicles/car4.png",
      "/assets/vehicles/car4.png",
      "/assets/vehicles/car4.png",
      "/assets/vehicles/car4.png",
    ],
    status: "available",
  },
  {
    slug: "1985-porsche-911",
    year: 1985,
    make: "Porsche",
    model: "911",
    trim: "Carrera",
    price: 88500,
    mileage: 82600,
    exteriorColor: "Metallic Black",
    interiorColor: "Black Leather",
    transmission: "5-Speed Manual",
    engine: "3.2L Flat-6",
    drivetrain: "Rear-Wheel Drive",
    fuelType: "Gasoline",
    vin: "WPOEB0911FS123456",
    description:
      "A retro-modern high-end luxury sports car. This 1985 Porsche 911 Carrera is sleek in metallic black with chrome trim. A beautifully maintained air-cooled legend that drives as pristine as it looks.",
    features: [
      "3.2L Air-Cooled Flat-6",
      "Fuchs Wheels",
      "Whale Tail Spoiler",
      "Sunroof",
      "Leather Sport Seats",
    ],
    images: [
      "/assets/vehicles/car5.png",
      "/assets/vehicles/car5.png",
      "/assets/vehicles/car5.png",
      "/assets/vehicles/car5.png",
    ],
    status: "available",
  },
  {
    slug: "1962-jaguar-etype",
    year: 1962,
    make: "Jaguar",
    model: "E-Type",
    trim: "Series 1 3.8",
    price: 142900,
    mileage: 31500,
    exteriorColor: "White",
    interiorColor: "Red Leather",
    transmission: "4-Speed Manual",
    engine: "3.8L Inline-6",
    drivetrain: "Rear-Wheel Drive",
    fuelType: "Gasoline",
    vin: "876451",
    description:
      "Enzo Ferrari called it the most beautiful car ever made. This vintage European sports car is finished in pure white with elegant dark accents. Highly detailed and beautifully restored for the true enthusiast.",
    features: [
      "3.8L XK Inline-6",
      "Triple SU Carburetors",
      "Wire Wheels",
      "Covered Headlights",
      "Toggle Switch Dash",
    ],
    images: [
      "/assets/vehicles/car6.png",
      "/assets/vehicles/car6.png",
      "/assets/vehicles/car6.png",
      "/assets/vehicles/car6.png",
    ],
    status: "available",
  },
];

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return vehicles.find((v) => v.slug === slug);
}

export function getFeaturedVehicles(count: number = 3): Vehicle[] {
  return vehicles.filter((v) => v.status === "available").slice(0, count);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatMileage(mileage: number): string {
  return new Intl.NumberFormat("en-US").format(mileage) + " mi";
}
