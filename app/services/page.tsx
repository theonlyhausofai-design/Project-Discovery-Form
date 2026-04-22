"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Check, Wand2, BarChart3, Zap, TrendingUp, Globe, Code2 } from "lucide-react";

const services = [
  {
    id: "design",
    icon: Wand2,
    title: "AI-Enhanced Design",
    tagline: "Websites that think as beautifully as they look.",
    description:
      "We fuse world-class visual design with AI-driven personalization to create websites that feel unique to every visitor. From motion design to micro-interactions, every element is intentional.",
    includes: [
      "Full brand identity integration",
      "AI-personalized user journeys",
      "Motion design & microinteractions",
      "Mobile-first responsive design",
      "Accessibility (WCAG 2.1 AA)",
      "Interactive prototyping",
    ],
    accent: "violet",
  },
  {
    id: "conversion",
    icon: BarChart3,
    title: "Conversion Architecture",
    tagline: "Every click. Every scroll. Engineered to convert.",
    description:
      "We treat your website as a sales system, not a brochure. Using CRO principles, behavioral data, and relentless iteration, we build pages that consistently outperform industry benchmarks.",
    includes: [
      "CRO-first information architecture",
      "High-converting copy & messaging",
      "A/B testing infrastructure",
      "Heatmap & session recording setup",
      "Landing page optimization",
      "Checkout & funnel engineering",
    ],
    accent: "cyan",
  },
  {
    id: "performance",
    icon: Zap,
    title: "Performance Engineering",
    tagline: "Sub-2 second loads. 99+ Lighthouse. Guaranteed.",
    description:
      "Speed is a conversion lever. Our engineers obsess over every byte — image optimization, edge caching, code splitting, and server architecture that keeps your site blazing-fast at any scale.",
    includes: [
      "Core Web Vitals optimization",
      "Edge CDN configuration",
      "Image & asset pipeline",
      "Code splitting & lazy loading",
      "Server-side rendering (SSR/SSG)",
      "Monthly performance monitoring",
    ],
    accent: "amber",
  },
  {
    id: "growth",
    icon: TrendingUp,
    title: "Growth Systems",
    tagline: "Launch with the infrastructure to scale.",
    description:
      "We don't hand you a website and wave goodbye. Every project ships with analytics, SEO foundations, and marketing automation — so the site compounds in value from day one.",
    includes: [
      "Technical SEO infrastructure",
      "GA4 + conversion tracking",
      "CRM & automation integrations",
      "Email capture & nurture flows",
      "Schema markup & structured data",
      "Monthly growth reporting",
    ],
    accent: "emerald",
  },
  {
    id: "platforms",
    icon: Globe,
    title: "Platform Development",
    tagline: "Beyond brochure sites. Real web applications.",
    description:
      "From SaaS dashboards to e-commerce platforms, we build full-stack web applications that scale. Next.js, TypeScript, and modern infrastructure — built to enterprise standards.",
    includes: [
      "Next.js full-stack development",
      "Custom CMS integrations",
      "E-commerce (Shopify, custom)",
      "SaaS product development",
      "API design & integrations",
      "Database architecture",
    ],
    accent: "fuchsia",
  },
  {
    id: "retainer",
    icon: Code2,
    title: "Ongoing Retainer",
    tagline: "Your dedicated web team, without the overhead.",
    description:
      "Retain us monthly for continuous iteration, new landing pages, feature development, and technical support. Think of us as your on-demand senior web team — without the full-time cost.",
    includes: [
      "Dedicated project manager",
      "Unlimited design revisions",
      "Monthly CRO experiments",
      "Priority support & bug fixes",
      "Quarterly strategy reviews",
      "New page builds included",
    ],
    accent: "rose",
  },
];

const accentMap: Record<string, { bg: string; border: string; text: string; iconBg: string }> = {
  violet:  { bg: "bg-violet-500/8",  border: "border-violet-500/20",  text: "text-violet-400",  iconBg: "bg-violet-500/10 border-violet-500/20 text-violet-400" },
  cyan:    { bg: "bg-cyan-500/8",    border: "border-cyan-500/20",    text: "text-cyan-400",    iconBg: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400" },
  amber:   { bg: "bg-amber-500/8",   border: "border-amber-500/20",   text: "text-amber-400",   iconBg: "bg-amber-500/10 border-amber-500/20 text-amber-400" },
  emerald: { bg: "bg-emerald-500/8", border: "border-emerald-500/20", text: "text-emerald-400", iconBg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" },
  fuchsia: { bg: "bg-fuchsia-500/8", border: "border-fuchsia-500/20", text: "text-fuchsia-400", iconBg: "bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-400" },
  rose:    { bg: "bg-rose-500/8",    border: "border-rose-500/20",    text: "text-rose-400",    iconBg: "bg-rose-500/10 border-rose-500/20 text-rose-400" },
};

function ServiceBlock({ service, index }: { service: (typeof services)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const c = accentMap[service.accent];
  const Icon = service.icon;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      id={service.id}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 border-b border-white/5 last:border-0 ${!isEven ? "lg:[direction:rtl]" : ""}`}
    >
      <div className={!isEven ? "lg:[direction:ltr]" : ""}>
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${c.bg} ${c.border} border mb-5`}>
          <Icon className={`w-3.5 h-3.5 ${c.text}`} />
          <span className={`text-xs font-semibold ${c.text}`}>{service.title}</span>
        </div>
        <h3 className="text-3xl lg:text-4xl font-bold text-white mb-3 tracking-tight">{service.tagline}</h3>
        <p className="text-slate-400 text-base leading-relaxed mb-8">{service.description}</p>
        <Link
          href="/contact"
          className={`inline-flex items-center gap-2 text-sm font-semibold ${c.text} hover:opacity-80 transition-opacity`}
        >
          Get a quote <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className={`rounded-2xl border border-white/7 bg-white/2 p-8 ${!isEven ? "lg:[direction:ltr]" : ""}`}>
        <div className="text-xs font-bold uppercase tracking-widest text-slate-600 mb-5">What&apos;s Included</div>
        <ul className="space-y-3">
          {service.includes.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm text-slate-300">
              <span className={`w-5 h-5 rounded-full ${c.bg} ${c.border} border flex items-center justify-center shrink-0`}>
                <Check className={`w-2.5 h-2.5 ${c.text}`} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-radial from-violet-600/8 via-transparent to-transparent pointer-events-none" />
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-violet-400 mb-5">Our Services</span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
                Web Services Built
                <br />
                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">to Drive Revenue</span>
              </h1>
              <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
                Every service is designed to work together. Design, conversion, performance, and growth — one unified system for building websites that actually work.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services list */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
          {services.map((service, i) => (
            <ServiceBlock key={service.id} service={service} index={i} />
          ))}
        </section>

        {/* CTA */}
        <section className="py-24 bg-gradient-to-b from-transparent to-violet-600/4 text-center">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-white mb-4">Not Sure Where to Start?</h2>
            <p className="text-slate-400 mb-8 text-lg">Book a free strategy call and we&apos;ll recommend the right service mix for your goals and budget.</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-violet-500 text-white font-semibold text-base shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:shadow-[0_0_50px_rgba(124,58,237,0.6)] transition-all duration-300"
            >
              Book a Free Strategy Call <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
