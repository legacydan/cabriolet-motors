"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { FacebookIcon } from "@/components/icons";
import InquiryForm from "@/components/InquiryForm";

function ContactContent() {
  const searchParams = useSearchParams();
  const subjectParam = searchParams.get("subject");

  let defaultSubject = "General Inquiry";
  let defaultMessage = "";

  if (subjectParam === "credit") {
    defaultSubject = "Credit Assistance";
    defaultMessage =
      "I'm interested in learning more about your credit assistance program. Please contact me with details.";
  } else if (subjectParam) {
    defaultSubject = "Vehicle Inquiry";
    defaultMessage = `I'm interested in the ${subjectParam}. Please contact me with more details.`;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
      {/* Contact Information */}
      <div className="lg:col-span-2">
        <h2 className="font-heading font-bold text-2xl text-charcoal-900 mb-6">
          Get In Touch
        </h2>
        <p className="text-slate-600 leading-relaxed mb-8">
          Whether you&apos;re looking for a specific vehicle, have questions
          about financing, or just want to chat — we&apos;re here to help.
        </p>

        <div className="space-y-6">
          <a
            href="tel:9548164669"
            className="flex items-start gap-4 group"
          >
            <div className="w-11 h-11 rounded-xl bg-brandPurple-50 flex items-center justify-center shrink-0 group-hover:bg-brandPurple-100 transition-colors">
              <Phone className="w-5 h-5 text-brandPurple-600" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                Phone
              </p>
              <p className="font-heading font-bold text-lg text-charcoal-900 group-hover:text-brandPurple-600 transition-colors">
                (954) 816-4669
              </p>
            </div>
          </a>

          <a
            href="mailto:info@cabrioletmotorsfl.com"
            className="flex items-start gap-4 group"
          >
            <div className="w-11 h-11 rounded-xl bg-brandPurple-50 flex items-center justify-center shrink-0 group-hover:bg-brandPurple-100 transition-colors">
              <Mail className="w-5 h-5 text-brandPurple-600" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                Email
              </p>
              <p className="font-heading font-bold text-charcoal-900 group-hover:text-brandPurple-600 transition-colors">
                info@cabrioletmotorsfl.com
              </p>
            </div>
          </a>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-brandPurple-50 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-brandPurple-600" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                Location
              </p>
              {/* TODO: Update with confirmed Fort Lauderdale address */}
              <p className="font-heading font-bold text-charcoal-900">
                Fort Lauderdale, FL
              </p>
              <p className="text-sm text-slate-500 mt-0.5">
                New location coming soon — stay tuned!
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-brandPurple-50 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-brandPurple-600" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                Business Hours
              </p>
              {/* TODO: Confirm hours with client */}
              <div className="text-sm text-slate-700 space-y-1">
                <p>
                  <span className="font-medium">Mon – Fri:</span> 9:00 AM –
                  7:00 PM
                </p>
                <p>
                  <span className="font-medium">Saturday:</span> 10:00 AM –
                  5:00 PM
                </p>
                <p>
                  <span className="font-medium">Sunday:</span> By Appointment
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Facebook CTA */}
        <div className="mt-8 pt-8 border-t border-slate-200">
          <a
            href="https://www.facebook.com/marketplace"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors group"
          >
            <FacebookIcon className="w-5 h-5 text-slate-500 group-hover:text-charcoal-800" />
            <div>
              <p className="text-sm font-semibold text-charcoal-900">
                Facebook Marketplace
              </p>
              <p className="text-xs text-slate-500">
                Browse our listings and message us
              </p>
            </div>
          </a>
        </div>

        {/* Map Placeholder */}
        <div className="mt-8 aspect-[4/3] bg-slate-100 rounded-2xl overflow-hidden relative">
          {/* TODO: Replace with Google Maps embed when address is confirmed */}
          <div className="absolute inset-0 flex items-center justify-center text-center p-6">
            <div>
              <MapPin className="w-8 h-8 text-slate-300 mx-auto mb-3" />
              <p className="font-heading font-bold text-slate-400">
                Map Coming Soon
              </p>
              <p className="text-sm text-slate-400 mt-1">
                Google Maps embed will be added
                <br />
                when our new address is confirmed.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="lg:col-span-3">
        <div className="bg-white rounded-2xl shadow-vehicle p-8 lg:p-10">
          <h2 className="font-heading font-bold text-2xl text-charcoal-900 mb-2">
            Send Us a Message
          </h2>
          <p className="text-slate-500 text-sm mb-8">
            Fill out the form below and we&apos;ll get back to you within 24
            hours.
          </p>
          <InquiryForm
            defaultSubject={defaultSubject}
            defaultMessage={defaultMessage}
          />
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-charcoal-800 py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brandPurple-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-heading font-semibold text-sm uppercase tracking-widest text-brandPurple-400 mb-3">
            Reach Out
          </p>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white mb-4">
            Contact Cabriolet Motors
          </h1>
          <p className="text-lg text-slate-300 max-w-xl mx-auto">
            We&apos;re here to help you find your next vehicle. Call, email, or
            fill out the form below.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-12 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="text-center py-12 text-slate-500">
                Loading...
              </div>
            }
          >
            <ContactContent />
          </Suspense>
        </div>
      </section>
    </>
  );
}
