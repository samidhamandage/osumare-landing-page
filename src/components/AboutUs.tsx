import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { ABOUT_PILLARS } from "@/lib/data";
import { Reveal } from "./Reveal";

export function AboutUs() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-white py-20 lg:py-28"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="lg:col-span-6">
          <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-3 sm:p-4">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/images/about-team.jpg"
                alt="Osumare Marketing Solutions strategists collaborating over campaign analytics and creative direction"
                width={1200}
                height={896}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5">
                <p className="font-heading text-xl font-extrabold text-[#0078FF] sm:text-2xl">
                  7+ Years
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-600 sm:text-sm">
                  Multi-Industry Growth Experience
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5">
                <p className="font-heading text-xl font-extrabold text-slate-900 sm:text-2xl">
                  40+ Brands
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-600 sm:text-sm">
                  Across SaaS, Healthcare &amp; D2C
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0078FF]">
            About Osumare
          </span>
          <h2
            id="about-heading"
            className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Strategy, Creative &amp; Performance Under One Roof
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            At Osumare Marketing Solutions, we believe great marketing bridges
            brand storytelling with commercial accountability. Instead of
            running disconnected campaigns, our teams unite technical SEO, paid
            acquisition, and conversion design into one growth system.
          </p>

          <ul className="mt-8 space-y-5">
            {ABOUT_PILLARS.map((pillar) => (
              <li
                key={pillar.title}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 transition-colors hover:border-[#0078FF]/30"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0078FF]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-heading text-base font-bold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
