import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/Logos/RedLogo.png";

// Put your image in: solarflare-esports/public/hero/hero.png
// Any photo works (team photo, player, event). It fills the frame.
const HERO_IMAGE = "/hero/hero.png.jpg";

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      className="relative overflow-hidden pt-17"
      style={{ backgroundColor: "#0e0e10" }}
    >
      <div className="max-w-275 mx-auto px-6 md:px-12 py-14 md:py-20 grid md:grid-cols-2 gap-12 md:gap-14 items-center">
        {/* ── Left: text ── */}
        <div className="order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-3 mb-6 px-4 py-2 text-[12px] font-black tracking-[0.18em] uppercase"
            style={{
              backgroundColor: "#1a1a1d",
              color: "#FFB800",
              borderLeft: "4px solid #FF6A00", borderTopLeftRadius: "18px",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: "#FF6A00" }}
            />
            Est. 2026 · Competing Worldwide
          </motion.div>

          <div
            className="font-condensed font-black uppercase leading-[0.9] tracking-tight"
            style={{ fontSize: "clamp(40px, 8vw, 104px)" }}
          >
            <motion.span
              className="block text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Born to compete.
            </motion.span>
            <motion.span
              className="block"
              style={{ color: "#FF6A00" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              Built to win.
            </motion.span>
          </div>

          <motion.p
            className="mt-6 mb-9 max-w-md text-[16px] leading-relaxed"
            style={{ color: "#aaaaaa" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Solar Flare Esports is built for champions who play with purpose,
            fire and relentless precision.
          </motion.p>

          <motion.div
            className="flex items-center gap-4 flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
          >
            <Link
              to="/teams"
              className="inline-block px-9 py-3.5 font-condensed font-black text-[17px] tracking-widest uppercase text-white hover:brightness-110 transition-all duration-200"
              style={{ backgroundColor: "#FF6A00" }}
            >
              Meet the Teams
            </Link>
            <Link
              to="/login"
              className="inline-block px-9 py-3 font-condensed font-black text-[17px] tracking-widest uppercase text-white hover:bg-white hover:text-black transition-colors duration-200"
              style={{ border: "2px solid #FFFFFF" }}
            >
              Sign In
            </Link>
          </motion.div>
        </div>

        {/* ── Right: image frame ── */}
        <motion.div
          className="order-1 md:order-2 relative"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {/* Frame */}
          <div
            className="relative w-full overflow-hidden aspect-16/10 md:aspect-4/5"
            style={{ backgroundColor: "#1a1a1d", border: "1px solid #2a2a2e" }}
          >
            {!imgFailed ? (
              <img
                src={HERO_IMAGE}
                alt="Solar Flare Esports"
                onError={() => setImgFailed(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <img src={logo} alt="" className="w-32 h-32 object-contain" />
                <span
                  className="font-condensed font-black text-[13px] tracking-[0.2em] uppercase px-3 py-1.5"
                  style={{ backgroundColor: "#0e0e10", color: "#aaaaaa" }}
                >
                  Add /public/hero/hero.png
                </span>
              </div>
            )}
          </div>

          {/* Orange corner brackets */}
          <span
            className="absolute -top-2 -left-2 w-10 h-10"
            style={{
              borderTop: "4px solid #FF6A00",
              borderLeft: "4px solid #FF6A00",
            }}
          />
          <span
            className="absolute -bottom-2 -right-2 w-10 h-10"
            style={{
              borderBottom: "4px solid #FF6A00",
              borderRight: "4px solid #FF6A00", borderBottomRightRadius: "18px",
            }}
          />
        </motion.div>
      </div>

      {/* Orange base line */}
      <div style={{ height: "6px", backgroundColor: "#FF6A00" }} />
    </section>
  );
}
