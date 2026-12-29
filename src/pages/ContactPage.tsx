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

const svgProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

const socials = [
  {
    label: "X",
    href: "https://x.com",
    icon: (
      <svg {...svgProps} fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Discord",
    href: "https://discord.com",
    icon: (
      <svg {...svgProps} fill="currentColor">
        <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.07.07 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.08.08 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.08.08 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.08.08 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.292a.074.074 0 0 1 .077-.01c3.927 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.1.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg {...svgProps} fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        {...svgProps}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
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
                    {s.icon}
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
