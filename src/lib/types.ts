/** A string translated into every supported locale. */
export type Localized = { en: string; ar: string };

export type ProjectCategory =
  | "food-delivery"
  | "e-commerce"
  | "transportation"
  | "education"
  | "fintech"
  | "hr"
  | "services";

export type StoreLinks = {
  /** Google Play URL, or null when not available yet. */
  googlePlay: string | null;
  /** Apple App Store URL, or null when not available yet. */
  appStore: string | null;
};

/** A sub-application of a project (e.g. a client app and a driver app). */
export type ProjectApp = {
  name: Localized;
  description: Localized;
  features: Localized[];
};

export type Project = {
  slug: string;
  name: string;
  categories: ProjectCategory[];
  /** Highlighted projects appear first in the gallery. */
  featured: boolean;
  summary: Localized;
  description: Localized;
  features: Localized[];
  /** Only responsibilities that are verifiable from the CV. Empty = not yet provided. */
  responsibilities: Localized[];
  technologies: string[];
  platforms: string[];
  links: StoreLinks;
  /** Additional public links (e.g. a sibling app). */
  extraLinks?: { label: string; url: string }[];
  apps?: ProjectApp[];
  /** Optional screenshot in /public (e.g. "/projects/saldwich.png"). Falls back to an SVG illustration. */
  image?: string;
  /** Two hex colors used for the generated illustration and accents. */
  accent: [string, string];
  /** Lucide icon key used in the generated illustration. */
  icon: "utensils" | "store" | "bus" | "car" | "wallet" | "badge" | "sparkles" | "leaf" | "baby";
};

export type Experience = {
  company: string;
  role: Localized;
  start: Localized;
  end: Localized | null;
  current: boolean;
  employmentType: "full-time" | "internship" | "freelance";
  /** Only responsibilities that are stated in the CV. Empty = not yet provided. */
  responsibilities: Localized[];
  technologies: string[];
};

export type SkillGroup = {
  id: string;
  title: Localized;
  note?: Localized;
  icon: "smartphone" | "layers" | "boxes" | "server" | "plug" | "wrench" | "globe" | "code";
  skills: string[];
};

export type Achievement = {
  id: string;
  title: Localized;
  description: Localized;
  icon: "rocket" | "credit-card" | "puzzle" | "gauge" | "radio" | "monitor-smartphone" | "trophy";
};
