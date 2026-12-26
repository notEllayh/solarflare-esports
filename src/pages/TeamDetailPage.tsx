import SEO from '../components/SEO'
import { countryLabel } from '../lib/country'
import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { teamDetails, players } from '../data/siteData'

const outcomeStyle = {
  W: { backgroundColor: '#14301d', color: '#4ade80' },
  L: { backgroundColor: '#2a1517', color: '#ff8a8a' },
  D: { backgroundColor: '#2e2810', color: '#facc15' },
} as const

function SectionHead({ eyebrow, title, size = 44 }: { eyebrow: string; title: string; size?: number }) {
  return (
    <div className="mb-8">
      <span
        className="inline-block font-condensed font-black text-[13px] tracking-[0.2em] uppercase px-3 py-1 mb-3"
        style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
      >
        {eyebrow}
      </span>
      <h2 className="font-condensed font-black uppercase text-white leading-none" style={{ fontSize: size }}>
        {title}
      </h2>
    </div>
  )
}

export default function TeamDetailPage() {
  const { id } = useParams<{ id: string }>()
  const team = teamDetails.find((t) => t.id === id)
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({})

  if (!team) return <Navigate to="/teams" replace />

  const teamPlayers = players.filter((p) => team.roster.includes(p.id))
  const setImgError = (key: string) =>
    setImgErrors((prev) => ({ ...prev, [key]: true }))

  const wins   = team.recentResults.filter((r) => r.outcome === 'W').length
  const losses = team.recentResults.filter((r) => r.outcome === 'L').length
  const draws  = team.recentResults.filter((r) => r.outcome === 'D').length
  const winRate = team.recentResults.length > 0
    ? Math.round((wins / team.recentResults.length) * 100)
    : 0

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0e0e10' }}>
      <SEO
        url={`/teams/${team.id}`}
        title={team.game}
        description={team.description}
        type="website"
      />

      {/* ── HERO ── */}
      <div
        className="relative overflow-hidden pt-17"
        style={{ backgroundColor: '#0e0e10', borderBottom: '4px solid #FF6A00' }}
      >
        <div
          className="absolute top-0 bottom-0 right-0 hidden md:block"
          style={{
            width: '30%',
            backgroundColor: '#1a1a1d',
            clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0 100%)',
          }}
        />

        <div className="relative z-10 max-w-275 mx-auto px-6 md:px-12 pt-12 pb-16">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] mb-10" style={{ color: '#aaaaaa' }}>
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span style={{ color: '#3a3a3f' }}>/</span>
            <Link to="/teams" className="hover:text-white transition-colors">Teams</Link>
            <span style={{ color: '#3a3a3f' }}>/</span>
            <span className="text-white">{team.game}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl">
              <span
                className="inline-block font-condensed font-black text-[14px] tracking-[0.2em] uppercase px-3 py-1.5 mb-5"
                style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
              >
                {team.category}
              </span>

              <h1
                className="font-condensed font-black uppercase leading-[0.92] text-white mb-5"
                style={{ fontSize: 'clamp(56px, 9vw, 104px)' }}
              >
                {team.game}
              </h1>
              <p className="text-[16px] leading-relaxed max-w-lg" style={{ color: '#aaaaaa' }}>
                {team.description}
              </p>

              {team.socials.length > 0 && (
                <div className="flex gap-2 mt-7 flex-wrap">
                  {team.socials.map((s) => (
                    <a
                      key={s.platform}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[12px] font-black tracking-[0.1em] uppercase px-4 py-2.5 transition-colors duration-200 hover:bg-[#FF6A00] hover:text-[#0e0e10]"
                      style={{ backgroundColor: '#2a2a2e', color: '#ffffff' }}
                    >
                      {s.platform}
                      <span style={{ opacity: 0.5 }}>·</span>
                      {s.handle}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-3 gap-2 shrink-0">
              {[
                { label: 'League',  value: team.league },
                { label: 'Region',  value: team.region },
                { label: 'Founded', value: team.founded },
              ].map((s) => (
                <div
                  key={s.label}
                  className="px-5 py-4 flex flex-col gap-1 text-center"
                  style={{ backgroundColor: '#1a1a1d', borderTop: '4px solid #FF6A00' }}
                >
                  <span className="text-[10px] font-black tracking-[0.16em] uppercase" style={{ color: '#aaaaaa' }}>
                    {s.label}
                  </span>
                  <span className="font-condensed font-black text-[16px] uppercase text-white">
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="max-w-275 mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-14">

          {/* LEFT */}
          <div className="flex flex-col gap-16">

            {/* Roster */}
            {teamPlayers.length > 0 && (
              <div>
                <SectionHead eyebrow="Active Roster" title="Players" />

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {teamPlayers.map((player) => (
                    <div
                      key={player.id}
                      className="relative overflow-hidden group transition-colors duration-200 hover:bg-[#222226]"
                      style={{ backgroundColor: '#1a1a1d' }}
                    >
                      <div
                        className="w-full relative overflow-hidden"
                        style={{ aspectRatio: '3/4', backgroundColor: '#222226' }}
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
                            <span className="font-condensed font-black text-[56px] select-none" style={{ color: '#3a3a3f' }}>
                              {player.alias.charAt(0)}
                            </span>
                          </div>
                        )}
                        {player.country && (
                          <div
                            className="absolute top-0 right-0 px-2 py-1 font-condensed font-black text-[12px] tracking-[0.1em] leading-none"
                            style={{ backgroundColor: '#0e0e10', color: '#ffffff' }}
                          >
                            {countryLabel(player.country)}
                          </div>
                        )}
                      </div>
                      <div className="px-3 pt-3 pb-4" style={{ borderTop: '3px solid #FF6A00' }}>
                        <h3 className="font-condensed font-black text-[22px] uppercase leading-none text-white mb-1">
                          {player.alias}
                        </h3>
                        <p className="text-[10px] font-black tracking-[0.14em] uppercase mb-0.5" style={{ color: '#FF6A00' }}>
                          {player.role}
                        </p>
                        <p className="text-[12px]" style={{ color: '#aaaaaa' }}>{player.realName}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Coaching staff */}
            <div>
              <SectionHead eyebrow="Coaching Staff" title="Staff" />
              <div className="flex flex-col gap-2">
                {team.coaches.map((coach) => (
                  <div
                    key={coach.name}
                    className="flex items-center gap-5 px-6 py-5 transition-colors duration-200 hover:bg-[#222226]"
                    style={{ backgroundColor: '#1a1a1d', borderLeft: '5px solid #FF6A00' }}
                  >
                    <div
                      className="w-14 h-14 overflow-hidden shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: '#2a2a2e' }}
                    >
                      {!imgErrors[`coach-${coach.name}`] ? (
                        <img
                          src={coach.image}
                          alt={coach.name}
                          onError={() => setImgError(`coach-${coach.name}`)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="font-condensed font-black text-[22px]" style={{ color: '#aaaaaa' }}>
                          {coach.name.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-condensed font-black text-[22px] uppercase text-white leading-tight">
                        {coach.name}
                      </h3>
                      <p className="text-[11px] font-black tracking-[0.14em] uppercase mt-0.5" style={{ color: '#FF6A00' }}>
                        {coach.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent results */}
            <div>
              <SectionHead eyebrow="Recent Form" title="Results" />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {[
                  { label: 'Wins',     value: wins,          color: '#4ade80' },
                  { label: 'Losses',   value: losses,        color: '#ff8a8a' },
                  { label: 'Draws',    value: draws,         color: '#facc15' },
                  { label: 'Win Rate', value: `${winRate}%`, color: '#ffffff' },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="px-5 py-5 flex flex-col gap-1"
                    style={{ backgroundColor: '#1a1a1d', borderTop: '4px solid #FF6A00' }}
                  >
                    <span className="font-condensed font-black text-[40px] leading-none" style={{ color: s.color }}>
                      {s.value}
                    </span>
                    <span className="text-[10px] font-black tracking-[0.16em] uppercase" style={{ color: '#aaaaaa' }}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                {team.recentResults.map((result, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between px-6 py-4 gap-4 transition-colors duration-200 hover:bg-[#222226]"
                    style={{ backgroundColor: '#1a1a1d' }}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className="w-9 h-9 flex items-center justify-center text-[13px] font-black shrink-0"
                        style={outcomeStyle[result.outcome]}
                      >
                        {result.outcome}
                      </span>
                      <div className="min-w-0">
                        <p className="font-condensed font-black text-[18px] uppercase text-white leading-tight truncate">
                          vs {result.opponent}
                        </p>
                        <p className="text-[12px]" style={{ color: '#aaaaaa' }}>{result.tournament}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 shrink-0">
                      <span className="font-condensed font-black text-[24px] text-white">
                        {result.score}
                      </span>
                      <span className="text-[12px] hidden sm:block w-24 text-right" style={{ color: '#aaaaaa' }}>
                        {result.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="flex flex-col gap-6">

            {/* Achievements */}
            <div>
              <SectionHead eyebrow="Honours" title="Achievements" size={38} />
              <div className="flex flex-col gap-2">
                {team.achievements.map((a, i) => (
                  <div
                    key={i}
                    className="p-5 transition-colors duration-200 hover:bg-[#222226]"
                    style={{ backgroundColor: '#1a1a1d', borderLeft: '5px solid #FF6A00' }}
                  >
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <h3 className="font-condensed font-black text-[18px] uppercase text-white leading-tight">
                        {a.title}
                      </h3>
                      <span
                        className="text-[10px] font-black tracking-widest px-2 py-0.5 shrink-0"
                        style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
                      >
                        {a.year}
                      </span>
                    </div>
                    <p className="text-[13px] font-bold" style={{ color: '#FFB800' }}>
                      {a.placement}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Form guide */}
            <div className="p-6" style={{ backgroundColor: '#1a1a1d', borderTop: '4px solid #FF6A00' }}>
              <p className="text-[11px] font-black tracking-[0.16em] uppercase mb-4" style={{ color: '#aaaaaa' }}>
                Form Guide (Last {team.recentResults.length})
              </p>
              <div className="flex gap-2 flex-wrap">
                {team.recentResults.map((r, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 flex items-center justify-center text-[12px] font-black"
                    style={outcomeStyle[r.outcome]}
                    title={`vs ${r.opponent} — ${r.score}`}
                  >
                    {r.outcome}
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-2">
              <Link
                to="/shop"
                className="flex items-center justify-between px-6 py-4 text-[13px] font-black tracking-[0.14em] uppercase transition-colors duration-200 hover:bg-[#FFB800]"
                style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
              >
                Team Merch
                <span>→</span>
              </Link>
              <Link
                to="/teams"
                className="flex items-center justify-center gap-2 px-6 py-4 text-[12px] font-black tracking-[0.14em] uppercase text-white transition-colors duration-200 hover:bg-[#2a2a2e]"
                style={{ backgroundColor: '#1a1a1d', border: '2px solid #3a3a3f' }}
              >
                <ArrowLeft size={14} /> All Divisions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
