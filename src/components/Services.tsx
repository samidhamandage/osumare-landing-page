import {
  BarChart3,
  Check,
  Layers,
  PenTool,
  Search,
  Share2,
  Target,
} from "lucide-react";
import { SERVICES, type ServiceIconKey } from "@/lib/data";
import { Reveal } from "./Reveal";
import { ServiceSelectButton } from "./ServiceSelectButton";

const SERVICE_ICONS: Record<ServiceIconKey, typeof Search> = {
  search: Search,
  target: Target,
  share: Share2,
  pen: PenTool,
  layers: Layers,
  barChart: BarChart3,
};

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-y border-slate-200/70 bg-[#F8FAFC] py-20 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0078FF]">
            Our Services
          </span>
          <h2
            id="services-heading"
            className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Full-Stack Digital Marketing Built to Scale
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            From capturing high-intent search demand to converting paid social
            clicks, every capability is tailored to your revenue stage.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <Reveal key={service.id} delay={index * 0.05}>
                <article
                  id={`service-${service.id}`}
                  className="scroll-mt-24 group flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#0078FF]/40 hover:shadow-lg hover:shadow-slate-200/60"
                >
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#0078FF] transition-colors group-hover:bg-[#0078FF] group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                        >
                          <Check
                            className="h-4 w-4 shrink-0 text-[#FF5A36]"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ServiceSelectButton serviceTitle={service.title} />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
