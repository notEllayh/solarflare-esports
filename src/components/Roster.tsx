import { useState, useEffect } from "react";
import { countryLabel } from "../lib/country";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import LazyImage from "./LazyImage";

interface Player {
  id: string;
  alias: string;
  real_name: string;
  role: string;
  division: string;
  country: string;
  image: string;
}

function PlayerCard({ player }: { player: Player }) {
  return (
    <Link
      to={`/roster/${player.id}`}
      className="relative block overflow-hidden group transition-colors duration-200 hover:bg-[#222226]"
      style={{ backgroundColor: "#1a1a1d", borderBottom: "4px solid #2a2a2e" }}
    >
      {/* Photo */}
      <div
        className="w-full relative overflow-hidden"
        style={{ aspectRatio: "3/4", backgroundColor: "#2a2a2e" }}
      >
        {player.image ? (
          <LazyImage
            src={player.image}
            alt={player.alias}
            fallback={player.alias.charAt(0)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            style={{ aspectRatio: "3/4" }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span
              className="font-condensed font-black text-[49px] md:text-[72px] select-none"
              style={{ color: "#3a3a3f" }}
            >
              {player.alias.charAt(0)}
            </span>
          </div>
        )}

        {/* Country badge (solid) */}
        <div
          className="absolute top-3 right-3 px-2 py-1 text-[16px] leading-none"
          style={{ backgroundColor: "#0e0e10" }}
        >
          {countryLabel(player.country)}
        </div>

        {/* Arrow on hover */}
        <div
          className="absolute top-3 left-3 w-8 h-8 flex items-center justify-center text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ backgroundColor: "#FF6A00" }}
        >
          →
        </div>
      </div>

      {/* Info bar (solid) */}
      <div className="px-4 pt-4 pb-5">
        <h3 className="font-condensed font-black text-[24px] uppercase leading-none text-white tracking-wide truncate">
          {player.alias}
        </h3>
        <p
          className="text-[12px] font-black tracking-widest uppercase mt-2 truncate"
          style={{ color: "#FF6A00" }}
        >
          {player.role} · {player.division}
        </p>
        <p className="text-[13px] mt-1 truncate" style={{ color: "#aaaaaa" }}>
          {player.real_name}
        </p>
      </div>

      {/* Orange bottom line on hover */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ backgroundColor: "#FF6A00" }}
      />
    </Link>
  );
}

export default function Roster() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const res = await api.get<{ data: Player[] }>("/api/players");
        setPlayers((res.data ?? []).slice(0, 5));
      } catch {
        console.error("Failed to fetch players");
      } finally {
        setLoading(false);
      }
    };
    fetchPlayers();
  }, []);

  if (loading)
    return (
      <section id="roster" className="max-w-275 mx-auto px-6 md:px-12 pb-20">
        <div
          className="flex items-center gap-3 py-12"
          style={{ color: "#aaaaaa" }}
        >
          <span
            className="w-5 h-5 rounded-full animate-spin block"
            style={{ border: "2px solid #2a2a2e", borderTopColor: "#FF6A00" }}
          />
          Loading roster...
        </div>
      </section>
    );

  if (players.length === 0) return null;

  return (
    <section id="roster" className="max-w-275 mx-auto px-6 md:px-12 pb-20">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#FF6A00" }}
          >
            Featured Roster
          </p>
          <h2
            className="font-condensed font-black uppercase leading-[0.92] text-white"
            style={{ fontSize: "clamp(29px, 6vw, 72px)" }}
          >
            The
            <br />
            Flare Squad
          </h2>
        </div>
        <Link
          to="/teams"
          className="hidden md:inline-flex items-center px-7 py-3 font-condensed font-black text-[15px] tracking-widest uppercase text-white whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200"
          style={{ border: "2px solid #FFFFFF" }}
        >
          Full Roster →
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {players.map((p) => (
          <PlayerCard key={p.id} player={p} />
        ))}
      </div>

      <Link
        to="/teams"
        className="md:hidden mt-6 flex items-center justify-center px-7 py-3.5 font-condensed font-black text-[16px] tracking-widest uppercase text-white"
        style={{ border: "2px solid #FFFFFF" }}
      >
        Full Roster →
      </Link>
    </section>
  );
}
