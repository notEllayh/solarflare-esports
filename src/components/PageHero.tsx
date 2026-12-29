interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <div
      className="relative pt-17 pb-14 overflow-hidden"
      style={{ backgroundColor: "#0e0e10", borderBottom: "4px solid #FF6A00" }}
    >
      {/* Dark diagonal slab on the right (desktop) */}
      <div
        className="absolute top-0 bottom-0 right-0 hidden md:block"
        style={{
          width: "24%",
          backgroundColor: "#1a1a1d",
          clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0 100%)",
        }}
      />

      <div className="relative z-10 max-w-275 mx-auto px-6 md:px-12 pt-12">
        <p
          className="inline-block font-condensed font-black text-[14px] tracking-[0.2em] uppercase px-3 py-1.5 mb-5"
          style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
        >
          {eyebrow}
        </p>
        <h1
          className="font-condensed font-black uppercase leading-[0.92] text-white mb-4"
          style={{ fontSize: "clamp(37px, 8vw, 96px)" }}
        >
          {title}
        </h1>
        <p
          className="text-[17px] max-w-md leading-relaxed"
          style={{ color: "#aaaaaa" }}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
}
