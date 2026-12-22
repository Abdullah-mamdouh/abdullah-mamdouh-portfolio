import { Mail, MapPin } from "lucide-react";
import type { ComponentType } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { CodeforcesIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";
import { FORMSPREE_ID } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

type ContactLink = {
  label: string;
  value: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
  external: boolean;
};

export function Contact({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const links: ContactLink[] = [
    {
      label: dict.contact.linkedinLabel,
      value: "abdullah-mamdouh",
      href: profile.socials.linkedin,
      Icon: LinkedInIcon,
      external: true,
    },
    {
      label: dict.contact.githubLabel,
      value: "Abdullah-mamdouh",
      href: profile.socials.github,
      Icon: GitHubIcon,
      external: true,
    },
    {
      label: dict.contact.codeforcesLabel,
      value: "Abdullah_Mamdouh",
      href: profile.socials.codeforces,
      Icon: CodeforcesIcon,
      external: true,
    },
  ];

  return (
    <Section id="contact" eyebrow={dict.contact.eyebrow} title={dict.contact.title} subtitle={dict.contact.subtitle}>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-primary/5 to-transparent"
        aria-hidden
      />
      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-3">
          <div className="glass gradient-border relative flex items-center gap-4 rounded-2xl p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary-2 text-primary-fg">
              <Mail className="size-5" aria-hidden />
            </span>
            <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 after:absolute after:inset-0">
              <span className="block text-xs text-fg-subtle">{dict.contact.emailLabel}</span>
              <span className="block truncate font-semibold text-fg" dir="ltr">
                {profile.email}
              </span>
            </a>
            <CopyEmailButton email={profile.email} labels={{ copy: dict.contact.copy, copied: dict.contact.copied }} />
          </div>

          {links.map(({ label, value, href, Icon, external }) => (
            <a
              key={href}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="glass gradient-border flex items-center gap-4 rounded-2xl p-4 transition-transform hover:-translate-y-0.5"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-surface-strong text-fg">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-fg-subtle">{label}</span>
                <span className="block truncate font-semibold text-fg" dir="ltr">
                  {value}
                </span>
              </span>
              {external ? <span className="sr-only">{dict.a11y.opensInNewTab}</span> : null}
            </a>
          ))}

          <div className="glass flex items-center gap-4 rounded-2xl p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-surface-strong text-fg">
              <MapPin className="size-5" aria-hidden />
            </span>
            <span>
              <span className="block text-xs text-fg-subtle">{dict.contact.locationLabel}</span>
              <span className="block font-semibold text-fg">{profile.location[locale]}</span>
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm email={profile.email} formspreeId={FORMSPREE_ID} dict={dict.contact.form} />
        </Reveal>
      </div>
    </Section>
  );
}
