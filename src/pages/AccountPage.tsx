import { useState, useEffect, useCallback } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Shirt, Users, Star, X, Check, Gift } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { api } from '../lib/api'
import { getWelcomePerk, PERK_PERCENT, PERK_DAYS } from '../lib/welcomePerk'
import { isFoundingFan, getSavedJersey, saveJersey } from '../lib/memberBenefits'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'

interface Profile {
  name:       string
  bio:        string
  avatar_url: string
}

interface Player {
  id:       string
  alias:    string
  role:     string
  division: string
  image:    string
}

interface FavouriteEntry {
  player_id:  string
  created_at: string
}

const tabs = ['Profile', 'Favourites', 'Settings'] as const
type Tab = typeof tabs[number]

// ── Avatar component ────────────────────────────────────
function Avatar({ url, name, size = 'lg' }: { url: string; name: string; size?: 'sm' | 'lg' }) {
  const [imgFailed, setImgFailed] = useState(false)
  const dim = size === 'lg' ? 'w-32 h-32 text-5xl' : 'w-10 h-10 text-base'
  const letter = (name || 'U').charAt(0).toUpperCase()

  if (url && !imgFailed) {
    return (
      <img
        key={url}
        src={url}
        alt={name}
        className={`${dim} object-cover shrink-0`}
        onError={() => setImgFailed(true)}
      />
    )
  }

  return (
    <div
      className={`${dim} flex items-center justify-center font-condensed font-black shrink-0`}
      style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
    >
      {letter}
    </div>
  )
}

const card = { backgroundColor: '#1a1a1d', borderTop: '4px solid #FF6A00' } as const
const row  = { backgroundColor: '#222226' } as const

function CardTitle({ children }: { children: string }) {
  return (
    <p className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-6" style={{ color: '#FF6A00' }}>
      {children}
    </p>
  )
}

