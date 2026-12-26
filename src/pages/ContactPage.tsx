import SEO from "../components/SEO";
import { api } from "../lib/api";
import { useState } from "react";
import { MessageCircle, Briefcase, Check } from "lucide-react";
import { contactDepartments } from "../data/siteData";
import PageHero from "../components/PageHero";

type FormState = {
  name: string;
  email: string;
  department: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<FormState> & {
  apiError?: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  department: "",
  subject: "",
  message: "",
};

// Press & Media and Careers are hidden for now
const departments = contactDepartments.filter(
  (d) => d.id !== "press" && d.id !== "careers",
);

const deptIcons: Record<string, React.ReactNode> = {
  general: <MessageCircle size={28} />,
  partnerships: <Briefcase size={28} />,
};

const socials = [
  { label: "X", symbol: "𝕏", href: "https://x.com" },
  { label: "Discord", symbol: "◈", href: "https://discord.com" },
  { label: "YouTube", symbol: "▶", href: "https://youtube.com" },
  { label: "Instagram", symbol: "◻", href: "https://instagram.com" },
];

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email";
    if (!form.department) next.department = "Please select a department";
    if (!form.subject.trim()) next.subject = "Subject is required";
    if (!form.message.trim()) next.message = "Message is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});

    try {
      await api.post("/api/contact", {
        name: form.name,
        email: form.email,
        department: form.department,
        subject: form.subject,
        message: form.message,
      });
      setSubmitted(true);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong";
      setErrors((prev) => ({ ...prev, apiError: message }));
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    "w-full text-white text-[15px] px-4 py-3.5 outline-none transition-colors duration-200 placeholder:text-[#777777] bg-[#1a1a1d] border-2 focus:border-[#FF6A00]";

  const borderFor = (key: keyof FormState) =>
    errors[key] ? "border-[#ff6b6b]" : "border-[#3a3a3f]";

  const labelClass =
    "block font-condensed font-black text-[14px] tracking-[0.14em] uppercase mb-2 text-[#aaaaaa]";

  const fieldError = (key: keyof FormState) =>
    errors[key] ? (
      <p className="text-[13px] mt-1.5" style={{ color: "#ff6b6b" }}>
        {errors[key]}
      </p>
    ) : null;

  return (
    <div style={{ backgroundColor: "#0e0e10" }}>
      <SEO
        url="/contact"
        title="Contact Us"
        description="Get in touch with Solar Flare Esports for business enquiries, partnerships, or general questions."
      />
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle="Whether it's business or just a question, we're here."
      />

      <section className="max-w-275 mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-16">
          {/* Left — departments */}
          <div>
            <p
              className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-5"
              style={{ color: "#FF6A00" }}
            >
              Departments
            </p>
            <div className="flex flex-col gap-3">
              {departments.map((dept) => {
                const selected = form.department === dept.id;
                return (
                  <div
                    key={dept.id}
                    className="p-6 cursor-pointer transition-colors duration-200 hover:bg-[#222226]"
                    style={{
                      backgroundColor: "#1a1a1d",
                      borderLeft: selected
                        ? "5px solid #FF6A00"
                        : "5px solid #2a2a2e",
                    }}
                    onClick={() =>
                      setForm((prev) => ({ ...prev, department: dept.id }))
                    }
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className="shrink-0 mt-1"
                        style={{ color: "#FF6A00" }}
                      >
                        {deptIcons[dept.id] ?? dept.icon}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-condensed font-black text-[22px] uppercase text-white leading-tight mb-1">
                          {dept.title}
                        </h3>
                        <p
                          className="text-[14px] leading-relaxed mb-3"
                          style={{ color: "#aaaaaa" }}
                        >
                          {dept.description}
                        </p>
                        <a
                          href={`mailto:${dept.email}`}
                          className="text-[13px] font-bold hover:underline"
                          style={{ color: "#FF6A00" }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {dept.email}
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Socials */}
            <div className="mt-10">
              <p
                className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-4"
                style={{ color: "#aaaaaa" }}
              >
                Find Us Online
              </p>
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 flex items-center justify-center text-[15px] text-white hover:bg-[#FF6A00] transition-colors duration-200"
                    style={{ backgroundColor: "#2a2a2e" }}
                  >
                    {s.symbol}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div>
            <p
              className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-5"
              style={{ color: "#FF6A00" }}
            >
              Send a Message
            </p>

            {submitted ? (
              <div
                className="p-12 flex flex-col items-center text-center"
                style={{
                  backgroundColor: "#1a1a1d",
                  borderTop: "4px solid #FF6A00",
                }}
              >
                <div
                  className="w-16 h-16 flex items-center justify-center mb-6"
                  style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
                >
                  <Check size={32} strokeWidth={3} />
                </div>
                <h3 className="font-condensed font-black text-[34px] uppercase text-white mb-3">
                  Message Sent
                </h3>
                <p
                  className="text-[15px] leading-relaxed max-w-sm mb-8"
                  style={{ color: "#aaaaaa" }}
                >
                  Thanks for reaching out. We'll get back to you within 2
                  business days.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initialForm);
                  }}
                  className="font-condensed font-black text-[16px] tracking-widest uppercase text-white px-9 py-3 hover:brightness-110 transition-all duration-200"
                  style={{ backgroundColor: "#FF6A00" }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5 p-6 md:p-8"
                style={{
                  backgroundColor: "#141416",
                  borderTop: "4px solid #FF6A00",
                }}
              >
                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`${inputBase} ${borderFor("name")}`}
                    />
                    {fieldError("name")}
                  </div>
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`${inputBase} ${borderFor("email")}`}
                    />
                    {fieldError("email")}
                  </div>
                </div>

                {/* Department */}
                <div>
                  <label className={labelClass}>Department</label>
                  <select
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    className={`${inputBase} ${borderFor("department")}`}
                  >
                    <option value="" disabled>
                      Select a department...
                    </option>
                    {departments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.title}
                      </option>
                    ))}
                  </select>
                  {fieldError("department")}
                </div>

                {/* Subject */}
                <div>
                  <label className={labelClass}>Subject</label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className={`${inputBase} ${borderFor("subject")}`}
                  />
                  {fieldError("subject")}
                </div>

                {/* Message */}
                <div>
                  <label className={labelClass}>Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Tell us what's on your mind..."
                    className={`${inputBase} resize-none ${borderFor("message")}`}
                  />
                  {fieldError("message")}
                </div>

                {/* API error */}
                {errors.apiError && (
                  <div
                    className="px-4 py-3"
                    style={{
                      backgroundColor: "#2a1517",
                      border: "2px solid #ff6b6b",
                    }}
                  >
                    <p className="text-[14px]" style={{ color: "#ff6b6b" }}>
                      {errors.apiError}
                    </p>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="self-start px-10 py-4 font-condensed font-black text-[18px] tracking-widest uppercase text-white hover:brightness-110 transition-all duration-200 disabled:cursor-not-allowed flex items-center gap-3"
                  style={{ backgroundColor: loading ? "#b34a00" : "#FF6A00" }}
                >
                  {loading ? (
                    <>
                      <span
                        className="w-4 h-4 rounded-full animate-spin"
                        style={{
                          border: "2px solid #ffb98a",
                          borderTopColor: "#FFFFFF",
                        }}
                      />
                      Sending...
                    </>
                  ) : (
                    "Send Message →"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
