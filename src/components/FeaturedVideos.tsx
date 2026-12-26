import { Link } from "react-router-dom";
import { Play } from "lucide-react";

const VIDEOS = [
  {
    id: 1,
    title: "Exclusive Q&A with Free Fire Team",
    thumb: "https://img.youtube.com/vi/J0wWFfqjb64/maxresdefault.jpg",
    duration: "0:33",
    tag: "Exclusive",
    date: "May 2026",
    url: "https://www.youtube.com/shorts/J0wWFfqjb64",
  },
  {
    id: 2,
    title: "KingNonx vs Mitch - Elite League Week 1 Highlights",
    thumb: "https://img.youtube.com/vi/icuyAHiBBA8/maxresdefault.jpg",
    duration: "0:28",
    tag: "Highlights",
    date: "May 2026",
    url: "https://www.youtube.com/shorts/icuyAHiBBA8",
  },
  {
    id: 3,
    title: "Kida Joins Solar Flare — Official Announcement",
    thumb: "",
    duration: "0:32",
    tag: "New",
    date: "May 2026",
    url: "#",
  },
  {
    id: 4,
    title: "Player Spotlight — Tennyson Chess Masterclass",
    thumb: "",
    duration: "12:10",
    tag: "Members Only",
    date: "Apr 2026",
    url: "#",
  },
  {
    id: 5,
    title: "Bloopers & Team Moments — January Edition",
    thumb: "",
    duration: "6:15",
    tag: "Fun",
    date: "Apr 2026",
    url: "#",
  },
];

const isImage = (thumb: string) =>
  thumb.startsWith("http") || thumb.startsWith("/");

export default function FeaturedVideos() {
  return (
    <section className="max-w-275 mx-auto px-6 md:px-12 py-20">
      {/* Header */}
      <div className="flex items-end justify-between mb-10">
        <div>
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#FF6A00" }}
          >
            Latest Videos
          </p>
          <h2
            className="font-condensed font-black uppercase leading-[0.92] text-white"
            style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
          >
            From the
            <br />
            Gallery
          </h2>
        </div>
        <Link
          to="/gallery"
          className="hidden md:inline-flex items-center px-7 py-3 font-condensed font-black text-[15px] tracking-widest uppercase text-white whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200"
          style={{ border: "2px solid #FFFFFF" }}
        >
          Full Gallery →
        </Link>
      </div>

      {/* Grid — 1 big + 4 small */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Featured large card */}
        <a
          href={VIDEOS[0].url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative overflow-hidden cursor-pointer group block"
          style={{ backgroundColor: "#1a1a1d", borderTop: "4px solid #FF6A00" }}
        >
          <div
            className="aspect-video md:h-64 w-full flex items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: "#2a2a2e" }}
          >
            <img
              src={VIDEOS[0].thumb}
              alt={VIDEOS[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Play button (solid, appears on hover) */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <div
                className="w-16 h-16 flex items-center justify-center"
                style={{ backgroundColor: "#FF6A00" }}
              >
                <span className="text-white text-[28px] ml-1">▶</span>
              </div>
            </div>
            {/* Tag */}
            <div
              className="absolute top-0 left-0 text-[12px] font-black tracking-[0.14em] uppercase px-3 py-1.5"
              style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
            >
              {VIDEOS[0].tag}
            </div>
            {/* Duration */}
            <div
              className="absolute bottom-0 right-0 text-[12px] font-bold text-white px-3 py-1.5"
              style={{ backgroundColor: "#0e0e10" }}
            >
              {VIDEOS[0].duration}
            </div>
          </div>
          <div className="p-6">
            <p
              className="text-[12px] font-bold uppercase mb-2"
              style={{ color: "#aaaaaa" }}
            >
              {VIDEOS[0].date}
            </p>
            <h3 className="font-condensed font-black text-[26px] uppercase text-white leading-tight group-hover:text-[#FFB800] transition-colors">
              {VIDEOS[0].title}
            </h3>
          </div>
        </a>

        {/* 4 small cards */}
        <div className="grid grid-cols-1 gap-3">
          {VIDEOS.slice(1).map((video) => (
            <a
              key={video.id}
              href={video.url}
              target={video.url !== "#" ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-3 cursor-pointer group transition-colors duration-200 hover:bg-[#222226]"
              style={{
                backgroundColor: "#1a1a1d",
                borderLeft: "4px solid #2a2a2e",
              }}
            >
              {/* Thumbnail */}
              <div
                className="w-28 h-20 flex items-center justify-center text-[32px] relative shrink-0 overflow-hidden"
                style={{ backgroundColor: "#2a2a2e" }}
              >
                {isImage(video.thumb) ? (
                  <img
                    src={video.thumb}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <Play size={28} color="#3a3a3f" className="group-hover:scale-110 transition-transform duration-300" />
                )}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span
                    className="w-8 h-8 flex items-center justify-center text-white text-[14px]"
                    style={{ backgroundColor: "#FF6A00" }}
                  >
                    ▶
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className="text-[11px] font-black tracking-[0.12em] uppercase px-2 py-0.5"
                    style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
                  >
                    {video.tag}
                  </span>
                  <span className="text-[12px]" style={{ color: "#aaaaaa" }}>
                    {video.duration}
                  </span>
                </div>
                <p className="text-[14px] font-bold text-white truncate group-hover:text-[#FFB800] transition-colors leading-tight">
                  {video.title}
                </p>
                <p className="text-[12px] mt-0.5" style={{ color: "#aaaaaa" }}>
                  {video.date}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Mobile — view all */}
      <Link
        to="/gallery"
        className="md:hidden mt-6 flex items-center justify-center px-7 py-3.5 font-condensed font-black text-[16px] tracking-widest uppercase text-white"
        style={{ border: "2px solid #FFFFFF" }}
      >
        Full Gallery →
      </Link>
    </section>
  );
}
