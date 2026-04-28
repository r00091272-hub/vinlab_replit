import { motion } from "framer-motion";
import { Boxes, Layers3, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import aboutScientist from "@/assets/images/about-scientist.png";
import aboutAnatomy from "@/assets/images/about-anatomy.png";
import productGlobe from "@/assets/images/product-globe.png";

const highlights = [
  { icon: Boxes, label: "1000+ Products", note: "Curated catalogue across three domains" },
  { icon: Layers3, label: "Multi-domain Expertise", note: "Lab · Medical · Maps & GIS" },
  { icon: Truck, label: "Nationwide Supply", note: "White-glove delivery + on-site setup" },
];

export function About2() {
  return (
    <section id="about-2" className="py-28 bg-white relative overflow-hidden">
      {/* soft gradient backdrop */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-emerald-300/15 blur-[140px]" />
        <div className="absolute -bottom-40 -left-40 w-[520px] h-[520px] rounded-full bg-blue-400/15 blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Layered imagery */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative h-[520px]"
          >
            <div className="absolute top-0 left-0 w-[68%] h-[58%] rounded-3xl overflow-hidden shadow-2xl border border-white">
              <img src={aboutScientist} alt="Scientist" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0B3C5D]/40 to-transparent" />
            </div>

            <div className="absolute bottom-0 right-0 w-[60%] h-[52%] rounded-3xl overflow-hidden shadow-2xl border border-white">
              <img src={aboutAnatomy} alt="Anatomy model" className="w-full h-full object-cover" />
            </div>

            <div className="absolute bottom-12 left-4 w-[40%] aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white rotate-[-4deg]">
              <img src={productGlobe} alt="Globe" className="w-full h-full object-cover" />
            </div>

            {/* glassmorphism stat card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-6 bg-white/70 backdrop-blur-xl border border-white/80 rounded-2xl px-6 py-5 shadow-[0_20px_60px_-20px_rgba(0,168,107,0.45)]"
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-emerald-600 font-bold">Trusted</div>
              <div className="text-3xl font-display font-extrabold text-[#0B3C5D] mt-1">20 Yrs</div>
              <div className="text-xs text-slate-500 mt-1">of scientific supply</div>
            </motion.div>

            {/* glowing dot accent */}
            <div className="absolute -top-4 right-1/3 w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.9)]" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -inset-8 bg-white/60 backdrop-blur-sm rounded-3xl border border-white/80 shadow-[0_20px_80px_-30px_rgba(11,60,93,0.25)] -z-10" />

            <div className="text-emerald-600 font-bold tracking-[0.2em] uppercase text-xs mb-4">
              About Vinlab
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#0B3C5D] leading-[1.1] mb-6">
              One trusted partner across science, healthcare &amp; education
            </h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Vinlab delivers integrated solutions across laboratory equipment, medical training systems,
              and educational mapping technologies — engineered for institutions that demand precision and reliability.
            </p>

            <ul className="space-y-4 mb-10">
              {highlights.map(({ icon: Icon, label, note }) => (
                <li key={label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400/20 to-emerald-500/10 border border-emerald-300/40 flex items-center justify-center text-emerald-600 shadow-[0_0_20px_rgba(16,185,129,0.25)] flex-shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="font-bold text-[#0B3C5D] text-base">{label}</div>
                    <div className="text-sm text-slate-500 mt-0.5">{note}</div>
                  </div>
                </li>
              ))}
            </ul>

            <Button className="rounded-full px-8 h-12 text-sm font-semibold text-white border-0 bg-gradient-to-r from-[#0B3C5D] to-emerald-600 hover:from-[#0d4a6e] hover:to-emerald-500 shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-all">
              Learn More About Us
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
