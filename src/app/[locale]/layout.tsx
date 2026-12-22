import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/providers/Providers";
import { profile } from "@/data/profile";
import { SITE_URL } from "@/data/site";
import { isLocale, localeMeta, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { fontVariables } from "@/lib/fonts";
import { buildAlternates } from "@/lib/seo";
import "../globals.css";

type LayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05070d" },
    { media: "(prefers-color-scheme: light)", color: "#f7f8fc" },
  ],
  colorScheme: "dark light",
};

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale = rawLocale;
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: dict.meta.title, template: `%s | ${profile.name[locale]}` },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    authors: [{ name: profile.name.en, url: profile.socials.linkedin }],
    creator: profile.name.en,
    alternates: buildAlternates(locale),
    openGraph: {
      type: "website",
      siteName: profile.name[locale],
      title: dict.meta.title,
      description: dict.meta.description,
      url: `${SITE_URL}/${locale}`,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((item) => item !== locale).map((item) => localeMeta[item].ogLocale),
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      dir={localeMeta[locale].dir}
      suppressHydrationWarning
      className={fontVariables}
    >
      <body className="min-h-dvh overflow-x-clip">
        <Providers>
          <a
            href="#main"
            className="fixed start-4 top-4 z-[100] -translate-y-24 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-fg shadow-lg transition-transform focus:translate-y-0"
          >
            {dict.a11y.skipToContent}
          </a>
          <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
            <div className="absolute -top-40 start-[-10%] size-[38rem] rounded-full bg-[radial-gradient(circle,var(--glow-1),transparent_65%)]" />
            <div className="absolute top-[40%] end-[-15%] size-[42rem] rounded-full bg-[radial-gradient(circle,var(--glow-2),transparent_65%)]" />
          </div>
          <Navbar
            locale={locale}
            dict={{ nav: dict.nav, a11y: dict.a11y }}
            initials={profile.initials}
            name={profile.name[locale]}
          />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer locale={locale} dict={dict} />
        </Providers>
      </body>
    </html>
  );
}
