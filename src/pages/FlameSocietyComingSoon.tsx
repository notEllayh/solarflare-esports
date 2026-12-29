import { Flame, Gift, Star, Users } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import NewsletterSignup from "../components/NewsletterSignup";

const teasers = [
  {
    icon: Users,
    title: "Join the Family",
    text: "The official Solar Flare fan community.",
  },
  {
    icon: Gift,
    title: "Member Perks",
    text: "Merch drops, early access and rewards.",
  },
  {
    icon: Star,
    title: "Earn Flare Points",
    text: "Get rewarded for supporting the squad.",
  },
];

export default function FlameSocietyComingSoon() {
  return (
    <div style={{ backgroundColor: "#0e0e10" }}>
      <SEO
        url="/flame-society"
        title="Flame Society"
        description="The Solar Flare Esports fan community is coming soon."
      />

      <PageHero
        eyebrow="Fan Community"
        title="Flame Society"
        subtitle="Something big is on the way for the Solar Flare family."
      />

      <section
        style={{
          backgroundColor: "#f4f4f2",
          borderBottom: "4px solid #0e0e10",
        }}
      >
        <div className="max-w-275 mx-auto px-6 md:px-12 py-20">
          <div className="flex flex-col items-center text-center">
            <div
              className="w-24 h-24 flex items-center justify-center mb-8"
              style={{ backgroundColor: "#0e0e10", color: "#FF6A00" }}
            >
              <Flame size={52} strokeWidth={1.75} />
            </div>
            <p
              className="inline-block font-condensed font-black text-[14px] tracking-[0.2em] uppercase px-3 py-1.5 mb-5"
              style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
            >
              Coming Soon
            </p>
            <h2
              className="font-condensed font-black uppercase leading-[0.92] mb-5"
              style={{ fontSize: "clamp(36px, 8vw, 96px)", color: "#0e0e10" }}
            >
              Flame Society
              <br />
              is Loading
            </h2>
            <p
              className="text-[17px] leading-relaxed max-w-xl mb-14"
              style={{ color: "#4a4a4f" }}
            >
              We're building a home for the fans. Sign up to the newsletter
              below and you'll be the first to know the moment it opens.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full text-left">
              {teasers.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="p-8"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e2de",
                    borderTop: "4px solid #FF6A00",
                  }}
                >
                  <div className="mb-4" style={{ color: "#C24E00" }}>
                    <Icon size={36} strokeWidth={1.75} />
                  </div>
                  <h3
                    className="font-condensed font-black text-[26px] uppercase mb-2"
                    style={{ color: "#0e0e10" }}
                  >
                    {title}
                  </h3>
                  <p className="text-[14px]" style={{ color: "#4a4a4f" }}>
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <NewsletterSignup />
    </div>
  );
}
