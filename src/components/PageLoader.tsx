import logo from "../assets/Logos/RedLogo.png";

// Shown while a page chunk is loading.
export default function PageLoader() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "#0e0e10" }}
      role="status"
      aria-label="Loading"
    >
      <style>{`
        @keyframes sf-loader-slide {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(260%); }
        }
        @keyframes sf-loader-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes sf-loader-pulse {
          0%, 100% { transform: scale(1); }
          50%      { transform: scale(1.08); }
        }
        @media (prefers-reduced-motion: reduce) {
          .sf-loader-anim { animation: none !important; }
        }
      `}</style>

      <div className="flex flex-col items-center gap-7">
        <div className="relative w-24 h-24 flex items-center justify-center">
          {/* Static track ring */}
          <div
            className="absolute inset-0 rounded-full"
            style={{ border: "4px solid #2a2a2e" }}
          />
          {/* Spinning orange arc */}
          <div
            className="sf-loader-anim absolute inset-0 rounded-full"
            style={{
              border: "4px solid transparent",
              borderTopColor: "#FF6A00",
              borderRightColor: "#FF6A00",
              animation: "sf-loader-spin 0.9s linear infinite",
            }}
          />
          <img
            src={logo}
            alt=""
            className="sf-loader-anim w-12 h-12"
            style={{ animation: "sf-loader-pulse 1.4s ease-in-out infinite" }}
          />
        </div>

        <div className="flex flex-col items-center gap-3">
          <span className="font-condensed font-black text-[18px] tracking-[0.3em] uppercase text-white">
            Solar <span style={{ color: "#FF6A00" }}>Flare</span>
          </span>
          <div
            className="w-40 h-1 overflow-hidden"
            style={{ backgroundColor: "#2a2a2e" }}
          >
            <div
              className="sf-loader-anim h-full w-2/5"
              style={{
                backgroundColor: "#FF6A00",
                animation: "sf-loader-slide 1.1s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
