"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { InquiryFormData } from "@/lib/types";

interface InquiryFormProps {
  defaultSubject?: string;
  defaultMessage?: string;
  vehicleName?: string;
}

export default function InquiryForm({
  defaultSubject = "General Inquiry",
  defaultMessage = "",
  vehicleName,
}: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormData>({
    defaultValues: {
      subject: defaultSubject,
      message: defaultMessage,
    },
  });

  const onSubmit = async (data: InquiryFormData) => {
    // TODO: Connect to form submission backend (e.g., Formspree, Supabase, or API route)
    console.log("Form submitted:", data);
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-12 px-6 bg-green-50 rounded-2xl border border-green-100">
        <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
        <h3 className="font-heading font-bold text-xl text-green-900 mb-2">
          Message Sent Successfully
        </h3>
        <p className="text-green-700 text-sm max-w-md mx-auto">
          Thank you for reaching out! Our team will get back to you within 24
          hours. You can also call us directly at{" "}
          <a
            href="tel:9548164669"
            className="font-semibold underline hover:no-underline"
          >
            (954) 816-4669
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {vehicleName && (
        <div className="px-4 py-3 bg-brandPurple-50 border border-brandPurple-200 rounded-xl">
          <p className="text-sm font-medium text-brandPurple-800">
            Inquiry about: <span className="font-bold">{vehicleName}</span>
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            {...register("name", { required: "Name is required" })}
            className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brandPurple-400 focus:border-transparent transition-all ${
              errors.name ? "border-red-300 bg-red-50/50" : "border-slate-200"
            }`}
            placeholder="John Smith"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            {...register("phone", { required: "Phone number is required" })}
            className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brandPurple-400 focus:border-transparent transition-all ${
              errors.phone ? "border-red-300 bg-red-50/50" : "border-slate-200"
            }`}
            placeholder="(954) 555-0123"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-slate-700 mb-1.5"
        >
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address",
            },
          })}
          className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brandPurple-400 focus:border-transparent transition-all ${
            errors.email ? "border-red-300 bg-red-50/50" : "border-slate-200"
          }`}
          placeholder="john@example.com"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-medium text-slate-700 mb-1.5"
        >
          Subject
        </label>
        <select
          id="subject"
          {...register("subject")}
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brandPurple-400 focus:border-transparent transition-all"
        >
          <option value="General Inquiry">General Inquiry</option>
          <option value="Vehicle Inquiry">Vehicle Inquiry</option>
          <option value="Credit Assistance">Credit Assistance</option>
          <option value="Schedule Appointment">Schedule Appointment</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-slate-700 mb-1.5"
        >
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          rows={4}
          {...register("message", { required: "Message is required" })}
          className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brandPurple-400 focus:border-transparent transition-all resize-y min-h-[120px] ${
            errors.message ? "border-red-300 bg-red-50/50" : "border-slate-200"
          }`}
          placeholder="Tell us how we can help..."
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-charcoal-900 hover:bg-charcoal-800 disabled:bg-slate-300 text-white font-semibold text-sm rounded-xl transition-all duration-200 shadow-sm hover:shadow-md disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <svg
              className="animate-spin w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
