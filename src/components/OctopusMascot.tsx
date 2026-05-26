"use client";

export default function OctopusMascot() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Glow behind mascot */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(ellipse at center, rgba(124,58,237,0.4) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* Main mascot SVG — pixel-art style octopus */}
      <svg
        viewBox="0 0 160 220"
        width="200"
        height="280"
        className="relative z-10"
        style={{ imageRendering: "pixelated" }}
        aria-label="Jules octopus mascot"
      >
        {/* Body */}
        <rect x="50" y="30" width="60" height="80" rx="30" fill="#7c3aed" />
        {/* Head bulge */}
        <ellipse cx="80" cy="50" rx="36" ry="40" fill="#7c3aed" />

        {/* Brain split — right half gears/innards */}
        <clipPath id="rightHalf">
          <rect x="80" y="10" width="50" height="100" />
        </clipPath>
        <ellipse cx="80" cy="50" rx="36" ry="40" fill="#1a0a3d" clipPath="url(#rightHalf)" />

        {/* Gear 1 */}
        <circle cx="100" cy="40" r="10" fill="none" stroke="#ffd700" strokeWidth="3" />
        <circle cx="100" cy="40" r="5" fill="#ffd700" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <rect
            key={i}
            x="97" y="28"
            width="6" height="5"
            fill="#ffd700"
            transform={`rotate(${angle} 100 40)`}
          />
        ))}

        {/* Gear 2 */}
        <circle cx="90" cy="62" r="7" fill="none" stroke="#00f0ff" strokeWidth="2" />
        <circle cx="90" cy="62" r="3.5" fill="#00f0ff" />

        {/* Brain squiggles */}
        <path d="M83 25 Q 90 20 95 25 Q 100 30 105 25" stroke="#ff2d78" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M85 35 Q 92 30 97 35" stroke="#ff2d78" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Divider line */}
        <line x1="80" y1="12" x2="80" y2="90" stroke="#9b8ec4" strokeWidth="1.5" strokeDasharray="3 2" />

        {/* Eyes */}
        <circle cx="65" cy="52" r="7" fill="#1a0a3d" />
        <circle cx="65" cy="52" r="5" fill="#0d0a2e" />
        <circle cx="63" cy="50" r="1.5" fill="#e8e0ff" />

        {/* Eye right (inside brain half) */}
        <circle cx="95" cy="52" r="6" fill="#ffd700" opacity="0.3" />

        {/* Smile */}
        <path d="M68 68 Q 80 75 92 68" stroke="#9b8ec4" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Tentacles */}
        {/* Left tentacles */}
        <path d="M55 100 Q 40 130 50 155 Q 55 170 45 185" stroke="#7c3aed" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M65 105 Q 50 135 55 160 Q 58 175 48 190" stroke="#7c3aed" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M75 108 Q 65 140 70 165 Q 72 178 62 192" stroke="#7c3aed" strokeWidth="7" fill="none" strokeLinecap="round" />

        {/* Right tentacles */}
        <path d="M105 100 Q 120 130 110 155 Q 105 170 115 185" stroke="#5b21b6" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M95 105 Q 110 135 105 160 Q 102 175 112 190" stroke="#5b21b6" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M85 108 Q 95 140 90 165 Q 88 178 98 192" stroke="#5b21b6" strokeWidth="7" fill="none" strokeLinecap="round" />

        {/* Tentacle tips glow */}
        <circle cx="45" cy="185" r="4" fill="#ff2d78" opacity="0.8" />
        <circle cx="48" cy="190" r="3" fill="#00f0ff" opacity="0.8" />
        <circle cx="62" cy="192" r="3" fill="#ffd700" opacity="0.8" />
        <circle cx="115" cy="185" r="4" fill="#ff2d78" opacity="0.8" />
        <circle cx="112" cy="190" r="3" fill="#00f0ff" opacity="0.8" />
        <circle cx="98" cy="192" r="3" fill="#ffd700" opacity="0.8" />
      </svg>

      {/* Floating pixel squares */}
      <div
        className="absolute top-8 -left-6 w-5 h-5 bg-[#00f0ff]"
        style={{ animation: "floatSquare 3s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-12 -right-4 w-4 h-4 bg-[#00f0ff]"
        style={{ animation: "floatSquare 3s ease-in-out infinite", animationDelay: "1.5s" }}
      />

      <style>{`
        @keyframes floatSquare {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