// ── Main page ───────────────────────────────────────────
export default function AccountPage() {
  const { user, session, signOut, loading } = useAuth()
  const navigate = useNavigate()
  const perk = getWelcomePerk(user)
  const founding = isFoundingFan(user)
  const savedJersey = getSavedJersey(user)

  const [activeTab,   setActiveTab]   = useState<Tab>('Profile')
  const [profile,     setProfile]     = useState<Profile>({ name: '', bio: '', avatar_url: '' })
  const [favourites,  setFavourites]  = useState<Player[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [saving,      setSaving]      = useState(false)
  const [saveMsg,     setSaveMsg]     = useState('')

  useEffect(() => {
    if (!loading && !user) navigate('/login')
  }, [user, loading, navigate])

  const fetchData = useCallback(async () => {
    if (!session?.access_token) return
    setLoadingData(true)
    try {
      const [profileRes, favRes] = await Promise.all([
        api.get<{ data: Profile | null }>('/api/profile', { Authorization: `Bearer ${session.access_token}` }),
        api.get<{ data: FavouriteEntry[] }>('/api/profile/favourites', { Authorization: `Bearer ${session.access_token}` }),
      ])

      if (profileRes.data) {
        setProfile({
          name:       profileRes.data.name      ?? user?.user_metadata?.name ?? '',
          bio:        profileRes.data.bio        ?? '',
          avatar_url: profileRes.data.avatar_url ?? '',
        })
      } else {
        setProfile({ name: user?.user_metadata?.name ?? '', bio: '', avatar_url: '' })
      }

      if (favRes.data?.length) {
        const playerDetails = await Promise.all(
          favRes.data.map((f) =>
            api.get<{ data: Player }>(`/api/players/${f.player_id}`)
              .then((r) => r.data)
              .catch(() => null)
          )
        )
        setFavourites(playerDetails.filter(Boolean) as Player[])
      } else {
        setFavourites([])
      }
    } catch {
      console.error('Failed to fetch account data')
    } finally {
      setLoadingData(false)
    }
  }, [session, user])

  useEffect(() => { fetchData() }, [fetchData])

  const handleSaveProfile = async () => {
    if (!session?.access_token) return
    setSaving(true)
    setSaveMsg('')
    try {
      await api.put('/api/profile', profile, { Authorization: `Bearer ${session.access_token}` })
      setSaveMsg('Profile saved')
      setTimeout(() => setSaveMsg(''), 3000)
    } catch {
      setSaveMsg('Failed to save')
    } finally {
      setSaving(false)
    }
  }

  const handleRemoveFavourite = async (playerId: string) => {
    if (!session?.access_token) return
    try {
      await api.delete(`/api/profile/favourites/${playerId}`, { Authorization: `Bearer ${session.access_token}` })
      setFavourites((prev) => prev.filter((p) => p.id !== playerId))
    } catch {
      console.error('Failed to remove favourite')
    }
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0e0e10' }}>
      <span className="w-10 h-10 border-4 border-[#2a2a2e] border-t-[#FF6A00] rounded-full animate-spin block" />
    </div>
  )

  if (!user) return null

  const inputClass = 'w-full text-white text-[14px] px-4 py-3.5 outline-none transition-colors placeholder:text-[#777777] bg-[#222226] border-2 border-[#3a3a3f] focus:border-[#FF6A00]'
  const labelClass = 'block text-[11px] font-black tracking-[0.16em] uppercase mb-2 text-[#aaaaaa]'
  const saveFailed = saveMsg.includes('Failed')

  return (
    <>
      <SEO url="/account" title="My Account" noIndex />

      <PageHero
        eyebrow="My Account"
        title={profile.name || user.user_metadata?.name || 'Fan'}
        subtitle="Manage your Solar Flare account."
      />

      <section style={{ backgroundColor: '#0e0e10' }}>
        <div className="max-w-275 mx-auto px-6 md:px-12 py-12">

          {/* Tabs */}
          <div className="flex gap-2 mb-10 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-6 py-3 font-condensed font-black text-[16px] tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-200"
                style={{
                  backgroundColor: activeTab === tab ? '#FF6A00' : '#1a1a1d',
                  color:           activeTab === tab ? '#0e0e10' : '#aaaaaa',
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {loadingData ? (
            <div className="flex items-center gap-3 py-12" style={{ color: '#aaaaaa' }}>
              <span className="w-5 h-5 border-2 border-[#2a2a2e] border-t-[#FF6A00] rounded-full animate-spin block" />
              Loading...
            </div>
          ) : (
            <>
              {/* ── PROFILE TAB ── */}
              {activeTab === 'Profile' && (
                <div className="flex flex-col gap-6">
                  {perk && (
                    <div
                      className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5"
                      style={{ backgroundColor: '#1a1a1d', borderLeft: '6px solid ' + (perk.status === 'active' ? '#FF6A00' : '#3a3a3f') }}
                    >
                      <div className="flex items-start gap-4">
                        <Gift size={32} color={perk.status === 'active' ? '#FF6A00' : '#3a3a3f'} className="shrink-0" />
                        <div>
                          <p className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-1" style={{ color: '#FF6A00' }}>
                            Welcome Perk
                          </p>
                          <h3 className="font-condensed font-black text-[28px] uppercase text-white leading-tight">
                            {perk.status === 'active' && `${PERK_PERCENT}% off anything in the shop`}
                            {perk.status === 'used' && 'Welcome perk used'}
                            {perk.status === 'expired' && 'Welcome perk expired'}
                          </h3>
                          <p className="text-[14px] mt-1" style={{ color: '#aaaaaa' }}>
                            {perk.status === 'active' && `One use only. Expires ${perk.expiresAt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} (${perk.daysLeft} ${perk.daysLeft === 1 ? 'day' : 'days'} left). Applied automatically at checkout.`}
                            {perk.status === 'used' && 'Thanks for shopping with us.'}
                            {perk.status === 'expired' && `The ${PERK_DAYS}-day window has passed.`}
                          </p>
                          {perk.status === 'active' && (
                            <p className="text-[12px] font-black tracking-[0.14em] uppercase mt-3" style={{ color: '#FFB800' }}>
                              Code: {perk.code}
                            </p>
                          )}
                        </div>
                      </div>
                      {perk.status === 'active' && (
                        <Link
                          to="/shop"
                          className="shrink-0 px-8 py-4 font-condensed font-black text-[16px] tracking-widest uppercase text-center transition-colors hover:bg-white"
                          style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
                        >
                          Shop Now
                        </Link>
                      )}
                    </div>
                  )}
                <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">

                  {/* Left: avatar + quick links */}
                  <div className="flex flex-col items-center gap-5 py-8 px-6" style={card}>
                    <Avatar
                      url={profile.avatar_url}
                      name={profile.name || user.email || 'U'}
                      size="lg"
                    />
                    <div className="text-center">
                      <p className="font-condensed font-black text-[24px] uppercase text-white leading-tight">
                        {profile.name || 'Solar Flare Fan'}
                      </p>
                      <p className="text-[13px] mt-1 break-all" style={{ color: '#aaaaaa' }}>{user.email}</p>
                      {founding && (
                        <span
                          className="inline-flex items-center gap-1.5 mt-3 px-3 py-1.5 text-[11px] font-black tracking-[0.14em] uppercase"
                          style={{ backgroundColor: '#FFB800', color: '#0e0e10', borderRadius: '9999px' }}
                        >
                          <Star size={12} fill="#0e0e10" /> Founding Fan
                        </span>
                      )}
                    </div>

                    <div className="w-full flex flex-col gap-2 pt-5" style={{ borderTop: '2px solid #2a2a2e' }}>
                      {[
                        { label: 'Merch Store', href: '/shop',  Icon: Shirt },
                        { label: 'Teams',       href: '/teams', Icon: Users },
                      ].map((link) => (
                        <Link
                          key={link.label}
                          to={link.href}
                          className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-[#2a2a2e] group"
                          style={row}
                        >
                          <link.Icon size={16} color="#FF6A00" />
                          <span className="text-[12px] font-black tracking-[0.12em] uppercase text-[#aaaaaa] group-hover:text-white transition-colors flex-1">
                            {link.label}
                          </span>
                          <span className="text-[#aaaaaa] group-hover:text-[#FF6A00] text-sm transition-colors">→</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Right: edit form */}
                  <div className="p-8" style={card}>
                    <CardTitle>Edit Profile</CardTitle>

                    <div className="flex flex-col gap-5">
                      <div>
                        <label className={labelClass}>Display Name</label>
                        <input
                          className={inputClass}
                          value={profile.name}
                          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                          placeholder="Your name"
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Avatar URL</label>
                        <input
                          className={inputClass}
                          value={profile.avatar_url}
                          onChange={(e) => setProfile({ ...profile, avatar_url: e.target.value })}
                          placeholder="https://example.com/avatar.jpg"
                        />
                        <p className="text-[12px] mt-2" style={{ color: '#aaaaaa' }}>
                          Paste a direct link to your profile image. The preview on the left updates as you type.
                        </p>
                        {profile.avatar_url && (
                          <div className="mt-3 flex items-center gap-3">
                            <Avatar url={profile.avatar_url} name={profile.name} size="sm" />
                            <span className="text-[12px]" style={{ color: '#aaaaaa' }}>Preview</span>
                          </div>
                        )}
                      </div>

                      <div>
                        <label className={labelClass}>Bio</label>
                        <textarea
                          className={inputClass}
                          rows={4}
                          value={profile.bio}
                          onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                          placeholder="Tell us about yourself..."
                        />
                      </div>

                      <div className="flex items-center gap-4 pt-2">
                        <button
                          onClick={handleSaveProfile}
                          disabled={saving}
                          className="px-9 py-4 text-[13px] font-black tracking-[0.16em] uppercase transition-colors hover:bg-[#FFB800] disabled:opacity-60 flex items-center gap-2"
                          style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
                        >
                          {saving ? (
                            <>
                              <span className="w-4 h-4 border-2 border-[#0e0e10]/30 border-t-[#0e0e10] rounded-full animate-spin" />
                              Saving...
                            </>
                          ) : 'Save Profile'}
                        </button>
                        {saveMsg && (
                          <span
                            className="flex items-center gap-1.5 text-[13px] font-bold"
                            style={{ color: saveFailed ? '#ff8a8a' : '#4ade80' }}
                          >
                            {!saveFailed && <Check size={14} />}
                            {saveMsg}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                </div>
              )}

              {/* ── FAVOURITES TAB ── */}
              {activeTab === 'Favourites' && (
                <div>
                  {favourites.length === 0 ? (
                    <div className="text-center py-16 px-6" style={card}>
                      <Star size={52} color="#FF6A00" className="mx-auto mb-4" />
                      <h3 className="font-condensed font-black text-[28px] uppercase text-white mb-3">
                        No Favourite Players Yet
                      </h3>
                      <p className="text-[14px] mb-8" style={{ color: '#aaaaaa' }}>
                        Open a player profile and press Favourite to add them here.
                      </p>
                      <Link
                        to="/teams"
                        className="inline-block px-9 py-4 text-[13px] font-black tracking-[0.16em] uppercase transition-colors hover:bg-[#FFB800]"
                        style={{ backgroundColor: '#FF6A00', color: '#0e0e10' }}
                      >
                        Browse Teams
                      </Link>
                    </div>
                  ) : (
                    <div>
                      <p className="text-[13px] mb-6" style={{ color: '#aaaaaa' }}>
                        {favourites.length} favourite player{favourites.length !== 1 ? 's' : ''}
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                        {favourites.map((player) => (
                          <div key={player.id} className="relative group" style={{ backgroundColor: '#1a1a1d' }}>
                            <Link to={`/roster/${player.id}`} className="block">
                              <div className="relative overflow-hidden" style={{ aspectRatio: '3/4', backgroundColor: '#222226' }}>
                                {player.image ? (
                                  <img
                                    src={player.image}
                                    alt={player.alias}
                                    className="w-full h-full object-cover object-top"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center">
                                    <span className="font-condensed font-black text-[44px] md:text-[64px]" style={{ color: '#3a3a3f' }}>
                                      {player.alias.charAt(0)}
                                    </span>
                                  </div>
                                )}
                              </div>
                              <div className="px-3 py-3" style={{ borderTop: '3px solid #FF6A00' }}>
                                <p className="font-condensed font-black text-[20px] uppercase text-white leading-none truncate">
                                  {player.alias}
                                </p>
                                <p className="text-[11px] font-black uppercase mt-1" style={{ color: '#FF6A00' }}>
                                  {player.role}
                                </p>
                              </div>
                            </Link>
                            <button
                              onClick={() => handleRemoveFavourite(player.id)}
                              className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center transition-colors hover:bg-[#ff5c5c] opacity-0 group-hover:opacity-100 focus:opacity-100"
                              style={{ backgroundColor: '#0e0e10', color: '#ffffff' }}
                              title="Remove from favourites"
                              aria-label={`Remove ${player.alias} from favourites`}
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ── SETTINGS TAB ── */}
              {activeTab === 'Settings' && (
                <div className="max-w-xl flex flex-col gap-6">
                  <div className="p-8" style={card}>
                    <CardTitle>Account Settings</CardTitle>
                    <div className="flex flex-col gap-2">
                      {[
                        { label: 'Email',        value: user.email ?? '-' },
                        { label: 'Member Since', value: new Date(user.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) },
                        { label: 'Account Type', value: user.user_metadata?.role === 'admin' ? 'Admin' : 'Fan' },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center justify-between gap-4 px-5 py-4" style={row}>
                          <span className="text-[11px] font-black tracking-[0.16em] uppercase text-[#aaaaaa]">{item.label}</span>
                          <span className="text-[13px] text-white font-semibold break-all text-right">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-8" style={card}>
                    <CardTitle>Saved Jersey Details</CardTitle>
                    {savedJersey && (savedJersey.size || savedJersey.name || savedJersey.number) ? (
                      <>
                        <div className="flex flex-col gap-2 mb-5">
                          {[
                            { label: 'Size',   value: savedJersey.size   || '-' },
                            { label: 'Name',   value: savedJersey.name   || '-' },
                            { label: 'Number', value: savedJersey.number || '-' },
                          ].map((item) => (
                            <div key={item.label} className="flex items-center justify-between gap-4 px-5 py-4" style={row}>
                              <span className="text-[11px] font-black tracking-[0.16em] uppercase text-[#aaaaaa]">{item.label}</span>
                              <span className="text-[13px] text-white font-semibold">{item.value}</span>
                            </div>
                          ))}
                        </div>
                        <button
                          onClick={() => saveJersey(null)}
                          className="px-6 py-3 text-[12px] font-black tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#3a3a3f]"
                          style={{ backgroundColor: '#2a2a2e' }}
                        >
                          Clear Saved Details
                        </button>
                      </>
                    ) : (
                      <p className="text-[14px]" style={{ color: '#aaaaaa' }}>
                        Nothing saved yet. Choose a size in the shop and we will remember it for next time.
                      </p>
                    )}
                  </div>

                  <div className="p-8" style={{ backgroundColor: '#1a1a1d', borderTop: '4px solid #ff5c5c' }}>
                    <p className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-6" style={{ color: '#ff8a8a' }}>
                      Sign Out
                    </p>
                    <button
                      onClick={handleSignOut}
                      className="w-full py-4 text-[13px] font-black tracking-[0.16em] uppercase transition-colors hover:bg-[#ff5c5c] hover:text-[#0e0e10]"
                      style={{ border: '2px solid #ff5c5c', color: '#ff8a8a' }}
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}
