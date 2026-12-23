import { ArrowLeft, ArrowRight, CircleCheck, ExternalLink, Info, Layers, MonitorSmartphone, Tag as TagIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectIllustration } from "@/components/projects/ProjectIllustration";
import { ScreenshotGallery } from "@/components/projects/ScreenshotGallery";
import { AppleIcon, GooglePlayIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { categoryLabels, getProject, projects } from "@/data/projects";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates } from "@/lib/seo";
import type { StoreLinks } from "@/lib/types";
import { Fragment, type ReactNode } from "react";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project || !isLocale(locale)) return {};
  const title = project.name;
  const description = project.summary[locale];
  return {
    title,
    description,
    alternates: buildAlternates(locale, `/projects/${project.slug}`),
    openGraph: { title, description, type: "article", url: `/${locale}/projects/${project.slug}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project || !isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const d = dict.projectDetail;
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const storeApps: { label?: string; links: StoreLinks }[] = project.appLinks
    ? project.appLinks.map(({ label, ...links }) => ({ label: label[locale], links }))
    : [{ links: project.links }];
  const hasLinks = Boolean(
    storeApps.some(({ links }) => links.googlePlay || links.appStore) || project.extraLinks?.length,
  );

  return (
    <article className="relative pt-24 pb-20 sm:pt-28">
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[520px]" aria-hidden />
      <div className="container-page relative">
        <Link
          href={`/${locale}#projects`}
          className="mb-8 inline-flex items-center gap-2 rounded-lg text-sm font-medium text-fg-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden />
          {d.back}
        </Link>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="mb-4 flex flex-wrap gap-2">
              {project.categories.map((category) => (
                <span key={category} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {categoryLabels[category][locale]}
                </span>
              ))}
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">{project.name}</h1>
            <p className="mt-4 text-lg leading-relaxed text-fg-muted">{project.summary[locale]}</p>
            <StoreButtons apps={storeApps} labels={d} />
          </Reveal>
          <Reveal delay={0.1}>
            <ProjectIllustration
              project={project}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[16/10] rounded-3xl border border-border shadow-2xl shadow-primary/10"
            />
          </Reveal>
        </div>

        {project.screenshots?.length ? (
          <Reveal>
            <section aria-labelledby="screenshots-title" className="mt-16">
              <h2 id="screenshots-title" className="text-2xl font-bold text-fg">
                {d.screenshots}
              </h2>
              <p className="mt-2 mb-6 flex items-start gap-2 text-sm text-fg-subtle">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
                {d.screenshotsNote}
              </p>
              <ScreenshotGallery
                appName={project.name}
                appIcon={project.appIcon}
                sets={project.screenshots}
                locale={locale}
                labels={d}
              />
            </section>
          </Reveal>
        ) : null}

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
          <div className="space-y-12">
            <Reveal>
              <h2 className="mb-4 text-2xl font-bold text-fg">{d.overview}</h2>
              <p className="text-base leading-relaxed text-fg-muted sm:text-lg">{project.description[locale]}</p>
            </Reveal>

            <Reveal>
              <h2 className="mb-5 text-2xl font-bold text-fg">{d.features}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature.en} className="glass flex items-center gap-3 rounded-xl p-3.5 text-sm text-fg">
                    <CircleCheck className="size-5 shrink-0 text-primary" aria-hidden />
                    {feature[locale]}
                  </li>
                ))}
              </ul>
            </Reveal>

            {project.apps?.length ? (
              <Reveal>
                <h2 className="mb-5 text-2xl font-bold text-fg">{d.apps}</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {project.apps.map((app) => (
                    <section key={app.name.en} className="glass gradient-border rounded-2xl p-6">
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-fg">
                        <MonitorSmartphone className="size-5 text-primary" aria-hidden />
                        {app.name[locale]}
                      </h3>
                      <p className="mt-2 text-sm text-fg-muted">{app.description[locale]}</p>
                      <ul className="mt-4 space-y-2">
                        {app.features.map((feature) => (
                          <li key={feature.en} className="flex gap-2 text-sm text-fg-muted">
                            <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                            {feature[locale]}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </Reveal>
            ) : null}

            {project.responsibilities.length > 0 ? (
              <Reveal>
                <h2 className="mb-5 text-2xl font-bold text-fg">{d.responsibilities}</h2>
                <ul className="space-y-3">
                  {project.responsibilities.map((item) => (
                    <li key={item.en} className="flex gap-3 text-fg-muted">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-primary-2" aria-hidden />
                      {item[locale]}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}

            <p className="flex gap-3 rounded-2xl border border-border bg-surface p-4 text-sm leading-relaxed text-fg-subtle">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
              {d.disclaimer}
            </p>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <SidebarCard icon={<Layers className="size-4" aria-hidden />} title={d.technologies}>
              <div className="flex flex-wrap gap-1.5" dir="ltr">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-md bg-primary/10 px-2 py-1 font-mono text-xs font-medium text-primary">
                    {tech}
                  </span>
                ))}
              </div>
            </SidebarCard>
            <SidebarCard icon={<MonitorSmartphone className="size-4" aria-hidden />} title={d.platforms}>
              <div className="flex flex-wrap gap-1.5">
                {project.platforms.map((platform) => (
                  <Tag key={platform}>{platform}</Tag>
                ))}
              </div>
            </SidebarCard>
            <SidebarCard icon={<TagIcon className="size-4" aria-hidden />} title={d.categories}>
              <div className="flex flex-wrap gap-1.5">
                {project.categories.map((category) => (
                  <Tag key={category}>{categoryLabels[category][locale]}</Tag>
                ))}
              </div>
            </SidebarCard>
            <SidebarCard icon={<ExternalLink className="size-4" aria-hidden />} title={d.links}>
              {hasLinks ? (
                <ul className="space-y-2 text-sm">
                  {storeApps.map(({ label, links }) => {
                    const items = (
                      <>
                        {links.googlePlay ? (
                          <StoreLink href={links.googlePlay} label={d.googlePlay} newTab={dict.a11y.opensInNewTab} />
                        ) : null}
                        {links.appStore ? (
                          <StoreLink href={links.appStore} label={d.appStore} newTab={dict.a11y.opensInNewTab} />
                        ) : null}
                      </>
                    );
                    if (!label) return <Fragment key="main">{items}</Fragment>;
                    if (!links.googlePlay && !links.appStore) return null;
                    return (
                      <li key={label} className="pb-1">
                        <span className="block text-xs font-semibold text-fg-subtle">{label}</span>
                        <ul className="mt-1 space-y-1.5">{items}</ul>
                      </li>
                    );
                  })}
                  {project.extraLinks?.map((link) => (
                    <StoreLink key={link.url} href={link.url} label={link.label} newTab={dict.a11y.opensInNewTab} />
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-fg-subtle">{d.noLinks}</p>
              )}
            </SidebarCard>
          </aside>
        </div>

        {next && next.slug !== project.slug ? (
          <Link
            href={`/${locale}/projects/${next.slug}`}
            className="glass gradient-border group mt-16 flex items-center justify-between gap-4 rounded-3xl p-6 transition-transform hover:-translate-y-1 sm:p-8"
          >
            <span>
              <span className="block text-sm text-fg-subtle">{d.next}</span>
              <span className="mt-1 block text-2xl font-bold text-fg">{next.name}</span>
              <span className="mt-1 block text-sm text-fg-muted">{next.summary[locale]}</span>
            </span>
            <ArrowRight className="size-6 shrink-0 text-primary transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
          </Link>
        ) : null}
      </div>
    </article>
  );
}

function SidebarCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section className="glass rounded-2xl p-5">
      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-fg">
        <span className="text-primary">{icon}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function StoreLink({ href, label, newTab }: { href: string; label: string; newTab: string }) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-medium text-primary underline-offset-4 hover:underline"
      >
        {label}
        <ExternalLink className="size-3.5" aria-hidden />
        <span className="sr-only">{newTab}</span>
      </a>
    </li>
  );
}

function StoreButtons({
  apps,
  labels,
}: {
  apps: { label?: string; links: StoreLinks }[];
  labels: { googlePlay: string; appStore: string };
}) {
  const buttons = apps
    .flatMap(({ label, links }) => [
      { href: links.googlePlay, label: labels.googlePlay, Icon: GooglePlayIcon, caption: label ?? "GET IT ON" },
      { href: links.appStore, label: labels.appStore, Icon: AppleIcon, caption: label ?? "Download on the" },
    ])
    .filter((button): button is typeof button & { href: string } => Boolean(button.href));

  if (buttons.length === 0) return null;

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {buttons.map(({ href, label, Icon, caption }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-xl bg-fg px-4 py-2.5 text-bg transition-transform hover:-translate-y-0.5"
          dir="ltr"
        >
          <Icon size={22} />
          <span className="text-start leading-tight">
            <span className="block text-[10px] uppercase opacity-80">{caption}</span>
            <span className="block text-sm font-semibold">{label}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

