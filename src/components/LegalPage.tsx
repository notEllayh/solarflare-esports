import { type LegalSection } from "../data/siteData";
import PageHero from "./PageHero";

interface LegalPageProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
  children?: React.ReactNode; // optional block shown between the banner and the policy text
}

export default function LegalPage({
  eyebrow,
  title,
  subtitle,
  lastUpdated,
  sections,
  children,
}: LegalPageProps) {
  return (
    <div style={{ backgroundColor: "#0e0e10", minHeight: "100vh" }}>
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} />

      {children}

      {/* Content */}
      <div className="max-w-275 mx-auto px-6 md:px-12 py-16">
        <p
          className="font-condensed font-black text-[14px] tracking-[0.14em] uppercase mb-10"
          style={{ color: "#aaaaaa" }}
        >
          Last updated: {lastUpdated}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 lg:gap-16">
          {/* Sidebar — table of contents */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <p
                className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-4"
                style={{ color: "#FF6A00" }}
              >
                Contents
              </p>
              <nav className="flex flex-col">
                {sections.map((section, i) => (
                  <a
                    key={i}
                    href={`#section-${i}`}
                    className="text-[14px] py-2 pl-4 hover:text-white hover:bg-[#1a1a1d] transition-colors duration-200"
                    style={{
                      color: "#aaaaaa",
                      borderLeft: "3px solid #2a2a2e",
                    }}
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Sections */}
          <div className="flex flex-col gap-10">
            {sections.map((section, i) => (
              <div
                key={i}
                id={`section-${i}`}
                className="scroll-mt-24 p-6 md:p-8"
                style={{
                  backgroundColor: "#1a1a1d",
                  borderLeft: "5px solid #FF6A00",
                }}
              >
                <h2 className="font-condensed font-black text-[30px] uppercase text-white mb-4 leading-tight">
                  {section.title}
                </h2>
                <div className="flex flex-col gap-3">
                  {section.content.map((para, j) => (
                    <p
                      key={j}
                      className="text-[15px] leading-relaxed"
                      style={{ color: "#cccccc" }}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Bottom contact strip */}
            <div className="pt-8" style={{ borderTop: "2px solid #2a2a2e" }}>
              <p
                className="text-[15px] leading-relaxed"
                style={{ color: "#aaaaaa" }}
              >
                Questions about this page? Contact us at{" "}
                <a
                  href="mailto:hello@solarflareesports.com"
                  className="font-bold hover:underline"
                  style={{ color: "#FF6A00" }}
                >
                  hello@solarflareesports.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
