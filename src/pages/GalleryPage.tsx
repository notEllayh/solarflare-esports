import SEO from "../components/SEO";
import { useState, type ReactNode } from "react";
import { Camera, Play, Zap } from "lucide-react";
import { mediaItems, mediaCategories, type MediaItem } from "../data/siteData";
import PageHero from "../components/PageHero";

const typeIcons: Record<string, ReactNode> = {
  photo: <Camera size="1em" />,
  video: <Play size="1em" />,
  highlight: <Zap size="1em" />,
};

const typeLabels: Record<string, string> = {
  photo: "Photo",
  video: "Video",
  highlight: "Highlight",
};

// ── Lightbox ──────────────────────────────────────────────
function Lightbox({
  item,
  onClose,
  onPrev,
  onNext,
}: {
  item: MediaItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ backgroundColor: "#060607" }}
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full"
        style={{ backgroundColor: "#1a1a1d", borderTop: "4px solid #FF6A00" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image area */}
        <div
          className="relative w-full"
          style={{ aspectRatio: "16/9", backgroundColor: "#2a2a2e" }}
        >
          {!imgError ? (
            <img
              src={item.thumbnail}
              alt={item.title}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3">
              <span className="text-[64px]">{typeIcons[item.type]}</span>
              <p
                className="text-[14px] text-center px-8"
                style={{ color: "#aaaaaa" }}
              >
                {item.title}
              </p>
            </div>
          )}

          {/* Type badge */}
          <div
            className="absolute top-0 left-0 flex items-center gap-2 px-3 py-1.5 text-[12px] font-black tracking-[0.14em] uppercase"
            style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
          >
            <span>{typeIcons[item.type]}</span>
            {typeLabels[item.type]}
          </div>

          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 w-10 h-10 text-white flex items-center justify-center text-2xl hover:bg-[#FF6A00] transition-colors duration-200"
            style={{ backgroundColor: "#0e0e10" }}
          >
            ×
          </button>

          {/* Prev / Next */}
          <button
            onClick={onPrev}
            aria-label="Previous"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 text-white flex items-center justify-center hover:bg-[#FF6A00] transition-colors duration-200"
            style={{ backgroundColor: "#0e0e10" }}
          >
            ←
          </button>
          <button
            onClick={onNext}
            aria-label="Next"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 text-white flex items-center justify-center hover:bg-[#FF6A00] transition-colors duration-200"
            style={{ backgroundColor: "#0e0e10" }}
          >
            →
          </button>
        </div>

        {/* Caption */}
        <div className="px-6 py-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="font-condensed font-black text-[26px] uppercase text-white leading-tight mb-1">
              {item.title}
            </h3>
            <div
              className="flex items-center gap-3 text-[13px] flex-wrap"
              style={{ color: "#aaaaaa" }}
            >
              <span>{item.division}</span>
              <span>·</span>
              <span>{item.date}</span>
              <span>·</span>
              <span className="font-bold" style={{ color: "#FF6A00" }}>
                {item.tag}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Media card ────────────────────────────────────────────
function MediaCard({
  item,
  featured,
  onClick,
}: {
  item: MediaItem;
  featured?: boolean;
  onClick: () => void;
}) {
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative flex flex-col h-full overflow-hidden cursor-pointer group"
      style={{
        backgroundColor: hovered ? "#222226" : "#1a1a1d",
        borderBottom: hovered ? "4px solid #FF6A00" : "4px solid #2a2a2e",
      }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Thumbnail */}
      <div
        className="relative flex-1 overflow-hidden"
        style={{
          backgroundColor: "#2a2a2e",
          minHeight: featured ? "260px" : undefined,
          aspectRatio: featured ? undefined : "4/3",
        }}
      >
        {!imgError ? (
          <img
            src={item.thumbnail}
            alt={item.title}
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
            style={{ transform: hovered ? "scale(1.06)" : "scale(1)" }}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <span className="text-[48px]" style={{ color: "#3a3a3f" }}>
              {typeIcons[item.type]}
            </span>
          </div>
        )}

        {/* Type badge */}
        <div
          className="absolute top-0 left-0 flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-black tracking-[0.12em] uppercase"
          style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
        >
          <span>{typeIcons[item.type]}</span>
          {typeLabels[item.type]}
        </div>

        {/* Division tag */}
        <div
          className="absolute top-0 right-0 px-2.5 py-1 text-[11px] font-black tracking-[0.12em] uppercase text-white"
          style={{ backgroundColor: "#0e0e10" }}
        >
          {item.division}
        </div>

        {/* Play button for videos/highlights */}
        {(item.type === "video" || item.type === "highlight") && (
          <div
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
            style={{ opacity: hovered ? 1 : 0 }}
          >
            <div
              className="w-14 h-14 flex items-center justify-center text-white text-xl"
              style={{ backgroundColor: "#FF6A00" }}
            >
              ▶
            </div>
          </div>
        )}
      </div>

      {/* Caption (solid bar under the image) */}
      <div className="p-4">
        <p
          className={`font-condensed font-black uppercase leading-tight text-white mb-1.5 ${
            featured ? "text-[26px]" : "text-[18px]"
          }`}
        >
          {item.title}
        </p>
        <div
          className="flex items-center gap-2 text-[12px]"
          style={{ color: "#aaaaaa" }}
        >
          <span className="font-bold" style={{ color: "#FF6A00" }}>
            {item.tag}
          </span>
          <span>·</span>
          <span>{item.date}</span>
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────
export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = mediaItems.filter((item) => {
    if (activeCategory === "All") return true;
    if (activeCategory === "Photos") return item.type === "photo";
    if (activeCategory === "Videos") return item.type === "video";
    if (activeCategory === "Highlights") return item.type === "highlight";
    return item.division === activeCategory;
  });

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevItem = () =>
    setLightboxIndex((i) =>
      i !== null ? (i - 1 + filtered.length) % filtered.length : null,
    );
  const nextItem = () =>
    setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null));

  // keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prevItem();
    if (e.key === "ArrowRight") nextItem();
    if (e.key === "Escape") closeLightbox();
  };

  const stats = [
    {
      value: mediaItems.filter((m) => m.type === "photo").length.toString(),
      label: "Photos",
    },
    {
      value: mediaItems.filter((m) => m.type === "video").length.toString(),
      label: "Videos",
    },
    {
      value: mediaItems.filter((m) => m.type === "highlight").length.toString(),
      label: "Highlights",
    },
  ];

  return (
    <div
      onKeyDown={handleKeyDown}
      tabIndex={-1}
      className="outline-none"
      style={{ backgroundColor: "#0e0e10" }}
    >
      <SEO
        url="/gallery"
        title="Gallery"
        description="Photos, highlights and behind-the-scenes media from Solar Flare Esports tournaments and events."
      />

      <PageHero
        eyebrow="Media"
        title="Gallery"
        subtitle="Photos, highlights, and behind-the-scenes moments from across the Solar Flare universe."
      />

      <section className="max-w-275 mx-auto px-6 md:px-12 py-16">
        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-3 mb-10">
          {stats.map((s) => (
            <div
              key={s.label}
              className="px-5 py-5 flex flex-col gap-1"
              style={{ backgroundColor: "#FF6A00" }}
            >
              <span
                className="font-condensed font-black text-[44px] leading-none"
                style={{ color: "#0e0e10" }}
              >
                {s.value}
              </span>
              <span
                className="font-condensed font-black text-[14px] tracking-[0.14em] uppercase"
                style={{ color: "#0e0e10" }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Category filter */}
        <div className="flex gap-2 flex-wrap mb-10">
          {mediaCategories.map((cat) => {
            const on = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="font-condensed font-black text-[15px] tracking-widest uppercase px-5 py-2.5 transition-colors duration-200"
                style={{
                  backgroundColor: on ? "#FF6A00" : "#1a1a1d",
                  color: on ? "#0e0e10" : "#FFFFFF",
                  border: on ? "2px solid #FF6A00" : "2px solid #3a3a3f",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured items — top row */}
        {activeCategory === "All" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
            {mediaItems
              .filter((m) => m.featured)
              .map((item, i) => (
                <div key={item.id} className={i === 0 ? "md:col-span-2" : ""}>
                  <MediaCard
                    item={item}
                    featured
                    onClick={() => openLightbox(mediaItems.indexOf(item))}
                  />
                </div>
              ))}
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {(activeCategory === "All"
            ? filtered.filter((m) => !m.featured)
            : filtered
          ).map((item) => (
            <MediaCard
              key={item.id}
              item={item}
              onClick={() =>
                openLightbox(
                  activeCategory === "All"
                    ? mediaItems.indexOf(item)
                    : filtered.indexOf(item),
                )
              }
            />
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="font-condensed font-black text-[36px] uppercase text-white">
              No media found
            </p>
            <p className="text-[15px] mt-2" style={{ color: "#aaaaaa" }}>
              Try a different category.
            </p>
          </div>
        )}

        {/* Community CTA */}
        <div
          className="mt-16 p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{ backgroundColor: "#1a1a1d", borderTop: "4px solid #FF6A00" }}
        >
          <div>
            <p
              className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-2"
              style={{ color: "#FF6A00" }}
            >
              Community Content
            </p>
            <h3 className="font-condensed font-black text-[34px] uppercase text-white leading-tight">
              Share Your Solar Flare Moments
            </h3>
            <p
              className="text-[15px] mt-2 max-w-md leading-relaxed"
              style={{ color: "#aaaaaa" }}
            >
              Tag us on social with{" "}
              <span className="font-bold" style={{ color: "#FF6A00" }}>
                #slfburnbright
              </span>{" "}
              and your content could be featured in the official gallery.
            </p>
          </div>
          <div className="flex gap-3 shrink-0 flex-wrap">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 font-condensed font-black text-[16px] tracking-widest uppercase text-white hover:brightness-110 transition-all duration-200"
              style={{ backgroundColor: "#FF6A00" }}
            >
              Post on X
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-2.5 font-condensed font-black text-[16px] tracking-widest uppercase text-white hover:bg-white hover:text-black transition-colors duration-200"
              style={{ border: "2px solid #FFFFFF" }}
            >
              Post on Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          item={
            activeCategory === "All"
              ? mediaItems[lightboxIndex]
              : filtered[lightboxIndex]
          }
          onClose={closeLightbox}
          onPrev={prevItem}
          onNext={nextItem}
        />
      )}
    </div>
  );
}
