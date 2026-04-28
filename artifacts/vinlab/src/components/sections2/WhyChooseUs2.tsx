import { motion } from "framer-motion";
import { Layers, ShieldCheck, PackageSearch, Sparkles, HeadphonesIcon, Truck } from "lucide-react";

const features = [
  { icon: Layers, title: "One-stop solution", description: "Lab, medical, and GIS sourced under one accountable partner." },
  { icon: ShieldCheck, title: "High-quality products", description: "ISO-aligned procurement, certified provenance, full documentation." },
  { icon: PackageSearch, title: "Wide product range", description: "Over 1,000 vetted SKUs spanning entry-level to research-grade." },
  { icon: Sparkles, title: "Custom solutions", description: "Bespoke lab layouts, training rooms, and full GIS rollouts." },
  { icon: HeadphonesIcon, title: "Reliable support", description: "On-site engineers, remote diagnostics, lifetime training included." },
  { icon: Truck, title: "Nationwide delivery", description: "White-glove logistics, calibration, and installation everywhere." },
];

export function WhyChooseUs2() {
  return (
    <section className="py-28 relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/30 to-white">
      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="text-emerald-600 font-bold tracking-[0.2em] uppercase text-xs mb-4">
            Why Vinlab
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#0B3C5D] leading-[1.1] mb-6">
            Built for institutions that won't compromise
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative bg-white rounded-2xl p-8 border border-slate-100 hover:border-emerald-200 hover:shadow-[0_20px_50px_-20px_rgba(0,168,107,0.35)] hover:-translate-y-1 transition-all duration-400"
            >
              <div className="relative w-14 h-14 mb-6">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400/30 to-emerald-500/10 blur-md group-hover:blur-lg transition-all opacity-60 group-hover:opacity-100" />
                <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-white to-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-600 shadow-[0_0_20px_rgba(16,185,129,0.3)] group-hover:shadow-[0_0_32px_rgba(16,185,129,0.55)] transition-all duration-400">
                  <f.icon className="w-6 h-6" strokeWidth={1.8} />
                </div>
              </div>

              <h3 className="text-lg font-bold text-[#0B3C5D] mb-3">{f.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
