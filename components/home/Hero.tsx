"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Play } from "lucide-react";

/* ── Floating particle canvas ─────────────────────────── */
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      r: number; opacity: number; color: string;
    }> = [];

    const colors = ["rgba(167,139,250", "rgba(34,211,238", "rgba(232,121,249"];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color},${p.opacity})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(167,139,250,${(1 - dist / 100) * 0.08})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
}

/* ── Animated headline ────────────────────────────────── */
const headline = ["Your Website", "Should Be Your", "Best Sales Rep."];

function AnimatedHeadline() {
  return (
    <div className="mb-6">
      {headline.map((line, li) => (
        <div key={li} className="overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.3 + li * 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line === "Best Sales Rep." ? (
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent"
                style={{ backgroundSize: "200% auto", animation: "gradient-shift 6s ease infinite" }}>
                {line}
              </span>
            ) : (
              line
            )}
          </motion.span>
        </div>
      ))}
    </div>
  );
}

/* ── Floating metric cards ────────────────────────────── */
const floatingCards = [
  { label: "Conversion Rate", value: "+312%", icon: "📈", delay: 0.8 },
  { label: "Revenue Generated", value: "$47M+", icon: "💰", delay: 1.0 },
  { label: "Client Retention", value: "98%", icon: "❤️", delay: 1.2 },
];

/* ── Main hero ────────────────────────────────────────── */
export default function Hero() {
  return (
    <section style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", minHeight: "100vh", overflow: "hidden", backgroundColor: "#030712" }}>
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(167,139,250,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none animate-[pulse-glow_4s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/8 blur-[120px] pointer-events-none animate-[pulse-glow_5s_ease-in-out_1s_infinite]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-fuchsia-500/5 blur-[160px] pointer-events-none" />

      {/* Particles */}
      <ParticleField />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: "80rem", margin: "0 auto", padding: "7rem 1.5rem 5rem", textAlign: "center" }}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-8 backdrop-blur-sm"
        >
          <Sparkles className="w-3.5 h-3.5" />
          AI-Powered Web Agency — Built for Growth
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        </motion.div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none text-white mb-2">
          <AnimatedHeadline />
        </h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed"
        >
          We build conversion-obsessed, AI-enhanced websites that generate leads, close deals,
          and grow revenue — while you focus on running your business.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-violet-500 text-white font-semibold text-base shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:shadow-[0_0_50px_rgba(124,58,237,0.6)] transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Get Your Free Strategy Call</span>
            <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            <span className="absolute inset-0 bg-gradient-to-r from-violet-500 to-violet-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>

          <button className="inline-flex items-center gap-3 px-6 py-4 rounded-full border border-white/10 text-slate-300 hover:text-white hover:border-white/20 hover:bg-white/4 transition-all duration-300 text-base font-medium">
            <span className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center border border-white/10">
              <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
            </span>
            Watch Showreel
          </button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex items-center justify-center gap-6 mt-12"
        >
          <div className="flex -space-x-2">
            {[
              "bg-gradient-to-br from-pink-400 to-rose-500",
              "bg-gradient-to-br from-violet-400 to-purple-500",
              "bg-gradient-to-br from-cyan-400 to-blue-500",
              "bg-gradient-to-br from-amber-400 to-orange-500",
              "bg-gradient-to-br from-emerald-400 to-teal-500",
            ].map((bg, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full ${bg} border-2 border-[#030712] flex items-center justify-center text-white text-xs font-bold`}
              >
                {["J", "M", "S", "A", "R"][i]}
              </div>
            ))}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <span key={s} className="text-amber-400 text-sm">★</span>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Trusted by <span className="text-slate-300 font-medium">200+ brands</span>
            </p>
          </div>
        </motion.div>

        {/* Floating cards */}
        <div className="hidden lg:block">
          {floatingCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: card.delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "absolute",
                top: i === 0 ? "30%" : i === 1 ? "55%" : "35%",
                left: i === 0 ? "2%" : undefined,
                right: i === 1 ? "3%" : i === 2 ? "5%" : undefined,
                animation: `float ${5 + i}s ease-in-out ${i * 0.8}s infinite`,
              }}
              className="bg-white/4 backdrop-blur-xl border border-white/8 rounded-2xl px-5 py-4 text-left shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            >
              <div className="text-2xl mb-1">{card.icon}</div>
              <div className="text-xl font-bold text-white">{card.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{card.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030712] to-transparent pointer-events-none" />

      <style jsx>{`
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-16px); }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% center; }
          50% { background-position: 100% center; }
        }
      `}</style>
    </section>
  );
}
