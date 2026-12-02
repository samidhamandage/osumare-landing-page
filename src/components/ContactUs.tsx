"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { CONTACT_INFO, SERVICES } from "@/lib/data";

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const DEFAULT_SERVICE = "Full-Funnel Growth Strategy";

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  company: "",
  service: DEFAULT_SERVICE,
  message: "",
};

const SERVICE_OPTIONS = [
  DEFAULT_SERVICE,
  ...SERVICES.map((service) => service.title),
];

export function ContactUs() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleServiceSelected = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setSubmittedData(null);
        setForm((prev) => ({ ...prev, service: customEvent.detail }));
        requestAnimationFrame(() => {
          nameInputRef.current?.focus({ preventScroll: true });
        });
      }
    };

    window.addEventListener("osumare:select-service", handleServiceSelected);
    return () => {
      window.removeEventListener("osumare:select-service", handleServiceSelected);
    };
  }, []);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid work email address.";
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message =
        "Please share a short summary of your goals (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.name) {
        nameInputRef.current?.focus();
      } else if (validationErrors.email) {
        emailInputRef.current?.focus();
      } else if (validationErrors.message) {
        messageInputRef.current?.focus();
      }
      return;
    }
    setErrors({});
    setSubmittedData(form);
    setForm(INITIAL_FORM);
  };

  const updateField = <K extends keyof FormState>(
    field: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-5">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0078FF]">
            Contact Us
          </span>
          <h2
            id="contact-heading"
            className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Ready to Accelerate Your Digital Growth?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Tell us about your target audience, current channels, and revenue
            goals. We&apos;ll prepare a tailored growth recommendation for your
            next quarter.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#0078FF]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078FF]"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#0078FF]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email Us
                </p>
                <p className="font-heading text-sm font-bold text-slate-900 sm:text-base">
                  {CONTACT_INFO.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#0078FF]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078FF]"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#0078FF]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Call Our Team
                </p>
                <p className="font-heading text-sm font-bold text-slate-900 sm:text-base">
                  {CONTACT_INFO.phone}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#0078FF]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Headquarters
                </p>
                <p className="font-heading text-sm font-bold text-slate-900 sm:text-base">
                  {CONTACT_INFO.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#0078FF]/20 bg-[#EAF4FF]/60 px-4 py-3 text-sm text-slate-700">
              <Clock
                className="h-4 w-4 shrink-0 text-[#0078FF]"
                aria-hidden="true"
              />
              <span>{CONTACT_INFO.responseSla}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            {submittedData ? (
              <div
                role="status"
                aria-live="polite"
                className="py-6 text-center sm:py-10"
              >
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-2xl font-extrabold text-slate-900">
                  Thank You, {submittedData.name}!
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                  Your inquiry regarding{" "}
                  <span className="font-semibold text-slate-900">
                    {submittedData.service}
                  </span>{" "}
                  has been recorded for{" "}
                  <span className="font-semibold text-slate-900">
                    {submittedData.email}
                  </span>
                  . Our strategy team will reach out within 1 business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078FF]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Full Name <span className="text-[#FF5A36]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0078FF] focus:outline-none focus:ring-2 focus:ring-[#0078FF]/20"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Work Email <span className="text-[#FF5A36]">*</span>
                    </label>
                    <input
                      ref={emailInputRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0078FF] focus:outline-none focus:ring-2 focus:ring-[#0078FF]/20"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Company / Website
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) => updateField("company", e.target.value)}
                      placeholder="Your brand or domain"
                      className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0078FF] focus:outline-none focus:ring-2 focus:ring-[#0078FF]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Service of Interest
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={form.service}
                      onChange={(e) => updateField("service", e.target.value)}
                      className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#0078FF] focus:outline-none focus:ring-2 focus:ring-[#0078FF]/20"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Project Goals <span className="text-[#FF5A36]">*</span>
                  </label>
                  <textarea
                    ref={messageInputRef}
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder="Share your growth targets, timeline, or channels you want to improve..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0078FF] focus:outline-none focus:ring-2 focus:ring-[#0078FF]/20"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0078FF] px-7 py-3.5 text-base font-semibold text-white shadow-md shadow-[#0078FF]/20 transition-all hover:bg-[#0062D6] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078FF] focus-visible:ring-offset-2 sm:w-auto"
                  >
                    Request Growth Proposal
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
