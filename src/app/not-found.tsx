import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center bg-slate-50">
      <div className="text-center px-4">
        <p className="font-heading font-black text-8xl text-brandPurple-200 mb-4">
          404
        </p>
        <h1 className="font-heading font-bold text-2xl text-charcoal-900 mb-2">
          Page Not Found
        </h1>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-charcoal-900 hover:bg-charcoal-800 text-white font-semibold rounded-xl transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/inventory"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brandPurple-500 hover:bg-brandPurple-600 text-charcoal-900 font-semibold rounded-xl transition-colors"
          >
            Browse Inventory
          </Link>
        </div>
      </div>
    </section>
  );
}
