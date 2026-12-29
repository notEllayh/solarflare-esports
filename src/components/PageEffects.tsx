import { useEffect, useRef } from "react";

// Site-wide "lively" effects. Mounted once in SolarFlareApp.
//  1. Scroll progress bar (solid orange line at the very top)
//  2. Scroll reveals: cards in grids and section headings slide in as you scroll
// Everything is skipped for visitors who turned on "reduce motion".

const REVEAL_SELECTOR = [
  '[class~="grid"] > *',
  '[class*="grid-cols"] > *',
  "section h2",
].join(",");

const EXCLUDE = "header, nav, footer, [data-no-reveal]";

export default function PageEffects() {
  const barRef = useRef<HTMLDivElement>(null);

  // ── Scroll progress bar ──
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // ── Scroll reveals ──
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("sf-in");
          // Remove the helper classes afterwards so normal hover
          // transitions on the element work again.
          window.setTimeout(() => {
            el.classList.remove("sf-reveal", "sf-in");
            el.style.removeProperty("--sf-d");
          }, 1400);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    const seen = new WeakSet<Element>();

    const scan = () => {
      const found = document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);
      found.forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.closest(EXCLUDE)) return;
        // Skip things that animate themselves (Framer Motion) or are tiny
        if (el.getAttribute("style")?.includes("transform")) return;
        if (el.getAttribute("style")?.includes("opacity")) return;
        const parent = el.parentElement;
        let index = 0;
        if (parent && el.tagName !== "H2") {
          index = Array.prototype.indexOf.call(parent.children, el);
        }
        el.style.setProperty("--sf-d", `${Math.min(index, 7) * 70}ms`);
        el.classList.add("sf-reveal");
        io.observe(el);
      });
    };

    scan();
    let pending = 0;
    const mo = new MutationObserver(() => {
      if (pending) return;
      pending = window.setTimeout(() => {
        pending = 0;
        scan();
      }, 60);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
      if (pending) window.clearTimeout(pending);
    };
  }, []);

  return <div ref={barRef} aria-hidden="true" className="sf-progress" />;
}
