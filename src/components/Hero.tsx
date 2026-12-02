import Image from "next/image";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { HERO_METRICS } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[#0078FF]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#FF5A36]/8 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <Reveal className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0078FF]/20 bg-[#EAF4FF] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0062D6] sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#FF5A36]" aria-hidden="true" />
            Performance-Driven Digital Marketing Agency
          </div>

          <h1 className="mt-6 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Elevate Your Brand With{" "}
            <span className="text-[#0078FF]">Measurable Digital Growth</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Osumare Marketing Solutions partners with ambitious brands to turn
            search intent, paid media, and compelling creative into predictable
            pipeline and compounding ROI.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0078FF] px-7 py-3.5 text-base font-semibold text-white shadow-md shadow-[#0078FF]/20 transition-all hover:-translate-y-0.5 hover:bg-[#0062D6] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078FF] focus-visible:ring-offset-2"
            >
              Get Free Growth Audit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078FF] focus-visible:ring-offset-2"
            >
              Explore Services
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3 sm:gap-4">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                  {metric.label}
                </dt>
                <dd className="order-1 font-heading text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-3 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] sm:p-4">
            <div className="overflow-hidden rounded-2xl bg-[#F8FAFC]">
              <Image
                src="/images/hero-marketing.jpg"
                alt="Digital marketing analytics dashboard showing rising conversion growth and multi-channel reach"
                width={1200}
                height={896}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#0078FF]">
                  <TrendingUp className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Verified Pipeline Impact
                  </p>
                  <p className="font-heading text-sm font-bold text-slate-900">
                    Full-Funnel Attribution &amp; Growth
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center rounded-full bg-[#FF5A36]/10 px-3 py-1 text-xs font-semibold text-[#D93D1B]">
                +142% YoY Organic &amp; Paid
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
