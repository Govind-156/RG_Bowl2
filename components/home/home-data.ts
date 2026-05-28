import type { MoodKey } from "@/components/home/types";

export const moodOptions: Array<{
  key: MoodKey;
  emoji: string;
  title: string;
  label: string;
  hint: string;
  keywords: string[];
}> = [
  {
    key: "stressed",
    emoji: "😭",
    title: "Stressed",
    label: "Deadline fuel",
    hint: "Warm bowls that feel like a reset button.",
    keywords: ["spicy", "cheese", "masala", "butter", "comfort"],
  },
  {
    key: "gaming",
    emoji: "🎮",
    title: "Gaming",
    label: "Rank push mode",
    hint: "Fast comfort for long sessions and louder callouts.",
    keywords: ["loaded", "combo", "cheese", "peri", "bbq"],
  },
  {
    key: "studying",
    emoji: "📚",
    title: "Studying",
    label: "Focus food",
    hint: "Balanced picks for quieter nights and longer notes.",
    keywords: ["veg", "egg", "corn", "classic", "light"],
  },
  {
    key: "sleepy",
    emoji: "😴",
    title: "Sleepy",
    label: "Low-effort comfort",
    hint: "Soft, familiar bowls for late-night survival mode.",
    keywords: ["butter", "classic", "cheese", "soupy", "mild"],
  },
  {
    key: "comfort",
    emoji: "🧀",
    title: "Comfort Food",
    label: "Main character meal",
    hint: "The rich, cheesy, cozy side of RG Bowl.",
    keywords: ["cheese", "butter", "loaded", "creamy", "comfort"],
  },
];

export const floatingBowls = [
  {
    name: "Cheese Volcano",
    tag: "Most ordered tonight",
    accent: "from-orange-500/30 via-amber-400/10 to-transparent",
    orbit: "left-3 top-8 md:left-8",
    tilt: "-rotate-6",
    emoji: "🧀",
  },
  {
    name: "Night Shift Masala",
    tag: "Energy boost",
    accent: "from-cyan-400/25 via-sky-400/10 to-transparent",
    orbit: "right-4 top-24 md:right-10",
    tilt: "rotate-6",
    emoji: "⚡",
  },
  {
    name: "PG Comfort Bowl",
    tag: "Comfort pick",
    accent: "from-emerald-400/25 via-lime-400/10 to-transparent",
    orbit: "left-10 bottom-10 md:left-16",
    tilt: "rotate-3",
    emoji: "🍜",
  },
];

export const liveFeedItems = [
  "🔥 Sai PG ordered 8 bowls tonight",
  "🎮 Gaming combo trending now in BTM 2nd Stage",
  "📚 Study night orders are climbing after 11 PM",
  "🌙 Night Owl rewards are getting unlocked right now",
  "🧀 Cheese-loaded bowls are dominating repeat orders",
  "⚡ Flat delivery is pulling late-night interns back in",
];

export const creatorHighlights = [
  {
    title: "Campus Clips",
    detail: "Post your bowl reveal, desk setup, or gaming stack with RG Bowl in frame.",
    stat: "1K views unlocks rewards",
  },
  {
    title: "Creator Drops",
    detail: "Weekly shoutouts, mystery perks, and first access to limited bowls.",
    stat: "Top creators get feature boosts",
  },
  {
    title: "Proof It Is Real",
    detail: "Students trust what feels native to PG life, not polished ad copy.",
    stat: "UGC drives the next wave",
  },
];

export const rewardLevels = [
  { name: "Night Owl", emoji: "🌙", detail: "3 late-night orders this week" },
  { name: "BTM Legend", emoji: "🔥", detail: "Your go-to after 10 PM" },
  { name: "Midnight Survivor", emoji: "🍜", detail: "Built for internship crunch nights" },
];

export const whyCards = [
  {
    emoji: "🍜",
    title: "Freshly Cooked",
    description: "Every bowl starts after you order, so the comfort lands hot.",
  },
  {
    emoji: "⚡",
    title: "Late Night Delivery",
    description: "Built for the hours when hostel hunger usually loses.",
  },
  {
    emoji: "👥",
    title: "Built for PG Life",
    description: "Pricing, portions, and tone all speak student reality.",
  },
  {
    emoji: "🎮",
    title: "Designed for Students",
    description: "From gaming marathons to assignment panic, the product fits the rhythm.",
  },
];

