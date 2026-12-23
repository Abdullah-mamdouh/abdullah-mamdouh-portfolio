"use client";

import { ArrowRight } from "lucide-react";
import { requestProjectFilter } from "@/lib/project-filter";
import type { ProjectCategory } from "@/lib/types";

export type DomainItem = {
  category: ProjectCategory;
  label: string;
  apps: string[];
};

/** Domains with their apps; each one filters the projects gallery and scrolls to it. */
export function DomainList({ domains, separator }: { domains: DomainItem[]; separator: string }) {
  return (
    <ul className="-mx-3 space-y-1">
      {domains.map((domain) => (
        <li key={domain.category}>
          <a
            href="#projects"
            onClick={() => requestProjectFilter(domain.category)}
            className="group flex items-start gap-3 rounded-xl border border-transparent px-3 py-2.5 transition-colors hover:border-border hover:bg-surface-strong/50 focus-visible:border-border"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-fg">{domain.label}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-fg-subtle">
                {domain.apps.join(separator)}
              </span>
            </span>
            <span className="mt-0.5 flex shrink-0 items-center gap-1.5">
              <span
                className="rounded-full bg-surface-strong px-2 py-0.5 text-[11px] font-semibold text-fg-subtle"
                aria-hidden
              >
                {domain.apps.length}
              </span>
              <ArrowRight
                className="size-3.5 text-fg-subtle opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 rtl:-scale-x-100"
                aria-hidden
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
