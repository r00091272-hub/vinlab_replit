import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare } from "lucide-react";

export function CtaSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2.5rem] overflow-hidden bg-slate-950"
        >
          {/* gradients */}
          <div className="absolute inset-0">
            <div className="absolute -top-1/3 -left-1/4 w-[80%] h-[80%] rounded-full bg-blue-600/40 blur-[140px]" />
            <div className="absolute -bottom-1/3 -right-1/4 w-[80%] h-[80%] rounded-full bg-purple-600/40 blur-[140px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] rounded-full bg-cyan-400/20 blur-[120px]" />
          </div>

          {/* grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />

          <div className="relative z-10 px-8 py-20 md:px-20 md:py-28 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-cyan-200 text-xs font-semibold tracking-wider uppercase mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
              End-to-end Institutional Setup
            </div>

            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-extrabold text-white max-w-4xl mx-auto leading-[1.1] mb-6">
              Looking for a complete lab or
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-purple-200">
                institutional setup?
              </span>
            </h2>

            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed">
              We provide end-to-end solutions tailored for education, healthcare, and research sectors — from procurement
              and installation to training and lifetime support.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-slate-900 hover:bg-cyan-50 rounded-full px-8 h-14 text-base font-semibold shadow-2xl shadow-blue-900/40 hover:scale-105 transition-all"
              >
                Request Quote
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 h-14 text-base font-semibold border-white/20 bg-white/5 backdrop-blur-md text-white hover:bg-white/10 hover:text-white transition-all"
              >
                <MessageSquare className="mr-2 w-4 h-4" />
                Talk to an Expert
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-xs text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-cyan-300" />
                Response within 24 hours
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-cyan-300" />
                Custom institutional pricing
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-cyan-300" />
                Dedicated procurement specialist
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
