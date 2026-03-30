"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function MaintenancePage() {
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState("");
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [done, setDone] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("firstday_user");
    if (user) {
      const parsed = JSON.parse(user);
      setEmail(parsed.email || "");
      setPlan(parsed.plan || "free");
    }

    let start = localStorage.getItem("firstday_countdown_start");
    if (!start) {
      start = new Date().toISOString();
      localStorage.setItem("firstday_countdown_start", start);
    }

    const endTime = new Date(start).getTime() + 12 * 60 * 60 * 1000;

    const tick = () => {
      const now = Date.now();
      const diff = endTime - now;
      if (diff <= 0) {
        setDone(true);
        return;
      }
      setTimeLeft({
        hours: Math.floor(diff / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <main className="min-h-screen bg-sand flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-amber/5 rounded-full animate-float" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-navy/5 rounded-full animate-float-delayed" />
      <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-amber/3 rounded-full animate-float" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg text-center relative z-10"
      >
        <Link
          href="/"
          className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy"
        >
          FirstDay
        </Link>

        {done ? (
          <div className="mt-8">
            <div className="text-5xl mb-4">🎉</div>
            <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy">
              You are all set!
            </h1>
            <p className="mt-3 text-navy/60">
              Your FirstDay journal is ready. Check your email for login details.
            </p>
          </div>
        ) : (
          <>
            <h1 className="mt-8 font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy">
              We are getting things ready
            </h1>
            <p className="mt-3 text-navy/60">
              Your journal is being set up. This will not take long.
            </p>

            {/* Countdown */}
            <div className="mt-10 flex justify-center gap-4">
              {[
                { val: timeLeft.hours, label: "Hours" },
                { val: timeLeft.minutes, label: "Min" },
                { val: timeLeft.seconds, label: "Sec" },
              ].map((t, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-navy/5 min-w-[80px]">
                  <p className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy">
                    {pad(t.val)}
                  </p>
                  <p className="text-xs text-navy/40 mt-1">{t.label}</p>
                </div>
              ))}
            </div>

            {email && (
              <div className="mt-8 bg-white rounded-xl p-4 shadow-sm border border-navy/5 inline-block">
                <p className="text-sm text-navy/40">Confirmation sent to</p>
                <p className="text-sm font-semibold text-navy">{email}</p>
                {plan && (
                  <p className="text-xs text-amber mt-1 capitalize">{plan} plan</p>
                )}
              </div>
            )}

            <div className="mt-10 bg-white rounded-2xl p-8 shadow-sm border border-navy/5 text-left">
              <h3 className="font-semibold text-navy text-sm mb-4">What happens next?</h3>
              <div className="space-y-3">
                {[
                  "Your journal space is being configured",
                  "Voice recording features are being activated",
                  "You will receive a welcome email shortly",
                  "Your first reflection prompt will be waiting for you",
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-amber/15 rounded-full flex items-center justify-center text-amber text-xs font-bold">
                      {i + 1}
                    </div>
                    <p className="text-sm text-navy/60">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </motion.div>
    </main>
  );
}
