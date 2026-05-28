"use client";

import { motion } from "framer-motion";
import { rewardLevels } from "@/components/home/home-data";

export default function RewardsSection({
  onPrimaryAction,
}: {
  onPrimaryAction: () => void;
}) {
  return (
    <section className="w-full px-4 py-8 sm:px-6 md:px-8 md:py-12">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="glass-card rounded-[2rem] p-6">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/85">
            Gamification
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">
            Rewards should feel like progression, not coupons.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            A spin preview, loyalty levels, and streak-style identity bring startup
            energy into the homepage without touching the checkout flow.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {rewardLevels.map((reward, index) => (
              <motion.div
                key={reward.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className="premium-border rounded-[1.5rem] p-4"
              >
                <div className="rounded-[1.2rem] bg-slate-950/80 p-4">
                  <p className="text-2xl">{reward.emoji}</p>
                  <h3 className="mt-4 text-base font-semibold text-white">{reward.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{reward.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <button
            type="button"
            onClick={onPrimaryAction}
            className="glow-button mt-8 rounded-full px-6 py-3 text-sm font-semibold"
          >
            Unlock your next bowl
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="premium-border rounded-[2rem] p-6"
        >
          <div className="rounded-[1.6rem] bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.16),transparent_38%),linear-gradient(180deg,rgba(15,23,42,0.96),rgba(17,24,39,0.96))] p-6">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-white/65">
              Spin wheel preview
            </p>
            <div className="relative mx-auto mt-8 flex h-64 w-64 items-center justify-center rounded-full border border-white/10 bg-[conic-gradient(from_180deg_at_50%_50%,rgba(249,115,22,0.95),rgba(56,189,248,0.92),rgba(34,197,94,0.92),rgba(168,85,247,0.92),rgba(249,115,22,0.95))] shadow-[0_0_60px_rgba(56,189,248,0.12)]">
              <div className="absolute -top-3 h-0 w-0 border-l-[12px] border-r-[12px] border-t-[18px] border-l-transparent border-r-transparent border-t-orange-300" />
              <div className="absolute inset-6 rounded-full border border-white/10 bg-slate-950/85" />
              <div className="absolute inset-14 rounded-full border border-white/10 bg-black/40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-card rounded-full px-4 py-2 text-sm font-semibold text-white">
                  Rewards
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                "Free cheese add-on",
                "₹10 off next order",
                "Night streak bonus",
                "Secret creator perk",
              ].map((perk) => (
                <div key={perk} className="glass-card rounded-2xl px-4 py-3 text-sm text-zinc-200">
                  {perk}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

