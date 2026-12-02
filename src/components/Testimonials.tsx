"use client";

import { useState } from "react";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS, type TestimonialItem } from "@/lib/data";

type FilterCategory = "All" | TestimonialItem["category"];

const CATEGORIES: FilterCategory[] = ["All", "SEO", "Paid Media", "Full-Funnel"];

export function Testimonials() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("All");

  const visibleTestimonials =
    selectedCategory === "All"
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="testimonials"
      className="scroll-mt-20 bg-white py-20 lg:py-28"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0078FF]">
              Client Testimonials
            </span>
            <h2
              id="testimonials-heading"
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              Trusted by Growth-Focused Teams
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              Hear how marketing leaders and founders partner with Osumare to
              accelerate demand and lower acquisition costs.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter testimonials by marketing channel"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078FF] sm:text-sm ${
                    isActive
                      ? "bg-[#0078FF] text-white shadow-sm"
                      : "border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`mt-12 grid grid-cols-1 gap-6 ${
            visibleTestimonials.length === 1
              ? "lg:grid-cols-1 lg:max-w-2xl"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleTestimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 transition-all hover:border-[#0078FF]/35 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-1 text-[#FF5A36]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="rounded-full bg-[#EAF4FF] px-3 py-1 text-xs font-semibold text-[#0062D6]">
                    {testimonial.outcome}
                  </span>
                </div>

                <Quote
                  className="mt-5 h-7 w-7 text-[#0078FF]/30"
                  aria-hidden="true"
                />

                <blockquote className="mt-3 text-base leading-relaxed text-slate-700">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-7 border-t border-slate-200/80 pt-5">
                <p className="font-heading text-base font-bold text-slate-900">
                  {testimonial.author}
                </p>
                <p className="text-sm text-slate-600">
                  {testimonial.role}, {testimonial.company}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
