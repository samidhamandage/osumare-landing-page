import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
}

/**
 * Brand wordmark and geometric rising-sun/signal emblem for Osumare Marketing Solutions.
 */
export function Logo({ variant = "light" }: LogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078FF] focus-visible:ring-offset-2"
      aria-label="Osumare Marketing Solutions home"
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="#0078FF" />
        <path
          d="M10 22.5C10 18.0817 13.5817 14.5 18 14.5C22.4183 14.5 26 18.0817 26 22.5"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="18" cy="22.5" r="3.2" fill="#FF5A36" />
        <path
          d="M18 8.5V11M11.3 11.3L13.1 13.1M24.7 11.3L22.9 13.1"
          stroke="white"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          Osumare
        </span>
        <span
          className={`text-[11px] font-semibold uppercase leading-tight tracking-[0.12em] ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          Marketing Solutions
        </span>
      </div>
    </Link>
  );
}
