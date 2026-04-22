"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const CALENDAR_URL = "https://api.leadconnectorhq.com/widget/bookings/jobs-booked-system";

const SERVICES = [
  { label: "Landing Page", min: "$750+" },
  { label: "Full Website", min: "$1,500+" },
  { label: "Full Website + AI Lead Gen", min: "$2,500+" },
  { label: "E-Commerce Store", min: "$1,500+" },
  { label: "AI Agents / Automations", min: "$297+" },
  { label: "Ongoing Maintenance", min: "$97/mo+" },
];

const BUDGETS = [
  "$750 – $1,500",
  "$1,500 – $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
];

const TIMELINES = [
  { label: "Under 2 weeks", note: "rush fee applies" },
  { label: "2 – 4 weeks", note: "" },
  { label: "4 – 6 weeks", note: "" },
  { label: "6 – 8 weeks", note: "" },
  { label: "No hard deadline", note: "" },
];

const BRAND_ASSETS = [
  "Logo",
  "Brand colors",
  "Brand fonts",
  "Website copy / written content",
  "Photos or images",
  "None — starting from scratch",
];

type FormData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  brandAssets: string[];
  websiteUrl: string;
  socialLinks: string;
  message: string;
};

const TOTAL_STEPS = 7;

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

export default function DiscoveryPage() {
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [form, setForm] = useState<FormData>({
    name: "", email: "", phone: "",
    service: "", budget: "", timeline: "",
    brandAssets: [], websiteUrl: "", socialLinks: "", message: "",
  });

  function next() {
    setDir(1);
    setStep((s) => s + 1);
  }
  function back() {
    setDir(-1);
    setStep((s) => s - 1);
  }
  function set(field: keyof FormData, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }
  function toggleAsset(asset: string) {
    setForm((f) => ({
      ...f,
      brandAssets: f.brandAssets.includes(asset)
        ? f.brandAssets.filter((a) => a !== asset)
        : [...f.brandAssets, asset],
    }));
  }

  const canProceed: Record<number, boolean> = {
    1: !!form.name && !!form.email && !!form.phone,
    2: !!form.service,
    3: !!form.budget,
    4: !!form.timeline,
    5: true,
    6: true,
    7: true,
  };

  const serif = { fontFamily: "var(--font-cormorant), Georgia, serif" };
  const sans = { fontFamily: "var(--font-inter), sans-serif" };

  const inputClass =
    "w-full bg-transparent border-b border-white/20 focus:border-[#C9A84C] text-white placeholder-white/30 py-3 text-lg outline-none transition-colors duration-300";

  function OptionCard({
    label,
    selected,
    onClick,
    sub,
  }: {
    label: string;
    selected: boolean;
    onClick: () => void;
    sub?: string;
  }) {
    return (
      <button
        onClick={onClick}
        className={`w-full text-left px-5 py-4 border transition-all duration-200 cursor-pointer ${
          selected
            ? "border-[#C9A84C] bg-[#C9A84C]/8 text-white"
            : "border-white/12 text-white/60 hover:border-white/30 hover:text-white"
        }`}
        style={sans}
      >
        <span className="text-sm tracking-wide">{label}</span>
        {sub && (
          <span className="block text-xs mt-0.5" style={{ color: selected ? "#C9A84C" : "rgba(255,255,255,0.3)" }}>
            {sub}
          </span>
        )}
      </button>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col" style={{ backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.04) 0%, transparent 60%)" }}>
      {/* Navbar strip */}
      <div className="flex items-center justify-between px-6 lg:px-10 h-16 border-b border-white/6">
        <Link href="/" style={serif}>
          <span className="text-white text-lg">The Website </span>
          <span style={{ color: "#C9A84C" }} className="text-lg">Department</span>
        </Link>
        <Link href="/" className="text-xs tracking-[0.15em] text-white/40 hover:text-white/70 transition-colors" style={sans}>
          ← BACK TO SITE
        </Link>
      </div>

      {/* Progress bar */}
      {!done && (
        <div className="h-px bg-white/6 relative">
          <motion.div
            className="h-full bg-[#C9A84C]"
            initial={false}
            animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      )}

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait" custom={dir}>
            {done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <p className="text-xs tracking-[0.2em] text-[#C9A84C] mb-6" style={sans}>
                  YOU&apos;RE IN
                </p>
                <h1 className="text-5xl lg:text-6xl text-white mb-6" style={{ ...serif, fontWeight: 400, lineHeight: 1.1 }}>
                  We&apos;ve got<br />
                  <em style={{ color: "#C9A84C" }}>your details.</em>
                </h1>
                <p className="text-white/50 text-base mb-10 leading-relaxed" style={sans}>
                  Now let&apos;s talk. Book your free discovery call below — we&apos;ll come prepared and ready to build.
                </p>
                <a
                  href={CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-10 py-4 text-xs tracking-[0.2em] font-semibold text-black bg-white hover:bg-[#C9A84C] transition-colors duration-300"
                  style={sans}
                >
                  BOOK YOUR DISCOVERY CALL
                </a>
              </motion.div>
            ) : (
              <motion.div
                key={step}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Step counter */}
                <p className="text-xs tracking-[0.2em] text-white/30 mb-8" style={sans}>
                  {String(step).padStart(2, "0")} / {String(TOTAL_STEPS).padStart(2, "0")}
                </p>

                {/* Step 1 — Contact */}
                {step === 1 && (
                  <div>
                    <h2 className="text-4xl lg:text-5xl text-white mb-2" style={{ ...serif, fontWeight: 400 }}>
                      Let&apos;s get<br />
                      <em style={{ color: "#C9A84C" }}>acquainted.</em>
                    </h2>
                    <p className="text-white/40 text-sm mb-10" style={sans}>We&apos;ll use this to reach out and confirm your call.</p>
                    <div className="flex flex-col gap-8">
                      <input
                        className={inputClass}
                        style={sans}
                        placeholder="Full Name"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                      />
                      <input
                        className={inputClass}
                        style={sans}
                        type="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                      />
                      <input
                        className={inputClass}
                        style={sans}
                        type="tel"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {/* Step 2 — Service */}
                {step === 2 && (
                  <div>
                    <h2 className="text-4xl lg:text-5xl text-white mb-2" style={{ ...serif, fontWeight: 400 }}>
                      What are you<br />
                      <em style={{ color: "#C9A84C" }}>building?</em>
                    </h2>
                    <p className="text-white/40 text-sm mb-10" style={sans}>Select the service that fits your vision.</p>
                    <div className="flex flex-col gap-3">
                      {SERVICES.map(({ label, min }) => (
                        <OptionCard
                          key={label}
                          label={label}
                          sub={`Starting at ${min}`}
                          selected={form.service === label}
                          onClick={() => { set("service", label); set("budget", ""); }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3 — Budget */}
                {step === 3 && (
                  <div>
                    <h2 className="text-4xl lg:text-5xl text-white mb-2" style={{ ...serif, fontWeight: 400 }}>
                      What&apos;s your<br />
                      <em style={{ color: "#C9A84C" }}>investment level?</em>
                    </h2>
                    <p className="text-white/40 text-sm mb-10" style={sans}>This helps us scope the right solution for you.</p>
                    <div className="flex flex-col gap-3">
                      {BUDGETS.map((opt) => (
                        <OptionCard
                          key={opt}
                          label={opt}
                          selected={form.budget === opt}
                          onClick={() => set("budget", opt)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 4 — Timeline */}
                {step === 4 && (
                  <div>
                    <h2 className="text-4xl lg:text-5xl text-white mb-2" style={{ ...serif, fontWeight: 400 }}>
                      When do you<br />
                      <em style={{ color: "#C9A84C" }}>need this live?</em>
                    </h2>
                    <p className="text-white/40 text-sm mb-10" style={sans}>Rush timelines under 2 weeks are subject to an expedite fee.</p>
                    <div className="flex flex-col gap-3">
                      {TIMELINES.map(({ label, note }) => (
                        <OptionCard
                          key={label}
                          label={label}
                          sub={note}
                          selected={form.timeline === label}
                          onClick={() => set("timeline", label)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 5 — Brand assets */}
                {step === 5 && (
                  <div>
                    <h2 className="text-4xl lg:text-5xl text-white mb-2" style={{ ...serif, fontWeight: 400 }}>
                      What do you<br />
                      <em style={{ color: "#C9A84C" }}>already have?</em>
                    </h2>
                    <p className="text-white/40 text-sm mb-10" style={sans}>Select everything you have ready to go.</p>
                    <div className="flex flex-col gap-3">
                      {BRAND_ASSETS.map((asset) => (
                        <OptionCard
                          key={asset}
                          label={asset}
                          selected={form.brandAssets.includes(asset)}
                          onClick={() => toggleAsset(asset)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 6 — Online presence */}
                {step === 6 && (
                  <div>
                    <h2 className="text-4xl lg:text-5xl text-white mb-2" style={{ ...serif, fontWeight: 400 }}>
                      Let us see<br />
                      <em style={{ color: "#C9A84C" }}>what you&apos;ve got.</em>
                    </h2>
                    <p className="text-white/40 text-sm mb-10" style={sans}>Helps us understand your brand before the call. Both optional.</p>
                    <div className="flex flex-col gap-8">
                      <div>
                        <label className="block text-xs tracking-[0.12em] text-white/30 mb-3" style={sans}>CURRENT WEBSITE</label>
                        <input
                          className={inputClass}
                          style={sans}
                          placeholder="https://yourwebsite.com"
                          value={form.websiteUrl}
                          onChange={(e) => set("websiteUrl", e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-xs tracking-[0.12em] text-white/30 mb-3" style={sans}>SOCIAL MEDIA LINKS</label>
                        <textarea
                          className={`${inputClass} resize-none`}
                          style={{ ...sans, minHeight: "80px" }}
                          placeholder="Instagram, TikTok, Facebook, LinkedIn..."
                          value={form.socialLinks}
                          onChange={(e) => set("socialLinks", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 7 — Final message */}
                {step === 7 && (
                  <div>
                    <h2 className="text-4xl lg:text-5xl text-white mb-2" style={{ ...serif, fontWeight: 400 }}>
                      Anything<br />
                      <em style={{ color: "#C9A84C" }}>else we should know?</em>
                    </h2>
                    <p className="text-white/40 text-sm mb-10" style={sans}>Vision, goals, inspiration — tell us everything.</p>
                    <textarea
                      className={`${inputClass} resize-none`}
                      style={{ ...sans, minHeight: "160px" }}
                      placeholder="The more context, the better our call..."
                      value={form.message}
                      onChange={(e) => set("message", e.target.value)}
                    />
                  </div>
                )}

                {/* Navigation */}
                <div className="flex items-center justify-between mt-12">
                  {step > 1 ? (
                    <button
                      onClick={back}
                      className="text-xs tracking-[0.15em] text-white/30 hover:text-white/60 transition-colors cursor-pointer"
                      style={sans}
                    >
                      ← BACK
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < TOTAL_STEPS ? (
                    <button
                      onClick={next}
                      disabled={!canProceed[step]}
                      className={`px-8 py-3.5 text-xs tracking-[0.15em] font-semibold transition-all duration-300 cursor-pointer ${
                        canProceed[step]
                          ? "bg-white text-black hover:bg-[#C9A84C]"
                          : "bg-white/10 text-white/20 cursor-not-allowed"
                      }`}
                      style={sans}
                    >
                      CONTINUE →
                    </button>
                  ) : (
                    <div className="flex flex-col items-end gap-2">
                      {submitError && (
                        <p className="text-red-400 text-xs" style={sans}>{submitError}</p>
                      )}
                      <button
                        disabled={submitting}
                        onClick={async () => {
                          setSubmitting(true);
                          setSubmitError("");
                          try {
                            const res = await fetch("/api/discovery", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify(form),
                            });
                            if (!res.ok) throw new Error("Submission failed");
                            setDone(true);
                          } catch {
                            setSubmitError("Something went wrong. Please try again.");
                          } finally {
                            setSubmitting(false);
                          }
                        }}
                        className={`px-8 py-3.5 text-xs tracking-[0.15em] font-semibold transition-colors duration-300 cursor-pointer ${
                          submitting ? "bg-white/40 text-black/40" : "bg-white text-black hover:bg-[#C9A84C]"
                        }`}
                        style={sans}
                      >
                        {submitting ? "SENDING..." : "SUBMIT →"}
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
