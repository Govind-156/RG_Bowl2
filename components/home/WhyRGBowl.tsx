"use client";

import { motion } from "framer-motion";
import { whyCards } from "@/components/home/home-data";

export default function WhyRGBowl() {
  return (
    <section className="w-full px-4 py-8 sm:px-6 md:px-8 md:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-orange-300/85">
            Why RG Bowl
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            A stronger product story than a normal food homepage.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {whyCards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              whileHover={{ y: -6 }}
              className="glass-card smooth-transition rounded-[1.7rem] p-5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/8 bg-white/5 text-2xl">
                {card.emoji}
              </div>
              <h3 className="mt-6 text-lg font-semibold text-white">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{card.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

