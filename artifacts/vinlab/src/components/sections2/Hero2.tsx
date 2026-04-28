import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroVisual from "@/assets/images/hero-visual.png";

export function Hero2() {
  return (
    <section className="relative isolate pt-32 pb-24 md:pt-40 md:pb-36 overflow-hidden min-h-[95vh] flex items-center bg-gradient-to-br from-[#0B3C5D] via-[#0d5a6e] to-[#00A86B]">
      {/* Top blue overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B3C5D]/60 via-transparent to-transparent pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glowing orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-[420px] h-[420px] rounded-full bg-emerald-400/30 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-0 w-[480px] h-[480px] rounded-full bg-cyan-400/20 blur-[140px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-500/20 blur-[160px]"
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => {
          const left = (i * 53) % 100;
          const top = (i * 37) % 100;
          const delay = (i * 0.4) % 6;
          return (
            <motion.span
              key={i}
              className="absolute w-1 h-1 rounded-full bg-emerald-300/70 shadow-[0_0_8px_rgba(16,185,129,0.8)]"
              style={{ left: `${left}%`, top: `${top}%` }}
              animate={{ opacity: [0.2, 1, 0.2], y: [0, -20, 0] }}
              transition={{ duration: 5 + (i % 4), delay, repeat: Infinity, ease: "easeInOut" }}
            />
          );
        })}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-white"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-200 text-xs font-semibold tracking-wider uppercase mb-7 shadow-[0_0_24px_rgba(16,185,129,0.25)]">
              <Sparkles className="w-3.5 h-3.5" />
              Next-Gen Scientific Solutions
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] mb-6 text-white">
              Next-Gen{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-200 to-emerald-400">
                Laboratory, Medical &amp; Mapping
              </span>{" "}
              Solutions
            </h1>

            <p className="text-lg md:text-xl text-slate-200/90 mb-10 leading-relaxed max-w-xl">
              Empowering education, research, and industries with advanced scientific tools and geo-spatial intelligence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="relative group rounded-full px-8 h-14 text-base font-semibold text-white border-0 bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 shadow-[0_0_32px_rgba(16,185,129,0.55)] hover:shadow-[0_0_48px_rgba(16,185,129,0.7)] transition-all hover:scale-[1.03]"
              >
                Explore Solutions
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 h-14 text-base font-semibold border-white/30 bg-white/5 backdrop-blur-md text-white hover:bg-white/15 hover:text-white hover:border-white/50 transition-all"
              >
                Get Quote
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                { value: "1000+", label: "Products" },
                { value: "500+", label: "Institutions" },
                { value: "50+", label: "Partners" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-display font-extrabold text-white">{s.value}</div>
                  <div className="text-xs uppercase tracking-wider text-emerald-200/80 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-auto"
          >
            <div className="relative">
              {/* glow halo */}
              <div className="absolute inset-0 -m-8 rounded-[2rem] bg-gradient-to-br from-emerald-400/30 via-cyan-300/20 to-blue-500/30 blur-2xl" />

              <div className="relative rounded-3xl overflow-hidden border border-white/20 bg-white/5 backdrop-blur-md p-2 shadow-2xl">
                <div className="rounded-2xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0B3C5D]/40 via-transparent to-emerald-500/30 z-10 mix-blend-overlay" />
                  <img
                    src={heroVisual}
                    alt="Vinlab integrated lab, medical and GIS solutions"
                    className="w-full object-cover rounded-2xl"
                  />
                </div>

                {/* Floating glass cards */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -left-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-5 py-4 shadow-[0_0_30px_rgba(16,185,129,0.4)] flex items-center gap-3 z-20"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-400/20 border border-emerald-300/30 flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,1)]" />
                  </div>
                  <div>
                    <div className="text-[10px] text-emerald-200/80 uppercase tracking-wider font-semibold">Live</div>
                    <div className="text-sm font-bold text-white">GIS calibration</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-6 -right-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-5 py-4 shadow-[0_0_30px_rgba(59,130,246,0.4)] z-20"
                >
                  <div className="text-[10px] text-cyan-200/80 uppercase tracking-wider font-semibold">Uptime</div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <div className="text-2xl font-display font-extrabold text-white">99.97%</div>
                    <div className="text-xs text-emerald-300">+0.4%</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom curve separator */}
      <div className="absolute bottom-0 left-0 right-0 -mb-px pointer-events-none">
        <svg viewBox="0 0 1440 100" className="w-full h-[60px] md:h-[100px]" preserveAspectRatio="none">
          <path d="M0,60 C240,100 480,0 720,40 C960,80 1200,20 1440,50 L1440,100 L0,100 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
