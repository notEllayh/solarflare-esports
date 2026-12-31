import SlfLogo from "../assets/Logos/RedLogo.png";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";

const footerNav = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "News", href: "/news" },
    { label: "Partners", href: "/partners" },
    { label: "Teams", href: "/teams" },
    { label: "Creators", href: "/creators" },
  ],
  Community: [
    { label: "Discord", href: "https://discord.com" },
    { label: "Merch Store", href: "/shop" },
    { label: "Events", href: "/news" },
    { label: "Gallery", href: "/gallery" },
  ],
  Support: [
    { label: "Shipping Info", href: "/shop" },
    { label: "Returns", href: "/shop" },
    { label: "Contact", href: "/contact" },
  ],
};

const Svg = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d={d} />
  </svg>
);

const socialLinks: { label: string; icon: ReactNode; href: string }[] = [
  {
    label: "X / Twitter",
    href: "https://x.com",
    icon: <Svg d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
  },
  { label: "Discord", href: "https://discord.com", icon: <MessageCircle size={18} /> },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: <Svg d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />,
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    icon: <Svg d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />,
  },
  {
    label: "Twitch",
    href: "https://twitch.tv",
    icon: <Svg d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.43l-3 3v-3H6.857V1.714h13.714z" />,
  },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Cookie Settings", href: "/cookies" },
  { label: "Accessibility", href: "/accessibility" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{ backgroundColor: "#0e0e10", borderTop: "3px solid #FF6A00" }}
    >
      {/* Main footer body */}
      <div className="max-w-275 mx-auto px-6 md:px-12 pt-14 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-10 md:gap-8">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-3 w-fit">
              <img src={SlfLogo} alt="Solar Flare Logo" className="w-10 h-10" />
              <span className="font-condensed font-black text-3xl tracking-wider uppercase text-white">
                Solar <span style={{ color: "#FF6A00" }}>Flare</span>
              </span>
            </Link>

            <p
              className="text-[14px] leading-relaxed max-w-65"
              style={{ color: "#aaaaaa" }}
            >
              Born to compete. Built to win. Solar Flare is where champions are
              forged.
            </p>

            {/* Social icons */}
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center text-white hover:bg-sf-orange transition-colors duration-200"
                  style={{ backgroundColor: "#2a2a2e" }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(footerNav).map(([heading, links]) => (
            <div key={heading} className="flex flex-col gap-5">
              <h4
                className="font-condensed font-black text-[16px] tracking-[0.14em] uppercase text-white pb-3"
                style={{
                  borderBottom: "2px solid #FF6A00",
                  width: "fit-content",
                }}
              >
                {heading}
              </h4>
              <ul className="flex flex-col gap-3 list-none p-0 m-0">
                {links.map((link) => {
                  const isExternal = link.href.startsWith("http");
                  const cls =
                    "text-[14px] hover:text-white transition-colors duration-200";
                  return (
                    <li key={link.label}>
                      {isExternal ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${cls} flex items-center gap-1`}
                          style={{ color: "#aaaaaa" }}
                        >
                          {link.label}
                          <span className="text-[10px]">↗</span>
                        </a>
                      ) : (
                        <Link
                          to={link.href}
                          className={cls}
                          style={{ color: "#aaaaaa" }}
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Big wordmark */}
        <div
          className="mt-14 mb-8 font-condensed font-black uppercase leading-none text-center select-none overflow-hidden"
          style={{
            color: "#1a1a1d",
            fontSize: "clamp(35px, 13vw, 160px)",
            letterSpacing: "0.04em",
          }}
          aria-hidden="true"
        >
          Solar Flare
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-5"
          style={{ borderTop: "1px solid #2a2a2e" }}
        >
          <p className="text-[12px]" style={{ color: "#aaaaaa" }}>
            © {year} Solar Flare Digital Limited. All rights reserved. · Nigeria
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-[12px] hover:text-white transition-colors duration-200"
                style={{ color: "#aaaaaa" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
