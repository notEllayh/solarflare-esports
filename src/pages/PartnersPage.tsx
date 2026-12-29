import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, Download, Mail } from "lucide-react";

const BOILERPLATE =
  "Solar Flare Esports is a Nigerian esports organisation competing in Free Fire, Chess, eFootball and EA FC. Run by Solar Flare Digital Limited, the team competes at the highest level of African esports, including FFWS Africa, and builds a community of players and fans around the Solar Flare brand.";

const BRAND_COLOURS = [
  { name: "Flare Orange", hex: "#FF6A00" },
  { name: "Flare Gold", hex: "#FFB800" },
  { name: "Night", hex: "#0e0e10" },
  { name: "Off-white", hex: "#f4f4f2" },
];

const PRESS_EMAIL = "hello@solarflareesports.com";

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <button
      onClick={copy}
      className="inline-flex items-center gap-2 px-5 py-3 font-condensed font-black text-[14px] tracking-widest uppercase cursor-pointer transition-colors duration-200 hover:bg-[#FF6A00] hover:text-[#0e0e10]"
      style={{ backgroundColor: "#2a2a2e", color: "#ffffff", borderRadius: "10px" }}
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      {copied ? "Copied" : label}
    </button>
  );
}

export default function PartnersPage() {
  return (
    <>
      <SEO
        url="/partners"
        title="Partner With Us"
        description="Partner with Solar Flare Esports. We work with brands that share our ambition."
      />

      <PageHero
        eyebrow="Partners"
        title="Partner With Us"
        subtitle="We work with brands that believe in what Solar Flare is building."
      />

      <section style={{ backgroundColor: "#f4f4f2", borderTop: "4px solid #FF6A00", borderBottom: "4px solid #0e0e10" }}>
      <div className="max-w-275 mx-auto px-6 md:px-12 py-16">
        <div
          className="p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          style={{ backgroundColor: "#ffffff", border: "1px solid #e2e2de", borderTop: "4px solid #FF6A00" }}
        >
          <div>
            <p
              className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
              style={{ color: "#C24E00" }}
            >
              Work With Us
            </p>
            <h3
              className="font-condensed font-black uppercase leading-none text-[#0e0e10]"
              style={{ fontSize: "clamp(26px, 5vw, 56px)" }}
            >
              Become a Partner
            </h3>
            <p
              className="text-[16px] mt-4 max-w-md leading-relaxed"
              style={{ color: "#4a4a4f" }}
            >
              We work with brands that share our ambition. If you believe in
              what Solar Flare is building, we'd love to talk.
            </p>
          </div>

          <Link
            to="/contact"
            className="shrink-0 px-10 py-4 font-condensed font-black text-[18px] tracking-widest uppercase text-[#0e0e10] hover:brightness-110 transition-all duration-200"
            style={{ backgroundColor: "#FF6A00" }}
          >
            Get in Touch →
          </Link>
        </div>
      </div>
      </section>

      {/* Press kit */}
      <section style={{ backgroundColor: "#0e0e10" }}>
        <div className="max-w-275 mx-auto px-6 md:px-12 py-16">
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#FF6A00" }}
          >
            For Press and Sponsors
          </p>
          <h2
            className="font-condensed font-black uppercase leading-none text-white mb-4"
            style={{ fontSize: "clamp(29px, 6vw, 64px)" }}
          >
            Press Kit
          </h2>
          <p
            className="text-[16px] max-w-lg leading-relaxed mb-10"
            style={{ color: "#aaaaaa" }}
          >
            Everything you need to feature Solar Flare Esports: our logo, brand
            colours and a ready-to-use description.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Logo */}
            <div
              className="p-6 flex flex-col"
              style={{ backgroundColor: "#1a1a1d", borderTop: "4px solid #FF6A00" }}
            >
              <h3 className="font-condensed font-black text-[24px] uppercase text-white mb-4">
                Logo
              </h3>
              <div
                className="flex items-center justify-center mb-5 p-6"
                style={{ backgroundColor: "#f4f4f2", borderRadius: "12px", height: "160px" }}
              >
                <img
                  src="/SLF_LOGO_RED.PNG"
                  alt="Solar Flare Esports logo"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <a
                href="/SLF_LOGO_RED.PNG"
                download="Solar-Flare-Esports-Logo.png"
                className="mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 font-condensed font-black text-[14px] tracking-widest uppercase transition-colors duration-200 hover:bg-white"
                style={{ backgroundColor: "#FF6A00", color: "#0e0e10", borderRadius: "10px" }}
              >
                <Download size={16} /> Download Logo
              </a>
            </div>

            {/* Colours */}
            <div
              className="p-6 flex flex-col"
              style={{ backgroundColor: "#1a1a1d", borderTop: "4px solid #FF6A00" }}
            >
              <h3 className="font-condensed font-black text-[24px] uppercase text-white mb-4">
                Brand Colours
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {BRAND_COLOURS.map((c) => (
                  <div key={c.hex}>
                    <div
                      className="h-16 mb-2"
                      style={{
                        backgroundColor: c.hex,
                        borderRadius: "10px",
                        border: "1px solid #3a3a3f",
                      }}
                    />
                    <p className="text-[13px] font-bold text-white leading-tight">
                      {c.name}
                    </p>
                    <p className="text-[12px]" style={{ color: "#aaaaaa" }}>
                      {c.hex}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* About */}
            <div
              className="p-6 flex flex-col"
              style={{ backgroundColor: "#1a1a1d", borderTop: "4px solid #FF6A00" }}
            >
              <h3 className="font-condensed font-black text-[24px] uppercase text-white mb-4">
                About Us
              </h3>
              <p
                className="text-[14px] leading-relaxed mb-5"
                style={{ color: "#aaaaaa" }}
              >
                {BOILERPLATE}
              </p>
              <div className="mt-auto">
                <CopyButton text={BOILERPLATE} label="Copy Text" />
              </div>
            </div>
          </div>

          <div
            className="mt-3 p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
            style={{ backgroundColor: "#1a1a1d", borderLeft: "5px solid #FFB800" }}
          >
            <div>
              <h3 className="font-condensed font-black text-[24px] uppercase text-white mb-1">
                Need photos or more assets?
              </h3>
              <p className="text-[14px]" style={{ color: "#aaaaaa" }}>
                Email us and we will send team photos, player images and
                anything else you need.
              </p>
            </div>
            <a
              href={`mailto:${PRESS_EMAIL}?subject=Press%20kit%20request`}
              className="shrink-0 inline-flex items-center gap-2 px-7 py-3 font-condensed font-black text-[15px] tracking-widest uppercase transition-colors duration-200 hover:bg-white"
              style={{ backgroundColor: "#FF6A00", color: "#0e0e10", borderRadius: "10px" }}
            >
              <Mail size={18} /> Request Press Kit
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
