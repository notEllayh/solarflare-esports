import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { Link } from "react-router-dom";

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

      <section className="max-w-275 mx-auto px-6 md:px-12 py-16">
        <div
          className="p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          style={{ backgroundColor: "#1a1a1d", borderTop: "4px solid #FF6A00" }}
        >
          <div>
            <p
              className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
              style={{ color: "#FF6A00" }}
            >
              Work With Us
            </p>
            <h3
              className="font-condensed font-black uppercase leading-none text-white"
              style={{ fontSize: "clamp(36px, 5vw, 56px)" }}
            >
              Become a Partner
            </h3>
            <p
              className="text-[16px] mt-4 max-w-md leading-relaxed"
              style={{ color: "#aaaaaa" }}
            >
              We work with brands that share our ambition. If you believe in
              what Solar Flare is building, we'd love to talk.
            </p>
          </div>

          <Link
            to="/contact"
            className="shrink-0 px-10 py-4 font-condensed font-black text-[18px] tracking-widest uppercase text-white hover:brightness-110 transition-all duration-200"
            style={{ backgroundColor: "#FF6A00" }}
          >
            Get in Touch →
          </Link>
        </div>
      </section>
    </>
  );
}
