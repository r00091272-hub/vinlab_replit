import { motion } from "framer-motion";
import { ArrowRight, Microscope, HeartPulse, Globe2 } from "lucide-react";

const services = [
  {
    icon: Microscope,
    title: "Laboratory Equipment",
    description: "Microscopes, centrifuges, balances, and complete research-grade lab kits.",
  },
  {
    icon: HeartPulse,
    title: "Medical & Nursing Models",
    description: "Anatomical models, CPR manikins, and clinical simulators for healthcare training.",
  },
  {
    icon: Globe2,
    title: "Charts, Maps & GIS",
    description: "Educational charts, illuminated globes, and full-stack geo-spatial software.",
  },
];

export function Services2() {
  return (
    <section id="services-2" className="py-28 relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/40 to-white">
      {/* abstract pattern */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #00A86B 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="text-emerald-600 font-bold tracking-[0.2em] uppercase text-xs mb-4">
            Our Solutions
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#0B3C5D] leading-[1.1] mb-6">
            Three domains. One precision-engineered partner.
          </h2>
          <p className="text-lg text-slate-600">
            From benchtop instruments to full institutional rollouts — Vinlab covers every surface where science meets practice.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative"
            >
              {/* gradient border wrapper */}
              <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-blue-500 via-cyan-400 to-emerald-400 opacity-30 group-hover:opacity-100 transition-opacity duration-500 blur-[2px] group-hover:blur-[6px]" />

              <div className="relative bg-white rounded-[2rem] p-10 border border-white shadow-[0_20px_60px_-30px_rgba(11,60,93,0.25)] group-hover:shadow-[0_30px_80px_-20px_rgba(0,168,107,0.45)] group-hover:-translate-y-2 transition-all duration-500 h-full flex flex-col">
                <div className="relative w-16 h-16 mb-8">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0B3C5D] to-emerald-500 opacity-10 group-hover:opacity-20 transition-opacity" />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0B3C5D] to-emerald-500 flex items-center justify-center text-white shadow-[0_0_24px_rgba(16,185,129,0.3)] group-hover:shadow-[0_0_40px_rgba(16,185,129,0.55)] group-hover:scale-110 transition-all duration-500">
                    <s.icon className="w-7 h-7" strokeWidth={1.8} />
                  </div>
                </div>

                <h3 className="text-2xl font-display font-bold text-[#0B3C5D] mb-4">{s.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed flex-1">{s.description}</p>

                <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 group-hover:gap-3 transition-all">
                  Explore
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
