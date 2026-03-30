"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

/* ── Animation Variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const slideLeft = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};
const slideRight = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

/* ── Animated Counter ── */
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="animate-counter-glow">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ── Phone Mockup ── */
function PhoneMockup({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto" style={{ width: 220, height: 440 }}>
      <div className="absolute inset-0 bg-gray-900 rounded-[2.5rem] shadow-xl" />
      <div className="absolute top-2 left-2 right-2 bottom-2 bg-sand rounded-[2rem] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-gray-900 rounded-b-xl" />
        <div className="absolute top-1.5 right-5 flex gap-1">
          <div className="w-3 h-1.5 bg-navy/20 rounded-sm" />
          <div className="w-1.5 h-1.5 bg-navy/20 rounded-full" />
        </div>
        <div className="pt-7 px-3 h-full">{children}</div>
      </div>
    </div>
  );
}

/* ── Voice Recording Mockup ── */
function VoiceRecordingMockup() {
  return (
    <PhoneMockup>
      <div className="text-center mt-4">
        <p className="text-[10px] text-navy/40 font-medium">RECORDING</p>
        <p className="text-xs font-semibold text-navy mt-1">3:42 AM Entry</p>
        <div className="flex items-end justify-center gap-1 mt-4 h-10">
          {[0.6, 0.8, 1, 0.7, 0.9, 1, 0.5, 0.8, 1, 0.6, 0.9, 0.7].map((d, i) => (
            <div
              key={i}
              className="w-1 bg-amber rounded-full animate-waveform"
              style={{ animationDelay: `${i * 0.1}s`, animationDuration: `${0.8 + d * 0.4}s` }}
            />
          ))}
        </div>
        <div className="mt-6 w-12 h-12 mx-auto rounded-full bg-amber flex items-center justify-center animate-mic-pulse">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1-9c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V5z" />
            <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
          </svg>
        </div>
        <p className="text-[9px] text-navy/30 mt-3">Tap to stop recording</p>
      </div>
    </PhoneMockup>
  );
}

/* ── Journal Entry Mockup ── */
function JournalEntryMockup() {
  return (
    <PhoneMockup>
      <div className="mt-2">
        <p className="text-[10px] text-navy/40">Today, 3:42 AM</p>
        <p className="text-xs font-semibold text-navy mt-1">Night Feed Thoughts</p>
        <div className="flex gap-1 mt-2">
          <span className="text-[8px] bg-amber/20 text-amber-dark px-1.5 py-0.5 rounded-full">grateful</span>
          <span className="text-[8px] bg-navy/10 text-navy px-1.5 py-0.5 rounded-full">tired</span>
        </div>
        <p className="text-[9px] text-navy/60 mt-2 leading-relaxed">
          Holding him at 3am, half asleep, and he just grabbed my finger. I
          don&apos;t want to forget this feeling. The house is completely quiet
          and it&apos;s just us two. This is the stuff they don&apos;t tell you
          about. The exhaustion is real but so is this...
        </p>
        <div className="mt-3 p-2 bg-amber/10 rounded-lg">
          <p className="text-[8px] text-amber-dark font-medium">Mood</p>
          <div className="flex gap-2 mt-1">
            <span className="text-sm">🥱</span>
            <span className="text-sm">🥰</span>
            <span className="text-sm">💪</span>
          </div>
        </div>
      </div>
    </PhoneMockup>
  );
}

