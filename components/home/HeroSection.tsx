"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock3, Sparkles } from "lucide-react";
import { floatingBowls } from "@/components/home/home-data";

function getGreeting() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    return { greeting: "Good morning 👋", subtext: "Warm bowls before the city gets loud." };
  }

  if (hour >= 12 && hour < 18) {
    return { greeting: "Good afternoon ✨", subtext: "A softer break between tasks, calls, and chaos." };
  }

  if (hour >= 18 && hour < 23) {
    return { greeting: "Good evening 🌙", subtext: "The best part of the day should taste comforting too." };
  }

  return {
    greeting: "Still awake? 👀",
    subtext: "Built for late-night cravings, internship survival, and PG life.",
  };
}

export default function HeroSection({
  onPrimaryAction,
  onSecondaryAction,
}: {
  onPrimaryAction: () => void;
  onSecondaryAction: () => void;
}) {
  const mood = useMemo(() => getGreeting(), []);

  return (
    <section className="relative w-full overflow-hidden px-4 pb-10 pt-8 sm:px-6 md:px-8 md:pb-14 md:pt-12">
      <div className="mx-auto grid min-h-[78vh] w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <div className="glass-card premium-border smooth-transition inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-zinc-200">
            <Sparkles className="h-3.5 w-3.5 text-orange-300" />
            <span>RG Bowl v2</span>
            <span className="text-zinc-500">Calm futurism for BTM nights</span>
          </div>

          <p className="mt-6 text-sm font-medium uppercase tracking-[0.24em] text-orange-300/90">
            {mood.greeting}
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-[-0.05em] text-white sm:text-6xl md:text-7xl">
            Your late-night comfort ritual, redesigned for student life.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            {mood.subtext} RG Bowl feels less like a food page and more like your
            night dashboard: warm bowls, live vibes, and a menu that knows exactly why
            you opened it.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <motion.button
              type="button"
              onClick={onPrimaryAction}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="glow-button inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              Order your bowl
              <ArrowRight className="h-4 w-4" />
            </motion.button>
            <motion.button
              type="button"
              onClick={onSecondaryAction}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card smooth-transition inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-zinc-100"
            >
              <Clock3 className="h-4 w-4 text-cyan-300" />
              Explore tonight&apos;s vibe
            </motion.button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { value: "25-30", label: "min fresh delivery" },
              { value: "Flat", label: "delivery, no surge" },
              { value: "BTM", label: "built around PG culture" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.08, duration: 0.5 }}
                className="glass-card rounded-2xl px-4 py-4 text-left"
              >
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="relative mx-auto h-[420px] w-full max-w-[520px] lg:h-[560px]"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.25),transparent_28%),radial-gradient(circle_at_70%_30%,rgba(56,189,248,0.18),transparent_32%),radial-gradient(circle_at_50%_80%,rgba(34,197,94,0.14),transparent_28%)]" />
          <div className="glass-card absolute inset-8 rounded-[2rem] border-white/8 bg-slate-950/40" />

          <div className="absolute inset-0">
            {Array.from({ length: 16 }).map((_, index) => (
              <motion.span
                key={index}
                className="absolute h-1.5 w-1.5 rounded-full bg-white/40"
                style={{
                  top: `${8 + ((index * 17) % 82)}%`,
                  left: `${5 + ((index * 13) % 88)}%`,
                }}
                animate={{ y: [0, -10, 0], opacity: [0.25, 0.7, 0.25] }}
                transition={{
                  duration: 3.5 + (index % 4),
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: index * 0.12,
                }}
              />
            ))}
          </div>

          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 1.5, 0] }}
            transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="premium-border absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] bg-slate-950/80 px-6 py-6 shadow-[0_30px_90px_rgba(2,6,23,0.45)]"
          >
            <div className="rounded-[1.6rem] bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.16),transparent_50%),linear-gradient(180deg,rgba(15,23,42,0.96),rgba(17,24,39,0.96))] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-orange-300">Tonight&apos;s energy</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">Comfort, but sharper</h3>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
                  Live
                </div>
              </div>
              <div className="mt-8 rounded-[1.4rem] border border-white/8 bg-black/25 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/15 text-3xl">
                    🍜
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-white">BTM Night Stack</p>
                    <p className="text-sm text-slate-400">Cheesy, spicy, and built for one more episode.</p>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {["🔥 trending", "😌 comfort", "⚡ energy"].map((tag) => (
                    <div
                      key={tag}
                      className="rounded-2xl border border-white/8 bg-white/5 px-3 py-2 text-center text-xs font-medium text-zinc-200"
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {floatingBowls.map((bowl, index) => (
            <motion.div
              key={bowl.name}
              className={`glass-card absolute ${bowl.orbit} ${bowl.tilt} w-44 rounded-3xl p-4 shadow-[0_20px_60px_rgba(2,6,23,0.32)]`}
              animate={{ y: [0, index % 2 === 0 ? -12 : 12, 0] }}
              transition={{
                duration: 5.5 + index,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${bowl.accent}`} />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{bowl.emoji}</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-slate-300">
                    Live pick
                  </span>
                </div>
                <p className="mt-6 text-sm font-semibold text-white">{bowl.name}</p>
                <p className="mt-1 text-xs text-slate-400">{bowl.tag}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

