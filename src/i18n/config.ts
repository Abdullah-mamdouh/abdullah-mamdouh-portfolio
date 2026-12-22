export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeMeta: Record<Locale, { label: string; dir: "ltr" | "rtl"; ogLocale: string }> = {
  en: { label: "English", dir: "ltr", ogLocale: "en_US" },
  ar: { label: "العربية", dir: "rtl", ogLocale: "ar_EG" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
