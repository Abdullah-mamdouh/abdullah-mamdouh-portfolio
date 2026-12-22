"use client";

import { Languages } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  className?: string;
  onNavigate?: () => void;
};

export function switchLocalePath(pathname: string, target: Locale) {
  const segments = pathname.split("/");
  if ((locales as readonly string[]).includes(segments[1] ?? "")) {
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  }
  return `/${target}${pathname === "/" ? "" : pathname}`;
}

export function LanguageSwitcher({ locale, label, className, onNavigate }: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`;
  const target: Locale = locale === "en" ? "ar" : "en";

  return (
    <Link
      href={switchLocalePath(pathname, target)}
      hrefLang={target}
      lang={target}
      aria-label={label}
      title={label}
      onClick={onNavigate}
      className={cn(
        "inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-fg-muted transition-colors hover:bg-surface hover:text-fg",
        className,
      )}
    >
      <Languages className="size-4" aria-hidden />
      <span>{target === "ar" ? "العربية" : "English"}</span>
    </Link>
  );
}
