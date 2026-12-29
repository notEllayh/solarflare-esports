import { useEffect, useState } from "react";

/**
 * Easter egg: type the Konami code (↑ ↑ ↓ ↓ ← → ← → B A)
 * anywhere on the site to set off FLARE MODE.
 */
const CODE = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];
const COLOURS = ["#FF6A00", "#FFB800", "#FFFFFF", "#FF6A00", "#FFB800"];
const PIECES = Array.from({ length: 90 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 0.9,
  dur: 2.2 + Math.random() * 1.8,
  size: 8 + Math.random() * 10,
  colour: COLOURS[i % COLOURS.length],
  drift: (Math.random() - 0.5) * 160,
  spin: 360 + Math.random() * 720,
}));

export default function FlareMode() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === CODE[pos]) {
        pos += 1;
        if (pos === CODE.length) {
          pos = 0;
          setActive(true);
        }
      } else {
        pos = k === CODE[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!active) return;
    const t = window.setTimeout(() => setActive(false), 5200);
    return () => window.clearTimeout(t);
  }, [active]);

  if (!active) return null;

  return (
    <div
      aria-live="polite"
      className="fixed inset-0 overflow-hidden"
      style={{ zIndex: 9999, pointerEvents: "none" }}
    >
      <style>{`
        @keyframes sf-confetti {
          from { transform: translate3d(0, -40px, 0) rotate(0deg); }
          to   { transform: translate3d(var(--drift), 110vh, 0) rotate(var(--spin)); }
        }
        @keyframes sf-banner {
          0%   { transform: translate(-50%, -50%) scale(0.4) rotate(-6deg); }
          15%  { transform: translate(-50%, -50%) scale(1.08) rotate(-3deg); }
          25%  { transform: translate(-50%, -50%) scale(1) rotate(-3deg); }
          85%  { transform: translate(-50%, -50%) scale(1) rotate(-3deg); }
          100% { transform: translate(-50%, -50%) scale(0) rotate(-3deg); }
        }
      `}</style>

      {PIECES.map((p) => (
        <span
          key={p.id}
          style={{
            position: "absolute",
            top: 0,
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.6,
            backgroundColor: p.colour,
            animation: `sf-confetti ${p.dur}s ${p.delay}s linear forwards`,
            ["--drift" as string]: `${p.drift}px`,
            ["--spin" as string]: `${p.spin}deg`,
          }}
        />
      ))}

      <div
        className="font-condensed font-black uppercase text-center leading-[0.9] px-8 py-6"
        style={{
          position: "absolute",
          top: "42%",
          left: "50%",
          backgroundColor: "#FF6A00",
          color: "#0e0e10",
          border: "4px solid #0e0e10",
          boxShadow: "8px 8px 0 #0e0e10",
          fontSize: "clamp(32px, 9vw, 96px)",
          animation: "sf-banner 5s ease-out forwards",
        }}
      >
        Flare Mode
        <br />
        Activated
      </div>
    </div>
  );
}
