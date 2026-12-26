import { useState } from "react";
import { api } from "../lib/api";
import { Sparkles } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

const interests = [
  "Free Fire",
  "Chess",
  "eFootball",
  "EA FC 27",
  "Merch Drops",
  "Events",
];

const perks = [
  "Match results & highlights",
  "Early access to merch drops",
  "Team and roster news",
  "Tournament previews & predictions",
];

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const toggleInterest = (item: string) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    );
  };

  const validate = () => {
    if (!email.trim()) return "Email address is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return "Enter a valid email address.";
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setStatus("loading");

    try {
      await api.post("/api/newsletter/subscribe", {
        email,
        interests: selected,
      });
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStatus("idle");
    }
  };

  return (
    <div style={{ backgroundColor: "#0e0e10", borderTop: "4px solid #FF6A00" }}>
      <div className="max-w-275 mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left — copy */}
          <div>
            <p
              className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-4"
              style={{ color: "#FF6A00" }}
            >
              Stay in the Loop
            </p>

            <h2
              className="font-condensed font-black uppercase leading-[0.92] text-white mb-5"
              style={{ fontSize: "clamp(44px, 7vw, 84px)" }}
            >
              Never Miss
              <br />
              <span style={{ color: "#FF6A00" }}>A Flare</span>
            </h2>

            <p
              className="text-[16px] leading-relaxed max-w-md mb-8"
              style={{ color: "#aaaaaa" }}
            >
              Get match results, roster news and merch drops delivered straight
              to your inbox. No spam, ever.
            </p>

            <div className="flex flex-col gap-3">
              {perks.map((text) => (
                <div key={text} className="flex items-center gap-3">
                  <Sparkles size={18} style={{ color: "#FF6A00" }} />
                  <p className="text-[14px] text-white">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div
            className="p-8 md:p-10"
            style={{
              backgroundColor: "#1a1a1d",
              borderTop: "4px solid #FFB800",
            }}
          >
            {status === "success" ? (
              <div className="flex flex-col items-center text-center py-8">
                <div
                  className="w-16 h-16 flex items-center justify-center text-2xl mb-6"
                  style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
                >
                  ✓
                </div>
                <h3 className="font-condensed font-black text-[32px] uppercase text-white mb-3">
                  You're In!
                </h3>
                <p
                  className="text-[15px] leading-relaxed max-w-xs mb-6"
                  style={{ color: "#aaaaaa" }}
                >
                  Welcome to the Solar Flare newsletter. Check your inbox for a
                  confirmation email.
                </p>
                <button
                  onClick={() => {
                    setStatus("idle");
                    setEmail("");
                    setSelected([]);
                  }}
                  className="font-condensed font-black text-[15px] tracking-widest uppercase hover:underline"
                  style={{ color: "#FF6A00" }}
                >
                  Subscribe another email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-condensed font-black text-[30px] uppercase text-white mb-1">
                  Subscribe Free
                </h3>
                <p className="text-[14px] mb-7" style={{ color: "#aaaaaa" }}>
                  Get the latest from Solar Flare Esports.
                </p>

                {/* Email input */}
                <div className="mb-5">
                  <label
                    className="block font-condensed font-black text-[13px] tracking-[0.14em] uppercase mb-2"
                    style={{ color: "#aaaaaa" }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    placeholder="you@example.com"
                    className="w-full text-white text-[15px] px-4 py-3.5 outline-none transition-colors duration-200 placeholder:text-[#777777] focus:border-[#FF6A00]"
                    style={{
                      backgroundColor: "#0e0e10",
                      border: error ? "2px solid #ff6b6b" : "2px solid #3a3a3f",
                    }}
                  />
                  {error && (
                    <p
                      className="text-[13px] mt-2"
                      style={{ color: "#ff6b6b" }}
                    >
                      {error}
                    </p>
                  )}
                </div>

                {/* Interests */}
                <div className="mb-7">
                  <label
                    className="block font-condensed font-black text-[13px] tracking-[0.14em] uppercase mb-3"
                    style={{ color: "#aaaaaa" }}
                  >
                    I'm interested in (optional)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((item) => {
                      const on = selected.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleInterest(item)}
                          className="font-condensed font-black text-[14px] tracking-[0.08em] uppercase px-4 py-2 transition-colors duration-200"
                          style={{
                            backgroundColor: on ? "#FF6A00" : "#0e0e10",
                            color: on ? "#0e0e10" : "#FFFFFF",
                            border: on
                              ? "2px solid #FF6A00"
                              : "2px solid #3a3a3f",
                          }}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-4 font-condensed font-black text-[18px] tracking-widest uppercase text-white hover:brightness-110 transition-all duration-200 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  style={{
                    backgroundColor:
                      status === "loading" ? "#b34a00" : "#FF6A00",
                  }}
                >
                  {status === "loading" ? (
                    <>
                      <span
                        className="w-4 h-4 rounded-full animate-spin"
                        style={{
                          border: "2px solid #ffb98a",
                          borderTopColor: "#FFFFFF",
                        }}
                      />
                      Subscribing...
                    </>
                  ) : (
                    "Subscribe to the Newsletter →"
                  )}
                </button>

                <p
                  className="text-[12px] mt-4 leading-relaxed text-center"
                  style={{ color: "#aaaaaa" }}
                >
                  By subscribing you agree to our{" "}
                  <a
                    href="/privacy"
                    className="underline hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </a>
                  . Unsubscribe anytime.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
