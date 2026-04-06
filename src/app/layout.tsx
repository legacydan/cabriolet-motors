import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cabrioletmotorsfl.com"),
  title: {
    default: "Cabriolet Motors LLC | Pre-Owned Vehicles in Fort Lauderdale",
    template: "%s | Cabriolet Motors LLC",
  },
  description:
    "South Florida's trusted source for quality pre-owned vehicles. Auction-sourced cars, credit assistance available. Located in Fort Lauderdale. Call (954) 816-4669.",
  keywords: [
    "Cabriolet Motors Fort Lauderdale",
    "pre-owned cars Fort Lauderdale",
    "used cars Fort Lauderdale",
    "buy used car South Florida",
    "Cabriolet Motors LLC",
    "used car dealer Fort Lauderdale",
    "auction cars South Florida",
    "credit assistance car dealer",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cabrioletmotorsfl.com",
    siteName: "Cabriolet Motors LLC",
    title: "Cabriolet Motors LLC | Pre-Owned Vehicles in Fort Lauderdale",
    description:
      "Quality pre-owned vehicles sourced from reputable auctions. Credit assistance available. Fort Lauderdale, FL.",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cabriolet Motors LLC — South Florida Pre-Owned Vehicles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cabriolet Motors LLC | Pre-Owned Vehicles in Fort Lauderdale",
    description:
      "Quality pre-owned vehicles sourced from reputable auctions. Credit assistance available.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="font-body text-slate-900 bg-white antialiased">
        <Navbar />
        <main className="min-h-[calc(100dvh-80px)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
