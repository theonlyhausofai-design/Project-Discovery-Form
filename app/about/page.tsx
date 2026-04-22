"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Target, Eye, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Results First, Always",
    description: "Beautiful design means nothing if it doesn't convert. Every decision we make — visual, technical, or structural — is evaluated against one standard: does it move the needle?",
  },
  {
    icon: Eye,
    title: "Radical Transparency",
    description: "No vague timelines. No hidden costs. No agency BS. You'll always know exactly what we're building, why we're building it, and what it's costing you.",
  },
  {
    icon: Heart,
    title: "Craft Over Speed",
    description: "We move fast, but we never cut corners. We'd rather take an extra day to get something right than ship something we're not proud of. Our reputation is built on quality.",
  },
];

const team = [
  { name: "Alex Rivera", role: "Founder & Creative Director", gradient: "from-violet-400 to-purple-600", initials: "AR" },
  { name: "Maya Chen", role: "Head of Engineering", gradient: "from-cyan-400 to-blue-600", initials: "MC" },
  { name: "Jordan Lee", role: "Lead Conversion Strategist", gradient: "from-fuchsia-400 to-rose-600", initials: "JL" },
  { name: "Sam Torres", role: "Senior UI/UX Designer", gradient: "from-amber-400 to-orange-600", initials: "ST" },
];

export default function AboutPage() {
  const introRef = useRef(null);
  const introInView = useInView(introRef, { once: true, margin: "-60px" });

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-24 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/8 blur-[140px] rounded-full pointer-events-none" />
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-violet-400 mb-5">Our Story</span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
                We&apos;re the Agency
                <br />
                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">That Builds to Convert</span>
              </h1>
              <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed">
                The Website Department was founded on one belief: most websites are underperforming assets. We exist to fix that — and to build the kind of digital experiences that compound your growth for years.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Origin story */}
        <section ref={introRef} className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={introInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Born From Frustration With the Status Quo
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  Our founder spent three years working at a top-tier design agency, building websites that looked stunning in award submissions but flatlined on conversion metrics. Clients were paying six figures for beautiful brochures that barely moved the needle.
                </p>
                <p>
                  The Website Department was built to solve that problem. We combine the visual craft of a premium design studio with the analytical rigor of a growth consultancy — and we use AI to make both faster and smarter.
                </p>
                <p>
                  Today we work with funded startups, e-commerce brands, and enterprise teams who are done settling for average. They want websites that are genuinely their best sales rep.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={introInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { num: "2021", label: "Founded" },
                { num: "200+", label: "Projects shipped" },
                { num: "$47M+", label: "Client revenue driven" },
                { num: "4.9★", label: "Average rating" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/7 bg-white/2 p-6">
                  <div className="text-3xl font-bold text-white mb-1">{item.num}</div>
                  <div className="text-sm text-slate-500">{item.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const ref = useRef(null);
              const inView = useInView(ref, { once: true, margin: "-40px" });
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  ref={ref}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="rounded-2xl border border-white/7 bg-white/2 p-8"
                >
                  <div className="w-11 h-11 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{v.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{v.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Team */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">The People Behind the Work</h2>
            <p className="text-slate-400 max-w-xl mx-auto">A small, focused team of specialists. No account managers padding the bill — just the people doing the work.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => {
              const ref = useRef(null);
              const inView = useInView(ref, { once: true, margin: "-40px" });
              return (
                <motion.div
                  key={member.name}
                  ref={ref}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white font-bold text-xl mb-4 shadow-[0_8px_24px_rgba(0,0,0,0.4)]`}>
                    {member.initials}
                  </div>
                  <div className="font-semibold text-white text-sm">{member.name}</div>
                  <div className="text-slate-500 text-xs mt-1">{member.role}</div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 text-center border-t border-white/5">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-white mb-4">Let&apos;s Build Something Great</h2>
            <p className="text-slate-400 mb-8 text-lg">We work with a limited number of clients per quarter to keep quality high. If you&apos;re serious about growing, let&apos;s talk.</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-violet-500 text-white font-semibold shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:shadow-[0_0_50px_rgba(124,58,237,0.6)] transition-all duration-300"
            >
              Start a Conversation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
