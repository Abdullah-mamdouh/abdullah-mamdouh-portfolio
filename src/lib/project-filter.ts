import type { ProjectCategory } from "@/lib/types";

/** Window event that asks the projects gallery to show one category. */
export const PROJECT_FILTER_EVENT = "projects:filter";

export function requestProjectFilter(category: ProjectCategory) {
  window.dispatchEvent(new CustomEvent<ProjectCategory>(PROJECT_FILTER_EVENT, { detail: category }));
}
