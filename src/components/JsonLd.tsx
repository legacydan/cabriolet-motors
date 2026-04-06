export function AutoDealerJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    name: "Cabriolet Motors LLC",
    // TODO: Update with confirmed address
    address: {
      "@type": "PostalAddress",
      streetAddress: "Fort Lauderdale",
      addressLocality: "Fort Lauderdale",
      addressRegion: "FL",
      postalCode: "33301",
      addressCountry: "US",
    },
    telephone: "+1-954-816-4669",
    url: "https://cabrioletmotorsfl.com",
    email: "info@cabrioletmotorsfl.com",
    description:
      "South Florida's trusted source for quality pre-owned vehicles. Auction-sourced cars with credit assistance available.",
    priceRange: "$15,000 - $50,000",
    // TODO: Update with confirmed hours
    openingHours: ["Mo-Sa 09:00-19:00"],
    image: "https://cabrioletmotorsfl.com/assets/cabriolet-logo.png",
    sameAs: [
      // TODO: Add Facebook Marketplace and social links
    ],
    founder: {
      "@type": "Person",
      name: "Antoine N. Witter",
    },
    foundingDate: "2009",
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 26.1224,
        longitude: -80.1373,
      },
      geoRadius: "50000",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function VehicleJsonLd({
  name,
  description,
  image,
  price,
  mileage,
  year,
  make,
  model,
  vin,
  color,
  url,
}: {
  name: string;
  description: string;
  image: string;
  price: number;
  mileage: number;
  year: number;
  make: string;
  model: string;
  vin: string;
  color: string;
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Car",
    name,
    description,
    image,
    url,
    vehicleIdentificationNumber: vin,
    mileageFromOdometer: {
      "@type": "QuantitativeValue",
      value: mileage,
      unitCode: "SMI",
    },
    modelDate: year.toString(),
    manufacturer: {
      "@type": "Organization",
      name: make,
    },
    model,
    color,
    offers: {
      "@type": "Offer",
      price: price.toString(),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "AutoDealer",
        name: "Cabriolet Motors LLC",
        telephone: "+1-954-816-4669",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
