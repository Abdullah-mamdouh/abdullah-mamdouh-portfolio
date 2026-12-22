"use client";

import { motion } from "framer-motion";
import { Bell, CreditCard, MapPin, Navigation, ShoppingBag, Star } from "lucide-react";

const badges = [
  { label: "Flutter", color: "#38bdf8" },
  { label: "Dart", color: "#0ea5e9" },
  { label: "Firebase", color: "#f59e0b" },
  { label: "BLoC", color: "#a78bfa" },
  { label: "REST", color: "#22c55e" },
  { label: "WebSockets", color: "#f472b6" },
  { label: "Clean Arch", color: "#818cf8" },
  { label: "Apple Pay", color: "#e5e7eb" },
];

/** Decorative illustration: a stylized phone UI surrounded by orbiting tech badges. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden>
      <div className="absolute inset-[3%] rounded-full border border-dashed border-border-strong opacity-60" />
      <div className="absolute inset-[20%] rounded-full border border-border opacity-70" />
      <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-primary/25 to-primary-2/25 blur-3xl" />

      <div className="animate-spin-slow absolute inset-[3%] z-10">
        {badges.map((badge, index) => {
          const angle = (index / badges.length) * 2 * Math.PI;
          const x = 50 + 50 * Math.cos(angle);
          const y = 50 + 50 * Math.sin(angle);
          return (
            <div
              key={badge.label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <div className="animate-spin-slow-reverse">
                <span className="glass flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium whitespace-nowrap text-fg shadow-lg sm:text-xs">
                  <span className="size-2 rounded-full" style={{ backgroundColor: badge.color }} />
                  {badge.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute top-1/2 left-1/2 w-[36%] -translate-x-1/2 -translate-y-1/2 -rotate-4">
        <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="animate-float-slow">
          <div className="relative aspect-[9/19] rounded-[2.2rem] border border-border-strong bg-gradient-to-b from-slate-800 to-slate-950 p-[6px] shadow-2xl shadow-primary/20 dark:from-slate-700 dark:to-slate-900">
            <div className="relative h-full overflow-hidden rounded-[1.8rem] bg-bg-elevated">
              <div className="absolute top-2 left-1/2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-slate-950" />
                <PhoneScreen />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{ animationDelay: "0.8s" }}
        className="animate-fade-up glass absolute top-[30%] right-[20%] z-20 flex items-center gap-2 rounded-2xl px-3 py-2 shadow-xl"
      >
        <span className="grid size-7 place-items-center rounded-lg bg-emerald-500/15 text-emerald-500">
          <CreditCard className="size-4" />
        </span>
        <span className="text-[11px] leading-tight font-medium text-fg">
          Payment
          <br />
          <span className="text-fg-subtle">confirmed</span>
        </span>
      </div>

      <div
        style={{ animationDelay: "1.1s" }}
        className="animate-fade-up glass absolute bottom-[28%] left-[20%] z-20 flex items-center gap-2 rounded-2xl px-3 py-2 shadow-xl"
      >
        <span className="relative grid size-7 place-items-center rounded-lg bg-sky-500/15 text-sky-500">
          <span className="animate-pulse-ring absolute inset-0 rounded-lg bg-sky-500/30" />
          <Navigation className="size-4" />
        </span>
        <span className="text-[11px] leading-tight font-medium text-fg">
          Live tracking
          <br />
          <span className="text-fg-subtle">real-time</span>
        </span>
      </div>
    </div>
  );
}

function PhoneScreen() {
  return (
    <div className="flex h-full flex-col gap-2 px-2.5 pt-8 pb-3 text-fg">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="h-1.5 w-10 rounded-full bg-fg-subtle/40" />
          <div className="h-2 w-16 rounded-full bg-fg/80" />
        </div>
        <span className="relative grid size-6 place-items-center rounded-full bg-surface-strong">
          <Bell className="size-3 text-fg-muted" />
          <span className="absolute top-0.5 right-0.5 size-1.5 rounded-full bg-rose-500" />
        </span>
      </div>

      <div className="relative h-[38%] overflow-hidden rounded-xl bg-gradient-to-br from-sky-500/15 to-violet-500/15">
        <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <path d="M0 20 H100 M0 50 H100 M30 0 V80 M70 0 V80" stroke="currentColor" className="text-fg-subtle/20" strokeWidth="0.6" />
          <motion.path
            d="M12 68 C 30 60, 28 40, 48 38 S 72 20, 88 12"
            fill="none"
            stroke="url(#route)"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, delay: 0.8, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="route" x1="0" x2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
        </svg>
        <MapPin className="absolute top-[6%] right-[6%] size-3.5 text-violet-500" />
        <span className="absolute bottom-[10%] left-[8%] size-2.5 rounded-full border-2 border-white bg-sky-500 shadow" />
      </div>

      <div className="rounded-xl bg-surface-strong p-2 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded-lg bg-orange-500/15 text-orange-500">
            <ShoppingBag className="size-3" />
          </span>
          <div className="flex-1 space-y-1">
            <div className="h-1.5 w-3/4 rounded-full bg-fg/70" />
            <div className="h-1.5 w-1/2 rounded-full bg-fg-subtle/40" />
          </div>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-fg-subtle/20">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-primary-2"
            initial={{ width: "10%" }}
            animate={{ width: "72%" }}
            transition={{ duration: 2.4, delay: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {[0, 1].map((item) => (
          <div key={item} className="rounded-xl bg-surface-strong p-1.5 shadow-sm">
            <div className="mb-1.5 aspect-[4/3] rounded-lg bg-gradient-to-br from-amber-400/30 to-rose-400/30" />
            <div className="h-1.5 w-3/4 rounded-full bg-fg/60" />
            <div className="mt-1 flex items-center gap-0.5">
              <Star className="size-2 fill-amber-400 text-amber-400" />
              <div className="h-1 w-6 rounded-full bg-fg-subtle/40" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto rounded-xl bg-gradient-to-r from-primary to-primary-2 py-1.5 text-center text-[8px] font-semibold text-primary-fg">
        Checkout
      </div>
    </div>
  );
}
