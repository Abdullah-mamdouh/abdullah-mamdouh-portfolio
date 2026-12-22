import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale } from "@/i18n/config";
import type { Localized } from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function t(value: Localized, locale: Locale): string {
  return value[locale];
}

export function tList(values: Localized[], locale: Locale): string[] {
  return values.map((value) => value[locale]);
}
