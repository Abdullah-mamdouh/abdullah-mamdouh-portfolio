import type { Metadata } from "next";
import { SITE_URL } from "@/data/site";
import { defaultLocale, locales, type Locale } from "@/i18n/config";

/** Canonical + hreflang alternates for a locale-relative path such as "" or "/projects/saldwich". */
export function buildAlternates(locale: Locale, path = ""): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const item of locales) languages[item] = `${SITE_URL}/${item}${path}`;
  languages["x-default"] = `${SITE_URL}/${defaultLocale}${path}`;
  return { canonical: `${SITE_URL}/${locale}${path}`, languages };
}
