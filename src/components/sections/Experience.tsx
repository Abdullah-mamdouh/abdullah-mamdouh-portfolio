import { Briefcase, CircleCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { experience } from "@/data/experience";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";

export function Experience({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section
      id="experience"
      eyebrow={dict.experience.eyebrow}
      title={dict.experience.title}
      subtitle={dict.experience.subtitle}
    >
      <ol className="relative space-y-6 before:absolute before:inset-y-2 before:start-[19px] before:w-px before:bg-gradient-to-b before:from-primary before:via-border-strong before:to-transparent">
        {experience.map((item, index) => (
          <li key={`${item.company}-${item.start.en}`} className="relative ps-14">
            <span
              className={cn(
                "absolute start-0 top-1 grid size-10 place-items-center rounded-xl border",
                item.current
                  ? "border-transparent bg-gradient-to-br from-primary to-primary-2 text-primary-fg shadow-lg shadow-primary/30"
                  : "border-border-strong bg-bg-elevated text-fg-muted",
              )}
              aria-hidden
            >
              <Briefcase className="size-4" />
            </span>
            <Reveal delay={Math.min(index, 3) * 0.05}>
              <article className={cn("glass rounded-2xl p-5 sm:p-6", item.current && "gradient-border")}>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-fg">{item.role[locale]}</h3>
                    <p className="font-medium text-primary">{item.company}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    {item.current ? (
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {dict.experience.current}
                      </span>
                    ) : null}
                    <Tag>{dict.experience.types[item.employmentType]}</Tag>
                    <span className="font-mono text-xs whitespace-nowrap text-fg-subtle">
                      {item.start[locale]} — {item.end ? item.end[locale] : dict.experience.present}
                    </span>
                  </div>
                </div>

                {item.responsibilities.length > 0 ? (
                  <ul className="mt-4 space-y-2">
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility.en} className="flex gap-2.5 text-sm leading-relaxed text-fg-muted">
                        <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                        <span>{responsibility[locale]}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {item.technologies.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-1.5" aria-label={dict.experience.technologies}>
                    {item.technologies.map((tech) => (
                      <span key={tech} className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary">
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
