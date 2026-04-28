import { motion } from "framer-motion";
import {
  Layers,
  ShieldCheck,
  PackageSearch,
  Sparkles,
  HeadphonesIcon,
  Truck,
} from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "One-stop scientific solution",
    description: "Lab, medical, and GIS — sourced, configured, and delivered under a single accountable partner.",
  },
  {
    icon: ShieldCheck,
    title: "Certified, traceable quality",
    description: "ISO-aligned procurement with verified provenance and full documentation on every shipment.",
  },
  {
    icon: PackageSearch,
    title: "Wide curated product range",
    description: "Over 1,000 vetted SKUs spanning entry-level kits to research-grade institutional equipment.",
  },
  {
    icon: Sparkles,
    title: "Custom institutional design",
    description: "Bespoke lab layouts, training-room configurations, and full GIS rollouts tailored to your floor plan.",
  },
  {
    icon: HeadphonesIcon,
    title: "Lifetime expert support",
    description: "On-site engineers, remote diagnostics, and unlimited training for every department we equip.",
  },
  {
    icon: Truck,
    title: "Nationwide logistics",
    description: "White-glove delivery, calibration, and installation in every state — including remote field sites.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #0A66C2 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">
            Why Choose Vinlab
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-slate-900 leading-[1.1] mb-6">
            Engineered for institutions that can't afford to compromise
          </h2>
          <p className="text-lg text-slate-600">
            Six reasons procurement leaders, deans, and clinical directors return to us, project after project.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative bg-white rounded-2xl p-8 border border-slate-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100/60 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <f.icon className="w-6 h-6 text-blue-600" strokeWidth={1.8} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{f.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
