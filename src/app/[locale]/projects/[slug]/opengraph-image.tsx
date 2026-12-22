import { getProject, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { locales } from "@/i18n/config";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Project by Abdullah Mamdouh";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export default async function ProjectOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  return renderOgImage({
    eyebrow: `${profile.name.en} · Project`,
    title: project?.name ?? profile.name.en,
    subtitle: project?.summary.en ?? profile.title.en,
    tags: project?.technologies.slice(0, 6) ?? [],
    accent: project?.accent,
  });
}
