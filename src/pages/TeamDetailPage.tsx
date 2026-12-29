import SEO from "../components/SEO";
import { countryLabel } from "../lib/country";
import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Shirt, Trophy } from "lucide-react";
import { teamDetails, players } from "../data/siteData";

function SectionHead({
  eyebrow,
  title,
  light,
}: {
  eyebrow: string;
  title: string;
  light?: boolean;
}) {
  return (
    <div className="mb-10">
      <p
        className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
        style={{ color: light ? "#C24E00" : "#FF6A00" }}
      >
        {eyebrow}
      </p>
      <h2
        className="font-condensed font-black uppercase leading-none"
        style={{
          fontSize: "clamp(29px, 6vw, 64px)",
          color: light ? "#0e0e10" : "#FFFFFF",
        }}
      >
        {title}
      </h2>
    </div>
  );
}

export default function TeamDetailPage() {
  const { id } = useParams<{ id: string }>();
  const team = teamDetails.find((t) => t.id === id);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  if (!team) return <Navigate to="/teams" replace />;

  const teamPlayers = players.filter((p) => team.roster.includes(p.id));
  const setImgError = (key: string) =>
    setImgErrors((prev) => ({ ...prev, [key]: true }));

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0e0e10" }}>
      <SEO
        url={`/teams/${team.id}`}
        title={team.game}
        description={team.description}
        type="website"
      />

      {/* ── HERO ── */}
      <div
        className="relative overflow-hidden pt-17"
        style={{ backgroundColor: "#0e0e10", borderBottom: "4px solid #FF6A00" }}
      >
        <div
          className="absolute top-0 bottom-0 right-0 hidden md:block"
          style={{
            width: "30%",
            backgroundColor: "#1a1a1d",
            clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0 100%)",
          }}
        />

        <div className="relative z-10 max-w-275 mx-auto px-6 md:px-12 pt-12 pb-16">
          <div
            className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] mb-10"
            style={{ color: "#aaaaaa" }}
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span style={{ color: "#3a3a3f" }}>/</span>
            <Link to="/teams" className="hover:text-white transition-colors">
              Esports
            </Link>
            <span style={{ color: "#3a3a3f" }}>/</span>
            <span className="text-white">{team.game}</span>
          </div>

          <div className="max-w-2xl">
            <span
              className="inline-block font-condensed font-black text-[14px] tracking-[0.2em] uppercase px-3 py-1.5 mb-5"
              style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
            >
              {team.category}
            </span>
            <h1
              className="font-condensed font-black uppercase leading-[0.92] text-white mb-5"
              style={{ fontSize: "clamp(40px, 9vw, 104px)" }}
            >
              {team.game}
            </h1>
            <p
              className="text-[16px] leading-relaxed max-w-lg"
              style={{ color: "#aaaaaa" }}
            >
              {team.description}
            </p>
          </div>
        </div>
      </div>

      {/* ── PLAYERS (light) ── */}
      {teamPlayers.length > 0 && (
        <section style={{ backgroundColor: "#f4f4f2", borderBottom: "4px solid #0e0e10" }}>
          <div className="max-w-275 mx-auto px-6 md:px-12 py-20">
            <SectionHead eyebrow="Active Roster" title="Players" light />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {teamPlayers.map((player) => (
                <Link
                  key={player.id}
                  to={`/roster/${player.id}`}
                  className="relative block group"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e2de",
                    borderBottom: "4px solid #FF6A00",
                  }}
                >
                  <div
                    className="w-full relative overflow-hidden"
                    style={{ aspectRatio: "3/4", backgroundColor: "#222226" }}
                  >
                    {!imgErrors[player.id] ? (
                      <img
                        src={player.image}
                        alt={player.alias}
                        onError={() => setImgError(player.id)}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span
                          className="font-condensed font-black text-[56px] select-none"
                          style={{ color: "#3a3a3f" }}
                        >
                          {player.alias.charAt(0)}
                        </span>
                      </div>
                    )}
                    {player.country && (
                      <div
                        className="absolute top-0 right-0 px-2 py-1 font-condensed font-black text-[12px] tracking-[0.1em] leading-none"
                        style={{ backgroundColor: "#0e0e10", color: "#ffffff" }}
                      >
                        {countryLabel(player.country)}
                      </div>
                    )}
                  </div>
                  <div className="px-3 pt-3 pb-4">
                    <h3
                      className="font-condensed font-black text-[24px] uppercase leading-none mb-1"
                      style={{ color: "#0e0e10" }}
                    >
                      {player.alias}
                    </h3>
                    <p
                      className="text-[11px] font-black tracking-[0.14em] uppercase mb-0.5"
                      style={{ color: "#C24E00" }}
                    >
                      {player.role}
                    </p>
                    <p className="text-[12px]" style={{ color: "#4a4a4f" }}>
                      {player.realName}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── COACHES & STAFF (dark) ── */}
      {team.coaches.length > 0 && (
        <section>
          <div className="max-w-275 mx-auto px-6 md:px-12 py-20">
            <SectionHead eyebrow="Behind the Squad" title="Coaches & Staff" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {team.coaches.map((coach, i) => {
                const key = `coach-${coach.name}-${i}`;
                return (
                  <div
                    key={key}
                    className="relative group"
                    style={{ backgroundColor: "#1a1a1d", borderBottom: "4px solid #FF6A00" }}
                  >
                    <div
                      className="w-full relative overflow-hidden"
                      style={{ aspectRatio: "3/4", backgroundColor: "#222226" }}
                    >
                      {!imgErrors[key] ? (
                        <img
                          src={coach.image}
                          alt={coach.name}
                          onError={() => setImgError(key)}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span
                            className="font-condensed font-black text-[56px] select-none"
                            style={{ color: "#3a3a3f" }}
                          >
                            {coach.name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="px-3 pt-3 pb-4">
                      <h3 className="font-condensed font-black text-[22px] uppercase leading-tight text-white">
                        {coach.name}
                      </h3>
                      <p
                        className="text-[11px] font-black tracking-[0.14em] uppercase mt-1"
                        style={{ color: "#FF6A00" }}
                      >
                        {coach.role}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── ACHIEVEMENTS (light) ── */}
      {team.achievements.length > 0 && (
        <section
          style={{
            backgroundColor: "#f4f4f2",
            borderTop: "4px solid #FF6A00",
            borderBottom: "4px solid #0e0e10",
          }}
        >
          <div className="max-w-275 mx-auto px-6 md:px-12 py-20">
            <SectionHead eyebrow="Honours" title="Achievements" light />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {team.achievements.map((a, i) => (
                <div
                  key={i}
                  className="p-6 flex flex-col gap-4"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e2de",
                    borderTop: "4px solid #FF6A00",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-12 h-12 flex items-center justify-center"
                      style={{ backgroundColor: "#0e0e10", color: "#FFB800" }}
                    >
                      <Trophy size={24} strokeWidth={1.75} />
                    </div>
                    <span
                      className="text-[12px] font-black tracking-widest px-2.5 py-1"
                      style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
                    >
                      {a.year}
                    </span>
                  </div>
                  <h3
                    className="font-condensed font-black text-[24px] uppercase leading-tight"
                    style={{ color: "#0e0e10" }}
                  >
                    {a.title}
                  </h3>
                  <p
                    className="font-condensed font-black text-[18px] tracking-[0.06em] uppercase"
                    style={{ color: "#C24E00" }}
                  >
                    {a.placement}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── SUPPORT YOUR PLAYER (dark) ── */}
      {teamPlayers.length > 0 && (
        <section>
          <div className="max-w-275 mx-auto px-6 md:px-12 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div
              className="grid gap-3"
              style={{
                gridTemplateColumns: `repeat(${Math.min(teamPlayers.length, 3)}, minmax(0, 1fr))`,
              }}
            >
              {teamPlayers.slice(0, 3).map((player) => (
                <div
                  key={player.id}
                  className="overflow-hidden flex items-center justify-center"
                  style={{
                    aspectRatio: "3/4",
                    backgroundColor: "#222226",
                    borderRadius: "16px",
                  }}
                >
                  {!imgErrors[player.id] ? (
                    <img
                      src={player.image}
                      alt={player.alias}
                      onError={() => setImgError(player.id)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <Shirt size={30} color="#3a3a3f" />
                  )}
                </div>
              ))}
            </div>

            <div>
              <h2
                className="font-condensed font-black uppercase leading-none text-white mb-5"
                style={{ fontSize: "clamp(29px, 5vw, 56px)" }}
              >
                Support your favourite player
              </h2>
              <p
                className="text-[17px] leading-relaxed mb-8 max-w-md"
                style={{ color: "#aaaaaa" }}
              >
                Choose your kit and have it printed with your favourite{" "}
                {team.game} player's name or your own nickname.
              </p>
              <Link
                to={`/shop?player=${teamPlayers[0].id}`}
                className="inline-flex items-center font-condensed font-black text-[16px] tracking-widest uppercase px-8 py-4 transition-colors duration-200 hover:bg-[#FF6A00]"
                style={{
                  backgroundColor: "#ffffff",
                  color: "#0e0e10",
                  borderLeft: "6px solid #FF6A00",
                  borderRadius: "10px",
                }}
              >
                My personalised jersey
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
