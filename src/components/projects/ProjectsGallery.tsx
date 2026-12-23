"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { categoryLabels, getUsedCategories, projects } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { PROJECT_FILTER_EVENT } from "@/lib/project-filter";
import type { ProjectCategory } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./ProjectCard";

type Filter = ProjectCategory | "all";

export function ProjectsGallery({ locale, dict }: { locale: Locale; dict: Dictionary["projects"] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const categories = useMemo(() => getUsedCategories(), []);
  const filterRow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onFilter = (event: Event) => setFilter((event as CustomEvent<ProjectCategory>).detail);
    window.addEventListener(PROJECT_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(PROJECT_FILTER_EVENT, onFilter);
  }, []);

  // Scrolls only the chip row (horizontal on phones), never the page.
  useEffect(() => {
    const row = filterRow.current;
    const chip = row?.querySelector<HTMLElement>(`[data-filter="${filter}"]`);
    if (!row || !chip || row.scrollWidth <= row.clientWidth) return;
    const rowBox = row.getBoundingClientRect();
    const chipBox = chip.getBoundingClientRect();
    row.scrollBy({ left: chipBox.left + chipBox.width / 2 - (rowBox.left + rowBox.width / 2), behavior: "smooth" });
  }, [filter]);

  const visible = useMemo(() => {
    const sorted = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));
    return filter === "all" ? sorted : sorted.filter((project) => project.categories.includes(filter));
  }, [filter]);

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: dict.all, count: projects.length },
    ...categories.map((category) => ({
      id: category,
      label: categoryLabels[category][locale],
      count: projects.filter((project) => project.categories.includes(category)).length,
    })),
  ];

  return (
    <div>
      <div
        ref={filterRow}
        role="group"
        aria-label={dict.filterLabel}
        className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {filters.map((item) => {
          const selected = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              data-filter={item.id}
              aria-pressed={selected}
              onClick={() => setFilter(item.id)}
              className={cn(
                "relative inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                selected
                  ? "border-transparent text-primary-fg"
                  : "border-border text-fg-muted hover:border-border-strong hover:text-fg",
              )}
            >
              {selected ? (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-primary-2"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  aria-hidden
                />
              ) : null}
              <span className="relative">{item.label}</span>
              <span
                className={cn(
                  "relative rounded-full px-1.5 text-[11px] font-semibold",
                  selected ? "bg-white/25" : "bg-surface-strong text-fg-subtle",
                )}
              >
                {item.count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {dict.showing} {visible.length} {dict.of} {projects.length}
      </p>

      <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={project} locale={locale} dict={dict} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 ? <p className="py-10 text-center text-fg-muted">{dict.noResults}</p> : null}
    </div>
  );
}
