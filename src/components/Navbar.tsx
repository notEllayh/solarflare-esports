import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../data/siteData";
import Search from "./Search";
import { useAuth } from "../context/useAuth";
import logo from "../assets/Logos/RedLogo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(href);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* ── Navbar ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-stretch justify-between pl-6 md:pl-12 h-17"
        style={{
          backgroundColor: "#0e0e10",
          borderBottom: "3px solid #FF6A00",
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group z-10"
          onClick={closeMenu}
        >
          <img
            src={logo}
            alt="Solar Flare Esports Logo"
            className="w-8 h-8 object-contain group-hover:scale-110 transition-transform duration-200"
          />
          <span className="font-condensed font-black text-2xl tracking-wider uppercase text-white">
            Solar <span style={{ color: "#FF6A00" }}>Flare</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-stretch">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                to={link.href}
                className="relative flex items-center px-5 font-condensed font-black text-[15px] tracking-widest uppercase transition-colors duration-200 group"
                style={{
                  color: active ? "#FFFFFF" : "#aaaaaa",
                  backgroundColor: active ? "#1a1a1d" : "transparent",
                }}
              >
                <span className="group-hover:text-white transition-colors duration-200">
                  {link.label}
                </span>
                {/* Underline bar */}
                <span
                  className="absolute left-0 right-0 bottom-0 h-0.75 transition-transform duration-200 origin-left"
                  style={{
                    backgroundColor: "#FFB800",
                    transform: active ? "scaleX(1)" : "scaleX(0)",
                  }}
                />
                {!active && (
                  <span
                    className="absolute left-0 right-0 bottom-0 h-0.75 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                    style={{ backgroundColor: "#FF6A00" }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Desktop right side */}
        <div className="hidden md:flex items-stretch">
          {/* Search */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-4 hover:bg-[#1a1a1d] transition-colors duration-200"
            style={{ color: "#aaaaaa" }}
            aria-label="Search"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <kbd
              className="hidden lg:block text-[10px] px-1.5 py-0.5 font-mono"
              style={{ backgroundColor: "#2a2a2e", color: "#aaaaaa" }}
            >
              ⌘K
            </kbd>
          </button>

          {/* Auth */}
          {user ? (
            <div className="flex items-stretch">
              <Link
                to="/account"
                className="flex items-center px-4 font-condensed font-black text-[14px] tracking-[0.08em] uppercase hover:bg-[#1a1a1d] hover:text-white transition-colors duration-200 max-w-40 truncate"
                style={{ color: "#aaaaaa" }}
              >
                {user.user_metadata?.name || user.email}
              </Link>
              <button
                onClick={signOut}
                className="flex items-center px-4 font-condensed font-black text-[14px] tracking-[0.08em] uppercase hover:bg-[#1a1a1d] hover:text-white transition-colors duration-200"
                style={{ color: "#aaaaaa" }}
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center px-5 font-condensed font-black text-[14px] tracking-[0.08em] uppercase hover:bg-[#1a1a1d] hover:text-white transition-colors duration-200"
              style={{ color: "#aaaaaa" }}
            >
              Sign In
            </Link>
          )}

          {/* Shop CTA — slanted edge */}
          <Link
            to="/shop"
            className="flex items-center pl-10 pr-8 font-condensed font-black text-[16px] tracking-widest uppercase text-white hover:brightness-110 transition-all duration-200"
            style={{
              backgroundColor: "#FF6A00",
              clipPath: "polygon(18px 0, 100% 0, 100% 100%, 0 100%)",
            }}
          >
            Shop
          </Link>
        </div>

        {/* Mobile — search + hamburger */}
        <div className="md:hidden flex items-center gap-1 pr-4 z-10">
          <button
            onClick={() => setSearchOpen(true)}
            className="w-10 h-10 flex items-center justify-center text-white hover:text-sf-orange transition-colors"
            aria-label="Search"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          <button
            className="w-10 h-10 flex flex-col items-center justify-center gap-1.25 shrink-0"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              style={{
                display: "block",
                width: "24px",
                height: "3px",
                backgroundColor: "white",
                transition: "all 0.3s ease",
                transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: "24px",
                height: "3px",
                backgroundColor: "#FF6A00",
                transition: "all 0.3s ease",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: "block",
                width: "24px",
                height: "3px",
                backgroundColor: "white",
                transition: "all 0.3s ease",
                transform: menuOpen
                  ? "rotate(-45deg) translateY(-8px)"
                  : "none",
              }}
            />
          </button>
        </div>
      </nav>

      {/* ── Mobile full screen menu ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 40,
          backgroundColor: "#0e0e10",
          transition: "opacity 0.3s ease",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
        className="md:hidden"
      >
        <div className="flex flex-col h-full pt-17 px-6 pb-10 overflow-y-auto">
          {/* Nav links */}
          <div className="flex flex-col pt-6 flex-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={closeMenu}
                  className="font-condensed font-black uppercase leading-none py-5 px-4 transition-colors duration-200"
                  style={{
                    fontSize: "28px",
                    color: active ? "#FFFFFF" : "#aaaaaa",
                    backgroundColor: active ? "#1a1a1d" : "transparent",
                    borderLeft: active
                      ? "4px solid #FF6A00"
                      : "4px solid #0e0e10",
                    borderBottom: "1px solid #2a2a2e",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Bottom section */}
          <div
            style={{
              borderTop: "1px solid #2a2a2e",
              paddingTop: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            {user ? (
              <>
                <Link
                  to="/account"
                  onClick={closeMenu}
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#aaaaaa",
                  }}
                >
                  {user.user_metadata?.name || user.email}
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    closeMenu();
                  }}
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#aaaaaa",
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={closeMenu}
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#aaaaaa",
                }}
              >
                Sign In
              </Link>
            )}

            <Link
              to="/shop"
              onClick={closeMenu}
              style={{
                display: "block",
                width: "100%",
                padding: "16px",
                backgroundColor: "#FF6A00",
                color: "white",
                fontSize: "14px",
                fontWeight: 800,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                textAlign: "center",
                textDecoration: "none",
              }}
            >
              Shop
            </Link>
          </div>
        </div>
      </div>

      {/* Search modal */}
      <Search open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
