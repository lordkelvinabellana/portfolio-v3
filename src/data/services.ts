import type { ProjectCaseStudy } from "./portfolio";

export type ServiceKey = "operations" | "video" | "product";

export type Service = {
  key: ServiceKey;
  title: string;
  summary: string;
  deliverables: string[];
  proof: string;
  categories: ProjectCaseStudy["category"][];
};

export const services: Service[] = [
  {
    key: "operations",
    title: "Operations & automation",
    summary:
      "Client portals, scorecards and onboarding automation that replace manual checklists and spreadsheets your team has outgrown.",
    deliverables: [
      "Client portals and KPI dashboards",
      "n8n and Make automation across your tools",
      "A side-by-side run before the switch, then a full handover",
    ],
    proof: "One form now runs a 38-node client onboarding workflow for a Google Ads agency.",
    categories: ["Operations", "Automation"],
  },
  {
    key: "video",
    title: "AI video editing",
    summary:
      "Short-form and long-form video made with an AI workflow I built, proven on my own YouTube channel. AI does the heavy lifting; I direct every part and check every cut.",
    deliverables: [
      "Animated Shorts in flat 2D or 3D, vertical at 2K",
      "Scripts with a source for every fact, narration and captions",
      "Sound and music mixed under the voice, loudness measured",
    ],
    proof: "58 videos and more than 41,000 views on In This Skin, my own YouTube channel.",
    categories: ["Video & Motion"],
  },
  {
    key: "product",
    title: "Product & web apps",
    summary:
      "Web apps, MVPs and SaaS interfaces taken from a written spec to production, with tests and a clean handover.",
    deliverables: [
      "Next.js and Supabase apps",
      "SaaS dashboards and UI design in Figma",
      "Websites for service businesses",
    ],
    proof: "Led frontend for a cloud-cost SaaS before moving up to Product Owner.",
    categories: ["Product", "Startup", "Client Work"],
  },
];

export const serviceFilters = [
  { key: "all", label: "All work" },
  ...services.map((s) => ({ key: s.key, label: s.title })),
  { key: "personal", label: "Personal" },
] as const;

export type ServiceFilter = (typeof serviceFilters)[number]["key"];

export function serviceOf(project: ProjectCaseStudy): ServiceFilter {
  if (project.category === "Personal") return "personal";
  return services.find((s) => s.categories.includes(project.category))?.key ?? "product";
}

export function serviceLabel(project: ProjectCaseStudy) {
  const key = serviceOf(project);
  if (key === "personal") return "Personal";
  return services.find((s) => s.key === key)?.title ?? project.category;
}

export function serviceColor(project: ProjectCaseStudy) {
  switch (serviceOf(project)) {
    case "operations": return "var(--teal-fg)";
    case "video": return "var(--coral-fg)";
    case "personal": return "var(--amber-fg)";
    default: return "var(--violet-fg)";
  }
}
