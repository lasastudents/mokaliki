"use client";

import { motion, useReducedMotion } from "motion/react";

/** Animated "live system" panel: an engineering readout instead of stock imagery. */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const bars = [62, 78, 54, 90, 71, 84, 66, 95, 73, 88, 60, 81];
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      <div className="relative border border-white/15 bg-steel-900/80 p-6 shadow-2xl backdrop-blur sm:p-8">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-400">Site status · Live</span>
          <span className="flex items-center gap-2 font-mono text-[11px] text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> All systems nominal
          </span>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4">
          {[
            ["Gen-01", "500 kVA", "Online"],
            ["LV Panel", "1,600 A", "Healthy"],
            ["Solar", "120 kW", "Charging"],
          ].map(([a, b, c]) => (
            <div key={a} className="border border-white/10 p-3">
              <div className="font-mono text-[10px] uppercase tracking-widest text-steel-400">{a}</div>
              <div className="mt-2 font-display text-lg font-bold text-white sm:text-xl">{b}</div>
              <div className="mt-1 font-mono text-[10px] text-amber">{c}</div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-widest text-steel-400">
            <span>Load profile · 24h</span>
            <span>Peak 95%</span>
          </div>
          <div className="mt-3 flex h-32 items-end gap-1.5">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                className={`flex-1 ${i === 7 ? "bg-amber" : "bg-white/20"}`}
                initial={reduce ? false : { height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.9, delay: 0.6 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-steel-400">Next PPM visit</div>
            <div className="mt-1 text-sm font-semibold text-white">Thu · 09:00</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-steel-400">Uptime · 90 days</div>
            <div className="mt-1 text-sm font-semibold text-white">99.8%</div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full border border-amber/40" />
      <div className="hazard absolute -left-3 -top-3 h-3 w-24" />
    </motion.div>
  );
}
