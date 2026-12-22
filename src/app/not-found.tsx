import { Compass, Home } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/ui/ButtonLink";
import { ar } from "@/i18n/dictionaries/ar";
import { en } from "@/i18n/dictionaries/en";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 — ${en.notFound.title}`,
  robots: { index: false, follow: true },
};

/** Applies the theme saved by next-themes before paint; dark is the default. */
const themeScript = `try{if(localStorage.getItem("theme")==="light"){document.documentElement.classList.remove("dark")}}catch(e){}`;

/** Global, prerendered 404 page for any unmatched URL. Bilingual because the locale is unknown here. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`dark ${fontVariables}`} suppressHydrationWarning>
      <body className="min-h-dvh overflow-x-clip">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <main className="relative flex min-h-dvh items-center py-16">
          <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
          <div
            className="pointer-events-none absolute top-1/4 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--glow-1),transparent_65%)]"
            aria-hidden
          />
          <div className="container-page relative text-center">
            <p className="text-gradient font-mono text-8xl font-extrabold tracking-tighter sm:text-9xl">404</p>
            <h1 className="mt-4 text-3xl font-bold text-fg sm:text-4xl">{en.notFound.title}</h1>
            <p className="mx-auto mt-3 max-w-md text-fg-muted">{en.notFound.description}</p>
            <div lang="ar" dir="rtl" className="mt-6">
              <p className="text-2xl font-bold text-fg">{ar.notFound.title}</p>
              <p className="mx-auto mt-2 max-w-md text-fg-muted">{ar.notFound.description}</p>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/en" className={buttonClass("primary")}>
                <Home className="size-4" aria-hidden />
                {en.notFound.home}
              </Link>
              <Link href="/ar" lang="ar" className={buttonClass("secondary")}>
                <Home className="size-4" aria-hidden />
                {ar.notFound.home}
              </Link>
              <Link href="/en#projects" className={buttonClass("ghost")}>
                <Compass className="size-4" aria-hidden />
                {en.notFound.projects}
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
