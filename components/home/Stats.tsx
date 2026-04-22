"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { motion } from "framer-motion";

const stats = [
  { value: 200, suffix: "+", label: "Websites Launched", description: "Across 30+ industries" },
  { value: 3.8, suffix: "x", label: "Avg. Conversion Lift", description: "vs. previous site" },
  { value: 47, prefix: "$", suffix: "M+", label: "Revenue Generated", description: "For our clients" },
  { value: 98, suffix: "%", label: "Client Retention", description: "They stick around" },
];

function useCounter(end: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let startTime: number | null = null;
    const isDecimal = end % 1 !== 0;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * end;
      setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, end, duration]);
  return count;
}

function StatItem({ stat, index }: { stat: (typeof stats)[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const count = useCounter(stat.value, 1800, isInView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="text-center p-8 relative group"
    >
      {/* Separator lines */}
      {index > 0 && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-16 bg-white/7 hidden md:block" />
      )}

      <div className="text-5xl lg:text-6xl font-bold text-white mb-2 tabular-nums tracking-tight">
        {stat.prefix && <span className="text-violet-400">{stat.prefix}</span>}
        <span className="group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-500">
          {count}
        </span>
        <span className="text-violet-400">{stat.suffix}</span>
      </div>
      <div className="text-white font-semibold text-base mb-1">{stat.label}</div>
      <div className="text-slate-600 text-sm">{stat.description}</div>
    </motion.div>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-600/5 via-transparent to-cyan-600/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-white/7 bg-white/2 overflow-hidden relative"
        >
          {/* Glowing border top */}
          <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

          <div className="grid grid-cols-2 md:grid-cols-4">
            {stats.map((stat, i) => (
              <StatItem key={stat.label} stat={stat} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
