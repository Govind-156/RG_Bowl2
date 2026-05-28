"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Flame, Sparkles, TrendingUp } from "lucide-react";
import { moodOptions } from "@/components/home/home-data";
import type { Dish, MoodKey } from "@/components/home/types";

function getMoodMeta(selectedMood: MoodKey) {
  return moodOptions.find((mood) => mood.key === selectedMood) ?? moodOptions[0];
}

function scoreDish(dish: Dish, keywords: string[]) {
  const haystack = `${dish.name} ${dish.description} ${dish.category}`.toLowerCase();
  return keywords.reduce((score, keyword) => {
    return haystack.includes(keyword) ? score + 2 : score;
  }, 0);
}

function getTags(selectedMood: MoodKey, index: number) {
  const tagMap: Record<MoodKey, string[]> = {
    stressed: ["😌 comfort", "🔥 trending", "🧀 cheesy favorite"],
    gaming: ["⚡ energy boost", "🔥 trending", "🎮 queue-ready"],
    studying: ["📚 focus food", "⚡ steady energy", "🥣 low-drama"],
    sleepy: ["🌙 soft comfort", "😴 midnight safe", "🫶 familiar pick"],
    comfort: ["🧀 cheesy favorite", "😌 comfort", "🔥 trending"],
  };

  return tagMap[selectedMood][index % tagMap[selectedMood].length];
}

export default function SmartRecommendations({
  dishes,
  loading,
  selectedMood,
  onAddToCart,
  onBrowseMenu,
}: {
  dishes: Dish[];
  loading: boolean;
  selectedMood: MoodKey;
  onAddToCart: (dish: Dish) => void;
  onBrowseMenu: () => void;
}) {
  const moodMeta = getMoodMeta(selectedMood);

  const recommendations = useMemo(() => {
    if (!dishes.length) return [];

    return [...dishes]
      .sort((a, b) => scoreDish(b, moodMeta.keywords) - scoreDish(a, moodMeta.keywords))
      .slice(0, 4);
  }, [dishes, moodMeta]);

  return (
    <section className="w-full px-4 py-8 sm:px-6 md:px-8 md:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-orange-300/85">
              Recommended for tonight
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
              Picks tuned for your {moodMeta.title.toLowerCase()} mood.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              A lighter recommendation layer on top of the live menu. It stays emotional,
              but still pulls from the real dishes users can actually order right now.
            </p>
          </div>
          <button
            type="button"
            onClick={onBrowseMenu}
            className="smooth-transition inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/10"
          >
            <Sparkles className="h-4 w-4 text-cyan-300" />
            Browse full menu
          </button>
        </div>

        <div className="mb-6 grid gap-3 md:grid-cols-3">
          {[
            { icon: Flame, label: "Most ordered tonight", value: "Cheesy bowls leading after 10 PM" },
            { icon: TrendingUp, label: "Mood trend", value: moodMeta.hint },
            { icon: Sparkles, label: "Personal layer", value: `Biasing picks toward ${moodMeta.label.toLowerCase()}` },
          ].map((item) => (
            <div key={item.label} className="glass-card rounded-2xl px-4 py-4">
              <item.icon className="h-4 w-4 text-orange-300" />
              <p className="mt-3 text-sm font-medium text-white">{item.label}</p>
              <p className="mt-1 text-sm text-slate-400">{item.value}</p>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="glass-card animate-shimmer rounded-3xl p-5">
                <div className="h-40 rounded-2xl bg-white/5" />
                <div className="mt-4 h-4 w-2/3 rounded-full bg-white/5" />
                <div className="mt-3 h-3 w-full rounded-full bg-white/5" />
                <div className="mt-2 h-3 w-3/4 rounded-full bg-white/5" />
              </div>
            ))}
          </div>
        ) : recommendations.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {recommendations.map((dish, index) => (
              <motion.article
                key={dish.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                whileHover={{ y: -6 }}
                className="glass-card premium-border smooth-transition group rounded-[1.75rem] p-4"
              >
                <div className="relative overflow-hidden rounded-[1.35rem] border border-white/8 bg-slate-900/80">
                  {dish.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-44 items-center justify-center bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.16),transparent_40%),linear-gradient(180deg,rgba(15,23,42,1),rgba(17,24,39,1))] text-5xl">
                      🍜
                    </div>
                  )}
                  <div className="absolute left-3 top-3 rounded-full bg-black/45 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
                    {getTags(selectedMood, index)}
                  </div>
                  <div className="absolute right-3 top-3 rounded-full bg-orange-400 px-3 py-1 text-xs font-semibold text-black">
                    ₹{dish.price}
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{dish.category}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{dish.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-400">{dish.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <div className="text-xs text-slate-500">
                    <p>Most ordered tonight</p>
                    <p className="mt-1 text-slate-400">Feels right for {moodMeta.title.toLowerCase()} mode</p>
                  </div>
                  <motion.button
                    type="button"
                    onClick={() => onAddToCart(dish)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="glow-button rounded-full px-4 py-2.5 text-sm font-semibold"
                  >
                    Add
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-3xl px-6 py-10 text-center">
            <p className="text-lg font-semibold text-white">No live recommendations right now.</p>
            <p className="mt-2 text-sm text-slate-400">The menu is still available below.</p>
          </div>
        )}
      </div>
    </section>
  );
}

