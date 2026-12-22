import Image from "next/image";
import type { Project } from "@/lib/types";
import { projectIcons } from "@/lib/icons";
import { cn } from "@/lib/utils";

type ProjectIllustrationProps = {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Shows the project screenshot when `project.image` is set, otherwise renders an
 * original SVG illustration (phone silhouettes on a branded gradient).
 */
export function ProjectIllustration({
  project,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: ProjectIllustrationProps) {
  const [from, to] = project.accent;
  const Icon = projectIcons[project.icon];
  const id = `illu-${project.slug}`;

  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image
          src={project.image}
          alt={`${project.name} preview`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)} aria-hidden>
      <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={from} stopOpacity="0.9" />
            <stop offset="100%" stopColor={to} stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={`${id}-screen`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.8" />
          </linearGradient>
          <pattern id={`${id}-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="#ffffff" fillOpacity="0.18" />
          </pattern>
        </defs>
        <rect width="400" height="250" fill={`url(#${id}-bg)`} />
        <rect width="400" height="250" fill={`url(#${id}-dots)`} />
        <circle cx="340" cy="30" r="90" fill="#ffffff" fillOpacity="0.08" />
        <circle cx="40" cy="240" r="70" fill="#000000" fillOpacity="0.08" />

        <g transform="translate(118 38) rotate(-10)">
          <rect width="92" height="186" rx="16" fill="#0b1020" fillOpacity="0.9" />
          <rect x="5" y="5" width="82" height="176" rx="12" fill={`url(#${id}-screen)`} />
          <rect x="14" y="22" width="40" height="5" rx="2.5" fill={from} fillOpacity="0.7" />
          <rect x="14" y="34" width="64" height="44" rx="8" fill={to} fillOpacity="0.25" />
          <rect x="14" y="86" width="30" height="30" rx="6" fill={from} fillOpacity="0.25" />
          <rect x="48" y="86" width="30" height="30" rx="6" fill={to} fillOpacity="0.25" />
          <rect x="14" y="124" width="64" height="5" rx="2.5" fill="#0b1020" fillOpacity="0.2" />
          <rect x="14" y="134" width="44" height="5" rx="2.5" fill="#0b1020" fillOpacity="0.15" />
          <rect x="14" y="158" width="64" height="14" rx="7" fill={from} />
        </g>

        <g transform="translate(208 58) rotate(8)">
          <rect width="84" height="170" rx="15" fill="#0b1020" fillOpacity="0.85" />
          <rect x="5" y="5" width="74" height="160" rx="11" fill={`url(#${id}-screen)`} />
          <circle cx="42" cy="50" r="22" fill={to} fillOpacity="0.3" />
          <rect x="14" y="84" width="56" height="6" rx="3" fill="#0b1020" fillOpacity="0.25" />
          <rect x="20" y="96" width="44" height="5" rx="2.5" fill="#0b1020" fillOpacity="0.15" />
          <rect x="14" y="116" width="56" height="26" rx="6" fill={from} fillOpacity="0.2" />
        </g>
      </svg>
      <div className="absolute start-4 bottom-4 grid size-11 place-items-center rounded-2xl bg-white/90 shadow-lg backdrop-blur" style={{ color: from }}>
        <Icon className="size-5" />
      </div>
    </div>
  );
}
