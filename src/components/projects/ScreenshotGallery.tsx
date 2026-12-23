"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import type { Locale } from "@/i18n/config";
import { localeMeta } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Screenshot, ScreenshotSet } from "@/lib/types";
import { cn } from "@/lib/utils";

type Labels = Dictionary["projectDetail"];

type GalleryProps = {
  appName: string;
  appIcon?: string;
  sets: ScreenshotSet[];
  locale: Locale;
  labels: Labels;
};

type Shot = Screenshot & { alt: string };

function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}

export function ScreenshotGallery({ appName, appIcon, sets, locale, labels }: GalleryProps) {
  const rtl = localeMeta[locale].dir === "rtl";
  const groups = sets.map((set) => {
    const name = set.label ? `${appName} – ${set.label[locale]}` : appName;
    return {
      set,
      name,
      shots: set.screenshots.map<Shot>((shot, index) => ({
        ...shot,
        alt: format(labels.screenshotAlt, { app: name, n: index + 1, total: set.screenshots.length }),
      })),
    };
  });
  const allShots = groups.flatMap((group) => group.shots);
  const [active, setActive] = useState<number | null>(null);

  let offset = 0;
  return (
    <div className="space-y-8">
      {groups.map((group) => {
        const start = offset;
        offset += group.shots.length;
        const icon = group.set.icon ?? appIcon;
        return (
          <div key={group.name}>
            {group.set.label ? (
              <h3 className="mb-4 flex items-center gap-3 text-lg font-semibold text-fg">
                {icon ? (
                  <Image
                    src={icon}
                    alt={format(labels.appIconAlt, { app: group.name })}
                    width={36}
                    height={36}
                    className="size-9 rounded-xl border border-border"
                  />
                ) : null}
                {group.set.label[locale]}
              </h3>
            ) : null}
            <ScreenshotStrip
              shots={group.shots}
              label={group.name}
              rtl={rtl}
              labels={labels}
              onOpen={(index) => setActive(start + index)}
            />
          </div>
        );
      })}
      <Lightbox shots={allShots} active={active} setActive={setActive} rtl={rtl} labels={labels} />
    </div>
  );
}

function ScreenshotStrip({
  shots,
  label,
  rtl,
  labels,
  onOpen,
}: {
  shots: Shot[];
  label: string;
  rtl: boolean;
  labels: Labels;
  onOpen: (index: number) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    // scrollLeft is negative in RTL, so compare absolute distances.
    const position = Math.abs(el.scrollLeft);
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ start: position <= 4, end: position >= max - 4 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollBy = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: direction * (rtl ? -1 : 1) * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={scroller}
        onScroll={update}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-1 pb-5 [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:mx-0 sm:scroll-px-0 sm:px-0"
      >
        <ul className="flex gap-4 sm:gap-5">
          {shots.map((shot, index) => (
            <li key={shot.src} className="shrink-0 snap-start">
              <button
                type="button"
                onClick={() => onOpen(index)}
                className="group relative block rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <span
                  className="block h-[360px] rounded-[1.75rem] bg-[#0b1020] p-1.5 shadow-xl shadow-primary/10 ring-1 ring-border transition-transform duration-300 group-hover:-translate-y-1 sm:h-[440px]"
                  style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(min-width: 640px) 250px, 205px"
                    className="h-full w-full rounded-[1.35rem] bg-white object-cover"
                  />
                </span>
                <span className="sr-only">{labels.enlarge}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <StripButton side="start" hidden={edges.start} label={labels.galleryPrevious} onClick={() => scrollBy(-1)} />
      <StripButton side="end" hidden={edges.end} label={labels.galleryNext} onClick={() => scrollBy(1)} />
    </div>
  );
}

function StripButton({
  side,
  hidden,
  label,
  onClick,
}: {
  side: "start" | "end";
  hidden: boolean;
  label: string;
  onClick: () => void;
}) {
  const Icon = side === "start" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      tabIndex={-1}
      className={cn(
        "glass absolute top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full text-fg shadow-lg transition-opacity hover:text-primary sm:grid",
        side === "start" ? "-start-4" : "-end-4",
        hidden && "pointer-events-none opacity-0",
      )}
    >
      <Icon className="size-5 rtl:-scale-x-100" aria-hidden />
    </button>
  );
}

function Lightbox({
  shots,
  active,
  setActive,
  rtl,
  labels,
}: {
  shots: Shot[];
  active: number | null;
  setActive: (index: number | null) => void;
  rtl: boolean;
  labels: Labels;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const shot = active === null ? null : shots[active];

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (active !== null && !el.open) {
      el.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (active === null && el.open) {
      el.close();
    }
  }, [active]);

  const step = (direction: 1 | -1) => {
    if (active === null) return;
    setActive((active + direction + shots.length) % shots.length);
  };

  const closeOnBackdrop = (event: MouseEvent) => {
    if (event.target === event.currentTarget) setActive(null);
  };

  return (
    <dialog
      ref={dialog}
      aria-label={labels.viewerLabel}
      onClose={() => {
        document.documentElement.style.overflow = "";
        setActive(null);
      }}
      onClick={closeOnBackdrop}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(rtl ? -1 : 1);
        if (event.key === "ArrowLeft") step(rtl ? 1 : -1);
      }}
      className="m-auto h-dvh max-h-none w-full max-w-none border-0 bg-transparent p-4 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
    >
      {shot && active !== null ? (
        <div className="flex h-full flex-col items-center justify-center gap-4" onClick={closeOnBackdrop}>
          <div className="flex w-full max-w-3xl items-center justify-between text-sm text-white/80">
            <span aria-live="polite">
              {active + 1} / {shots.length}
            </span>
            <button
              type="button"
              onClick={() => setActive(null)}
              autoFocus
              className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="size-5" aria-hidden />
              <span className="sr-only">{labels.viewerClose}</span>
            </button>
          </div>
          <div className="flex w-full max-w-3xl items-center justify-center gap-3 sm:gap-6">
            <ViewerButton label={labels.viewerPrevious} onClick={() => step(-1)} Icon={ChevronLeft} />
            <Image
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 640px) 460px, 80vw"
              className="h-auto max-h-[min(78dvh,880px)] w-auto max-w-[calc(100vw-7rem)] min-w-0 rounded-[1.75rem] bg-white shadow-2xl"
            />
            <ViewerButton label={labels.viewerNext} onClick={() => step(1)} Icon={ChevronRight} />
          </div>
          <p className="max-w-3xl text-center text-sm text-white/80">{shot.alt}</p>
        </div>
      ) : null}
    </dialog>
  );
}

function ViewerButton({ label, onClick, Icon }: { label: string; onClick: () => void; Icon: typeof ChevronLeft }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
    >
      <Icon className="size-5 rtl:-scale-x-100" aria-hidden />
    </button>
  );
}
