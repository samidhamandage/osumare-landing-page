import { Eye, TrendingUp, Users, Zap, ShieldCheck } from "lucide-react";
import { DIFFERENTIATORS, type DifferentiatorIconKey } from "@/lib/data";
import { Reveal } from "./Reveal";

const DIFF_ICONS: Record<DifferentiatorIconKey, typeof TrendingUp> = {
  trending: TrendingUp,
  users: Users,
  eye: Eye,
  zap: Zap,
};

const CHANNEL_MIX = [
  { label: "Organic Search & SEO", share: "42%", widthClass: "w-[42%]", barClass: "bg-[#0078FF]" },
  { label: "Paid Search & Social", share: "34%", widthClass: "w-[34%]", barClass: "bg-[#38BDF8]" },
  { label: "CRO & Content Funnels", share: "24%", widthClass: "w-[24%]", barClass: "bg-[#FF5A36]" },
];

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="scroll-mt-20 relative overflow-hidden bg-[#0B192C] py-20 text-white lg:py-28"
      aria-labelledby="why-us-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#0078FF]/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <Reveal className="lg:col-span-7">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#60A5FA]">
            Why Choose Us
          </span>
          <h2
            id="why-us-heading"
            className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Built for Compounding ROI, Not Vanity Metrics
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Most agencies optimize for clicks and impressions. We align your
            acquisition channels, landing experiences, and attribution around
            qualified pipeline and sustainable growth.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = DIFF_ICONS[item.icon];
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-[#0078FF]/50 hover:bg-white/[0.07]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0078FF]/20 text-[#60A5FA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#FF5A36]/15 px-3 py-1 text-xs font-semibold text-[#FF9A83]">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="rounded-3xl border border-white/15 bg-[#0F233D] p-6 shadow-2xl sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Client Performance Snapshot
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-white">
                  90-Day Revenue Attribution
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Verified GA4
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-400">Blended ROAS</p>
                <p className="mt-1 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                  3.8x
                </p>
                <p className="mt-1 text-xs font-medium text-emerald-300">
                  +1.4x vs. baseline
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-400">Avg. CPA Reduction</p>
                <p className="mt-1 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                  -36%
                </p>
                <p className="mt-1 text-xs font-medium text-[#60A5FA]">
                  Across active accounts
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Typical Pipeline Contribution
              </p>
              {CHANNEL_MIX.map((channel) => (
                <div key={channel.label}>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium text-slate-200">
                      {channel.label}
                    </span>
                    <span className="font-semibold text-white">
                      {channel.share}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full ${channel.widthClass} ${channel.barClass}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-between gap-4 rounded-2xl border border-[#0078FF]/30 bg-[#0078FF]/10 px-4 py-3.5">
              <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                Full ad-account ownership &amp; weekly executive reporting
                included on every retainer.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
