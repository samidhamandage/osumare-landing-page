export interface NavLink {
  label: string;
  href: string;
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface AboutPillar {
  title: string;
  description: string;
}

export type ServiceIconKey =
  | "search"
  | "target"
  | "share"
  | "pen"
  | "layers"
  | "barChart";

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  icon: ServiceIconKey;
}

export type DifferentiatorIconKey = "trending" | "users" | "eye" | "zap";

export interface DifferentiatorItem {
  title: string;
  description: string;
  metric: string;
  icon: DifferentiatorIconKey;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
  category: "SEO" | "Paid Media" | "Full-Funnel";
}

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
];

export const HERO_METRICS: HeroMetric[] = [
  { value: "150+", label: "Growth Campaigns Delivered" },
  { value: "3.8x", label: "Average Client ROAS" },
  { value: "94%", label: "Client Retention Rate" },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    title: "Data-Backed Strategy",
    description:
      "Every campaign begins with funnel diagnostics, search intent mapping, and competitor intelligence—never guesswork.",
  },
  {
    title: "Full-Funnel Execution",
    description:
      "Search, paid acquisition, social storytelling, and landing-page conversion work together as one cohesive revenue engine.",
  },
  {
    title: "Transparent Reporting",
    description:
      "Clear weekly insights focused on qualified pipeline, customer acquisition cost, and real return on ad spend.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "seo",
    title: "SEO & Organic Growth",
    summary:
      "Technical audits, high-intent keyword architecture, and authority building that compound qualified organic traffic.",
    highlights: ["Technical SEO & Core Web Vitals", "High-intent content clusters"],
    icon: "search",
  },
  {
    id: "ppc",
    title: "PPC & Paid Media",
    summary:
      "Precision Google, Meta, and LinkedIn ad campaigns engineered to lower CPA and scale profitable conversions.",
    highlights: ["Search, Shopping & Display ads", "Bid & audience optimization"],
    icon: "target",
  },
  {
    id: "social",
    title: "Social Media Marketing",
    summary:
      "Scroll-stopping creative calendars, community engagement, and paid social amplification tailored to your audience.",
    highlights: ["Platform-native short video", "Creator & community growth"],
    icon: "share",
  },
  {
    id: "content",
    title: "Content & Brand Strategy",
    summary:
      "Sharp positioning, persuasive copywriting, and thought-leadership assets that turn attention into brand trust.",
    highlights: ["Messaging & brand voice", "Lead magnets & editorial hubs"],
    icon: "pen",
  },
  {
    id: "cro",
    title: "Conversion Rate Optimization",
    summary:
      "Structured A/B testing, heatmap diagnostics, and high-converting landing pages that maximize existing traffic.",
    highlights: ["Landing page UX redesigns", "Funnel friction testing"],
    icon: "layers",
  },
  {
    id: "analytics",
    title: "Analytics & Attribution",
    summary:
      "Clean GA4 tracking, server-side conversion events, and executive dashboards so every marketing rupee is accountable.",
    highlights: ["GA4 & Tag Manager setup", "Multi-touch ROI dashboards"],
    icon: "barChart",
  },
];

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    title: "ROI-First Roadmaps",
    description:
      "We tie every deliverable to pipeline velocity, qualified leads, and measurable revenue rather than vanity impressions.",
    metric: "+210% avg. qualified leads",
    icon: "trending",
  },
  {
    title: "Dedicated Growth Pods",
    description:
      "Work directly with senior strategists, media buyers, and creative specialists aligned around your quarterly targets.",
    metric: "15-min Slack/email response",
    icon: "users",
  },
  {
    title: "Radical Transparency",
    description:
      "Live attribution dashboards and plain-English weekly reviews give you full visibility into spend, tests, and outcomes.",
    metric: "100% live ad-account ownership",
    icon: "eye",
  },
  {
    title: "Rapid Experimentation",
    description:
      "Bi-weekly creative and landing-page sprints keep acquisition costs down even as platforms and algorithms evolve.",
    metric: "14-day test iteration cycles",
    icon: "zap",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Audit",
    description:
      "We benchmark your website, ad accounts, analytics tracking, and competitors to uncover immediate growth leaks.",
    deliverable: "90-Point Growth Audit",
  },
  {
    step: "02",
    title: "Strategy Blueprint",
    description:
      "We build a prioritized 90-day roadmap aligning SEO, paid channels, messaging, and budget allocation to ROI targets.",
    deliverable: "Channel & Funnel Roadmap",
  },
  {
    step: "03",
    title: "Campaign Launch",
    description:
      "Our creative and performance teams deploy tracking, ad sets, content assets, and conversion-ready landing experiences.",
    deliverable: "Live Multi-Channel Launch",
  },
  {
    step: "04",
    title: "Scale & Optimize",
    description:
      "Continuous A/B testing, bid refinement, and attribution reviews compound winning channels while cutting wasted spend.",
    deliverable: "Weekly ROI Sprints",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Osumare rebuilt our Google Ads structure and landing flow from the ground up. Within four months our cost per qualified demo dropped by 41% while pipeline more than doubled.",
    author: "Rohan Deshmukh",
    role: "VP of Growth",
    company: "FinEdge Cloud",
    outcome: "41% lower CPA in 4 months",
    category: "Paid Media",
  },
  {
    id: "t2",
    quote:
      "What sets Osumare apart is clarity. Every weekly check-in connected technical SEO fixes and content clusters directly to organic sign-ups—not vague traffic charts.",
    author: "Ananya Kulkarni",
    role: "Head of Marketing",
    company: "Verve HealthTech",
    outcome: "3.2x organic lead growth",
    category: "SEO",
  },
  {
    id: "t3",
    quote:
      "Their team felt like an embedded growth pod. Combining Meta creative sprints with conversion testing turned our seasonal launch into our highest-ROAS quarter ever.",
    author: "Kabir Malhotra",
    role: "Co-Founder",
    company: "UrbanCraft Living",
    outcome: "4.4x blended campaign ROAS",
    category: "Full-Funnel",
  },
];

export const CONTACT_INFO = {
  email: "hello@osumare.com",
  phone: "+91 20 4000 0192",
  location: "Pune, Maharashtra, India",
  hours: "Mon – Fri, 9:30 AM – 6:30 PM IST",
  responseSla: "We respond to every project inquiry within 1 business day.",
};
