import type { ReactNode } from "react";
import logo from "../assets/Logos/RedLogo.png";

// Shared look for Login, Sign up and Forgot password.
export const authInput =
  "w-full text-[14px] px-4 py-3.5 outline-none transition-colors duration-200 text-white placeholder:text-[#777777] bg-[#222226] border-2 border-[#3a3a3f] focus:border-[#FF6A00]";

export const authLabel =
  "block text-[11px] font-black tracking-[0.16em] uppercase mb-2 text-[#aaaaaa]";

export const authButton =
  "w-full py-4 bg-[#FF6A00] text-[#0e0e10] text-[13px] font-black tracking-[0.16em] uppercase hover:bg-[#FFB800] transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3";

export function AuthError({ message }: { message: string }) {
  return (
    <div
      className="px-4 py-3"
      style={{ backgroundColor: "#2a1517", borderLeft: "4px solid #ff5c5c" }}
    >
      <p className="text-[13px]" style={{ color: "#ff8a8a" }}>
        {message}
      </p>
    </div>
  );
}

interface AuthLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function AuthLayout({
  eyebrow,
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 pt-17 pb-16"
      style={{ backgroundColor: "#0e0e10" }}
    >
      <div className="w-full max-w-md">
        <div className="flex items-center gap-4 mb-8">
          <img src={logo} alt="Solar Flare" className="w-12 h-12 shrink-0" />
          <div>
            <span
              className="inline-block text-[10px] font-black tracking-[0.2em] uppercase px-2.5 py-1 mb-2"
              style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
            >
              {eyebrow}
            </span>
            <h1 className="font-condensed font-black text-[36px] leading-none uppercase text-white">
              {title}
            </h1>
          </div>
        </div>
        <p className="text-[14px] mb-6" style={{ color: "#aaaaaa" }}>
          {subtitle}
        </p>

        <div
          className="p-8"
          style={{
            backgroundColor: "#1a1a1d",
            borderTop: "5px solid #FF6A00",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
