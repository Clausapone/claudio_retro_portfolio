"use client";

import { useEffect, useState } from "react";

const CODE_LINES = [
  { num: 1, tokens: [{ text: "// Objective: Change UserOnboarding to use a state machine for steps", color: "#6272a4" }] },
  { num: 2, tokens: [] },
  { num: 3, tokens: [{ text: "class ", color: "#ff79c6" }, { text: "UserOnboarding", color: "#50fa7b" }, { text: " {", color: "#e8e0ff" }] },
  { num: 4, tokens: [{ text: "  constructor", color: "#ff79c6" }, { text: "(", color: "#e8e0ff" }, { text: "user", color: "#ffb86c" }, { text: ") {", color: "#e8e0ff" }] },
  { num: 5, tokens: [{ text: "    ", color: "" }, { text: "this", color: "#ff79c6" }, { text: ".user = user;", color: "#e8e0ff" }] },
  { num: 6, tokens: [] },
  { num: 7, tokens: [{ text: "    ", color: "" }, { text: "this", color: "#ff79c6" }, { text: ".steps = {", color: "#e8e0ff" }] },
  { num: 8, tokens: [{ text: "      welcome: { next: ", color: "#e8e0ff" }, { text: "'profile_setup'", color: "#f1fa8c" }, { text: " },", color: "#e8e0ff" }] },
  { num: 9, tokens: [{ text: "      profile_setup: { next: ", color: "#e8e0ff" }, { text: "'preferences'", color: "#f1fa8c" }, { text: " },", color: "#e8e0ff" }] },
  { num: 10, tokens: [] },
  { num: 11, tokens: [{ text: "    ", color: "" }, { text: "this", color: "#ff79c6" }, { text: ".currentStep = ", color: "#e8e0ff" }, { text: "0", color: "#bd93f9" }, { text: ";", color: "#e8e0ff" }] },
  { num: 12, tokens: [{ text: "  }", color: "#e8e0ff" }] },
  { num: 13, tokens: [] },
  { num: 14, tokens: [{ text: "  ", color: "" }, { text: "async ", color: "#ff79c6" }, { text: "nextStep", color: "#50fa7b" }, { text: "() {", color: "#e8e0ff" }] },
  { num: 15, tokens: [{ text: "    if (", color: "#e8e0ff" }, { text: "this", color: "#ff79c6" }, { text: ".currentStep < ", color: "#e8e0ff" }, { text: "this", color: "#ff79c6" }, { text: ".steps.length ", color: "#e8e0ff" }, { text: "-1", color: "#bd93f9" }, { text: ") {", color: "#e8e0ff" }] },
  { num: 16, tokens: [{ text: "      ", color: "" }, { text: "this", color: "#ff79c6" }, { text: ".currentStep++;", color: "#e8e0ff" }] },
  { num: 17, tokens: [{ text: "      // TODO: Trigger analytics", color: "#6272a4" }] },
  { num: 18, tokens: [{ text: "      return ", color: "#ff79c6" }, { text: "this", color: "#ff79c6" }, { text: ".steps[", color: "#e8e0ff" }, { text: "this", color: "#ff79c6" }, { text: ".currentStep];", color: "#e8e0ff" }] },
  { num: 19, tokens: [{ text: "    }", color: "#e8e0ff" }] },
  { num: 20, tokens: [{ text: "    return ", color: "#ff79c6" }, { text: '"done"', color: "#f1fa8c" }, { text: ";", color: "#e8e0ff" }] },
  { num: 21, tokens: [{ text: "  }", color: "#e8e0ff" }] },
];

const ROBOT_EMOJI = "🤖";
const SQUID_EMOJI = "🦑";

