"use client";

import { motion } from "framer-motion";

const logos = [
  "Acme Corp", "Vertex AI", "Nexus Labs", "Orbit Digital",
  "Stellar Co", "Flux Studio", "Apex Media", "Prism Tech",
  "Nova Group", "Cipher HQ", "Helix Brands", "Zenith Works",
];

function LogoItem({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-center mx-10 shrink-0">
      <div className="flex items-center gap-2 text-slate-600 hover:text-slate-400 transition-colors duration-300 cursor-default">
        <div className="w-6 h-6 rounded-md bg-white/6 border border-white/6" />
        <span className="text-sm font-semibold tracking-wide whitespace-nowrap">{name}</span>
      </div>
    </div>
  );
}

export default function LogoMarquee() {
  const doubled = [...logos, ...logos];

  return (
    <section className="py-16 border-y border-white/5 overflow-hidden relative bg-[#030712]">
      {/* Fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#030712] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#030712] to-transparent z-10 pointer-events-none" />

      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-600 font-medium">
          Trusted by ambitious brands worldwide
        </p>
      </div>

      <div className="flex" style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}>
        <motion.div
          className="flex"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {doubled.map((logo, i) => (
            <LogoItem key={i} name={logo} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
