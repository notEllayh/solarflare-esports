import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Crosshair, Crown, Trophy, Users, Zap, type LucideIcon } from "lucide-react";
import { divisions, type Division } from "../data/siteData";

// One icon per division (shown if no image loads). Add a new id here when you add a division.
const divisionIcons: Record<string, LucideIcon> = {
  freefire: Crosshair,
  chess: Crown,
  efootball: Zap,
  fc: Trophy,
};

// Fallback photos used until you add game artwork at /public/games/<id>.jpg
const fallbackPhotos: Record<string, string> = {
  freefire: "/media/freefire-team.jpeg",
  chess: "/media/tennyson-live.jpg",
  efootball: "/media/efootball-players.jpeg",
  fc: "/players/kingnonex.png",
};

function DivisionCard({
  division,
  index,
}: {
  division: Division;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = divisionIcons[division.id] ?? Trophy;
  const dark = "#0e0e10";

  // Try game artwork first, then the team photo, then fall back to the icon
  const sources = [`/games/${division.id}.jpg`, fallbackPhotos[division.id]].filter(
    Boolean,
  ) as string[];
  const [srcIndex, setSrcIndex] = useState(0);
  const src = sources[srcIndex];

  return (
    <Link
      to={`/teams/${division.id}`}
      className="relative flex flex-col transition-colors duration-200"
      style={{
        backgroundColor: hovered ? "#FF6A00" : "#1a1a1d",
        borderTop: hovered ? "5px solid #FFB800" : "5px solid #FF6A00",
        borderRadius: "16px",
        overflow: "hidden",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Game image */}
      <div
        className="relative w-full overflow-hidden flex items-center justify-center"
        style={{ aspectRatio: "4/3", backgroundColor: "#222226" }}
      >
        {src ? (
          <img
            src={src}
            alt={division.game}
            onError={() => setSrcIndex((i) => i + 1)}
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500"
            style={{ transform: hovered ? "scale(1.06)" : "scale(1)" }}
          />
        ) : (
          <Icon size={56} strokeWidth={1.75} color="#3a3a3f" />
        )}
        <span
          className="absolute top-0 left-0 px-3 py-1.5 font-condensed font-black text-[18px] leading-none"
          style={{ backgroundColor: "#FF6A00", color: dark }}
          aria-hidden
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Info */}
      <div className="p-6 flex flex-col flex-1">
        <span
          className="self-start text-[11px] font-black tracking-[0.14em] uppercase px-2.5 py-1 mb-3"
          style={{
            backgroundColor: hovered ? dark : "#2a2a2e",
            color: hovered ? "#FFFFFF" : "#FF6A00",
            borderRadius: "6px",
          }}
        >
          {division.category}
        </span>
        <h3
          className="font-condensed font-black text-[32px] md:text-[34px] uppercase leading-[0.95] mb-5"
          style={{ color: hovered ? dark : "#FFFFFF" }}
        >
          {division.game}
        </h3>
        <div
          className="mt-auto flex items-center justify-between pt-4"
          style={{
            borderTop: hovered ? "2px solid #0e0e10" : "2px solid #2a2a2e",
          }}
        >
          <span
            className="flex items-center gap-2 text-[14px] font-bold"
            style={{ color: hovered ? dark : "#aaaaaa" }}
          >
            <Users size={16} />
            {division.playerCount} {division.playerCount === 1 ? "Player" : "Players"}
          </span>
          <span
            className="flex items-center gap-1 font-condensed font-black text-[14px] tracking-[0.12em] uppercase"
            style={{ color: hovered ? dark : "#FF6A00" }}
          >
            View
            <ArrowUpRight size={18} strokeWidth={2.5} />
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
            style={{ fontSize: "clamp(29px, 6vw, 72px)" }}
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {divisions.map((d, i) => (
          <DivisionCard key={d.id} division={d} index={i} />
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
