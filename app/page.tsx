"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CartDrawer from "@/components/cart/CartPlaceholder";
import CheckoutPlaceholder from "@/components/checkout/CheckoutPlaceholder";
import CommunityFeed from "@/components/home/CommunityFeed";
import CreatorProgram from "@/components/home/CreatorProgram";
import HeroSection from "@/components/home/HeroSection";
import MoodSelector from "@/components/home/MoodSelector";
import RewardsSection from "@/components/home/RewardsSection";
import SmartRecommendations from "@/components/home/SmartRecommendations";
import WhyRGBowl from "@/components/home/WhyRGBowl";
import MenuSection from "@/components/menu/MenuSection";
import type { Dish, MoodKey } from "@/components/home/types";
import { useCartStore } from "@/lib/cart-store";

export default function Home() {
  const addItem = useCartStore((state) => state.addItem);
  const quickToastTimeoutRef = useRef<number | null>(null);

  const [popupOpen, setPopupOpen] = useState(false);
  const [notificationPopupOpen, setNotificationPopupOpen] = useState(false);
  const [notificationBusy, setNotificationBusy] = useState(false);
  const [selectedMood, setSelectedMood] = useState<MoodKey>("comfort");
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [dishesLoading, setDishesLoading] = useState(true);
  const [quickToastOpen, setQuickToastOpen] = useState(false);

  function urlBase64ToUint8Array(base64String: string) {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let index = 0; index < rawData.length; index += 1) {
      outputArray[index] = rawData.charCodeAt(index);
    }

    return outputArray;
  }

  useEffect(() => {
    try {
      const key = "rg_bowl_home_hungry_popup_shown";
      if (sessionStorage.getItem(key) === "1") return;

      const delayMs = 5000 + Math.floor(Math.random() * 5000);
      const timeout = window.setTimeout(() => {
        sessionStorage.setItem(key, "1");
        setPopupOpen(true);
      }, delayMs);

      return () => window.clearTimeout(timeout);
    } catch {
      const delayMs = 5000 + Math.floor(Math.random() * 5000);
      const timeout = window.setTimeout(() => setPopupOpen(true), delayMs);
      return () => window.clearTimeout(timeout);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("Notification" in window) || !("serviceWorker" in navigator)) return;
    if (localStorage.getItem("rg_notifications_enabled") === "true") return;
    if (Notification.permission === "granted" || Notification.permission === "denied") return;

    const key = "rg_bowl_notification_prompt_shown";
    if (sessionStorage.getItem(key) === "1") return;

    const timeout = window.setTimeout(() => {
      sessionStorage.setItem(key, "1");
      setNotificationPopupOpen(true);
    }, 5000);

    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadDishes = async () => {
      try {
        setDishesLoading(true);
        const response = await fetch("/api/dishes", { cache: "no-store" });
        if (!response.ok) throw new Error("Failed to load homepage dishes");
        const data = (await response.json()) as Dish[];
        if (!cancelled) setDishes(data);
      } catch (error) {
        console.error("Homepage recommendations failed", error);
      } finally {
        if (!cancelled) setDishesLoading(false);
      }
    };

    void loadDishes();

    return () => {
      cancelled = true;
      if (quickToastTimeoutRef.current) {
        window.clearTimeout(quickToastTimeoutRef.current);
      }
    };
  }, []);

  const handleEnableNotifications = async () => {
    try {
      if (!("Notification" in window) || !("serviceWorker" in navigator)) {
        return;
      }

      setNotificationBusy(true);
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setNotificationPopupOpen(false);
        return;
      }

      const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
      if (!vapidPublicKey) {
        console.error("Missing NEXT_PUBLIC_VAPID_PUBLIC_KEY");
        setNotificationPopupOpen(false);
        return;
      }

      const registration = await navigator.serviceWorker.register("/sw.js");
      const existing = await registration.pushManager.getSubscription();
      const subscription =
        existing ??
        (await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
        }));

      const response = await fetch("/api/save-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscription }),
      });

      if (!response.ok) {
        throw new Error("Failed to save push subscription");
      }

      localStorage.setItem("rg_notifications_enabled", "true");
      setNotificationPopupOpen(false);
    } catch (error) {
      console.error("Notification setup failed", error);
      setNotificationPopupOpen(false);
    } finally {
      setNotificationBusy(false);
    }
  };

  const scrollToMenu = () => {
    const element = document.getElementById("menu-section");
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToMood = () => {
    const element = document.getElementById("mood-section");
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleRecommendationAdd = (dish: Dish) => {
    addItem({ id: dish.id, name: dish.name, price: dish.price });
    setQuickToastOpen(true);

    if (quickToastTimeoutRef.current) {
      window.clearTimeout(quickToastTimeoutRef.current);
    }

    quickToastTimeoutRef.current = window.setTimeout(() => {
      setQuickToastOpen(false);
      quickToastTimeoutRef.current = null;
    }, 2200);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative flex min-h-screen flex-col items-center overflow-x-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.14),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.12),transparent_26%),radial-gradient(circle_at_20%_75%,rgba(34,197,94,0.08),transparent_24%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:72px_72px]"
        aria-hidden
      />

      <AnimatePresence>
        {quickToastOpen && (
          <motion.div
            key="home-add-toast"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-none fixed bottom-24 left-1/2 z-[60] w-[min(92vw,420px)] -translate-x-1/2 rounded-2xl border border-orange-400/25 bg-slate-950/95 px-4 py-3 text-sm shadow-2xl shadow-black/40 backdrop-blur"
          >
            <p className="font-semibold text-orange-200">Added to cart.</p>
            <p className="text-xs text-zinc-400">The floating cart is updated and ready for checkout.</p>
          </motion.div>
        )}

        {notificationPopupOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[85] bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setNotificationPopupOpen(false)}
              aria-hidden
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              className="fixed left-1/2 top-1/2 z-[90] w-[min(92vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-zinc-800 bg-zinc-950/95 p-5 text-zinc-50 shadow-2xl shadow-black/50"
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-sm font-semibold text-amber-200">
                Get notified when your bowl is ready?
              </p>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={handleEnableNotifications}
                  disabled={notificationBusy}
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-amber-400 px-4 py-2.5 text-sm font-semibold text-black shadow-lg shadow-amber-400/25 transition hover:bg-amber-300 disabled:opacity-60"
                >
                  {notificationBusy ? "Please wait..." : "Allow notifications"}
                </button>
                <button
                  type="button"
                  onClick={() => setNotificationPopupOpen(false)}
                  className="inline-flex flex-1 items-center justify-center rounded-full border border-zinc-700 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-zinc-100"
                >
                  Not now
                </button>
              </div>
            </motion.div>
          </>
        )}

        {popupOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setPopupOpen(false)}
              aria-hidden
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              className="fixed left-1/2 top-1/2 z-[80] w-[min(92vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-zinc-800 bg-zinc-950/95 p-5 text-zinc-50 shadow-2xl shadow-black/50"
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-amber-200">You look hungry 👀</p>
                  <p className="text-sm text-zinc-300">
                    Order now before your roommate starts negotiating for a bite.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPopupOpen(false)}
                  className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-300 transition hover:bg-zinc-800 hover:text-zinc-100"
                >
                  Close
                </button>
              </div>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setPopupOpen(false);
                    scrollToMenu();
                  }}
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-amber-400 px-4 py-2.5 text-sm font-semibold text-black shadow-lg shadow-amber-400/25 transition hover:bg-amber-300"
                >
                  Order now
                </button>
                <button
                  type="button"
                  onClick={() => setPopupOpen(false)}
                  className="inline-flex flex-1 items-center justify-center rounded-full border border-zinc-700 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-zinc-100"
                >
                  Maybe later
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <HeroSection onPrimaryAction={scrollToMenu} onSecondaryAction={scrollToMood} />
      <MoodSelector selectedMood={selectedMood} onSelectMood={setSelectedMood} />
      <SmartRecommendations
        dishes={dishes}
        loading={dishesLoading}
        selectedMood={selectedMood}
        onAddToCart={handleRecommendationAdd}
        onBrowseMenu={scrollToMenu}
      />
      <CommunityFeed />
      <CreatorProgram />
      <RewardsSection onPrimaryAction={scrollToMenu} />
      <WhyRGBowl />

      <section
        id="menu-section"
        className="flex w-full max-w-6xl flex-col items-center gap-6 px-4 pb-24 pt-6 sm:px-6 sm:pb-28 md:px-8"
      >
        <div className="w-full rounded-[2rem] border border-white/8 bg-[linear-gradient(180deg,rgba(15,23,42,0.72),rgba(2,6,23,0.88))] px-5 py-6 text-center sm:px-6">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-orange-300/85">
            Real ordering layer
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white">
            The emotional landing page ends here. The real bowl flow starts now.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            The menu, cart, checkout, and auth flows remain intact. This section stays
            functional and untouched in behavior, just framed more intentionally.
          </p>
        </div>
        <MenuSection />
        <CheckoutPlaceholder />
      </section>

      <CartDrawer />
    </motion.main>
  );
}
