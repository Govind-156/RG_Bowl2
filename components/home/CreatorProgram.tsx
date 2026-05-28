"use client";

import { motion } from "framer-motion";
import { creatorHighlights } from "@/components/home/home-data";

export default function CreatorProgram() {
  return (
    <section className="w-full px-4 py-8 sm:px-6 md:px-8 md:py-12">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="premium-border rounded-[2rem] p-6"
        >
          <div className="rounded-[1.6rem] bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.18),transparent_34%),linear-gradient(180deg,rgba(15,23,42,0.96),rgba(17,24,39,0.96))] p-6">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-orange-300/85">
              Creator economy
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">
              🎬 Become an RG Creator
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              Post your RG Bowl experience. Cross 1K views and unlock rewards.
              This is less about polished ads and more about real PG energy.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { value: "1K+", label: "views unlock perks" },
                { value: "UGC", label: "built into the brand" },
                { value: "Proof", label: "social trust at speed" },
              ].map((item) => (
                <div key={item.label} className="glass-card rounded-2xl px-4 py-4">
                  <p className="text-xl font-semibold text-white">{item.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {creatorHighlights.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.07, duration: 0.45 }}
              whileHover={{ y: -5 }}
              className="glass-card smooth-transition rounded-[1.6rem] p-5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-400/10 text-lg">
                {index === 0 ? "📱" : index === 1 ? "🎁" : "📈"}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{item.detail}</p>
              <p className="mt-5 text-sm font-medium text-orange-200">{item.stat}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

