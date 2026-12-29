import { useEffect } from "react";

/**
 * Little orange sparks that follow the mouse on desktop.
 * Off on touch screens and for people who prefer reduced motion.
 */
const COLOURS = ["#FF6A00", "#FFB800", "#FF6A00"];

export default function CursorTrail() {
  useEffect(() => {
    const ok =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;

    const style = document.createElement("style");
    style.textContent = `
      @keyframes sf-spark {
        from { transform: translate(-50%, -50%) scale(1) rotate(0deg); }
        to   { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0) rotate(90deg); }
      }
      .sf-spark {
        position: fixed; pointer-events: none; z-index: 9998;
        width: 9px; height: 9px; border-radius: 2px;
        animation: sf-spark 650ms ease-out forwards;
      }
    `;
    document.head.appendChild(style);

    let last = 0;
    let lx = 0;
    let ly = 0;
    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - last < 28) return;
      if (Math.hypot(e.clientX - lx, e.clientY - ly) < 8) return;
      last = now;
      lx = e.clientX;
      ly = e.clientY;
      const s = document.createElement("span");
      s.className = "sf-spark";
      s.style.left = `${e.clientX}px`;
      s.style.top = `${e.clientY}px`;
      s.style.background = COLOURS[Math.floor(Math.random() * COLOURS.length)];
      s.style.setProperty("--dx", `${(Math.random() - 0.5) * 36}px`);
      s.style.setProperty("--dy", `${14 + Math.random() * 26}px`);
      document.body.appendChild(s);
      window.setTimeout(() => s.remove(), 700);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      style.remove();
      document.querySelectorAll(".sf-spark").forEach((n) => n.remove());
    };
  }, []);

  return null;
}
