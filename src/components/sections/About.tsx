import { Boxes, Gauge, GraduationCap, Languages, Layers, Plug, Radio, Smartphone, Briefcase } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { DomainList } from "@/components/projects/DomainList";
import { Tag } from "@/components/ui/Tag";
import { profile } from "@/data/profile";
import { getDomains } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

const highlightIcons = [Smartphone, Boxes, Layers, Plug, Radio, Gauge];

// Arabic domain labels often contain "و" themselves, so a plain comma list reads clearer.
function formatList(locale: Locale, items: string[]) {
  return locale === "ar" ? items.join("، ") : new Intl.ListFormat(locale, { type: "conjunction" }).format(items);
}

export function About({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { education } = profile;
  const domains = getDomains();
  const domainLabels = domains.map((domain) => domain.label[locale]);

  return (
    <Section id="about" eyebrow={dict.about.eyebrow} title={dict.about.title}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div>
          <Reveal className="space-y-5 text-base leading-relaxed text-fg-muted sm:text-lg">
            {dict.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph.replace("{domains}", formatList(locale, domainLabels))}</p>
            ))}
          </Reveal>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {dict.about.highlights.map((item, index) => {
              const Icon = highlightIcons[index] ?? Smartphone;
              return (
                <li key={item.title}>
                  <Reveal delay={index * 0.05} className="h-full">
                    <div className="glass gradient-border flex h-full items-start gap-3 rounded-2xl p-4 transition-transform hover:-translate-y-0.5">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-primary-2/15 text-primary">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span>
                        <span className="block font-semibold text-fg">{item.title}</span>
                        <span className="mt-0.5 block text-sm text-fg-muted">{item.text}</span>
                      </span>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="space-y-4">
          <Reveal className="glass rounded-2xl p-6">
            <h3 className="mb-4 flex items-center gap-2 font-semibold text-fg">
              <GraduationCap className="size-5 text-primary" aria-hidden />
              {dict.about.educationTitle}
            </h3>
            <p className="font-semibold text-fg">{education.degree[locale]}</p>
            <p className="mt-1 text-sm text-fg-muted">{education.institution[locale]}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Tag>{education.year}</Tag>
              <Tag>{education.grade[locale]}</Tag>
            </div>
            <p className="mt-3 text-sm text-fg-muted">{education.project[locale]}</p>
          </Reveal>

          <Reveal delay={0.05} className="glass rounded-2xl p-6">
            <h3 className="flex items-center gap-2 font-semibold text-fg">
              <Briefcase className="size-5 text-primary" aria-hidden />
              {dict.about.domainsTitle}
            </h3>
            <p className="mt-1 mb-3 text-xs text-fg-subtle">{dict.about.domainsHint}</p>
            <DomainList
              separator={locale === "ar" ? "، " : ", "}
              domains={domains.map((domain) => ({
                category: domain.category,
                label: domain.label[locale],
                apps: domain.projects.map((project) => project.name),
              }))}
            />
          </Reveal>

          <Reveal delay={0.1} className="glass rounded-2xl p-6">
            <h3 className="mb-4 flex items-center gap-2 font-semibold text-fg">
              <Languages className="size-5 text-primary" aria-hidden />
              {dict.about.languagesTitle}
            </h3>
            <ul className="space-y-2 text-sm text-fg-muted">
              {profile.languages.map((language) => (
                <li key={language.en}>{language[locale]}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
