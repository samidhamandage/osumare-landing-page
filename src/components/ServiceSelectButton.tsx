"use client";

import { ArrowRight } from "lucide-react";

interface ServiceSelectButtonProps {
  serviceTitle: string;
}

/**
 * Lightweight client trigger that selects a service in the Contact form
 * and scrolls smoothly to the inquiry section.
 */
export function ServiceSelectButton({ serviceTitle }: ServiceSelectButtonProps) {
  const handleSelect = () => {
    window.dispatchEvent(
      new CustomEvent("osumare:select-service", { detail: serviceTitle })
    );
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleSelect}
      className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 py-2 text-sm font-semibold text-[#0078FF] transition-colors hover:text-[#0062D6] focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078FF]"
    >
      Request this service
      <ArrowRight
        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </button>
  );
}
