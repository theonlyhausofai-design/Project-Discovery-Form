"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Mail, Phone, MapPin, CheckCircle, Send } from "lucide-react";

const budgets = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $30,000",
  "$30,000 – $75,000",
  "$75,000+",
];

const projectTypes = [
  "New Website",
  "Redesign / Rebuild",
  "Landing Pages",
  "E-commerce",
  "Web Application",
  "Ongoing Retainer",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <main>
        <section className="relative pt-36 pb-32 overflow-hidden">
          {/* Background */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-violet-600/8 blur-[140px] rounded-full pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              backgroundImage: "linear-gradient(rgba(167,139,250,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.04) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Left: Info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="lg:sticky lg:top-24"
              >
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-violet-400 mb-5">Get in Touch</span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
                  Let&apos;s Talk
                  <br />
                  <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">About Your Project</span>
                </h1>
                <p className="text-slate-400 text-lg leading-relaxed mb-10">
                  Fill in the form and we&apos;ll get back to you within one business day with a clear next step — no pushy sales pitch, just an honest conversation about what we can build together.
                </p>

                <div className="space-y-5 mb-10">
                  {[
                    { icon: Mail, label: "Email", value: "hello@thewebsitedept.com" },
                    { icon: Phone, label: "Phone", value: "+1 (555) 000-0000" },
                    { icon: MapPin, label: "Based in", value: "New York, NY — Remote worldwide" },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-600 font-medium uppercase tracking-wider">{label}</div>
                        <div className="text-slate-300 text-sm">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-white/7 bg-white/2 p-6">
                  <div className="text-sm font-semibold text-white mb-2">Average response time</div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent mb-1">
                    &lt; 4 hours
                  </div>
                  <div className="text-xs text-slate-600">During business hours (EST)</div>
                </div>
              </motion.div>

              {/* Right: Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-3xl border border-emerald-500/20 bg-emerald-500/4 p-12 text-center"
                  >
                    <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
                      <CheckCircle className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Message Received!</h3>
                    <p className="text-slate-400 mb-8">
                      Thank you for reaching out. We review every submission personally and will get back to you within 4 hours during business hours.
                    </p>
                    <Link
                      href="/"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300 transition-colors"
                    >
                      Back to home <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="rounded-3xl border border-white/7 bg-white/2 p-8 lg:p-10 space-y-6"
                  >
                    {/* Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-violet-500/40 focus:bg-white/6 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="you@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-violet-500/40 focus:bg-white/6 transition-all"
                        />
                      </div>
                    </div>

                    {/* Company + URL */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Company</label>
                        <input
                          type="text"
                          placeholder="Your company"
                          className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-violet-500/40 focus:bg-white/6 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Current Website</label>
                        <input
                          type="url"
                          placeholder="https://"
                          className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-violet-500/40 focus:bg-white/6 transition-all"
                        />
                      </div>
                    </div>

                    {/* Project type */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Project Type</label>
                      <div className="flex flex-wrap gap-2">
                        {projectTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setSelectedType(type)}
                            className={`px-4 py-2 rounded-full text-sm transition-all duration-200 border ${
                              selectedType === type
                                ? "bg-violet-500/20 border-violet-500/40 text-violet-300"
                                : "bg-white/3 border-white/7 text-slate-500 hover:border-white/12 hover:text-slate-300"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Budget */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Budget Range</label>
                      <div className="flex flex-wrap gap-2">
                        {budgets.map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setSelectedBudget(b)}
                            className={`px-4 py-2 rounded-full text-sm transition-all duration-200 border ${
                              selectedBudget === b
                                ? "bg-cyan-500/20 border-cyan-500/40 text-cyan-300"
                                : "bg-white/3 border-white/7 text-slate-500 hover:border-white/12 hover:text-slate-300"
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Tell Us About Your Project *</label>
                      <textarea
                        required
                        rows={5}
                        placeholder="What are you building? What's your biggest challenge? What does success look like?"
                        className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-violet-500/40 focus:bg-white/6 transition-all resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="group w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 text-white font-semibold text-base shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_40px_rgba(124,58,237,0.5)] transition-all duration-300 disabled:opacity-70"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-xs text-slate-700">
                      No commitment required. We&apos;ll respond within 4 business hours.
                    </p>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
