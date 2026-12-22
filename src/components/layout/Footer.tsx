import { ArrowUp, Mail } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { CodeforcesIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const socials = [
    { href: profile.socials.github, label: dict.contact.githubLabel, Icon: GitHubIcon },
    { href: profile.socials.linkedin, label: dict.contact.linkedinLabel, Icon: LinkedInIcon },
    { href: profile.socials.codeforces, label: dict.contact.codeforcesLabel, Icon: CodeforcesIcon },
  ];

  return (
    <footer className="relative border-t border-border">
      <div className="container-page flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="font-semibold text-fg">{profile.name[locale]}</p>
          <p className="text-sm text-fg-muted">
            © {year} {profile.name[locale]}. {dict.footer.rights}
          </p>
          <p className="text-xs text-fg-subtle">
            {dict.footer.builtWith} {dict.footer.disclaimer}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            aria-label={dict.contact.emailLabel}
            className="grid size-10 place-items-center rounded-xl border border-border text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
          >
            <Mail className="size-[18px]" aria-hidden />
          </a>
          {socials.map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} ${dict.a11y.opensInNewTab}`}
              className="grid size-10 place-items-center rounded-xl border border-border text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
            >
              <Icon size={18} />
            </a>
          ))}
          <Link
            href={`/${locale}#top`}
            aria-label={dict.a11y.backToTop}
            className="ms-2 grid size-10 place-items-center rounded-xl bg-surface text-fg-muted transition-colors hover:text-fg"
          >
            <ArrowUp className="size-[18px]" aria-hidden />
          </Link>
        </div>
      </div>
    </footer>
  );
}
