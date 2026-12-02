import { PROCESS_STEPS } from "@/lib/data";
import { Reveal } from "./Reveal";

export function OurProcess() {
  return (
    <section
      id="process"
      className="scroll-mt-20 border-b border-slate-200/70 bg-[#F8FAFC] py-20 lg:py-28"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0078FF]">
            Our Process
          </span>
          <h2
            id="process-heading"
            className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            A Disciplined 4-Step Path From Audit to Scale
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Clear milestones, fast execution cycles, and transparent deliverables
            so you always know what is shipping next.
          </p>
        </Reveal>

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-10 hidden h-0.5 bg-slate-200 lg:block"
          />

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, index) => (
              <li key={item.step} className="flex">
                <Reveal
                  delay={index * 0.06}
                  className="relative flex h-full w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition-all duration-200 hover:border-[#0078FF]/40 hover:shadow-md"
                >
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0078FF] font-heading text-base font-extrabold text-white shadow-sm shadow-[#0078FF]/25">
                      {item.step}
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <span className="inline-flex items-center rounded-full bg-[#EAF4FF] px-3 py-1 text-xs font-semibold text-[#0062D6]">
                      {item.deliverable}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
