import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, Play, Star, Tag } from "lucide-react";
import { creators, type Creator } from "../data/siteData";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import CountUp from "../components/CountUp";
import { compact, totalFollowers } from "../lib/creatorStats";
import VideoPlayerModal, {
  thumbFor,
  type VideoItem,
} from "../components/VideoPlayerModal";

// Pin a creator in the spotlight by id (e.g. "creator-2"). Leave empty to
// spotlight whoever has the biggest combined following.
const FEATURED_ID = "creator-2"; // Kida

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

const cardStyle = {
  backgroundColor: "#ffffff",
  border: "1px solid #e2e2de",
  borderBottom: "4px solid #FF6A00",
  borderRadius: "16px",
  overflow: "hidden",
} as const;

function CreatorCard({ creator }: { creator: Creator }) {
  return (
    <Link
      to={`/creators/${creator.id}`}
      className="group flex flex-col"
      style={cardStyle}
    >
      {/* Banner */}
      <div
        className="relative h-32 overflow-hidden"
        style={{ backgroundColor: "#FF6A00" }}
      >
        {creator.banner && (
          <img
            src={creator.banner}
            alt=""
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
      </div>

      {/* Photo */}
      <div className="px-6 -mt-10 relative z-10">
        <div
          className="w-20 h-20 overflow-hidden flex items-center justify-center"
          style={{
            borderRadius: "9999px",
            border: "4px solid #ffffff",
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
              className="font-condensed font-black text-[30px]"
              style={{ color: "#0e0e10" }}
            >
              {creator.name.charAt(0)}
            </span>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="px-6 pt-4 pb-6 flex flex-col flex-1">
        <h3
          className="font-condensed font-black text-[28px] uppercase leading-tight"
          style={{ color: "#0e0e10" }}
        >
          {creator.name}
        </h3>
        <p
          className="text-[13px] font-black tracking-widest uppercase mb-3"
          style={{ color: "#C24E00" }}
        >
          {creator.handle}
        </p>
        <p
          className="text-[14px] leading-relaxed mb-4 line-clamp-2"
          style={{ color: "#4a4a4f" }}
        >
          {creator.bio}
        </p>

        <span
          className="self-start text-[11px] font-black tracking-[0.12em] uppercase px-3 py-1.5 mb-4"
          style={{
            backgroundColor: "#0e0e10",
            color: "#ffffff",
            borderRadius: "6px",
          }}
        >
          {creator.niche}
        </span>

        <div className="flex gap-2 flex-wrap mb-5">
          {creator.socials.map((s) => (
            <span
              key={s.platform}
              className="text-[11px] font-black tracking-[0.1em] uppercase px-2.5 py-1"
              style={{
                border: "1px solid #c9c9c4",
                color: "#4a4a4f",
                borderRadius: "6px",
              }}
            >
              {s.platform}
            </span>
          ))}
        </div>

        <span
          className="mt-auto flex items-center gap-1 font-condensed font-black text-[15px] tracking-[0.12em] uppercase"
          style={{ color: "#C24E00" }}
        >
          View Profile
          <ArrowUpRight size={18} strokeWidth={2.5} />
        </span>
      </div>
    </Link>
  );
}

export default function CreatorsPage() {
  const [platform, setPlatform] = useState("All");
  const [sort, setSort] = useState<"default" | "followers" | "name">("default");
  const [playing, setPlaying] = useState<VideoItem | null>(null);

  const platforms = Array.from(
    new Set(creators.flatMap((c) => c.socials.map((s) => s.platform))),
  );
  const reach = creators.reduce((sum, c) => sum + totalFollowers(c), 0);

  const featured =
    creators.find((c) => c.id === FEATURED_ID) ??
    [...creators].sort((a, b) => totalFollowers(b) - totalFollowers(a))[0];

  const showSpotlight = platform === "All" && !!featured;
  const filtered =
    platform === "All"
      ? creators.filter((c) => c.id !== featured?.id)
      : creators.filter((c) => c.socials.some((s) => s.platform === platform));
  const visible =
    sort === "followers"
      ? [...filtered].sort((a, b) => totalFollowers(b) - totalFollowers(a))
      : sort === "name"
        ? [...filtered].sort((a, b) => a.name.localeCompare(b.name))
        : filtered;

  // Latest videos across every creator (only ones with a real link)
  const feed = creators
    .flatMap((c) =>
      c.content
        .filter((v) => v.youtubeId || v.tiktokId || (v.url && v.url !== "#"))
        .map((v) => ({ ...v, creator: c })),
    )
    .slice(0, 6);

  const stats = [
    { value: String(creators.length), label: "Creators" },
    { value: String(platforms.length), label: "Platforms" },
    { value: compact(reach), label: "Combined Followers" },
    { value: "3M+", label: "Combined Monthly Views" },
  ];

  return (
    <div style={{ backgroundColor: "#0e0e10" }}>
      <SEO
        url="/creators"
        title="Solar Flare Creators"
        description="Meet the Solar Flare creator network: content creators, streamers and influencers representing the brand."
      />

      <PageHero
        eyebrow="Creator Network"
        title="Creators"
        subtitle="The faces and voices behind Solar Flare. Creating content, building community and representing the brand."
      />

      {/* Total reach */}
      <section
        style={{
          backgroundColor: "#141416",
          borderBottom: "2px solid #2a2a2e",
        }}
      >
        <div
          className="max-w-275 mx-auto grid grid-cols-2 md:grid-cols-4"
          style={{ backgroundColor: "#2a2a2e", gap: "2px" }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="px-4 md:px-6 py-7 md:py-9 text-center"
              style={{ backgroundColor: "#141416" }}
            >
              <p
                className="font-condensed font-black leading-none"
                style={{ fontSize: "clamp(29px, 6vw, 56px)", color: "#FFB800" }}
              >
                <CountUp value={s.value} />
              </p>
              <p
                className="font-condensed font-black text-[12px] md:text-[14px] tracking-[0.16em] uppercase mt-2"
                style={{ color: "#aaaaaa" }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Creators (light band) */}
      <section
        style={{
          backgroundColor: "#f4f4f2",
          borderBottom: "4px solid #0e0e10",
        }}
      >
        <div className="max-w-275 mx-auto px-6 md:px-12 py-16">
          {/* Spotlight */}
          {showSpotlight && featured && (
            <div
              className="mb-12 grid grid-cols-1 md:grid-cols-[300px_1fr]"
              style={{
                backgroundColor: "#0e0e10",
                borderLeft: "6px solid #FF6A00",
                borderRadius: "16px",
                overflow: "hidden",
              }}
            >
              <div
                className="relative overflow-hidden"
                style={{ backgroundColor: "#222226", minHeight: "280px" }}
              >
                {featured.photo && (
                  <img
                    src={featured.photo}
                    alt={featured.name}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                )}
              </div>
              <div className="p-7 md:p-10 flex flex-col">
                <span
                  className="self-start inline-flex items-center gap-1.5 text-[12px] font-black tracking-[0.14em] uppercase px-3 py-1.5 mb-4"
                  style={{
                    backgroundColor: "#FFB800",
                    color: "#0e0e10",
                    borderRadius: "6px",
                  }}
                >
                  <Star size={13} fill="#0e0e10" /> Creator Spotlight
                </span>
                <h2
                  className="font-condensed font-black uppercase leading-none text-white mb-2"
                  style={{ fontSize: "clamp(33px, 5vw, 56px)" }}
                >
                  {featured.name}
                </h2>
                <p
                  className="font-black text-[14px] tracking-widest uppercase mb-4"
                  style={{ color: "#FFB800" }}
                >
                  {featured.handle} · {featured.niche}
                </p>
                <p
                  className="text-[16px] leading-relaxed max-w-lg mb-6"
                  style={{ color: "#aaaaaa" }}
                >
                  {featured.bio}
                </p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {featured.socials.map((s) => (
                    <span
                      key={s.platform}
                      className="inline-flex items-center gap-2 px-3 py-2 text-[12px] font-black tracking-[0.1em] uppercase"
                      style={{
                        backgroundColor: "#1a1a1d",
                        color: "#ffffff",
                        borderRadius: "8px",
                      }}
                    >
                      <span
                        className="w-2.5 h-2.5"
                        style={{
                          backgroundColor:
                            platformColors[s.platform] === "#0e0e10"
                              ? "#ffffff"
                              : (platformColors[s.platform] ?? "#FF6A00"),
                          borderRadius: "9999px",
                        }}
                      />
                      {s.platform}
                      <span style={{ color: "#FFB800" }}>{s.followers}</span>
                    </span>
                  ))}
                </div>

                <Link
                  to={`/creators/${featured.id}`}
                  className="mt-auto self-start inline-flex items-center gap-2 px-8 py-4 font-condensed font-black text-[16px] tracking-widest uppercase transition-colors duration-200 hover:bg-white"
                  style={{
                    backgroundColor: "#FF6A00",
                    color: "#0e0e10",
                    borderRadius: "10px",
                  }}
                >
                  View Profile <ArrowUpRight size={18} strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          )}

          {/* Filter chips + sort */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap gap-2">
              {["All", ...platforms].map((p) => {
                const on = platform === p;
                return (
                  <button
                    key={p}
                    onClick={() => setPlatform(p)}
                    className="px-5 py-2.5 font-condensed font-black text-[15px] tracking-[0.12em] uppercase cursor-pointer transition-colors duration-200"
                    style={{
                      backgroundColor: on ? "#FF6A00" : "#ffffff",
                      color: "#0e0e10",
                      border: on ? "2px solid #FF6A00" : "2px solid #c9c9c4",
                      borderRadius: "10px",
                    }}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            <label
              className="flex items-center gap-3 font-condensed font-black text-[14px] tracking-[0.14em] uppercase"
              style={{ color: "#4a4a4f" }}
            >
              Sort by
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                className="px-4 py-2.5 font-condensed font-black text-[15px] tracking-[0.1em] uppercase cursor-pointer"
                style={{
                  backgroundColor: "#ffffff",
                  color: "#0e0e10",
                  border: "2px solid #c9c9c4",
                  borderRadius: "10px",
                }}
              >
                <option value="default">Default</option>
                <option value="followers">Most followers</option>
                <option value="name">Name A-Z</option>
              </select>
            </label>
          </div>

          {/* Cards */}
          {visible.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {visible.map((creator) => (
                <CreatorCard key={creator.id} creator={creator} />
              ))}
            </div>
          ) : (
            <p className="text-[16px]" style={{ color: "#4a4a4f" }}>
              No creators on this platform yet.
            </p>
          )}

          {/* Support a creator (coming soon) */}
          <div
            className="mt-8 p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5"
            style={{
              backgroundColor: "#0e0e10",
              borderLeft: "6px solid #FFB800",
              borderRadius: "16px",
            }}
          >
            <span
              className="w-12 h-12 shrink-0 flex items-center justify-center"
              style={{
                backgroundColor: "#FF6A00",
                color: "#0e0e10",
                borderRadius: "10px",
              }}
            >
              <Tag size={24} />
            </span>
            <div className="flex-1">
              <h3 className="font-condensed font-black text-[26px] uppercase leading-tight text-white mb-1">
                Support your favourite creator
              </h3>
              <p
                className="text-[15px] leading-relaxed"
                style={{ color: "#aaaaaa" }}
              >
                Shop with their promo code and back them with every order.
              </p>
            </div>
            <span
              className="self-start md:self-center shrink-0 text-[12px] font-black tracking-[0.14em] uppercase px-4 py-2"
              style={{
                backgroundColor: "#FFB800",
                color: "#0e0e10",
                borderRadius: "6px",
              }}
            >
              Coming Soon
            </span>
          </div>
        </div>
      </section>

      {/* Latest video feed (dark band) */}
      <section>
        <div className="max-w-275 mx-auto px-6 md:px-12 pt-16">
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#FF6A00" }}
          >
            From the Network
          </p>
          <h2
            className="font-condensed font-black uppercase leading-none text-white mb-8"
            style={{ fontSize: "clamp(29px, 6vw, 64px)" }}
          >
            Latest Videos
          </h2>

          {feed.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {feed.map((item) => {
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
                          backgroundColor:
                            platformColors[item.platform] ?? "#FF6A00",
                          color: platformTextColors[item.platform] ?? "#0e0e10",
                        }}
                      >
                        {item.platform}
                      </div>
                    </div>
                    <div className="p-4">
                      <p
                        className="text-[11px] font-black tracking-[0.14em] uppercase mb-1"
                        style={{ color: "#FF6A00" }}
                      >
                        {item.creator.name}
                      </p>
                      <p className="text-[15px] font-bold leading-snug text-white">
                        {item.title}
                      </p>
                      {item.views && (
                        <p
                          className="text-[12px] mt-1"
                          style={{ color: "#aaaaaa" }}
                        >
                          {item.views}
                        </p>
                      )}
                    </div>
                  </>
                );
                const style = {
                  backgroundColor: "#1a1a1d",
                  borderBottom: "4px solid #FF6A00",
                  borderRadius: "16px",
                  overflow: "hidden",
                } as const;
                const key = `${item.creator.id}-${item.id}`;
                return item.youtubeId || item.tiktokId ? (
                  <button
                    key={key}
                    onClick={() => setPlaying(item)}
                    className="group block text-left cursor-pointer"
                    style={style}
                  >
                    {inner}
                  </button>
                ) : (
                  <a
                    key={key}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                    style={style}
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
                backgroundColor: "#1a1a1d",
                borderLeft: "6px solid #FFB800",
                borderRadius: "16px",
              }}
            >
              <p className="font-condensed font-black text-[24px] uppercase text-white mb-2">
                Videos landing soon
              </p>
              <p
                className="text-[15px] leading-relaxed"
                style={{ color: "#aaaaaa" }}
              >
                Fresh content from our creators will show up here. Open a
                creator's profile to follow their channels in the meantime.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Join CTA (dark band) */}
      <section>
        <div className="max-w-275 mx-auto px-6 md:px-12 py-16">
          <div
            className="p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8"
            style={{
              backgroundColor: "#1a1a1d",
              borderLeft: "6px solid #FF6A00",
              borderRadius: "16px",
            }}
          >
            <div>
              <p
                className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
                style={{ color: "#FF6A00" }}
              >
                Join the Network
              </p>
              <h3
                className="font-condensed font-black uppercase leading-none text-white mb-4"
                style={{ fontSize: "clamp(29px, 5vw, 48px)" }}
              >
                Become a Solar Flare Creator
              </h3>
              <p
                className="text-[16px] max-w-md leading-relaxed"
                style={{ color: "#aaaaaa" }}
              >
                Are you a content creator passionate about esports or just
                creating? We are looking for talented people to join our creator
                network.
              </p>
            </div>
            <Link
              to="/contact"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-8 py-4 font-condensed font-black text-[16px] tracking-widest uppercase transition-colors duration-200 hover:bg-white"
              style={{
                backgroundColor: "#FF6A00",
                color: "#0e0e10",
                borderRadius: "10px",
              }}
            >
              <Mail size={18} /> Apply Now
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
