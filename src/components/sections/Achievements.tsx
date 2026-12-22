import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { achievements } from "@/data/achievements";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { achievementIcons } from "@/lib/icons";

export function Achievements({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section
      id="achievements"
      eyebrow={dict.achievements.eyebrow}
      title={dict.achievements.title}
      subtitle={dict.achievements.subtitle}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item, index) => {
          const Icon = achievementIcons[item.icon];
          return (
            <Reveal key={item.id} delay={(index % 3) * 0.07} className="h-full">
              <article className="glass gradient-border group relative h-full overflow-hidden rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                <div
                  className="pointer-events-none absolute -end-10 -top-10 size-32 rounded-full bg-gradient-to-br from-primary/20 to-primary-2/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden
                />
                <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-primary-2 text-primary-fg shadow-lg shadow-primary/25">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="text-lg font-semibold text-fg">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.description[locale]}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
