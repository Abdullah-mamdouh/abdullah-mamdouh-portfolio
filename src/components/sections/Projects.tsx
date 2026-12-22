import { ProjectsGallery } from "@/components/projects/ProjectsGallery";
import { Section } from "@/components/ui/Section";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function Projects({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id="projects" eyebrow={dict.projects.eyebrow} title={dict.projects.title} subtitle={dict.projects.subtitle}>
      <ProjectsGallery locale={locale} dict={dict.projects} />
    </Section>
  );
}
