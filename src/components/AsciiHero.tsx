"use client";

const ASCII_LINES = [
  { text: "          :xx;", color: "#e8e0ff" },
  { text: "  M XMM0", color: "#e8e0ff", colored: [{ pos: 2, char: "M", color: "#ffd700" }] },
  { text: "       OMMx  ,MMM     XM..  :MMW   .dXMMMM.Kl  ,0W.M.M.W,   '", color: "#e8e0ff" },
  { text: "       .MMx  ,M.M  M  X.Mc  :MMM   ,WMN;  .cWM. MMM:", color: "#e8e0ff", colored: [{ pos: 16, char: "M", color: "#ff2d78" }] },
  { text: "       OMMx  ,.MM     XMMc W:MMW   OMMNKK.KK.MM: lXMMWNK.o.", color: "#e8e0ff", colored: [{ pos: 21, char: "W", color: "#00f0ff" }] },
  { text: "       OMMx  .MM.c  :MMMc  :MMW   lMMN,  .,   .'  ;dMMW", color: "#e8e0ff" },
  { text: "       OMMx  lWMMMWNWMMMc  :MMW   :XM@NKKNM...  ..MN0O0NM.o", color: "#e8e0ff" },
  { text: "       0MMd   ,cl.. ,.:.   .:::   .,;cl.:'   ..:clc:'", color: "#e8e0ff" },
  { text: "     KKXM.X.", color: "#e8e0ff" },
  { text: "     ;.l:'", color: "#e8e0ff" },
];

function ColoredLine({ text, colored }: { text: string; colored?: { pos: number; char: string; color: string }[] }) {
  if (!colored || colored.length === 0) {
    return <>{text}</>;
  }

  const colorMap = new Map(colored.map((c) => [c.pos, c]));
  return (
    <>
      {text.split("").map((char, i) => {
        const override = colorMap.get(i);
        if (override) {
          return (
            <span key={i} style={{ color: override.color }}>
              {char}
            </span>
          );
        }
        return <span key={i}>{char}</span>;
      })}
    </>
  );
}

export default function AsciiHero() {
  return (
    <div className="relative flex flex-col items-center">
      <pre
        className="text-[#9b8ec4] font-mono leading-tight select-none text-[10px] sm:text-xs overflow-hidden"
        aria-hidden="true"
      >
        {ASCII_LINES.map((line, i) => (
          <div key={i} style={{ color: line.color }}>
            <ColoredLine text={line.text} colored={line.colored} />
          </div>
        ))}
      </pre>
      <p className="font-mono text-xs sm:text-sm text-[#c4b5fd] tracking-widest mt-1 uppercase">
        An Autonomous Coding Agent
      </p>
    </div>
  );
}