export default function CodeEditor() {
  const [spriteRow, setSpriteRow] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setSpriteRow((r) => (r >= 10 ? 4 : r + 1));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      {/* Editor panel */}
      <div
        className="relative rounded-lg overflow-hidden"
        style={{
          background: "#0d0a2e",
          border: "1.5px dashed #3a2a7a",
          boxShadow: "0 0 40px rgba(100,80,200,0.3)",
        }}
      >
        {/* Top bar */}
        <div className="flex items-center gap-2 px-4 py-2 border-b border-[#2a1f6a]">
          <span className="w-3 h-3 rounded-full bg-[#ff2d78]" />
          <span className="w-3 h-3 rounded-full bg-[#ffd700]" />
          <span className="w-3 h-3 rounded-full bg-[#50fa7b]" />
          <span className="ml-3 text-[10px] text-[#6272a4] font-mono">UserOnboarding.js</span>
        </div>

        {/* Code lines */}
        <div className="p-4 font-mono text-[11px] sm:text-xs leading-5 overflow-x-auto relative">
          {CODE_LINES.map((line) => (
            <div key={line.num} className="flex relative">
              {/* Line number */}
              <span className="w-8 shrink-0 text-right pr-3 text-[#3a2a7a] select-none">
                {line.num}
              </span>

              {/* Sprite on line 5-6 */}
              {(line.num === spriteRow || line.num === spriteRow + 1) && line.num === spriteRow && (
                <span
                  className="absolute text-lg select-none"
                  style={{
                    left: "2rem",
                    top: "0",
                    animation: "spriteWalk 0.8s steps(2) infinite",
                    zIndex: 10,
                  }}
                >
                  {ROBOT_EMOJI}
                </span>
              )}

              {/* Tokens */}
              <span>
                {line.tokens.map((tok, ti) => (
                  <span key={ti} style={{ color: tok.color || "transparent" }}>
                    {tok.text}
                  </span>
                ))}
              </span>
            </div>
          ))}

          {/* Wavy bottom decoration */}
          <div className="mt-2 w-full" style={{ height: "6px" }}>
            <svg width="100%" height="6" viewBox="0 0 800 6" preserveAspectRatio="none">
              <path
                d="M0 3 Q 25 0 50 3 Q 75 6 100 3 Q 125 0 150 3 Q 175 6 200 3 Q 225 0 250 3 Q 275 6 300 3 Q 325 0 350 3 Q 375 6 400 3 Q 425 0 450 3 Q 475 6 500 3 Q 525 0 550 3 Q 575 6 600 3 Q 625 0 650 3 Q 675 6 700 3 Q 725 0 750 3 Q 775 6 800 3"
                stroke="#7c3aed"
                strokeWidth="1.5"
                fill="none"
                opacity="0.6"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Floating info card */}
      <div
        className="absolute -bottom-6 right-0 sm:-right-4 w-56 rounded-lg p-4 z-20"
        style={{
          background: "#1a1040",
          border: "1px solid #2a1f6a",
          boxShadow: "0 0 20px rgba(100,80,200,0.4)",
        }}
      >
        <div className="text-3xl mb-2 text-center">{SQUID_EMOJI}</div>
        <p className="text-xs text-center text-[#c4b5fd] leading-relaxed">
          Jules does coding tasks you{" "}
          <span
            className="font-bold text-white"
            style={{ textDecoration: "underline wavy #ff2d78", textUnderlineOffset: "3px" }}
          >
            don&apos;t want
          </span>{" "}
          to do.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5 justify-center">
          {[
            { label: "Bug Fixing", bg: "#ff2d78" },
            { label: "Version Bump", bg: "#00f0ff", text: "#12024a" },
            { label: "Tests", bg: "#ffd700", text: "#12024a" },
            { label: "Fixing Jed's Code", bg: "#ff2d78" },
          ].map((tag) => (
            <span
              key={tag.label}
              className="px-2 py-0.5 rounded text-[9px] font-bold font-mono whitespace-nowrap"
              style={{
                background: tag.bg,
                color: tag.text ?? "#fff",
              }}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spriteWalk {
          0%   { transform: translateX(0); }
          50%  { transform: translateX(4px); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
