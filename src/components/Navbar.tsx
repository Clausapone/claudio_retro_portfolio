"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
      style={{
        background: "rgba(18,2,74,0.8)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(100,80,200,0.2)",
      }}
    >
      <span className="font-mono font-bold text-white tracking-wider text-sm flex items-center gap-2">
        <span className="text-[#7c3aed] text-lg">🦑</span>
        Jules
      </span>

      <div className="flex items-center gap-6 text-xs font-mono text-[#9b8ec4]">
        <a href="#features" className="hover:text-white transition-colors">Features</a>
        <a href="#docs" className="hover:text-white transition-colors">Docs</a>
        <a
          href="#"
          className="px-4 py-1.5 rounded font-bold text-[#12024a] transition-all hover:brightness-110"
          style={{ background: "#ffd700" }}
        >
          Get Started
        </a>
      </div>
    </motion.nav>
  );
}
