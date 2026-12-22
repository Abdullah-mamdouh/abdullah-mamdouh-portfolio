/**
 * Canonical public URL of the site. Override with NEXT_PUBLIC_SITE_URL
 * (e.g. when using a custom domain or a different Vercel subdomain).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://abdullah-mamdouh-portfolio.vercel.app"
).replace(/\/$/, "");

/** Optional Formspree form ID. When empty, the contact form falls back to mailto:. */
export const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID || "";

export const CV_PATH = "/cv/Abdullah-Mamdouh-CV.pdf";
