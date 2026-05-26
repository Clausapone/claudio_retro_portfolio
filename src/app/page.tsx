"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import FloatingLetters from "@/components/FloatingLetters";
import AsciiHero from "@/components/AsciiHero";
import CodeEditor from "@/components/CodeEditor";
import PixelCharacters from "@/components/PixelCharacters";
import OctopusMascot from "@/components/OctopusMascot";

const FEATURES_LEFT = [
  {
    icon: "🐙",
    title: "GitHub Integration",
    desc: "Jules imports your repos, branches changes, and helps you create a PR.",
  },
  {
    icon: "💻",
    title: "Virtual Machine",
    desc: "Jules clones your code in a Cloud VM and verifies the changes work.",
  },
];

const FEATURES_RIGHT = [
  {
    icon: "🛡️",
    title: "Test Suite",
    desc: "Jules will run existing tests, or create new ones.",
  },
  {
    icon: ">_",
    title: "Available Anywhere",
    desc: "Use Jules from the CLI or build your own workflows using the API",
  },
];

function FeatureCard({
  icon,
  title,
  desc,
  delay,
}: {
  icon: string;
  title: string;
  desc: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="rounded-xl p-5 flex flex-col gap-3"
      style={{
        background: "rgba(13,10,46,0.85)",
        border: "1px solid rgba(100,80,200,0.35)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center text-lg"
        style={{ background: "rgba(124,58,237,0.25)", border: "1px solid #7c3aed" }}
      >
        {icon === ">_" ? (
          <span className="text-[#ffd700] text-xs font-mono font-bold">{">_"}</span>
        ) : (
          icon
        )}
      </div>
      <p className="font-bold text-sm text-white">{title}</p>
      <p className="text-xs text-[#9b8ec4] leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function PlusSigns() {
  const positions = [
    { x: 5, y: 60 }, { x: 15, y: 75 }, { x: 88, y: 62 }, { x: 92, y: 80 },
    { x: 3, y: 90 }, { x: 95, y: 45 }, { x: 8, y: 45 }, { x: 82, y: 92 },
  ];
  return (
    <>
      {positions.map((p, i) => (
        <span
          key={i}
          className="absolute text-[#2a1f6a] text-xl font-bold select-none pointer-events-none"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          +
        </span>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen bg-dot-grid overflow-hidden">
      <Navbar />

      {/* ── HERO SECTION ── */}
      <section className="relative flex flex-col items-center justify-center min-h-screen pt-20 pb-32 px-4 overflow-hidden">
        <FloatingLetters />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12 z-10"
        >
          <AsciiHero />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16 z-10"
        >
          <a
            href="#"
            className="px-8 py-3 rounded-lg font-bold font-mono text-sm text-[#12024a] hover:brightness-110 transition-all"
            style={{ background: "#ffd700", boxShadow: "0 0 20px rgba(255,215,0,0.4)" }}
          >
            Start Coding with Jules →
          </a>
          <a
            href="#"
            className="px-8 py-3 rounded-lg font-mono text-sm text-[#c4b5fd] border border-[#3a2a7a] hover:border-[#7c3aed] hover:text-white transition-all"
          >
            Read the Docs
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full max-w-3xl z-10 pb-10"
        >
          <CodeEditor />
        </motion.div>
      </section>

      {/* ── FEATURES SECTION ── */}
      <section id="features" className="relative py-24 px-4 bg-dot-grid">
        <PlusSigns />

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <PixelCharacters />
        </motion.div>

        <div className="relative max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex flex-col gap-5">
            {FEATURES_LEFT.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 0.15} />
            ))}
          </div>

          <div className="flex justify-center items-center py-8">
            <OctopusMascot />
          </div>

          <div className="flex flex-col gap-5">
            {FEATURES_RIGHT.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 0.15 + 0.3} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-8 text-center text-xs text-[#3a2a7a] font-mono border-t border-[#1a1040]">
        © 2025 Jules Clone · Built with Next.js + Tailwind
      </footer>
    </div>
  );
}
