"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "The Website Department didn't just build us a website — they built us a revenue machine. Within 90 days of launch, our inbound leads tripled and our close rate jumped from 12% to 31%. That's not design, that's a growth system.",
    author: "Marcus Chen",
    role: "CEO",
    company: "Vertex Capital",
    avatar: "MC",
    gradient: "from-violet-400 to-purple-600",
    metric: "+312% leads",
  },
  {
    quote:
      "I've worked with five agencies in the past three years. None of them came close to what TWD delivered. The attention to detail, the speed, the actual understanding of conversion psychology — it's a completely different level of work.",
    author: "Sophia Williams",
    role: "Founder",
    company: "Orbit Brands",
    avatar: "SW",
    gradient: "from-cyan-400 to-blue-600",
    metric: "2.8x revenue",
  },
  {
    quote:
      "We went from a bounce rate of 74% to 31% after the redesign. Our Google Ads cost-per-acquisition dropped by 60% because the landing pages actually convert. The ROI has been extraordinary — easily 15x our investment.",
    author: "Jordan Park",
    role: "Head of Growth",
    company: "Stellarwave",
    avatar: "JP",
    gradient: "from-fuchsia-400 to-rose-600",
    metric: "60% lower CPA",
  },
  {
    quote:
      "Our Shopify store was bleeding money on paid traffic. TWD rebuilt our product pages and checkout flow in three weeks. Revenue per visitor is up 189% and we just had our best quarter ever. These guys are worth every penny.",
    author: "Aisha Okonkwo",
    role: "Co-founder",
    company: "Lumina Commerce",
    avatar: "AO",
    gradient: "from-amber-400 to-orange-600",
    metric: "+189% RPV",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  const t = testimonials[active];

  return (
    <section id="work" className="py-28 lg:py-36 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-600/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-fuchsia-400 mb-4">
            Client Results
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight">
            Don&apos;t Take Our Word
            <br />
            <span className="bg-gradient-to-r from-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
              Take Theirs
            </span>
          </h2>
        </motion.div>

        {/* Testimonial card */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 40, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl border border-white/8 bg-white/2 p-8 lg:p-12 overflow-hidden"
            >
              {/* Top glow */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

              {/* Ambient glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/5 blur-[60px] pointer-events-none rounded-full" />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-6 mb-8">
                  <Quote className="w-10 h-10 text-violet-500/30 shrink-0 mt-1" />
                  <span className={`text-sm font-bold px-4 py-2 rounded-full bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent border border-white/8 bg-white/4`}>
                    {t.metric}
                  </span>
                </div>

                <blockquote className="text-xl lg:text-2xl text-slate-200 leading-relaxed font-light mb-10">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{t.author}</div>
                    <div className="text-slate-500 text-sm">
                      {t.role}, {t.company}
                    </div>
                  </div>
                  <div className="ml-auto flex">
                    {[1,2,3,4,5].map((s) => (
                      <span key={s} className="text-amber-400 text-base">★</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === active
                      ? "w-8 h-2 bg-violet-500"
                      : "w-2 h-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-white/8 bg-white/4 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-all duration-200"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-white/8 bg-white/4 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-all duration-200"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mini cards row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {testimonials.map((t, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              className={`text-left p-5 rounded-2xl border transition-all duration-300 ${
                i === active
                  ? "border-violet-500/30 bg-violet-500/6"
                  : "border-white/6 bg-white/2 hover:border-white/10 hover:bg-white/4"
              }`}
            >
              <div className={`text-lg font-bold mb-1 bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}>
                {t.metric}
              </div>
              <div className="text-xs text-slate-500 truncate">{t.company}</div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
