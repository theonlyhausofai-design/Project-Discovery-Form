import Link from "next/link";
import { Zap, X, Share2, Globe } from "lucide-react";

const footerLinks = {
  Services: [
    { label: "AI Web Design", href: "/services#design" },
    { label: "Conversion Architecture", href: "/services#conversion" },
    { label: "Performance Engineering", href: "/services#performance" },
    { label: "Growth Systems", href: "/services#growth" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Our Work", href: "/#work" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
  ],
  Connect: [
    { label: "Get a Quote", href: "/contact" },
    { label: "Strategy Call", href: "/contact" },
    { label: "hello@thewebsitedept.com", href: "mailto:hello@thewebsitedept.com" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/6 bg-[#030712] overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-10">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5 w-fit">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                <Zap className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="font-bold text-white text-[15px]">The Website Department</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
              We build conversion-obsessed, AI-enhanced websites that turn visitors into customers — on autopilot.
            </p>
            <div className="flex items-center gap-3">
              {[X, Share2, Globe].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white/4 border border-white/8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/8 hover:border-violet-500/30 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/6">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} The Website Department. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-xs text-slate-600 hover:text-slate-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-slate-600 hover:text-slate-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
