"use client";

import { motion } from "framer-motion";
import { moodOptions } from "@/components/home/home-data";
import type { MoodKey } from "@/components/home/types";

export default function MoodSelector({
  selectedMood,
  onSelectMood,
}: {
  selectedMood: MoodKey;
  onSelectMood: (mood: MoodKey) => void;
}) {
  return (
    <section id="mood-section" className="w-full px-4 py-8 sm:px-6 md:px-8 md:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-2">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300/80">
            Mood selector
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            What&apos;s your vibe tonight?
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            Pick the version of your night. The homepage adapts the recommendations,
            tags, and energy around that mood.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {moodOptions.map((mood, index) => {
            const isActive = selectedMood === mood.key;

            return (
              <motion.button
                key={mood.key}
                type="button"
                onClick={() => onSelectMood(mood.key)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`group text-left ${isActive ? "premium-border" : "glass-card"} smooth-transition rounded-3xl p-5`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-3xl">{mood.emoji}</span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] ${
                      isActive
                        ? "bg-orange-400/15 text-orange-200"
                        : "bg-white/5 text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    {mood.label}
                  </span>
                </div>
                <h3 className="mt-8 text-lg font-semibold text-white">{mood.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{mood.hint}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

