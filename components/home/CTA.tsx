"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CalendarCheck, Shield, Zap } from "lucide-react";

const guarantees = [
  { icon: CalendarCheck, text: "Launch in 30 days or it&apos;s free" },
  { icon: Shield, text: "60-day post-launch support included" },
  { icon: Zap, text: "99+ Lighthouse score guaranteed" },
];

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-28 lg:py-36 relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-violet-600/10 blur-[140px] rounded-full" />
        <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] bg-cyan-500/6 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/3 w-[250px] h-[250px] bg-fuchsia-500/6 blur-[100px] rounded-full" />
      </div>

      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: "linear-gradient(rgba(167,139,250,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-violet-400 mb-6">
            Ready to Grow?
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-none">
            Your Future Website
            <br />
            <span
              className="bg-gradient-to-r from-violet-400 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent"
              style={{ backgroundSize: "200% auto", animation: "gradient-shift 5s ease infinite" }}
            >
              Starts Today.
            </span>
          </h2>

          <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Book a free 30-minute strategy call. We&apos;ll audit your current site, identify your biggest conversion leaks, and map out exactly what a new build would do for your revenue.
          </p>

          {/* Primary CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 px-10 py-5 rounded-full bg-gradient-to-r from-violet-600 to-violet-500 text-white font-bold text-lg shadow-[0_0_40px_rgba(124,58,237,0.5)] hover:shadow-[0_0_60px_rgba(124,58,237,0.7)] transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">Book Your Free Strategy Call</span>
              <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <span className="absolute inset-0 bg-gradient-to-r from-violet-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-5 rounded-full border border-white/10 text-slate-300 hover:text-white hover:border-white/20 hover:bg-white/4 transition-all duration-300 text-lg font-medium"
            >
              View Services
            </Link>
          </div>

          {/* Guarantees */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8"
          >
            {guarantees.map((g, i) => {
              const Icon = g.icon;
              return (
                <div key={i} className="flex items-center gap-2.5 text-sm text-slate-500">
                  <Icon className="w-4 h-4 text-violet-400/60 shrink-0" />
                  <span dangerouslySetInnerHTML={{ __html: g.text }} />
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% center; }
          50% { background-position: 100% center; }
        }
      `}</style>
    </section>
  );
}
