import { ArrowRight, Download, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { getUsedCategories, projects } from "@/data/projects";
import { CV_PATH } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { HeroVisual } from "./HeroVisual";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const stats = [
    { value: `${profile.yearsOfExperience}+`, label: dict.hero.yearsLabel },
    { value: `${projects.length}`, label: dict.hero.projectsLabel },
    { value: `${getUsedCategories().length}`, label: dict.hero.domainsLabel },
  ];

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-page relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <div>
          <div className="animate-fade-up" style={{ animationDelay: "0s" }}>
            <p className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-fg-muted">
              <span className="relative flex size-2">
                <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {dict.hero.available}
            </p>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "0.05s" }}>
            <p className="text-lg font-medium text-fg-muted">{dict.hero.greeting}</p>
            <h1 id="hero-heading" className="mt-1 text-4xl font-extrabold tracking-tight text-fg sm:text-5xl lg:text-6xl">
              <span className="text-gradient">{profile.name[locale]}</span>
            </h1>
            <p className="mt-3 font-mono text-sm font-medium text-fg-muted sm:text-base">{profile.title[locale]}</p>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <p className="mt-6 text-2xl leading-snug font-semibold text-fg sm:text-3xl">{profile.tagline[locale]}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">{profile.intro[locale]}</p>
          </div>

          <div className="animate-fade-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.15s" }}>
            <ButtonLink href={`/${locale}#projects`}>
              {dict.hero.viewProjects}
              <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
            </ButtonLink>
            <a
              href={CV_PATH}
              download="Abdullah-Mamdouh-CV.pdf"
              className="glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-fg transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong"
            >
              <Download className="size-4" aria-hidden />
              {dict.hero.downloadCv}
            </a>
            <ButtonLink href={`/${locale}#contact`} variant="ghost">
              <Mail className="size-4" aria-hidden />
              {dict.hero.contactMe}
            </ButtonLink>
          </div>

          <div className="animate-fade-up mt-8 flex items-center gap-3" style={{ animationDelay: "0.2s" }}>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub ${dict.a11y.opensInNewTab}`}
              className="grid size-11 place-items-center rounded-xl border border-border text-fg-muted transition-all hover:-translate-y-0.5 hover:border-border-strong hover:text-fg"
            >
              <GitHubIcon size={20} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn ${dict.a11y.opensInNewTab}`}
              className="grid size-11 place-items-center rounded-xl border border-border text-fg-muted transition-all hover:-translate-y-0.5 hover:border-border-strong hover:text-fg"
            >
              <LinkedInIcon size={20} />
            </a>
            <span className="mx-2 h-6 w-px bg-border" aria-hidden />
            <span className="text-sm text-fg-subtle">{profile.location[locale]}</span>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "0.25s" }}>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs text-fg-subtle sm:text-sm">{stat.label}</dt>
                  <dd className="text-2xl font-bold text-fg sm:text-3xl">
                    <span dir="ltr">{stat.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="relative">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
