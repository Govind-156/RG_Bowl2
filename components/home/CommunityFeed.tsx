"use client";

import { motion } from "framer-motion";
import { liveFeedItems } from "@/components/home/home-data";

const marqueeItems = [...liveFeedItems, ...liveFeedItems];

export default function CommunityFeed() {
  return (
    <section className="w-full px-4 py-8 sm:px-6 md:px-8 md:py-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/8 bg-[linear-gradient(180deg,rgba(15,23,42,0.85),rgba(2,6,23,0.92))] p-5 shadow-[0_20px_70px_rgba(2,6,23,0.32)]">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-emerald-300/80">
              Live community feed
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">
              The app should feel alive even before checkout.
            </h2>
          </div>
          <div className="hidden rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200 md:block">
            Updating now
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[1.5rem] border border-white/8 bg-black/20 py-4">
          <motion.div
            className="flex w-max gap-3 px-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 22, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
          >
            {marqueeItems.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="glass-card whitespace-nowrap rounded-full px-4 py-3 text-sm text-zinc-200"
              >
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

