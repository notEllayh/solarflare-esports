import { useState } from "react";
import { Link } from "react-router-dom";
import { Gamepad2 } from "lucide-react";
import { divisions, type Division } from "../data/siteData";

function DivisionCard({ division }: { division: Division }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={`/teams/${division.id}`}
      className="relative flex flex-col justify-between p-6 md:p-8 min-h-52.5 transition-colors duration-200"
      style={{
        backgroundColor: hovered ? "#222226" : "#1a1a1d",
        borderLeft: hovered ? "5px solid #FF6A00" : "5px solid #2a2a2e",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top row: emoji + category */}
      <div className="flex items-start justify-between gap-3">
        <span className="text-[44px] md:text-[52px] leading-none select-none">
          <Gamepad2 size="1em" strokeWidth={1.75} color="#FF6A00" />
        </span>
        <span
          className="text-[11px] font-black tracking-[0.14em] uppercase px-2.5 py-1"
          style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
        >
          {division.category}
        </span>
      </div>

      {/* Bottom: game + meta */}
      <div className="mt-8">
        <h3 className="font-condensed font-black text-[26px] md:text-[32px] uppercase leading-none text-white">
          {division.game}
        </h3>
        <div className="flex items-center justify-between mt-3">
          <p className="text-[13px]" style={{ color: "#aaaaaa" }}>
            {division.playerCount} Players
          </p>
          <span
            className="font-condensed font-black text-[14px] tracking-[0.12em] uppercase"
            style={{ color: hovered ? "#FFB800" : "#FF6A00" }}
          >
            View Team →
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Divisions() {
  return (
    <section id="teams" className="max-w-275 mx-auto px-6 md:px-12 py-20">
      <div className="flex items-end justify-between mb-5">
        <div>
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#FF6A00" }}
          >
            Our Divisions
          </p>
          <h2
            className="font-condensed font-black uppercase leading-[0.92] text-white"
            style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
          >
            Where We
            <br />
            Compete
          </h2>
        </div>
        <Link
          to="/teams"
          className="hidden md:inline-flex items-center px-7 py-3 font-condensed font-black text-[15px] tracking-widest uppercase text-white hover:bg-white hover:text-black transition-colors duration-200"
          style={{ border: "2px solid #FFFFFF" }}
        >
          All Teams →
        </Link>
      </div>

      <p
        className="text-[16px] max-w-md leading-relaxed mb-12"
        style={{ color: "#aaaaaa" }}
      >
        Four elite squads. One mission. Solar Flare fields world-class rosters
        across the biggest titles on the planet.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {divisions.map((d) => (
          <DivisionCard key={d.id} division={d} />
        ))}
      </div>

      {/* Mobile "All Teams" button */}
      <Link
        to="/teams"
        className="md:hidden mt-6 flex items-center justify-center px-7 py-3.5 font-condensed font-black text-[16px] tracking-widest uppercase text-white"
        style={{ border: "2px solid #FFFFFF" }}
      >
        All Teams →
      </Link>
    </section>
  );
}
