"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "PROJECT DISCOVERY", href: "/discovery" },
  { label: "WEB DESIGN", href: "/services" },
  { label: "VOICE AI", href: "/voice-ai" },
  { label: "AI SYSTEMS", href: "/ai-systems" },
  { label: "CLIENT PORTAL", href: "/client-portal" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-white/8"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center group">
              <span
                className="text-lg lg:text-xl tracking-tight"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 500 }}
              >
                <span className="text-white">The Website </span>
                <span style={{ color: "#C9A84C" }}>Department</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[11px] tracking-[0.15em] text-white/60 hover:text-white transition-colors duration-200 font-medium"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center">
              <Link
                href="/discovery"
                className="px-5 py-2.5 text-[11px] tracking-[0.15em] font-semibold text-black bg-white hover:bg-[#C9A84C] transition-colors duration-300 cursor-pointer"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                FREE AUDIT
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-white/60 hover:text-white transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#0A0A0A] pt-20 px-6 lg:hidden"
          >
            <nav className="flex flex-col mt-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-5 text-xs tracking-[0.2em] text-white/60 hover:text-white border-b border-white/8 transition-colors"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mt-10"
              >
                <Link
                  href="/discovery"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-full py-4 text-xs tracking-[0.2em] font-semibold text-black bg-white hover:bg-[#C9A84C] transition-colors"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  FREE AUDIT
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
