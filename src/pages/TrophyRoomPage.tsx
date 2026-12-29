import { Link } from "react-router-dom";
import { Trophy, Medal, Lock, type LucideIcon } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import CountUp from "../components/CountUp";
import { stats } from "../data/siteData";

/* ──────────────────────────────────────────────────────────
   TEAM HONOURS — edit this list to add a new trophy.
   Player awards below are pulled automatically from each
   player's `achievements` list in siteData.ts.
   ────────────────────────────────────────────────────────── */
interface Honour {
  title: string;
  division: string;
  date: string;
  text: string;
  icon: LucideIcon;
}

const HONOURS: Honour[] = [
  {
    title: "Zone 4.2 West Africa Champion",
    division: "Chess",
    date: "1 May 2026",
    text: "Two months after the organisation was founded, our Chess Player lifted Solar Flare's first title.",
    icon: Trophy,
  },
  {
    title: "Block B Tournament Champion",
    division: "EA FC 27",
    date: "7 September 2026",
    text: "Solar Flare's EA FC 27 team won the Block B Tournament, defeating every opponent leading to a thrilling final.",
    icon: Trophy,
  },
  {
    title: "FFWS Africa 2026 - 4th Place",
    division: "Free Fire",
    date: "23 May 2026",
    text: "Solar Flare's Free Fire team finished 4th in the FFWS Africa 2026 tournament.",
    icon: Medal,
  },
  {
    title: "FFWS Africa Fall Split 2026 - 6th Place",
    division: "Free Fire",
    date: "5 September 2026",
    text: "Solar Flare's Free Fire team finished 6th in the FFWS Africa Fall Split 2026 tournament.",
    icon: Medal,
  },
  {
    title: "FF Detty Royale Showdown 2026 - 2nd Place",
    division: "Free Fire",
    date: "17 December 2026",
    text: "Solar Flare's Free Fire team finished 2nd in the FF Detty Royale Showdown 2026 tournament.",
    icon: Medal,
  },
];

const statValue = (label: string) =>
  stats.find((s) => s.label === label)?.value ?? "—";

export default function TrophyRoomPage() {
  const tiles = [
    { value: statValue("Championship Titles"), label: "Championship Titles" },
    { value: statValue("Prize Earnings"), label: "Prize Earnings" },
  ];

  return (
    <div style={{ backgroundColor: "#0e0e10" }}>
      <SEO
        url="/trophy-room"
        title="Trophy Room"
        description="Every title, final and award Solar Flare Esports has earned."
      />

      <PageHero
        eyebrow="Hall of Fame"
        title="Trophy Room"
        subtitle="Every title, final and award Solar Flare has earned, in one place."
      />

      {/* Totals */}
      <section>
        <div className="max-w-275 mx-auto px-6 md:px-12 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tiles.map((t) => (
              <div
                key={t.label}
                className="p-6 md:p-8 flex flex-col gap-2"
                style={{ backgroundColor: "#FF6A00" }}
              >
                <span
                  className="font-condensed font-black leading-none"
                  style={{
                    fontSize: "clamp(40px, 7vw, 72px)",
                    color: "#0e0e10",
                  }}
                >
                  <CountUp value={t.value} />
                </span>
                <span
                  className="font-condensed font-black text-[14px] tracking-[0.14em] uppercase"
                  style={{ color: "#0e0e10" }}
                >
                  {t.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team honours (light) */}
      <section
        style={{
          backgroundColor: "#f4f4f2",
          borderTop: "4px solid #FF6A00",
          borderBottom: "4px solid #0e0e10",
        }}
      >
        <div className="max-w-275 mx-auto px-6 md:px-12 py-20">
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#C24E00" }}
          >
            The Cabinet
          </p>
          <h2
            className="font-condensed font-black uppercase leading-none mb-12"
            style={{ fontSize: "clamp(29px, 6vw, 72px)", color: "#0e0e10" }}
          >
            Team Honours
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {HONOURS.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.title}
                  className="p-8 flex flex-col gap-4"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e2de",
                    borderTop: "4px solid #FF6A00",
                  }}
                >
                  <div
                    className="w-16 h-16 flex items-center justify-center"
                    style={{ backgroundColor: "#0e0e10", color: "#FFB800" }}
                  >
                    <Icon size={32} strokeWidth={1.75} />
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span
                      className="text-[11px] font-black tracking-[0.14em] uppercase px-2.5 py-1"
                      style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
                    >
                      {h.division}
                    </span>
                    <span className="text-[13px]" style={{ color: "#5a5a60" }}>
                      {h.date}
                    </span>
                  </div>
                  <h3
                    className="font-condensed font-black text-[28px] uppercase leading-tight"
                    style={{ color: "#0e0e10" }}
                  >
                    {h.title}
                  </h3>
                  <p
                    className="text-[14px] leading-relaxed"
                    style={{ color: "#4a4a4f" }}
                  >
                    {h.text}
                  </p>
                </div>
              );
            })}

            {/* Empty slot */}
            <div
              className="p-8 flex flex-col gap-4 justify-center items-start"
              style={{
                backgroundColor: "#ffffff",
                border: "2px solid #d6d6d1",
                borderTop: "4px solid #0e0e10",
              }}
            >
              <div
                className="w-16 h-16 flex items-center justify-center"
                style={{ backgroundColor: "#e2e2de", color: "#5a5a60" }}
              >
                <Lock size={30} strokeWidth={1.75} />
              </div>
              <h3
                className="font-condensed font-black text-[28px] uppercase leading-tight"
                style={{ color: "#0e0e10" }}
              >
                Next Trophy
              </h3>
              <p
                className="text-[14px] leading-relaxed"
                style={{ color: "#4a4a4f" }}
              >
                There is room in the cabinet. The next title is being fought for
                right now.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA (dark) */}
      <section>
        <div className="max-w-275 mx-auto px-6 md:px-12 py-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <h2
            className="font-condensed font-black uppercase leading-[0.95] text-white"
            style={{ fontSize: "clamp(28px, 5vw, 56px)" }}
          >
            The cabinet is
            <br />
            only getting started
          </h2>
          <div className="flex gap-3 flex-wrap">
            <Link
              to="/teams"
              className="px-8 py-4 font-condensed font-black text-[17px] tracking-widest uppercase hover:bg-white transition-colors duration-200"
              style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
            >
              Meet the Teams
            </Link>
            <Link
              to="/news"
              className="px-8 py-4 font-condensed font-black text-[17px] tracking-widest uppercase text-white hover:bg-white hover:text-black transition-colors duration-200"
              style={{ border: "2px solid #FFFFFF" }}
            >
              Latest News
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
