import { useState, useEffect } from 'react'
import { countryLabel } from '../lib/country'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Heart, ArrowLeft } from 'lucide-react'
import { api } from '../lib/api'
import { useAuth } from '../context/useAuth'
import SEO from '../components/SEO'

interface Stat   { label: string; value: string }
interface Social { platform: string; handle: string; href: string }

interface Player {
  id:           string
  alias:        string
  real_name:    string
  role:         string
  division:     string
  country:      string
  nationality:  string
  age:          number
  image:        string
  bio:          string
  signature:    string
  stats:        Stat[]
  socials:      Social[]
  achievements: string[]
}

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8">
      <span
        className="inline-block font-condensed font-black text-[13px] tracking-[0.2em] uppercase px-3 py-1 mb-3"
        style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
      >
        {eyebrow}
      </span>
      <h2 className="font-condensed font-black text-[30px] md:text-[44px] uppercase text-white leading-none">{title}</h2>
    </div>
  )
}

export default function PlayerProfilePage() {
  const { id }                    = useParams<{ id: string }>()
  const navigate                  = useNavigate()
  const { user, session }         = useAuth()

  const [player,     setPlayer]     = useState<Player | null>(null)
  const [teammates,  setTeammates]  = useState<Player[]>([])
  const [loading,    setLoading]    = useState(true)
  const [imgError,   setImgError]   = useState(false)
  const [isFav,      setIsFav]      = useState(false)
  const [favLoading, setFavLoading] = useState(false)

  useEffect(() => {
    const fetchPlayer = async () => {
      try {
        const res = await api.get<{ data: Player }>(`/api/players/${id}`)
        setPlayer(res.data)

        const all = await api.get<{ data: Player[] }>('/api/players')
        setTeammates(
          (all.data ?? []).filter(
            (p) => p.division === res.data.division && p.id !== res.data.id
          )
        )
      } catch {
        navigate('/teams', { replace: true })
      } finally {
        setLoading(false)
      }
    }
    if (id) fetchPlayer()
  }, [id, navigate])

  // Check if already favourited
  useEffect(() => {
    const checkFav = async () => {
      if (!session?.access_token || !player) return
      try {
        const res = await api.get<{ data: { player_id: string }[] }>(
          '/api/profile/favourites',
          { Authorization: `Bearer ${session.access_token}` }
        )
        setIsFav(res.data?.some((f) => f.player_id === player.id) ?? false)
      } catch { /* ignore */ }
    }
    checkFav()
  }, [session, player])

  const toggleFav = async () => {
    if (!session?.access_token || !player) {
      navigate('/login')
      return
    }
    setFavLoading(true)
    try {
      if (isFav) {
        await api.delete(
          `/api/profile/favourites/${player.id}`,
          { Authorization: `Bearer ${session.access_token}` }
        )
        setIsFav(false)
      } else {
        await api.post(
          `/api/profile/favourites/${player.id}`,
          {},
          { Authorization: `Bearer ${session.access_token}` }
        )
        setIsFav(true)
      }
    } catch { /* ignore */ }
    finally { setFavLoading(false) }
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0e0e10' }}>
      <span className="w-10 h-10 border-4 border-[#2a2a2e] border-t-[#FF6A00] rounded-full animate-spin block" />
    </div>
  )

  if (!player) return null

  const stats        = Array.isArray(player.stats)        ? player.stats        : []
  const socials      = Array.isArray(player.socials)      ? player.socials      : []
  const achievements = Array.isArray(player.achievements) ? player.achievements : []

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0e0e10' }}>
      <SEO
        url={`/roster/${player.id}`}
        title={`${player.alias} — ${player.role}`}
        description={player.bio}
        image={player.image}
        type="profile"
      />

      {/* ── HERO ── */}
      <div
        className="relative overflow-hidden pt-17"
        style={{ backgroundColor: '#0e0e10', borderBottom: '4px solid #FF6A00' }}
      >
        {/* Dark diagonal slab (desktop) */}
        <div
          className="absolute top-0 bottom-0 right-0 hidden md:block"
          style={{
            width: '34%',
            backgroundColor: '#1a1a1d',
            clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0 100%)',
          }}
        />

        <div className="relative z-10 max-w-275 mx-auto px-6 md:px-12 pt-12 pb-0">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] mb-10" style={{ color: '#aaaaaa' }}>
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span style={{ color: '#3a3a3f' }}>/</span>
            <Link to="/teams" className="hover:text-white transition-colors">Teams</Link>
            <span style={{ color: '#3a3a3f' }}>/</span>
            <span className="text-white">{player.alias}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 items-end">

            {/* Player image */}
            <div
              className="relative overflow-hidden shrink-0 self-end"
              style={{ width: '260px', aspectRatio: '3/4', backgroundColor: '#222226', borderBottom: '6px solid #FF6A00' }}
            >
              {player.image && !imgError ? (
                <img
                  src={player.image}
                  alt={player.alias}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="font-condensed font-black text-[65px] md:text-[96px] select-none" style={{ color: '#3a3a3f' }}>
                    {player.alias.charAt(0)}
                  </span>
                </div>
              )}
              {player.country && (
                <div
                  className="absolute top-0 right-0 px-3 py-1.5 font-condensed font-black text-[16px] tracking-[0.1em]"
                  style={{ backgroundColor: '#0e0e10', color: '#ffffff' }}
                >
                  {countryLabel(player.country)}
                </div>
              )}
            </div>

            {/* Player info */}
            <div className="pb-10">
              {/* Role + division */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span
                  className="font-condensed font-black text-[14px] tracking-[0.18em] uppercase px-3 py-1.5"
                  style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
                >
                  {player.role}
                </span>
                <span
                  className="font-condensed font-black text-[14px] tracking-[0.18em] uppercase px-3 py-1.5"
                  style={{ backgroundColor: '#2a2a2e', color: '#ffffff' }}
                >
                  {player.division}
                </span>
              </div>

              <h1
                className="font-condensed font-black uppercase leading-[0.9] text-white mb-2"
                style={{ fontSize: 'clamp(40px, 10vw, 120px)' }}
              >
                {player.alias}
              </h1>

              <p className="text-[18px] mb-6" style={{ color: '#aaaaaa' }}>
                {player.real_name}
              </p>

              {/* Quick details */}
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  { label: 'Nationality', value: player.nationality },
                  { label: 'Age',         value: player.age ? `${player.age} yrs` : '-' },
                  { label: 'Division',    value: player.division },
                ].map((d) => (
                  <div
                    key={d.label}
                    className="px-5 py-3 flex flex-col gap-0.5"
                    style={{ backgroundColor: '#1a1a1d', borderLeft: '4px solid #FF6A00' }}
                  >
                    <span className="text-[10px] font-black tracking-[0.16em] uppercase" style={{ color: '#aaaaaa' }}>
                      {d.label}
                    </span>
                    <span className="font-condensed font-black text-[18px] uppercase text-white">
                      {d.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Signature quote */}
              {player.signature && (
                <div className="pl-4 mb-8" style={{ borderLeft: '4px solid #FFB800' }}>
                  <p className="font-condensed font-black text-[22px] uppercase" style={{ color: '#FFB800' }}>
                    "{player.signature}"
                  </p>
                </div>
              )}

              {/* Social links */}
              {socials.length > 0 && (
                <div className="flex gap-2 flex-wrap mb-5">
                  {socials.map((s) => (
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

              {/* Favourite button */}
              <button
                onClick={toggleFav}
                disabled={favLoading}
                className="inline-flex items-center gap-2 px-6 py-3 text-[13px] font-black tracking-[0.14em] uppercase transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                style={
                  isFav
                    ? { backgroundColor: '#FF6A00', color: '#0e0e10', border: '2px solid #FF6A00' }
                    : { backgroundColor: 'transparent', color: '#ffffff', border: '2px solid #3a3a3f' }
                }
              >
                {favLoading ? (
                  <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                ) : isFav ? (
                  <><Heart size={15} fill="currentColor" /> Favourited</>
                ) : (
                  <><Heart size={15} /> {user ? 'Add to Favourites' : 'Favourite'}</>
                )}
              </button>

              {!user && (
                <p className="text-[12px] mt-3" style={{ color: '#aaaaaa' }}>
                  <Link to="/login" className="font-bold hover:underline" style={{ color: '#FF6A00' }}>Sign in</Link> to save favourites
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="max-w-275 mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-14">

          {/* LEFT */}
          <div className="flex flex-col gap-14">

            {player.bio && (
              <div>
                <SectionHead eyebrow="About" title="Bio" />
                <p className="text-[16px] leading-relaxed max-w-2xl" style={{ color: '#aaaaaa' }}>{player.bio}</p>
              </div>
            )}

            {stats.length > 0 && (
              <div>
                <SectionHead eyebrow="Performance" title="Stats" />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="px-6 py-6 flex flex-col gap-2"
                      style={{ backgroundColor: '#1a1a1d', borderTop: '4px solid #FF6A00' }}
                    >
                      <span className="font-condensed font-black text-[30px] md:text-[44px] leading-none" style={{ color: '#FF6A00' }}>
                        {stat.value}
                      </span>
                      <span className="text-[11px] font-black tracking-[0.16em] uppercase" style={{ color: '#aaaaaa' }}>
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {achievements.length > 0 && (
              <div>
                <SectionHead eyebrow="Honours" title="Achievements" />
                <div className="flex flex-col gap-2">
                  {achievements.map((a, i) => (
                    <div
                      key={i}
                      className="px-6 py-4 flex items-center gap-4 transition-colors duration-200 hover:bg-[#222226]"
                      style={{ backgroundColor: '#1a1a1d', borderLeft: '5px solid #FF6A00' }}
                    >
                      <p className="font-condensed font-black text-[19px] uppercase text-white">{a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="flex flex-col gap-3">

            {teammates.length > 0 && (
              <div className="mb-3">
                <span
                  className="inline-block font-condensed font-black text-[13px] tracking-[0.2em] uppercase px-3 py-1 mb-3"
                  style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
                >
                  {player.division}
                </span>
                <h3 className="font-condensed font-black text-[30px] uppercase text-white leading-none mb-4">
                  Teammates
                </h3>
                <div className="flex flex-col gap-2">
                  {teammates.map((t) => (
                    <Link
                      key={t.id}
                      to={`/roster/${t.id}`}
                      className="flex items-center gap-4 px-4 py-3.5 transition-colors duration-200 hover:bg-[#222226] group"
                      style={{ backgroundColor: '#1a1a1d' }}
                    >
                      <div
                        className="w-10 h-10 overflow-hidden shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: '#2a2a2e' }}
                      >
                        <span className="font-condensed font-black text-[18px] select-none" style={{ color: '#aaaaaa' }}>
                          {t.alias.charAt(0)}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-condensed font-black text-[17px] uppercase text-white leading-tight">
                          {t.alias}
                        </p>
                        <p className="text-[11px] truncate" style={{ color: '#aaaaaa' }}>{t.role}</p>
                      </div>
                      <span className="text-sm transition-colors group-hover:text-[#FF6A00]" style={{ color: '#aaaaaa' }}>→</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <Link
              to="/shop"
              className="flex items-center justify-between px-6 py-4 text-[13px] font-black tracking-[0.14em] uppercase transition-colors duration-200 hover:bg-[#FFB800]"
              style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
            >
              Player Merch
              <span>→</span>
            </Link>

            <Link
              to="/teams"
              className="flex items-center justify-center gap-2 px-6 py-4 text-[12px] font-black tracking-[0.14em] uppercase text-white transition-colors duration-200 hover:bg-[#2a2a2e]"
              style={{ backgroundColor: '#1a1a1d', border: '2px solid #3a3a3f' }}
            >
              <ArrowLeft size={14} /> All Teams
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
