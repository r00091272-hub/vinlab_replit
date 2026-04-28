import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import productMicroscope from "@/assets/images/product-microscope.png";
import productCentrifuge from "@/assets/images/product-centrifuge.png";
import productBalance from "@/assets/images/product-balance.png";
import productSkeleton from "@/assets/images/product-skeleton.png";
import productCpr from "@/assets/images/product-cpr.png";
import productHeart from "@/assets/images/product-heart.png";
import productGlobe from "@/assets/images/product-globe.png";
import productMap from "@/assets/images/product-map.png";

type Category = "all" | "lab" | "medical" | "maps";

const products: Array<{ title: string; category: Exclude<Category, "all">; image: string; tag: string }> = [
  { title: "Trinocular Research Microscope", category: "lab", image: productMicroscope, tag: "Optics" },
  { title: "High-Speed Benchtop Centrifuge", category: "lab", image: productCentrifuge, tag: "Sample Prep" },
  { title: "Precision Analytical Balance", category: "lab", image: productBalance, tag: "Measurement" },
  { title: "Articulated Skeleton Model", category: "medical", image: productSkeleton, tag: "Anatomy" },
  { title: "Advanced CPR Manikin", category: "medical", image: productCpr, tag: "Simulation" },
  { title: "Anatomical Heart Model", category: "medical", image: productHeart, tag: "Cardiology" },
  { title: "Illuminated Political Globe", category: "maps", image: productGlobe, tag: "Geography" },
  { title: "Educational World Map", category: "maps", image: productMap, tag: "Cartography" },
];

const filters: Array<{ key: Category; label: string }> = [
  { key: "all", label: "All" },
  { key: "lab", label: "Lab Equipment" },
  { key: "medical", label: "Medical Models" },
  { key: "maps", label: "Maps & Charts" },
];

export function FeaturedProducts2() {
  const [active, setActive] = useState<Category>("all");
  const visible = products.filter((p) => active === "all" || p.category === active);

  return (
    <section id="products-2" className="py-28 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-emerald-600 font-bold tracking-[0.2em] uppercase text-xs mb-4">
            Featured Catalogue
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#0B3C5D] leading-[1.1] mb-6">
            Hand-picked, institution-grade equipment
          </h2>
          <p className="text-slate-600 text-lg">
            A small selection of what hospitals, universities, and research labs trust Vinlab to deliver.
          </p>
        </div>

        <div className="flex justify-center flex-wrap gap-2 mb-14">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === f.key
                  ? "bg-gradient-to-r from-[#0B3C5D] to-emerald-600 text-white shadow-[0_0_24px_rgba(16,185,129,0.4)]"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-emerald-400 hover:text-emerald-700"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                className="group relative"
              >
                <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[3px]" />

                <div className="relative bg-white rounded-3xl border border-slate-100 overflow-hidden group-hover:shadow-[0_20px_50px_-15px_rgba(0,168,107,0.3)] transition-all duration-500">
                  <div className="aspect-square bg-gradient-to-br from-slate-50 to-emerald-50/30 overflow-hidden relative">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] uppercase tracking-wider font-bold text-[#0B3C5D] border border-white">
                      {p.tag}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-bold text-[#0B3C5D] leading-snug group-hover:text-emerald-700 transition-colors">
                      {p.title}
                    </h3>
                    <button className="mt-3 text-sm font-semibold text-emerald-600 inline-flex items-center gap-1 hover:gap-2 transition-all">
                      View Details
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
