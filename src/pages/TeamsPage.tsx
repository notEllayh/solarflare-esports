import { useState, useEffect } from "react";
import { countryLabel } from "../lib/country";
import { Link } from "react-router-dom";
import { Gamepad2 } from "lucide-react";
import { divisions, type Division } from "../data/siteData";
import { api } from "../lib/api";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import LazyImage from "../components/LazyImage";

interface Player {
  id: string;
  alias: string;
  real_name: string;
  role: string;
  division: string;
  country: string;
  age: number;
  image: string;
}

// ── Division Card (click to filter) ───────────────────────
function DivisionCard({
  division,
  active,
  onClick,
}: {
  division: Division;
  active: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex flex-col justify-between p-5 md:p-6 w-full text-left min-h-44 transition-colors duration-200"
      style={{
        border: "1px solid #e2e2de",
        backgroundColor: active ? "#FF6A00" : hovered ? "#fff4ea" : "#ffffff",
        borderLeft: active
          ? "5px solid #FFB800"
          : hovered
            ? "5px solid #FF6A00"
            : "5px solid #d6d6d1",
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[27px] md:text-[48px] leading-none select-none">
          <Gamepad2 size="1em" strokeWidth={1.75} color={active ? "#0e0e10" : "#C24E00"} />
        </span>
        {active && (
          <span
            className="w-7 h-7 flex items-center justify-center text-[13px] font-black"
            style={{ backgroundColor: "#0e0e10", color: "#FFB800" }}
          >
            ✓
          </span>
        )}
      </div>

      <div className="mt-6">
        <span
          className="text-[11px] font-black tracking-[0.14em] uppercase block mb-1 truncate"
          style={{ color: active ? "#0e0e10" : "#C24E00" }}
        >
          {division.category}
        </span>
        <h3
          className="font-condensed font-black text-[24px] md:text-[28px] uppercase leading-none truncate"
          style={{ color: active ? "#0e0e10" : "#0e0e10" }}
        >
          {division.game}
        </h3>
        <p
          className="text-[13px] mt-1.5 truncate"
          style={{ color: active ? "#0e0e10" : "#4a4a4f" }}
        >
          {division.playerCount} Players
        </p>
      </div>
    </button>
  );
}

// ── Player Card ───────────────────────────────────────────
function PlayerCard({ player }: { player: Player }) {
  return (
    <Link
      to={`/roster/${player.id}`}
      className="relative block group transition-colors duration-200 hover:bg-[#fff4ea]"
      style={{ backgroundColor: "#ffffff", borderBottom: "4px solid #d6d6d1" }}
    >
      <div
        className="relative h-72 overflow-hidden"
        style={{ backgroundColor: "#2a2a2e" }}
      >
        {player.image ? (
          <LazyImage
            src={player.image}
            alt={player.alias}
            fallback={player.alias.charAt(0)}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span
              className="font-condensed font-black text-[65px] md:text-[96px] uppercase select-none"
              style={{ color: "#3a3a3f" }}
            >
              {player.alias.charAt(0)}
            </span>
          </div>
        )}

        {/* Country chip */}
        <div
          className="absolute top-3 right-3 px-2 py-1 text-[16px] leading-none"
          style={{ backgroundColor: "#0e0e10" }}
        >
          {countryLabel(player.country)}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-condensed font-black text-[28px] uppercase text-[#0e0e10] leading-none truncate">
          {player.alias}
        </h3>
        <p
          className="text-[12px] font-black tracking-[0.12em] uppercase mt-2"
          style={{ color: "#C24E00" }}
        >
          {player.role}
        </p>
        <p className="text-[14px] mt-1" style={{ color: "#4a4a4f" }}>
          {player.real_name}
        </p>

        <div className="flex items-center gap-2 flex-wrap mt-4">
          <span
            className="text-[11px] font-black tracking-widest uppercase px-2.5 py-1 text-white"
            style={{ backgroundColor: "#2a2a2e" }}
          >
            {player.division}
          </span>
          {player.age > 0 && (
            <span
              className="text-[11px] font-black tracking-widest uppercase px-2.5 py-1 text-white"
              style={{ backgroundColor: "#2a2a2e" }}
            >
              Age {player.age}
            </span>
          )}
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ backgroundColor: "#FF6A00" }}
      />
    </Link>
  );
}

// ── Main Page ─────────────────────────────────────────────
export default function TeamsPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const res = await api.get<{ data: Player[] }>("/api/players");
        setPlayers(res.data ?? []);
      } catch {
        console.error("Failed to fetch players");
      } finally {
        setLoading(false);
      }
    };
    fetchPlayers();
  }, []);

  const filtered =
    activeFilter === "All"
      ? players
      : players.filter((p) => p.division === activeFilter);

  const handleDivisionClick = (divisionGame: string) => {
    // Toggle — clicking the active division resets to All
    setActiveFilter((prev) => (prev === divisionGame ? "All" : divisionGame));

    setTimeout(() => {
      document
        .getElementById("roster-section")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div style={{ backgroundColor: "#f4f4f2" }}>
      <SEO
        url="/teams"
        title="Teams & Roster"
        description="Solar Flare Esports divisions and full player roster across Free Fire, Chess, eFootball and EA FC 27."
      />

      <PageHero
        eyebrow="Our Divisions"
        title="Teams & Roster"
        subtitle="Every Solar Flare squad and every player, one org built to win."
      />

      {/* ── DIVISIONS ── */}
      <section className="max-w-275 mx-auto px-6 md:px-12 pt-16 pb-8">
        <div className="mb-8">
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#C24E00" }}
          >
            Our Divisions
          </p>
          <h2
            className="font-condensed font-black uppercase leading-none text-[#0e0e10]"
            style={{ fontSize: "clamp(26px, 5vw, 60px)" }}
          >
            Where We Compete
          </h2>
          <p className="text-[15px] mt-3" style={{ color: "#4a4a4f" }}>
            Click a division to filter the roster below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {divisions.map((d) => (
            <DivisionCard
              key={d.id}
              division={d}
              active={activeFilter === d.game}
              onClick={() => handleDivisionClick(d.game)}
            />
          ))}
        </div>
      </section>

      {/* ── ROSTER ── */}
      <section
        id="roster-section"
        className="max-w-275 mx-auto px-6 md:px-12 py-16"
      >
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <p
              className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
              style={{ color: "#C24E00" }}
            >
              {activeFilter === "All" ? "All Divisions" : activeFilter}
            </p>
            <h2
              className="font-condensed font-black uppercase leading-none text-[#0e0e10]"
              style={{ fontSize: "clamp(26px, 5vw, 60px)" }}
            >
              {activeFilter === "All" ? "Full Roster" : `${activeFilter} Squad`}
            </h2>
          </div>

          {activeFilter !== "All" && (
            <button
              onClick={() => setActiveFilter("All")}
              className="px-6 py-2.5 font-condensed font-black text-[15px] tracking-widest uppercase text-[#0e0e10] hover:bg-[#0e0e10] hover:text-white transition-colors duration-200"
              style={{ border: "2px solid #0e0e10" }}
            >
              ← All Players
            </button>
          )}
        </div>

        {loading ? (
          <div
            className="flex items-center justify-center py-20 gap-3"
            style={{ color: "#4a4a4f" }}
          >
            <span
              className="w-6 h-6 rounded-full animate-spin block"
              style={{ border: "2px solid #d6d6d1", borderTopColor: "#FF6A00" }}
            />
            Loading roster...
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20" style={{ color: "#4a4a4f" }}>
            <p className="font-condensed font-black text-[28px] uppercase text-[#0e0e10] mb-2">
              No players in this division yet
            </p>
            <p className="text-[15px]">Check back soon.</p>
          </div>
        ) : (
          <>
            <p className="text-[14px] mb-6" style={{ color: "#4a4a4f" }}>
              {filtered.length} player{filtered.length !== 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filtered.map((player) => (
                <PlayerCard key={player.id} player={player} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
