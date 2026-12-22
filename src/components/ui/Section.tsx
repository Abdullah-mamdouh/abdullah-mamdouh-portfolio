import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, subtitle, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("relative py-20 sm:py-28", className)}>
      <div className="container-page">
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
            <span className="h-px w-8 bg-gradient-to-r from-primary to-primary-2 rtl:bg-gradient-to-l" aria-hidden />
            {eyebrow}
          </p>
          <h2 id={headingId} className="text-3xl font-bold tracking-tight text-fg sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {subtitle ? <p className="mt-4 text-base leading-relaxed text-fg-muted sm:text-lg">{subtitle}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
