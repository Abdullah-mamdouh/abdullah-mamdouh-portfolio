/** A string translated into every supported locale. */
export type Localized = { en: string; ar: string };

export type ProjectCategory =
  | "food-delivery"
  | "e-commerce"
  | "transportation"
  | "education"
  | "fintech"
  | "hr"
  | "services"
  | "social";

export type StoreLinks = {
  /** Google Play URL, or null when not available yet. */
  googlePlay: string | null;
  /** Apple App Store URL, or null when not available yet. */
  appStore: string | null;
};

/** Store links of one app in a project that ships several apps (e.g. a client app and a driver app). */
export type AppStoreLinks = StoreLinks & { label: Localized };

/** A sub-application of a project (e.g. a client app and a driver app). */
export type ProjectApp = {
  name: Localized;
  description: Localized;
  features: Localized[];
};

/** An image file in /public with its intrinsic size (used to reserve layout space). */
export type Screenshot = {
  src: string;
  width: number;
  height: number;
};

/** Screenshots of one app taken from its public store listing. */
export type ScreenshotSet = {
  /** Shown above the set when a project has several apps (e.g. a driver app). */
  label?: Localized;
  /** App icon for this set when it differs from the project's `appIcon`. */
  icon?: string;
  screenshots: Screenshot[];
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
  /** Store links of the main app. */
  links: StoreLinks;
  /**
   * Store links grouped by app, for projects with several apps. When set, they are shown
   * (labelled per app) instead of `links`, so list the main app here too.
   */
  appLinks?: AppStoreLinks[];
  /** Additional public links (e.g. a sibling app). */
  extraLinks?: { label: string; url: string }[];
  apps?: ProjectApp[];
  /**
   * Optional wide (16:10) cover image in /public that replaces the generated preview.
   * Without it, the preview is composed from `screenshots`, or an SVG illustration.
   */
  image?: string;
  /** App icon in /public taken from the public store listing (e.g. "/projects/saldwich/icon.webp"). */
  appIcon?: string;
  /** Phone screenshots from the public store listings, one set per app. */
  screenshots?: ScreenshotSet[];
  /** Two hex colors used for the generated illustration and accents. */
  accent: [string, string];
  /** Lucide icon key used in the generated illustration. */
  icon: "utensils" | "store" | "bus" | "car" | "wallet" | "badge" | "sparkles" | "leaf" | "baby" | "users";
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
  icon:
    | "smartphone"
    | "layers"
    | "boxes"
    | "server"
    | "plug"
    | "wrench"
    | "globe"
    | "code"
    | "credit-card"
    | "chart"
    | "megaphone"
    | "workflow";
  skills: string[];
};

export type Achievement = {
  id: string;
  title: Localized;
  description: Localized;
  icon: "rocket" | "credit-card" | "puzzle" | "gauge" | "radio" | "monitor-smartphone" | "trophy";
};
