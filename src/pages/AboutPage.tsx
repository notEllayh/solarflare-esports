import SEO from "../components/SEO";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  teamValues,
  milestones,
  staffMembers,
  type StaffMember,
} from "../data/siteData";
import PageHero from "../components/PageHero";
import { Flame, Target, Globe, Trophy, Users, Zap, Gamepad2, ShoppingBag, Handshake, type LucideIcon } from "lucide-react";

const valueIcons: Record<string, LucideIcon> = { flame: Flame, target: Target, globe: Globe, trophy: Trophy, users: Users, zap: Zap };
const ctaIcons: Record<string, LucideIcon> = { teams: Gamepad2, shop: ShoppingBag, partners: Handshake };

function StaffCard({ member }: { member: StaffMember }) {
  const [imgError, setImgError] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="relative group cursor-pointer transition-colors duration-200 hover:bg-[#fff4ea]"
      style={{ backgroundColor: "#ffffff", borderBottom: "4px solid #d6d6d1" }}
      onClick={() => setExpanded((prev) => !prev)}
    >
      {/* Image */}
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: "1/1", backgroundColor: "#2a2a2e" }}
      >
        {!imgError ? (
          <img
            src={member.image}
            alt={member.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span
              className="font-condensed font-black text-[49px] md:text-[72px] select-none"
              style={{ color: "#3a3a3f" }}
            >
              {member.name.charAt(0)}
            </span>
          </div>
        )}

        {/* Department badge */}
        <div
          className="absolute top-0 left-0 text-[11px] font-black tracking-[0.12em] uppercase px-2.5 py-1"
          style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
        >
          {member.department}
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-condensed font-black text-[24px] uppercase leading-tight text-[#0e0e10] mb-1">
          {member.name}
        </h3>
        <p
          className="text-[12px] font-black tracking-widest uppercase mb-3"
          style={{ color: "#C24E00" }}
        >
          {member.role}
        </p>

        {expanded && (
          <p
            className="text-[14px] leading-relaxed pt-3 mb-2"
            style={{ color: "#4a4a4f", borderTop: "1px solid #d6d6d1" }}
          >
            {member.bio}
          </p>
        )}

        <p className="text-[12px] mt-2" style={{ color: "#4a4a4f" }}>
          {expanded ? "Click to collapse ↑" : "Click to read bio ↓"}
        </p>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ backgroundColor: "#FF6A00" }}
      />
    </div>
  );
}

