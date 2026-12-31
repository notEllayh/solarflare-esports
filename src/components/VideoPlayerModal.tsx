import { useEffect } from "react";
import { X } from "lucide-react";

export const isImage = (v: string) => v.startsWith("/") || v.startsWith("http");

export type VideoItem = {
  id: number;
  title: string;
  thumb: string;
  views: string;
  platform: string;
  url: string;
  youtubeId?: string;
  tiktokId?: string;
  vertical?: boolean;
};

/** Thumbnail from the item, or the automatic YouTube one. */
export const thumbFor = (item: VideoItem) =>
  isImage(item.thumb)
    ? item.thumb
    : item.youtubeId
      ? `https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`
      : "";

export default function VideoPlayerModal({
  item,
  onClose,
}: {
  item: VideoItem;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8">
      <div
        className="absolute inset-0 cursor-pointer"
        style={{ backgroundColor: "#060607" }}
        onClick={onClose}
      />
      <div
        className="relative w-full max-w-3xl"
        style={{
          backgroundColor: "#0e0e10",
          border: "2px solid #2a2a2e",
          borderTop: "4px solid #FF6A00",
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-10 h-10 flex items-center justify-center text-white hover:bg-[#FF6A00] hover:text-[#0e0e10] transition-colors"
          style={{ backgroundColor: "#2a2a2e", borderRadius: "10px" }}
        >
          <X size={20} />
        </button>
        <div
          className="w-full flex items-center justify-center"
          style={{
            backgroundColor: "#000000",
            height: item.vertical ? "min(78vh, 740px)" : undefined,
            aspectRatio: item.vertical ? undefined : "16/9",
          }}
        >
          <iframe
            src={
              item.tiktokId
                ? `https://www.tiktok.com/embed/v2/${item.tiktokId}`
                : `https://www.youtube.com/embed/${item.youtubeId}?autoplay=1&rel=0`
            }
            title={item.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="h-full border-0"
            style={{
              aspectRatio: item.vertical ? "9/16" : "16/9",
              maxWidth: "100%",
              width: item.vertical ? undefined : "100%",
            }}
          />
        </div>
        <div className="px-6 py-4">
          <p className="font-condensed font-black text-[22px] uppercase text-white leading-tight">
            {item.title}
          </p>
        </div>
      </div>
    </div>
  );
}