/* ── Milestones Mockup ── */
function MilestonesMockup() {
  return (
    <PhoneMockup>
      <div className="mt-2">
        <p className="text-[10px] text-navy/40 font-medium">MILESTONES</p>
        <div className="mt-3 space-y-3">
          {[
            { icon: "👶", label: "First hold", date: "Day 1", color: "bg-amber/20" },
            { icon: "🌙", label: "First night home", date: "Day 3", color: "bg-navy/10" },
            { icon: "😊", label: "First smile", date: "Week 6", color: "bg-amber/20" },
            { icon: "🍼", label: "First solo feed", date: "Week 2", color: "bg-navy/10" },
            { icon: "👣", label: "First steps", date: "Month 11", color: "bg-amber/20" },
          ].map((m, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-7 h-7 ${m.color} rounded-full flex items-center justify-center text-xs`}>
                {m.icon}
              </div>
              <div className="flex-1">
                <p className="text-[9px] font-semibold text-navy">{m.label}</p>
                <p className="text-[8px] text-navy/40">{m.date}</p>
              </div>
              <div className="w-4 h-4 rounded-full border-2 border-amber flex items-center justify-center">
                <div className="w-2 h-2 bg-amber rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </PhoneMockup>
  );
}

/* ══════════════════════════════════════════════════════════════
   NAVBAR
   ══════════════════════════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-sand/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link href="/" className="font-[family-name:var(--font-playfair)] text-xl font-bold text-navy">
          FirstDay
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/signup" className="text-sm font-medium text-navy/70 hover:text-navy transition-colors">
            Sign In
          </Link>
          <Link
            href="/signup"
            className="bg-navy text-sand font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-navy-light transition-colors"
          >
            Start Free
          </Link>
        </div>
      </div>
    </nav>
  );
}

/* ══════════════════════════════════════════════════════════════
   HERO
   ══════════════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(212,162,78,0.08) 0%, rgba(250,246,241,0) 40%, rgba(27,42,74,0.04) 70%, rgba(250,246,241,0) 100%)",
        }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="text-amber font-semibold text-sm tracking-wide uppercase">
              Your Fatherhood Journal
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mt-4 font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl font-bold text-navy leading-tight"
            >
              The moments that
              <br />
              <span className="text-amber">change everything</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 text-lg text-navy/60 max-w-lg mx-auto lg:mx-0">
              Voice and text journaling built for new dads. Capture the 3am feeds,
              the first smiles, and the honest feelings that come with becoming a father.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/signup"
                className="bg-navy text-sand font-semibold px-8 py-3.5 rounded-full hover:bg-navy-light transition-colors shadow-lg shadow-navy/20"
              >
                Start Free Journal
              </Link>
              <a
                href="#how-it-works"
                className="border-2 border-navy/15 text-navy font-semibold px-8 py-3.5 rounded-full hover:border-navy/30 transition-colors"
              >
                See How It Works
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Voice mockup with floating cards */}
          <motion.div
            className="flex-1 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <VoiceRecordingMockup />
            {/* Floating cards */}
            <div className="absolute -top-4 -left-4 sm:left-4 bg-white rounded-xl p-3 shadow-lg animate-float">
              <div className="flex items-center gap-2">
                <span className="text-lg">👶</span>
                <div>
                  <p className="text-[10px] font-semibold text-navy">First Hold</p>
                  <p className="text-[8px] text-navy/40">Milestone recorded</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-2 -right-4 sm:right-4 bg-white rounded-xl p-3 shadow-lg animate-float-delayed">
              <div className="flex items-center gap-2">
                <span className="text-lg">🎙️</span>
                <div>
                  <p className="text-[10px] font-semibold text-navy">Voice Note</p>
                  <p className="text-[8px] text-navy/40">3:42 AM, 2 min</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   SOCIAL PROOF BAR
   ══════════════════════════════════════════════════════════════ */
function SocialProof() {
  return (
    <motion.section
      className="py-8 border-y border-navy/5"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={fadeUp}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-amber" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <p className="text-sm text-navy/50">
          Trusted by <span className="font-semibold text-navy">8,000+</span> new dads
        </p>
        <p className="text-sm text-navy/50">
          <span className="font-semibold text-navy">4.9</span> average rating
        </p>
      </div>
    </motion.section>
  );
}

/* ══════════════════════════════════════════════════════════════
   STATS BAR
   ══════════════════════════════════════════════════════════════ */
function StatsBar() {
  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        {[
          { target: 35000, suffix: "+", label: "Journal entries recorded" },
          { target: 8000, suffix: "+", label: "Dads journaling" },
          { target: 96, suffix: "%", label: "Say it helped them connect" },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-navy">
              <AnimatedCounter target={s.target} suffix={s.suffix} />
            </p>
            <p className="text-sm text-navy/50 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   FEATURES
   ══════════════════════════════════════════════════════════════ */
function Features() {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
        </svg>
      ),
      title: "Voice Journaling",
      desc: "One hand on the baby, one tap to record. Capture what you are feeling without needing to type a word. Perfect for 3am moments.",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Mood & Reflection",
      desc: "Track how you are really doing. Not just the highlight reel. Honest check-ins that help you process the biggest change of your life.",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: "Fatherhood Milestones",
      desc: "First hold. First night home. First solo outing. Mark the moments that matter and build a timeline you will look back on forever.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <p className="text-amber font-semibold text-sm tracking-wide uppercase">Built for Real Life</p>
          <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy">
            Journaling that fits fatherhood
          </h2>
          <p className="mt-4 text-navy/50 max-w-2xl mx-auto">
            You are not going to sit down with a leather notebook at the end of a long day.
            FirstDay works the way real dad life works.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-sand rounded-2xl p-8 border border-navy/5 hover:shadow-lg hover:shadow-navy/5 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-amber/15 rounded-xl flex items-center justify-center text-amber">
                {f.icon}
              </div>
              <h3 className="mt-5 font-[family-name:var(--font-playfair)] text-xl font-bold text-navy">
                {f.title}
              </h3>
              <p className="mt-3 text-sm text-navy/55 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   HOW IT WORKS
   ══════════════════════════════════════════════════════════════ */
function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Record",
      desc: "Speak or type whatever is on your mind. No prompts required, but they are there if you want them.",
      mockup: <VoiceRecordingMockup />,
    },
    {
      num: "02",
      title: "Reflect",
      desc: "Tag your mood, log milestones, and let the guided prompts help you dig into what matters.",
      mockup: <JournalEntryMockup />,
    },
    {
      num: "03",
      title: "Remember",
      desc: "Build a timeline of your fatherhood journey. Look back months or years from now and remember who you were becoming.",
      mockup: <MilestonesMockup />,
    },
  ];

  return (
    <section id="how-it-works" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <p className="text-amber font-semibold text-sm tracking-wide uppercase">Simple by Design</p>
          <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy">
            How FirstDay works
          </h2>
        </motion.div>

        <div className="space-y-20">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={i % 2 === 0 ? slideRight : slideLeft}
            >
              <div className="flex-1 text-center lg:text-left">
                <span className="text-amber/40 font-[family-name:var(--font-playfair)] text-6xl font-bold">
                  {s.num}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy">
                  {s.title}
                </h3>
                <p className="mt-3 text-navy/55 max-w-md">{s.desc}</p>
              </div>
              <div className="flex-1">{s.mockup}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   COMPARISON
   ══════════════════════════════════════════════════════════════ */
function ComparisonSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy">
            With and without a journal
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {/* Without */}
          <motion.div variants={fadeUp} className="bg-sand rounded-2xl p-8 border border-navy/5">
            <p className="text-sm font-semibold text-navy/40 uppercase tracking-wide mb-4">Without FirstDay</p>
            <ul className="space-y-3">
              {[
                "The early weeks blur together",
                "You forget the small moments that meant everything",
                "No space to process how you are feeling",
                "Milestones pass without being marked",
                "You tell yourself you will remember, but you won't",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-navy/50">
                  <span className="mt-0.5 text-navy/20">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* With */}
          <motion.div variants={fadeUp} className="bg-navy rounded-2xl p-8">
            <p className="text-sm font-semibold text-amber uppercase tracking-wide mb-4">With FirstDay</p>
            <ul className="space-y-3">
              {[
                "Every week has its own chapter",
                "Voice notes capture what typing can't",
                "Honest reflection becomes a habit",
                "A timeline of milestones you built yourself",
                "A gift to your future self and your kid",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-sand/80">
                  <span className="mt-0.5 text-amber">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   IMAGE GALLERY
   ══════════════════════════════════════════════════════════════ */
function ImageGallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?w=600&h=800&fit=crop",
      alt: "Father holding newborn baby",
    },
    {
      src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&h=800&fit=crop",
      alt: "Dad with baby on chest",
    },
    {
      src: "https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=600&h=800&fit=crop",
      alt: "Father and baby sleeping together",
    },
    {
      src: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=800&fit=crop",
      alt: "New dad holding infant",
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   TESTIMONIALS
   ══════════════════════════════════════════════════════════════ */
function Testimonials() {
  const testimonials = [
    {
      name: "Marcus T.",
      role: "Dad of twins, 4 months",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face",
      stars: 5,
      quote:
        "I started using FirstDay the night we brought them home. I go back and read those first entries now and I am so glad I captured it. You forget so fast.",
    },
    {
      name: "James K.",
      role: "First-time dad",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      stars: 5,
      quote:
        "The voice notes changed everything. At 4am I am not going to write a paragraph but I can talk for two minutes about how wild this all feels.",
    },
    {
      name: "David R.",
      role: "Dad of one, 8 months",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
      stars: 5,
      quote:
        "My wife and I share a journal now. Reading each other's entries has honestly brought us closer during the hardest and best time of our lives.",
    },
    {
      name: "Chris P.",
      role: "Expecting father",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      stars: 5,
      quote:
        "Started journaling before the baby even arrived. Capturing the anticipation, the fears, the excitement. This is going to be something my kid reads one day.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <p className="text-amber font-semibold text-sm tracking-wide uppercase">Real Dads, Real Words</p>
          <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy">
            What dads are saying
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-sand rounded-2xl p-6 border border-navy/5"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image src={t.photo} alt={t.name} fill className="object-cover" sizes="40px" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy">{t.name}</p>
                  <p className="text-xs text-navy/40">{t.role}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {[...Array(t.stars)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-amber" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-navy/60 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   PRICING
   ══════════════════════════════════════════════════════════════ */
function Pricing() {
  const tiers = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      desc: "Start capturing moments today",
      features: [
        "5 journal entries per month",
        "3 voice notes per month",
        "Basic mood tracking",
        "Milestone timeline",
        "Mobile app access",
      ],
      cta: "Get Started Free",
      plan: "free",
      highlighted: false,
    },
    {
      name: "Plus",
      price: "$4.99",
      period: "/month",
      desc: "For dads who want the full picture",
      features: [
        "Unlimited journal entries",
        "Unlimited voice notes",
        "Mood and energy insights",
        "Weekly reflection prompts",
        "Export your journal",
        "Priority support",
      ],
      cta: "Start Free Trial",
      plan: "plus",
      highlighted: true,
    },
    {
      name: "Pro",
      price: "$9.99",
      period: "/month",
      desc: "Everything, plus sharing and analytics",
      features: [
        "Everything in Plus",
        "Advanced mood analytics",
        "AI-powered reflections",
        "Partner sharing (2 accounts)",
        "Printable memory books",
        "Data export (PDF, JSON)",
      ],
      cta: "Start Free Trial",
      plan: "pro",
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <p className="text-amber font-semibold text-sm tracking-wide uppercase">Simple Pricing</p>
          <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy">
            Pick your plan
          </h2>
          <p className="mt-4 text-navy/50 max-w-xl mx-auto">
            Start free. Upgrade when you are ready. Cancel anytime.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className={`rounded-2xl p-8 border ${
                tier.highlighted
                  ? "bg-navy text-sand border-navy shadow-xl shadow-navy/20 relative"
                  : "bg-white text-navy border-navy/10"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber text-navy text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold">{tier.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-[family-name:var(--font-playfair)] text-4xl font-bold">{tier.price}</span>
                <span className={`text-sm ${tier.highlighted ? "text-sand/60" : "text-navy/40"}`}>
                  {tier.period}
                </span>
              </div>
              <p className={`mt-2 text-sm ${tier.highlighted ? "text-sand/60" : "text-navy/50"}`}>
                {tier.desc}
              </p>
              <ul className="mt-6 space-y-3">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm">
                    <span className={`mt-0.5 ${tier.highlighted ? "text-amber" : "text-amber"}`}>✓</span>
                    <span className={tier.highlighted ? "text-sand/80" : "text-navy/60"}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/signup?plan=${tier.plan}`}
                className={`mt-8 block text-center font-semibold py-3 rounded-full transition-colors ${
                  tier.highlighted
                    ? "bg-amber text-navy hover:bg-amber-light"
                    : "bg-navy text-sand hover:bg-navy-light"
                }`}
              >
                {tier.cta}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   FAQ
   ══════════════════════════════════════════════════════════════ */
function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Is FirstDay only for new dads?",
      a: "Not at all. FirstDay is built for anyone on the fatherhood journey, whether you are expecting your first child, in the thick of the newborn phase, or reflecting back on years of parenting. It works wherever you are.",
    },
    {
      q: "How does voice journaling work?",
      a: "Open the app, tap the microphone, and talk. That is it. Your voice note is saved, timestamped, and optionally transcribed so you can search it later. Perfect for hands-full moments.",
    },
    {
      q: "Is my data private?",
      a: "Yes, completely. Your journal is encrypted and only accessible to you (and your partner if you choose to share). We never sell your data or use it for advertising. This is your story.",
    },
    {
      q: "Can I share with my partner?",
      a: "On the Pro plan, you can invite your partner to a shared journal. You each keep your own private entries, but can choose to share specific ones. It is a great way to stay connected.",
    },
    {
      q: "What if I want to cancel?",
      a: "Cancel anytime from your account settings. No questions, no hoops. Your existing entries are always yours and you can export them before you go.",
    },
    {
      q: "Do you have an app?",
      a: "FirstDay works on any device through the web. Native iOS and Android apps are in development and coming soon. You will be the first to know.",
    },
    {
      q: "What makes this different from a regular notes app?",
      a: "FirstDay is built specifically for the fatherhood experience. Reflection prompts, mood tracking, milestone timelines, and voice capture are designed for this season of life. A notes app does not know you just became a dad.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy">
            Questions? We got you.
          </h2>
        </motion.div>

        <motion.div
          className="space-y-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="border border-navy/10 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-sand/50 transition-colors"
              >
                <span className="font-semibold text-navy text-sm">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-navy/30 transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="px-6 pb-4">
                  <p className="text-sm text-navy/55 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   FINAL CTA
   ══════════════════════════════════════════════════════════════ */
function FinalCTA() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-navy leading-tight">
            These days go fast.
            <br />
            <span className="text-amber">Write them down.</span>
          </h2>
          <p className="mt-6 text-navy/50 text-lg max-w-xl mx-auto">
            You will not get these moments back. But you can make sure you never forget them.
            Start your fatherhood journal today.
          </p>
          <div className="mt-8">
            <Link
              href="/signup"
              className="inline-block bg-navy text-sand font-semibold px-10 py-4 rounded-full hover:bg-navy-light transition-colors shadow-lg shadow-navy/20 text-lg"
            >
              Start Your Free Journal
            </Link>
          </div>
          <p className="mt-4 text-sm text-navy/30">Free forever. No credit card required.</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   FOOTER
   ══════════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="py-12 border-t border-navy/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <Link href="/" className="font-[family-name:var(--font-playfair)] text-xl font-bold text-navy">
              FirstDay
            </Link>
            <p className="text-sm text-navy/40 mt-1">Your Fatherhood Journal</p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-navy/50">
            <a href="#how-it-works" className="hover:text-navy transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-navy transition-colors">Pricing</a>
            <Link href="/signup" className="hover:text-navy transition-colors">Sign Up</Link>
            <a href="#" className="hover:text-navy transition-colors">Privacy</a>
            <a href="#" className="hover:text-navy transition-colors">Terms</a>
            <a href="#" className="hover:text-navy transition-colors">Contact</a>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-navy/5 text-center">
          <p className="text-xs text-navy/30">&copy; {new Date().getFullYear()} FirstDay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN PAGE
   ══════════════════════════════════════════════════════════════ */
export default function Home() {
  return (
    <main className="min-h-screen bg-sand">
      <Navbar />
      <Hero />
      <SocialProof />
      <StatsBar />
      <Features />
      <HowItWorks />
      <ComparisonSection />
      <ImageGallery />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
