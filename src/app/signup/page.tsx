"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

function SignUpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [plan, setPlan] = useState("free");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const p = searchParams.get("plan");
    if (p && ["free", "plus", "pro"].includes(p)) {
      setPlan(p);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const signup = {
      name,
      email,
      plan,
      signedUpAt: new Date().toISOString(),
    };
    localStorage.setItem("firstday_signup", JSON.stringify(signup));
    localStorage.setItem(
      "firstday_user",
      JSON.stringify({ name, email, plan, loggedIn: true })
    );

    const existing = JSON.parse(localStorage.getItem("firstday_signups") || "[]");
    existing.push(signup);
    localStorage.setItem("firstday_signups", JSON.stringify(existing));

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("plan", plan);
      formData.append("_subject", "New FirstDay Sign-up!");
      formData.append("_captcha", "false");
      formData.append("_next", `${window.location.origin}/maintenance`);
      formData.append("_cc", email);
      formData.append(
        "_autoresponse",
        "Welcome to FirstDay! Thanks for signing up. We are putting the final touches on your experience and will email you the moment everything is ready. Your spot is secured and your plan is locked in. We cannot wait for you to start journaling your fatherhood journey."
      );
      formData.append("_template", "table");

      await fetch("https://formsubmit.co/info@buildspark.com.au", {
        method: "POST",
        body: formData,
      });
    } catch {
      // Email send failed but localStorage backup is saved
    }

    if (window.gtag) {
      window.gtag("event", "sign_up", { method: "form" });
    }
    if (window.fbq) {
      window.fbq("track", "Lead");
      window.fbq("track", "CompleteRegistration");
    }

    toast.success("Welcome! Redirecting...");

      // Google Ads conversion tracking
      if (typeof window !== "undefined" && // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).gtag) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).gtag("event", "conversion", {
          send_to: "AW-18042185164/1xBOCJj_lZIcEMzLl5tD",
        });
      }
    setTimeout(() => router.push("/maintenance"), 800);
  };

  const plans = [
    { id: "free", label: "Free", desc: "$0 forever" },
    { id: "plus", label: "Plus", desc: "$4.99/mo" },
    { id: "pro", label: "Pro", desc: "$9.99/mo" },
  ];

  return (
    <main className="min-h-screen bg-sand flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link
            href="/"
            className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy"
          >
            FirstDay
          </Link>
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy">
            Start your journey
          </h1>
          <p className="mt-2 text-navy/60">Create your free account</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl p-8 shadow-sm border border-amber/10 space-y-5"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-navy mb-1.5"
            >
              Your name
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. James"
              className="w-full px-4 py-3 rounded-xl border border-amber/20 bg-sand/50 text-navy placeholder:text-navy/30 focus:outline-none focus:ring-2 focus:ring-amber/40 transition"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-navy mb-1.5"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-amber/20 bg-sand/50 text-navy placeholder:text-navy/30 focus:outline-none focus:ring-2 focus:ring-amber/40 transition"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-navy mb-1.5"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full px-4 py-3 rounded-xl border border-amber/20 bg-sand/50 text-navy placeholder:text-navy/30 focus:outline-none focus:ring-2 focus:ring-amber/40 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy mb-2">
              Choose your plan
            </label>
            <div className="grid grid-cols-3 gap-2">
              {plans.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlan(p.id)}
                  className={`py-3 px-2 rounded-xl border-2 text-center transition-all ${
                    plan === p.id
                      ? "border-navy bg-navy/5 shadow-sm"
                      : "border-amber/15 bg-sand/30 hover:border-amber/30"
                  }`}
                >
                  <span
                    className={`block text-sm font-semibold ${
                      plan === p.id ? "text-navy" : "text-navy/70"
                    }`}
                  >
                    {p.label}
                  </span>
                  <span
                    className={`block text-xs mt-0.5 ${
                      plan === p.id ? "text-navy/60" : "text-navy/40"
                    }`}
                  >
                    {p.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-navy text-sand font-semibold py-3.5 rounded-full hover:bg-navy-light transition-colors disabled:opacity-50"
          >
            {loading ? "Creating your account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-navy/50">
          Already have an account?{" "}
          <Link
            href="/signup"
            className="text-amber-dark font-medium hover:underline"
          >
            Sign in
          </Link>
        </p>
      </motion.div>
    </main>
  );
}

export default function SignUpPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-sand flex items-center justify-center">
          <div className="animate-pulse text-navy/40">Loading...</div>
        </main>
      }
    >
      <SignUpForm />
    </Suspense>
  );
}
