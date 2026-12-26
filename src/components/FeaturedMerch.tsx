import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/siteData";
import { ArrowUpRight } from "lucide-react";
import { Shirt } from "lucide-react";

const featured = products.filter((p) => p.category === "Jerseys");

const isImage = (value: string) =>
  value.startsWith("/") || value.startsWith("http");

export default function FeaturedMerch() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((i) => (i === 0 ? featured.length - 1 : i - 1));
  const next = () => setCurrent((i) => (i === featured.length - 1 ? 0 : i + 1));

  const product = featured[current];

  return (
    <section
      className="overflow-hidden"
      style={{
        backgroundColor: "#141416",
        borderTop: "4px solid #FF6A00",
        borderBottom: "1px solid #2a2a2e",
      }}
    >
      {/* ── Section Header ── */}
      <div className="max-w-275 mx-auto px-6 md:px-12 pt-16">
        <p
          className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
          style={{ color: "#FF6A00" }}
        >
          Official Store
        </p>
        <h2
          className="font-condensed font-black uppercase leading-none text-white"
          style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
        >
          Rep the Flare
        </h2>
      </div>

      {/* ── Main Showcase ── */}
      <div className="max-w-275 mx-auto px-6 md:px-12 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* ── Left — text ── */}
        <div className="order-2 md:order-1">
          <p
            className="font-condensed font-black text-[14px] tracking-[0.18em] uppercase mb-6"
            style={{ color: "#aaaaaa" }}
          >
            Featured Drop {current + 1} of {featured.length}
          </p>

          <span
            className="inline-block text-[11px] font-black tracking-[0.14em] uppercase px-2.5 py-1 mb-4"
            style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
          >
            {product.category}
          </span>

          <h3
            className="font-condensed font-black uppercase leading-none text-white mb-5"
            style={{ fontSize: "clamp(38px, 5vw, 64px)" }}
          >
            {product.name}
          </h3>

          <p
            className="font-condensed font-black text-[52px] leading-none mb-7"
            style={{ color: "#FFB800" }}
          >
            ₦
            {product.price.toLocaleString("en-NG", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>

          {/* Color swatches */}
          <div className="flex gap-2 mb-9">
            {product.colors.map((color) => (
              <div
                key={color}
                className="w-7 h-7"
                style={{ background: color, border: "2px solid #3a3a3f" }}
              />
            ))}
          </div>

          {/* CTA */}
          <Link
            to="/shop"
            className="inline-flex items-center gap-3 px-9 py-4 font-condensed font-black text-[17px] tracking-widest uppercase text-white hover:brightness-110 transition-all duration-200"
            style={{ backgroundColor: "#FF6A00" }}
          >
            View Product
            <ArrowUpRight size={18} />
          </Link>

          {/* Arrows + dots in one row */}
          <div className="flex items-center gap-4 mt-10">
            <button
              onClick={prev}
              aria-label="Previous product"
              className="w-11 h-11 flex items-center justify-center text-white text-lg font-bold cursor-pointer hover:bg-white hover:text-black transition-colors"
              style={{ border: "2px solid #FFFFFF" }}
            >
              ←
            </button>
            <button
              onClick={next}
              aria-label="Next product"
              className="w-11 h-11 flex items-center justify-center text-white text-lg font-bold cursor-pointer hover:bg-white hover:text-black transition-colors"
              style={{ border: "2px solid #FFFFFF" }}
            >
              →
            </button>
            <div className="flex gap-2 ml-2">
              {featured.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Show product ${i + 1}`}
                  className="transition-all duration-200"
                  style={{
                    width: i === current ? "28px" : "10px",
                    height: "4px",
                    background: i === current ? "#FF6A00" : "#3a3a3f",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Right — product image ── */}
        <div className="order-1 md:order-2 relative flex items-center justify-center">
          <div
            className="relative flex items-center justify-center w-full overflow-hidden"
            style={{
              aspectRatio: "1/1",
              maxWidth: "500px",
              backgroundColor: "#1a1a1d",
              border: "1px solid #2a2a2e",
            }}
          >
            {isImage(product.emoji) ? (
              <img
                src={product.emoji}
                alt={product.name}
                className="w-full h-full object-contain p-8"
              />
            ) : (
              <Shirt size={120} strokeWidth={1.25} color="#3a3a3f" />
            )}

            {/* Badge */}
            {product.badge && (
              <div
                className="absolute top-0 left-0 z-10 font-condensed font-black text-[14px] tracking-[0.14em] uppercase px-4 py-2"
                style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
              >
                {product.badge}
              </div>
            )}

            {/* Label */}
            <div
              className="absolute bottom-0 right-0 font-condensed font-black text-[13px] tracking-[0.16em] uppercase px-4 py-2"
              style={{ backgroundColor: "#0e0e10", color: "#aaaaaa" }}
            >
              Flare Your Style
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
