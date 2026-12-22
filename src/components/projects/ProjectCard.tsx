import { ArrowUpRight, Star } from "lucide-react";
import Link from "next/link";
import { categoryLabels } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Project } from "@/lib/types";
import { ProjectIllustration } from "./ProjectIllustration";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  dict: Dictionary["projects"];
};

export function ProjectCard({ project, locale, dict }: ProjectCardProps) {
  const href = `/${locale}/projects/${project.slug}`;
  const titleId = `project-${project.slug}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className="glass gradient-border group relative flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/10"
    >
      <div className="relative overflow-hidden">
        <ProjectIllustration
          project={project}
          className="aspect-[16/10] transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <div className="flex flex-wrap gap-1.5">
            {project.categories.map((category) => (
              <span
                key={category}
                className="rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md"
              >
                {categoryLabels[category][locale]}
              </span>
            ))}
          </div>
          {project.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[11px] font-semibold text-slate-900">
              <Star className="size-3 fill-amber-400 text-amber-400" aria-hidden />
              {dict.featured}
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 id={titleId} className="text-xl font-bold tracking-tight text-fg">
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-fg-muted">{project.summary[locale]}</p>

        <div className="mt-4">
          <p className="mb-2 text-[11px] font-semibold tracking-wider text-fg-subtle uppercase">{dict.keyFeatures}</p>
          <ul className="flex flex-wrap gap-1.5">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature.en} className="rounded-md bg-surface-strong/70 px-2 py-0.5 text-xs text-fg-muted">
                {feature[locale]}
              </li>
            ))}
            {project.features.length > 4 ? (
              <li className="rounded-md px-1 py-0.5 text-xs text-fg-subtle">+{project.features.length - 4}</li>
            ) : null}
          </ul>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5" dir="ltr" aria-label={dict.technologies}>
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech} className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary">
              {tech}
            </span>
          ))}
        </div>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary" aria-hidden>
          {dict.viewDetails}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
