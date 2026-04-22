"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, Pencil, Code2, Rocket } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Search,
    title: "Discovery & Strategy",
    description:
      "We dive deep into your business, audience, and competitors. Every decision we make from here is anchored in data, not guesswork. You'll know exactly what we're building and why before a single pixel is drawn.",
    detail: "2–3 days",
    color: "violet",
  },
  {
    step: "02",
    icon: Pencil,
    title: "Design & Prototype",
    description:
      "High-fidelity designs built around your brand and conversion goals. You'll see interactive prototypes before we write a single line of code — so feedback is fast and the final build is precise.",
    detail: "5–7 days",
    color: "cyan",
  },
  {
    step: "03",
    icon: Code2,
    title: "Build & Optimize",
    description:
      "Lightning-fast development in Next.js with performance baked in from day one. We run conversion tests, optimize every asset, and ensure the site is bulletproof before it ever sees a real user.",
    detail: "7–14 days",
    color: "fuchsia",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Launch & Scale",
    description:
      "Go live with full analytics, SEO structure, and monitoring in place. Post-launch we provide data-driven iteration — because the best websites are never truly finished, they just keep improving.",
    detail: "Ongoing",
    color: "emerald",
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; glow: string; line: string }> = {
  violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30",  text: "text-violet-400",  glow: "shadow-[0_0_20px_rgba(139,92,246,0.2)]",  line: "bg-violet-500/20" },
  cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",    text: "text-cyan-400",    glow: "shadow-[0_0_20px_rgba(6,182,212,0.2)]",    line: "bg-cyan-500/20" },
  fuchsia: { bg: "bg-fuchsia-500/10", border: "border-fuchsia-500/30", text: "text-fuchsia-400", glow: "shadow-[0_0_20px_rgba(217,70,239,0.2)]",  line: "bg-fuchsia-500/20" },
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-400", glow: "shadow-[0_0_20px_rgba(16,185,129,0.2)]",  line: "bg-emerald-500/20" },
};

export default function Process() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="process" className="py-28 lg:py-36 relative overflow-hidden">
      {/* Background dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: "radial-gradient(rgba(167,139,250,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030712]/60 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-400 mb-4">
            How We Work
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight">
            From Zero to Live
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              In Under 30 Days
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            A proven, fast-moving process refined across 200+ projects. No bloat. No hand-holding.
            Just focused execution from brief to launch.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical connector line */}
          <div className="absolute left-8 top-16 bottom-16 w-px bg-gradient-to-b from-violet-500/0 via-white/7 to-violet-500/0 hidden lg:hidden" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {steps.map((step, i) => {
              const ref = useRef(null);
              const inView = useInView(ref, { once: true, margin: "-60px" });
              const c = colorMap[step.color];
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.step}
                  ref={ref}
                  initial={{ opacity: 0, y: 40 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative rounded-2xl border border-white/7 bg-white/2 p-8 hover:border-white/12 hover:bg-white/4 transition-all duration-500 group overflow-hidden`}
                >
                  {/* Step number watermark */}
                  <div className="absolute -right-3 -top-4 text-[80px] font-black text-white/2 select-none leading-none pointer-events-none">
                    {step.step}
                  </div>

                  <div className="flex items-start gap-5">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-xl border ${c.bg} ${c.border} ${c.glow} flex items-center justify-center shrink-0 ${c.text} group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3">
                          <span className={`text-[11px] font-bold ${c.text} opacity-60`}>{step.step}</span>
                          <h3 className="text-lg font-bold text-white">{step.title}</h3>
                        </div>
                        <span className={`text-xs font-medium px-3 py-1 rounded-full ${c.bg} ${c.text} border ${c.border} shrink-0`}>
                          {step.detail}
                        </span>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
