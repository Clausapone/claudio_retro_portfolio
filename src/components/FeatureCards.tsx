"use client";

import { motion } from "framer-motion";

const FEATURES = [
  {
    icon: "🐙",
    title: "GitHub Integration",
    desc: "Jules imports your repos, branches changes, and helps you create a PR.",
    col: "left",
  },
  {
    icon: "💻",
    title: "Virtual Machine",
    desc: "Jules clones your code in a Cloud VM and verifies the changes work.",
    col: "left",
  },
  {
    icon: "🛡️",
    title: "Test Suite",
    desc: "Jules will run existing tests, or create new ones.",
    col: "right",
  },
  {
    icon: ">_",
    title: "Available Anywhere",
    desc: "Use Jules from the CLI or build your own workflows using the API",
    col: "right",
    links: [
      { text: "CLI", href: "#" },
      { text: "API", href: "#" },
    ],
  },
];

function FeatureCard({
  feature,
  delay,
}: {
  feature: (typeof FEATURES)[0];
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
        className="w-9 h-9 rounded-lg flex items-center justify-center text-lg font-mono font-bold"
        style={{ background: "rgba(124,58,237,0.25)", border: "1px solid #7c3aed" }}
      >
        {feature.icon === ">_" ? (
          <span className="text-[#ffd700] text-xs">{">"}_</span>
        ) : (
          feature.icon
        )}
      </div>
      <p className="font-bold text-sm text-white">{feature.title}</p>
      <p className="text-xs text-[#9b8ec4] leading-relaxed">
        {feature.links
          ? feature.desc.split(/(CLI|API)/).map((part, i) => {
              const link = feature.links?.find((l) => l.text === part);
              return link ? (
                <a
                  key={i}
                  href={link.href}
                  className="underline text-[#c4b5fd] hover:text-white transition-colors"
                  style={{ textDecorationStyle: "wavy", textUnderlineOffset: "3px" }}
                >
                  {part}
                </a>
              ) : (
                <span key={i}>{part}</span>
              );
            })
          : feature.desc}
      </p>
    </motion.div>
  );
}

export default function FeatureCards() {
  const left = FEATURES.filter((f) => f.col === "left");
  const right = FEATURES.filter((f) => f.col === "right");

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center w-full max-w-5xl mx-auto px-4">
      {/* Left column */}
      <div className="flex flex-col gap-4">
        {left.map((f, i) => (
          <FeatureCard key={f.title} feature={f} delay={i * 0.15} />
        ))}
      </div>

      {/* Center — mascot placeholder shown on mobile as emoji */}
      <div className="hidden md:flex justify-center">
        {/* OctopusMascot is rendered in the parent page */}
      </div>

      {/* Right column */}
      <div className="flex flex-col gap-4">
        {right.map((f, i) => (
          <FeatureCard key={f.title} feature={f} delay={i * 0.15 + 0.3} />
        ))}
      </div>
    </div>
  );
}
