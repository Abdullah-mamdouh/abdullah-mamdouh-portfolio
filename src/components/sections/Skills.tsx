import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { skillGroups } from "@/data/skills";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { skillIcons } from "@/lib/icons";

export function Skills({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id="skills" eyebrow={dict.skills.eyebrow} title={dict.skills.title} subtitle={dict.skills.subtitle}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, index) => {
          const Icon = skillIcons[group.icon];
          return (
            <Reveal key={group.id} delay={(index % 4) * 0.06} className="h-full">
              <article className="glass gradient-border group flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-primary-2/15 text-primary transition-transform group-hover:scale-110">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  {group.note ? (
                    <span className="rounded-full border border-primary-2/30 bg-primary-2/10 px-2 py-0.5 text-[11px] font-medium text-primary-2">
                      {group.note[locale]}
                    </span>
                  ) : null}
                </div>
                <h3 className="mb-3 font-semibold text-fg">{group.title[locale]}</h3>
                <ul className="flex flex-wrap gap-1.5" dir="ltr">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-border bg-surface-strong/50 px-2 py-1 text-xs font-medium text-fg-muted transition-colors group-hover:border-border-strong"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
