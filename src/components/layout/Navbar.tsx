"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

type NavbarProps = {
  locale: Locale;
  dict: Pick<Dictionary, "nav" | "a11y">;
  initials: string;
  name: string;
};

const sectionIds = ["about", "skills", "experience", "projects", "achievements", "contact"] as const;

export function Navbar({ locale, dict, initials, name }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const links = sectionIds.map((id) => ({ id, label: dict.nav[id], href: `/${locale}#${id}` }));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "border-b border-border bg-bg/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href={`/${locale}`} className="group flex items-center gap-2.5" aria-label={name} onClick={close}>
          <span className="relative grid size-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary-2 font-mono text-sm font-bold text-primary-fg shadow-lg shadow-primary/25 transition-transform group-hover:scale-105">
            {initials}
          </span>
          <span className="hidden font-semibold tracking-tight text-fg sm:inline">{name}</span>
        </Link>

        <nav aria-label={dict.a11y.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  aria-current={active === link.id ? "true" : undefined}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active === link.id ? "text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {link.label}
                  {active === link.id ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-primary to-primary-2"
                      aria-hidden
                    />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <LanguageSwitcher locale={locale} label={dict.a11y.switchLanguage} className="hidden sm:inline-flex" />
          <ThemeToggle labels={{ toggle: dict.a11y.toggleTheme }} />
          <Link
            href={`/${locale}#contact`}
            className="ms-2 hidden rounded-xl bg-gradient-to-r from-primary to-primary-2 px-4 py-2 text-sm font-semibold text-primary-fg shadow-md shadow-primary/20 transition-transform hover:-translate-y-0.5 lg:inline-flex"
          >
            {dict.nav.hireMe}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-xl text-fg transition-colors hover:bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.a11y.closeMenu : dict.a11y.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100dvh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden lg:hidden"
          >
            <nav aria-label={dict.a11y.mainNav} className="container-page flex flex-col gap-1 pt-4 pb-24">
              {links.map((link, index) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, x: locale === "ar" ? 16 : -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index }}
                >
                  <Link
                    href={link.href}
                    onClick={close}
                    className="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-semibold text-fg transition-colors hover:bg-surface"
                  >
                    {link.label}
                    <span className="font-mono text-xs text-fg-subtle" aria-hidden>
                      0{index + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
                <LanguageSwitcher locale={locale} label={dict.a11y.switchLanguage} onNavigate={close} />
                <Link
                  href={`/${locale}#contact`}
                  onClick={close}
                  className="ms-auto rounded-xl bg-gradient-to-r from-primary to-primary-2 px-5 py-2.5 text-sm font-semibold text-primary-fg"
                >
                  {dict.nav.hireMe}
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
