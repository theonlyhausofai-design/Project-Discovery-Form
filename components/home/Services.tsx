"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Wand2, BarChart3, Zap, TrendingUp, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Wand2,
    title: "AI-Enhanced Design",
    description:
      "Websites that don't just look stunning — they think. Our AI-powered designs adapt to user behavior, personalize experiences, and guide visitors toward conversion with surgical precision.",
    features: ["Dynamic personalization", "Behavioral UX", "Brand-aligned AI generation"],
    accent: "from-violet-500/20 to-violet-500/5",
    iconBg: "bg-violet-500/10 border-violet-500/20 text-violet-400",
    tag: "Design",
  },
  {
    icon: BarChart3,
    title: "Conversion Architecture",
    description:
      "Every pixel is placed with intent. We engineer your site's structure, copy, and flow around one goal: turning visitors into paying customers — faster and more reliably.",
    features: ["CRO-first wireframing", "A/B test infrastructure", "Heatmap-driven iteration"],
    accent: "from-cyan-500/20 to-cyan-500/5",
    iconBg: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
    tag: "Growth",
  },
  {
    icon: Zap,
    title: "Performance Engineering",
    description:
      "A 1-second delay costs you 7% in conversions. We obsess over every millisecond — sub-2s load times, 99+ Lighthouse scores, and edge-optimized delivery as standard.",
    features: ["Sub-2s load guarantee", "Core Web Vitals mastery", "Edge CDN deployment"],
    accent: "from-amber-500/20 to-amber-500/5",
    iconBg: "bg-amber-500/10 border-amber-500/20 text-amber-400",
    tag: "Tech",
  },
  {
    icon: TrendingUp,
    title: "Growth Systems",
    description:
      "We don't just build and leave. Every site ships with built-in analytics, SEO infrastructure, and automation workflows that compound your growth month over month.",
    features: ["Full-funnel analytics", "Technical SEO baked in", "Marketing automation"],
    accent: "from-emerald-500/20 to-emerald-500/5",
    iconBg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    tag: "Scale",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl border border-white/7 bg-white/2 p-8 hover:border-white/14 hover:bg-white/4 transition-all duration-500 overflow-hidden cursor-default"
    >
      {/* Gradient top accent */}
      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${service.accent}`} />

      {/* Hover glow */}
      <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      <div className="relative z-10">
        {/* Tag + Icon */}
        <div className="flex items-start justify-between mb-6">
          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${service.iconBg} group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600 bg-white/4 border border-white/6 px-3 py-1.5 rounded-full">
            {service.tag}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">{service.description}</p>

        {/* Features */}
        <ul className="space-y-2.5 mb-6">
          {service.features.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-sm text-slate-500">
              <span className="w-1 h-1 rounded-full bg-violet-400/60 shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="flex items-center gap-1.5 text-sm font-medium text-slate-500 group-hover:text-violet-400 transition-colors duration-300">
          Learn more
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="services" className="py-28 lg:py-36 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-violet-400 mb-4">
            What We Build
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight">
            Everything Your Website
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Needs to Win
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            We combine AI-powered design, conversion science, and performance engineering
            into one cohesive system — built to grow with you.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