export default function AboutPage() {
  const stats = [
    { value: "2026", label: "Founded" },
    { value: "4", label: "Divisions" },
    { value: "10", label: "Athletes" },
  ];

  return (
    <div style={{ backgroundColor: "#0e0e10" }}>
      <SEO
        url="/about"
        title="About Us"
        description="Learn about Solar Flare Esports, our mission, values, and the team behind the organization."
      />

      <PageHero
        eyebrow="Our Story"
        title="About Solar Flare"
        subtitle="We started with a roster and a dream. Now we're building something that lasts."
      />

      {/* Mission statement */}
      <section style={{ borderBottom: "1px solid #2a2a2e" }}>
        <div className="max-w-275 mx-auto px-6 md:px-12 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            <div>
              <p
                className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-4"
                style={{ color: "#FF6A00" }}
              >
                Our Mission
              </p>
              <h2
                className="font-condensed font-black uppercase leading-[0.92] text-white mb-6"
                style={{ fontSize: "clamp(32px, 6vw, 72px)" }}
              >
                Compete.
                <br />
                Inspire.
                <br />
                <span style={{ color: "#FF6A00" }}>Dominate.</span>
              </h2>
              <p
                className="text-[16px] leading-relaxed mb-4"
                style={{ color: "#aaaaaa" }}
              >
                Solar Flare Esports was founded in 2026 with one belief — that
                esports deserved an organisation that treated its players like
                elite athletes, its fans like family, and its craft like a
                religion.
              </p>
              <p
                className="text-[16px] leading-relaxed"
                style={{ color: "#aaaaaa" }}
              >
                We're not just here to compete. We're here to change what people
                expect from an esports organisation — on the server, in the
                community, and in the culture.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 md:p-6 flex flex-col gap-2"
                  style={{ backgroundColor: "#FF6A00" }}
                >
                  <span
                    className="font-condensed font-black leading-none"
                    style={{
                      fontSize: "clamp(26px, 5vw, 52px)",
                      color: "#0e0e10",
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="font-condensed font-black text-[13px] tracking-[0.14em] uppercase"
                    style={{ color: "#0e0e10" }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{
        backgroundColor: "#f4f4f2",
        borderTop: "4px solid #FF6A00",
        borderBottom: "4px solid #0e0e10",
      }}>
        <div className="max-w-275 mx-auto px-6 md:px-12 py-20">
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#C24E00" }}
          >
            What We Stand For
          </p>
          <h2
            className="font-condensed font-black uppercase leading-none text-[#0e0e10] mb-12"
            style={{ fontSize: "clamp(29px, 6vw, 72px)" }}
          >
            Our Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {teamValues.map((value) => (
              <div
                key={value.title}
                className="p-8 transition-colors duration-200 hover:bg-[#fff4ea]"
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e2de",
                  borderLeft: "5px solid #FF6A00",
                }}
              >
                <div className="mb-5" style={{ color: "#C24E00" }}>{(() => { const Icon = valueIcons[value.icon] ?? Flame; return <Icon size={40} strokeWidth={1.75} />; })()}</div>
                <h3 className="font-condensed font-black text-[26px] uppercase text-[#0e0e10] mb-3">
                  {value.title}
                </h3>
                <p
                  className="text-[14px] leading-relaxed"
                  style={{ color: "#4a4a4f" }}
                >
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ borderBottom: "1px solid #2a2a2e" }}>
        <div className="max-w-275 mx-auto px-6 md:px-12 py-20">
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#FF6A00" }}
          >
            How We Got Here
          </p>
          <h2
            className="font-condensed font-black uppercase leading-none text-white mb-16"
            style={{ fontSize: "clamp(29px, 6vw, 72px)" }}
          >
            Our Journey
          </h2>

          <div className="relative">
            {/* Vertical line (solid) */}
            <div
              className="absolute left-1.75 md:left-1/2 top-0 bottom-0 w-0.75"
              style={{ backgroundColor: "#2a2a2e" }}
            />

            <div className="flex flex-col gap-12">
              {milestones.map((milestone, i) => (
                <div
                  key={`${milestone.year}-${i}`}
                  className={`relative flex items-start gap-8 md:gap-0 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div
                    className="absolute left-0 md:left-1/2 w-4 h-4 -translate-x-1.75 md:-translate-x-1.75 mt-1.5 shrink-0 z-10"
                    style={{
                      backgroundColor: "#FF6A00",
                      border: "3px solid #0e0e10",
                    }}
                  />

                  {/* Content */}
                  <div
                    className={`ml-8 md:ml-0 md:w-[calc(50%-32px)] p-7 ${
                      i % 2 === 0 ? "md:mr-8" : "md:ml-8"
                    }`}
                    style={{
                      backgroundColor: "#1a1a1d",
                      borderTop: "4px solid #FF6A00",
                    }}
                  >
                    <span
                      className="inline-block font-condensed font-black text-[15px] tracking-[0.12em] mb-3 px-3 py-1"
                      style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
                    >
                      {milestone.year}
                    </span>
                    <h3 className="font-condensed font-black text-[26px] uppercase text-white leading-tight mb-2">
                      {milestone.title}
                    </h3>
                    <p
                      className="text-[14px] leading-relaxed"
                      style={{ color: "#aaaaaa" }}
                    >
                      {milestone.description}
                    </p>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block md:w-[calc(50%-32px)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Staff */}
      <section style={{
        backgroundColor: "#f4f4f2",
        borderTop: "4px solid #FF6A00",
        borderBottom: "4px solid #0e0e10",
      }}>
        <div className="max-w-275 mx-auto px-6 md:px-12 py-20">
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#C24E00" }}
          >
            The People Behind It
          </p>
          <h2
            className="font-condensed font-black uppercase leading-[0.92] text-[#0e0e10] mb-12"
            style={{ fontSize: "clamp(29px, 6vw, 72px)" }}
          >
            Leadership &<br />
            Staff
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {staffMembers.map((member) => (
              <StaffCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section>
        <div className="max-w-275 mx-auto px-6 md:px-12 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                icon: "teams",
                title: "Follow Our Teams",
                text: "Four divisions competing across the biggest titles. Watch us play.",
                to: "/teams",
                cta: "View All Teams →",
              },
              {
                icon: "shop",
                title: "Rep the Flare",
                text: "Official Solar Flare merch. Wear the colours of the squad.",
                to: "/shop",
                cta: "Visit the Shop →",
              },
              {
                icon: "partners",
                title: "Partner With Us",
                text: "We work with brands that share our ambition. Let's build something together.",
                to: "/partners",
                cta: "Become a Partner →",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-8 flex flex-col gap-4 transition-colors duration-200 hover:bg-[#222226]"
                style={{
                  backgroundColor: "#1a1a1d",
                  borderTop: "4px solid #FF6A00",
                }}
              >
                <span style={{ color: "#FF6A00" }}>{(() => { const Icon = ctaIcons[card.icon] ?? Gamepad2; return <Icon size={36} strokeWidth={1.75} />; })()}</span>
                <h3 className="font-condensed font-black text-[26px] uppercase text-white">
                  {card.title}
                </h3>
                <p
                  className="text-[14px] leading-relaxed flex-1"
                  style={{ color: "#aaaaaa" }}
                >
                  {card.text}
                </p>
                <Link
                  to={card.to}
                  className="font-condensed font-black text-[16px] tracking-widest uppercase hover:underline"
                  style={{ color: "#FF6A00" }}
                >
                  {card.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
