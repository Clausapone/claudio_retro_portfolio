"use client";

const CHARACTERS = [
  { emoji: "💻", label: "Developer", color: "#ff2d78" },
  { emoji: "🚴", label: "On-the-go", color: "#00f0ff" },
  { emoji: "📖", label: "Learning", color: "#ffd700" },
  { emoji: "🏓", label: "Multitasker", color: "#ff2d78" },
];

export default function PixelCharacters() {
  return (
    <div className="flex justify-center items-end gap-8 sm:gap-16 pb-4">
      {CHARACTERS.map((c, i) => (
        <div
          key={i}
          className="flex flex-col items-center gap-1"
          style={{
            animation: `bounce 2s ease-in-out infinite`,
            animationDelay: `${i * 0.3}s`,
          }}
        >
          <span
            className="text-4xl sm:text-5xl select-none"
            style={{ filter: `drop-shadow(0 0 8px ${c.color})` }}
          >
            {c.emoji}
          </span>
        </div>
      ))}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
}
