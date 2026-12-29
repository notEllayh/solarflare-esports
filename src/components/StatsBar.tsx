import { stats } from "../data/siteData";
import CountUp from "./CountUp";

// Repeat the stats so one "half" of the track is wider than any screen,
// then render that half twice so the loop is seamless.
const half = [...stats, ...stats, ...stats];

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div
      className="flex items-center gap-5 px-10 md:px-14 shrink-0"
      style={{ borderRight: "3px solid #0e0e10" }}
    >
      <span
        className="font-condensed font-black leading-none"
        style={{ fontSize: "clamp(32px, 6vw, 68px)", color: "#0e0e10" }}
      >
        <CountUp value={value} />
      </span>
      <span
        className="font-condensed font-black text-[14px] md:text-[16px] tracking-[0.16em] uppercase leading-tight max-w-28"
        style={{ color: "#0e0e10" }}
      >
        {label}
      </span>
    </div>
  );
}

export default function StatsBar() {
  return (
    <div
      className="sf-stats-wrap overflow-hidden py-8 md:py-10"
      style={{ backgroundColor: "#FF6A00" }}
      aria-label="Solar Flare stats"
    >
      <style>{`
        @keyframes sf-stats-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .sf-stats-track {
          display: flex;
          width: max-content;
          animation: sf-stats-scroll 35s linear infinite;
        }
        .sf-stats-wrap:hover .sf-stats-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .sf-stats-track { animation: none; }
        }
      `}</style>

      <div className="sf-stats-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {half.map((stat, i) => (
              <StatItem
                key={`${copy}-${i}`}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
