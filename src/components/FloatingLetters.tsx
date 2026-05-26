"use client";

import { useEffect, useState } from "react";

const LETTERS = [
  { char: "N", color: "#00f0ff", x: 48, y: 18, delay: 0 },
  { char: "M", color: "#ffd700", x: 30, y: 8, delay: 0.5 },
  { char: "W", color: "#e8e0ff", x: 72, y: 5, delay: 1 },
  { char: "O", color: "#00f0ff", x: 20, y: 38, delay: 1.5 },
  { char: "C", color: "#ff2d78", x: 44, y: 12, delay: 0.8 },
  { char: "M", color: "#ff2d78", x: 29, y: 6, delay: 2 },
  { char: "N", color: "#ffd700", x: 64, y: 18, delay: 1.2 },
  { char: "W", color: "#e8e0ff", x: 74, y: 4, delay: 0.3 },
  { char: "M", color: "#ffd700", x: 59, y: 19, delay: 1.8 },
  { char: "C", color: "#00f0ff", x: 43, y: 4, delay: 2.2 },
];

export default function FloatingLetters() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {LETTERS.map((l, i) => (
        <span
          key={i}
          className="absolute font-mono text-xs font-bold select-none"
          style={{
            left: `${l.x}%`,
            top: `${l.y}%`,
            color: l.color,
            animation: `floatLetter 4s ease-in-out infinite`,
            animationDelay: `${l.delay}s`,
            fontSize: "0.65rem",
            opacity: 0.7,
          }}
        >
          {l.char}
        </span>
      ))}
      <style>{`
        @keyframes floatLetter {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
          33% { transform: translateY(-8px) rotate(-3deg); opacity: 1; }
          66% { transform: translateY(4px) rotate(2deg); opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
