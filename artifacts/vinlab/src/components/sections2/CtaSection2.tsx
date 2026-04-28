import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare } from "lucide-react";

export function CtaSection2() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2.5rem] overflow-hidden"
        >
          {/* Deep blue → green gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B3C5D] via-[#0d5a6e] to-[#00A86B]" />

          {/* Animated glow */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              animate={{ x: [0, 60, 0], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 -translate-y-1/2 left-1/4 w-[500px] h-[500px] rounded-full bg-emerald-400/30 blur-[120px]"
            />
            <motion.div
              animate={{ x: [0, -60, 0], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 -translate-y-1/2 right-1/4 w-[500px] h-[500px] rounded-full bg-cyan-400/30 blur-[120px]"
            />
          </div>

          {/* Animated lines */}
          <svg
            className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
            preserveAspectRatio="none"
            viewBox="0 0 1200 400"
          >
            {[...Array(8)].map((_, i) => (
              <motion.line
                key={i}
                x1="0"
                x2="1200"
                y1={50 * i}
                y2={50 * i + 30}
                stroke="white"
                strokeWidth="0.5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.4 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: i * 0.1 }}
              />
            ))}
          </svg>

          {/* particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(15)].map((_, i) => {
              const left = (i * 71) % 100;
              const top = (i * 43) % 100;
              return (
                <motion.span
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-emerald-200 shadow-[0_0_10px_rgba(16,185,129,0.9)]"
                  style={{ left: `${left}%`, top: `${top}%` }}
                  animate={{ opacity: [0.2, 1, 0.2], y: [0, -16, 0] }}
                  transition={{ duration: 4 + (i % 3), delay: (i * 0.3) % 4, repeat: Infinity, ease: "easeInOut" }}
                />
              );
            })}
          </div>

          <div className="relative z-10 px-8 py-20 md:px-20 md:py-28 text-center">
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-extrabold text-white max-w-4xl mx-auto leading-[1.1] mb-6">
              Build Your Complete Lab or
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-white to-cyan-200">
                Institutional Setup with Vinlab
              </span>
            </h2>

            <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-12 leading-relaxed">
              From procurement to installation, training and lifetime support — we deliver every layer of your scientific infrastructure.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="rounded-full px-8 h-14 text-base font-semibold text-white border-0 bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 shadow-[0_0_36px_rgba(16,185,129,0.6)] hover:shadow-[0_0_50px_rgba(16,185,129,0.85)] hover:scale-[1.03] transition-all"
              >
                Request Quote
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 h-14 text-base font-semibold border-white/40 bg-white/5 backdrop-blur-md text-white hover:bg-white/15 hover:text-white hover:border-white/60 transition-all"
              >
                <MessageSquare className="mr-2 w-4 h-4" />
                Talk to an Expert
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
