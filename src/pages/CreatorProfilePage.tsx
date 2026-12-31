import { useState } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Mail, Play, Tag } from "lucide-react";
import { creators } from "../data/siteData";
import SEO from "../components/SEO";
import { compact, parseFollowers, totalFollowers } from "../lib/creatorStats";
import VideoPlayerModal, {
  thumbFor,
  type VideoItem,
} from "../components/VideoPlayerModal";

const platformColors: Record<string, string> = {
  TikTok: "#0e0e10",
  YouTube: "#FF0000",
  Instagram: "#E1306C",
  Kick: "#53FC18",
  Twitch: "#9146FF",
};

const platformTextColors: Record<string, string> = {
  TikTok: "#ffffff",
  YouTube: "#ffffff",
  Instagram: "#ffffff",
  Twitch: "#ffffff",
  Kick: "#0e0e10",
};

export default function CreatorProfilePage() {
  const { id } = useParams<{ id: string }>();
  const creator = creators.find((c) => c.id === id);
  const [playing, setPlaying] = useState<VideoItem | null>(null);

  if (!creator) return <Navigate to="/creators" replace />;

  const reach = totalFollowers(creator);
  const maxFollowers = Math.max(
    1,
    ...creator.socials.map((s) => parseFollowers(s.followers)),
  );

  // Only show videos that have a real link (hides placeholder entries)
  const content = creator.content.filter(
    (c) => c.youtubeId || c.tiktokId || (c.url && c.url !== "#"),
  );

  return (
    <div style={{ backgroundColor: "#0e0e10" }}>
      <SEO
        url={`/creators/${creator.id}`}
        title={`${creator.name} | Solar Flare Creator`}
        description={creator.bio}
        image={creator.photo}
      />

      {/* Hero */}
      <div style={{ borderBottom: "4px solid #FF6A00" }}>
        <div
          className="relative h-56 md:h-72 mt-17 overflow-hidden"
          style={{ backgroundColor: "#FF6A00" }}
        >
          {creator.banner && (
            <img
              src={creator.banner}
              alt=""
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <div className="max-w-275 mx-auto px-6 md:px-12 pb-8">
          <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-16 relative z-10">
            <div
              className="w-32 h-32 overflow-hidden shrink-0 flex items-center justify-center"
              style={{
                borderRadius: "9999px",
                border: "5px solid #0e0e10",
                backgroundColor: "#FF6A00",
              }}
            >
              {creator.photo ? (
                <img
                  src={creator.photo}
                  alt={creator.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <span
                  className="font-condensed font-black text-[52px]"
                  style={{ color: "#0e0e10" }}
                >
                  {creator.name.charAt(0)}
                </span>
              )}
            </div>

            <div className="flex-1">
              <span
                className="inline-block text-[12px] font-black tracking-[0.14em] uppercase px-3 py-1.5 mb-3"
                style={{
                  backgroundColor: "#FF6A00",
                  color: "#0e0e10",
                  borderRadius: "6px",
                }}
              >
                {creator.niche}
              </span>
              <h1
                className="font-condensed font-black uppercase leading-none text-white mb-2"
                style={{ fontSize: "clamp(37px, 6vw, 72px)" }}
              >
                {creator.name}
              </h1>
              <p
                className="font-black text-[15px] tracking-widest uppercase"
                style={{ color: "#FFB800" }}
              >
                {creator.handle}
              </p>
            </div>

            <Link
              to="/creators"
              className="self-start md:self-end inline-flex items-center gap-2 px-6 py-3 font-condensed font-black text-[15px] tracking-widest uppercase text-white hover:bg-white hover:text-black transition-colors duration-200"
              style={{ border: "2px solid #ffffff", borderRadius: "10px" }}
            >
              <ArrowLeft size={16} /> All Creators
            </Link>
          </div>
        </div>
      </div>

      {/* Body (light band) */}
      <section style={{ backgroundColor: "#f4f4f2", borderBottom: "4px solid #0e0e10" }}>
        <div className="max-w-275 mx-auto px-6 md:px-12 py-14 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          {/* Left */}
          <div className="flex flex-col gap-10">
            <div
              className="p-7 md:p-8"
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e2e2de",
                borderTop: "4px solid #FF6A00",
                borderRadius: "16px",
              }}
            >
              <p
                className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
                style={{ color: "#C24E00" }}
              >
                About
              </p>
              <h2
                className="font-condensed font-black text-[36px] uppercase leading-none mb-5"
                style={{ color: "#0e0e10" }}
              >
                Bio
              </h2>
              <p
                className="text-[16px] leading-relaxed max-w-2xl"
                style={{ color: "#4a4a4f" }}
              >
                {creator.bio}
              </p>
            </div>

            <div
              className="p-7 md:p-8"
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e2e2de",
                borderTop: "4px solid #FF6A00",
                borderRadius: "16px",
              }}
            >
              <p
                className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
                style={{ color: "#C24E00" }}
              >
                Audience
              </p>
              <div className="flex items-end gap-3 mb-6">
                <span
                  className="font-condensed font-black leading-none"
                  style={{ fontSize: "clamp(44px, 8vw, 72px)", color: "#0e0e10" }}
                >
                  {compact(reach)}
                </span>
                <span
                  className="font-condensed font-black text-[16px] tracking-[0.14em] uppercase pb-2"
                  style={{ color: "#5a5a60" }}
                >
                  Total followers
                </span>
              </div>
              <div className="flex flex-col gap-4">
                {creator.socials.map((s) => {
                  const pct = Math.max(
                    4,
                    Math.round((parseFollowers(s.followers) / maxFollowers) * 100),
                  );
                  return (
                    <div key={s.platform}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className="text-[13px] font-black tracking-widest uppercase"
                          style={{ color: "#0e0e10" }}
                        >
                          {s.platform}
                        </span>
                        <span
                          className="font-condensed font-black text-[18px]"
                          style={{ color: "#C24E00" }}
                        >
                          {s.followers}
                        </span>
                      </div>
                      <div
                        className="h-3"
                        style={{ backgroundColor: "#e2e2de", borderRadius: "9999px" }}
                      >
                        <div
                          className="h-3"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: platformColors[s.platform] ?? "#FF6A00",
                            borderRadius: "9999px",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <p
                className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
                style={{ color: "#C24E00" }}
              >
                Latest
              </p>
              <h2
                className="font-condensed font-black text-[36px] uppercase leading-none mb-6"
                style={{ color: "#0e0e10" }}
              >
                Latest Videos
              </h2>

              {content.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {content.map((item) => {
                    const thumb = thumbFor(item);
                    const inner = (
                      <>
                        <div
                          className="aspect-video relative overflow-hidden flex items-center justify-center"
                          style={{ backgroundColor: "#222226" }}
                        >
                          {thumb && (
                            <img
                              src={thumb}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          )}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div
                              className="w-12 h-12 flex items-center justify-center"
                              style={{
                                backgroundColor: "#FF6A00",
                                color: "#0e0e10",
                                borderRadius: "9999px",
                              }}
                            >
                              <Play size={20} fill="#0e0e10" />
                            </div>
                          </div>
                          <div
                            className="absolute top-0 left-0 text-[11px] font-black tracking-widest uppercase px-2.5 py-1"
                            style={{
                              backgroundColor: platformColors[item.platform] ?? "#FF6A00",
                              color: platformTextColors[item.platform] ?? "#0e0e10",
                            }}
                          >
                            {item.platform}
                          </div>
                        </div>
                        <div className="p-4">
                          <p
                            className="text-[14px] font-bold leading-snug"
                            style={{ color: "#0e0e10" }}
                          >
                            {item.title}
                          </p>
                          {item.views && (
                            <p className="text-[12px] mt-1" style={{ color: "#5a5a60" }}>
                              {item.views}
                            </p>
                          )}
                        </div>
                      </>
                    );
                    const cardStyle = {
                      backgroundColor: "#ffffff",
                      border: "1px solid #e2e2de",
                      borderBottom: "4px solid #FF6A00",
                      borderRadius: "16px",
                      overflow: "hidden",
                    } as const;
                    return item.youtubeId || item.tiktokId ? (
                      <button
                        key={item.id}
                        onClick={() => setPlaying(item)}
                        className="group block text-left cursor-pointer"
                        style={cardStyle}
                      >
                        {inner}
                      </button>
                    ) : (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                        style={cardStyle}
                      >
                        {inner}
                      </a>
                    );
                  })}
                </div>
              ) : (
                <div
                  className="p-7 md:p-8"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e2de",
                    borderLeft: "6px solid #FFB800",
                    borderRadius: "16px",
                  }}
                >
                  <p
                    className="font-condensed font-black text-[24px] uppercase leading-tight mb-2"
                    style={{ color: "#0e0e10" }}
                  >
                    Videos landing soon
                  </p>
                  <p
                    className="text-[15px] leading-relaxed mb-5"
                    style={{ color: "#4a4a4f" }}
                  >
                    Watch {creator.name}'s latest content on their channels.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {creator.socials.map((s) => (
                      <a
                        key={s.platform}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 font-condensed font-black text-[14px] tracking-widest uppercase transition-colors duration-200 hover:opacity-90"
                        style={{
                          backgroundColor: platformColors[s.platform] ?? "#FF6A00",
                          color: platformTextColors[s.platform] ?? "#0e0e10",
                          borderRadius: "10px",
                        }}
                      >
                        Watch on {s.platform}
                        <ArrowUpRight size={16} strokeWidth={2.5} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-4">
            <div>
              <p
                className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
                style={{ color: "#C24E00" }}
              >
                Socials
              </p>
              <h3
                className="font-condensed font-black text-[32px] uppercase leading-none mb-5"
                style={{ color: "#0e0e10" }}
              >
                Follow
              </h3>
              <div className="flex flex-col gap-3">
                {creator.socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-5 py-4 transition-colors duration-200 hover:bg-[#fff4ea]"
                    style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #e2e2de",
                      borderLeft: "4px solid #FF6A00",
                      borderRadius: "12px",
                    }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 shrink-0 flex items-center justify-center text-[13px] font-black"
                        style={{
                          backgroundColor: platformColors[s.platform] ?? "#FF6A00",
                          color: platformTextColors[s.platform] ?? "#0e0e10",
                          borderRadius: "8px",
                        }}
                      >
                        {s.platform.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p
                          className="text-[13px] font-black uppercase tracking-widest"
                          style={{ color: "#0e0e10" }}
                        >
                          {s.platform}
                        </p>
                        <p className="text-[12px] truncate" style={{ color: "#5a5a60" }}>
                          {s.handle}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0 pl-3">
                      <p
                        className="font-condensed font-black text-[20px] leading-none"
                        style={{ color: "#C24E00" }}
                      >
                        {s.followers}
                      </p>
                      <p className="text-[11px]" style={{ color: "#5a5a60" }}>
                        followers
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {creator.links && creator.links.length > 0 && (
              <div className="flex flex-col gap-3">
                {creator.links.map((l) => (
                  <a
                    key={l.href + l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-6 py-4 font-condensed font-black text-[16px] tracking-widest uppercase transition-colors duration-200 hover:bg-[#FF6A00] hover:text-[#0e0e10]"
                    style={{
                      backgroundColor: "#ffffff",
                      color: "#0e0e10",
                      border: "2px solid #0e0e10",
                      borderRadius: "10px",
                    }}
                  >
                    {l.label}
                    <ArrowUpRight size={20} strokeWidth={2.5} />
                  </a>
                ))}
              </div>
            )}

            <div
              className="p-6"
              style={{
                backgroundColor: "#0e0e10",
                borderTop: "4px solid #FFB800",
                borderRadius: "16px",
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className="w-10 h-10 flex items-center justify-center"
                  style={{
                    backgroundColor: "#FF6A00",
                    color: "#0e0e10",
                    borderRadius: "10px",
                  }}
                >
                  <Tag size={20} />
                </span>
                <span
                  className="text-[11px] font-black tracking-[0.14em] uppercase px-3 py-1.5"
                  style={{
                    backgroundColor: "#FFB800",
                    color: "#0e0e10",
                    borderRadius: "6px",
                  }}
                >
                  Coming Soon
                </span>
              </div>
              <h3 className="font-condensed font-black text-[26px] uppercase leading-tight text-white mb-2">
                Support {creator.name}
              </h3>
              <p className="text-[14px] leading-relaxed" style={{ color: "#aaaaaa" }}>
                Soon you will be able to shop with {creator.name}'s promo code
                and back your favourite creator with every order.
              </p>
            </div>

            <a
              href={`mailto:hello@solarflareesports.com?subject=${encodeURIComponent(`Collaboration with ${creator.name}`)}`}
              className="flex items-center justify-between px-6 py-4 font-condensed font-black text-[16px] tracking-widest uppercase text-white transition-colors duration-200 hover:bg-[#FF6A00] hover:text-[#0e0e10]"
              style={{ backgroundColor: "#0e0e10", borderRadius: "10px" }}
            >
              Work with {creator.name}
              <Mail size={20} />
            </a>

            <Link
              to="/flame-society"
              className="flex items-center justify-between px-6 py-4 font-condensed font-black text-[16px] tracking-widest uppercase transition-colors duration-200 hover:bg-[#0e0e10] hover:text-white"
              style={{
                backgroundColor: "#FF6A00",
                color: "#0e0e10",
                borderRadius: "10px",
              }}
            >
              Join Flame Society
              <ArrowUpRight size={20} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>

      {playing && (
        <VideoPlayerModal item={playing} onClose={() => setPlaying(null)} />
      )}
    </div>
  );
}
