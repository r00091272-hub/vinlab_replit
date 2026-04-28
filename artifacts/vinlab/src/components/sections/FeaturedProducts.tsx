import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import productMicroscope from "@/assets/images/product-microscope.png";
import productCentrifuge from "@/assets/images/product-centrifuge.png";
import productBalance from "@/assets/images/product-balance.png";
import productSkeleton from "@/assets/images/product-skeleton.png";
import productCpr from "@/assets/images/product-cpr.png";
import productHeart from "@/assets/images/product-heart.png";
import productGlobe from "@/assets/images/product-globe.png";
import productMap from "@/assets/images/product-map.png";

type Category = "all" | "lab" | "medical" | "maps";

const products: Array<{
  title: string;
  category: Exclude<Category, "all">;
  image: string;
  tag: string;
}> = [
  { title: "Trinocular Research Microscope", category: "lab", image: productMicroscope, tag: "Optics" },
  { title: "High-Speed Benchtop Centrifuge", category: "lab", image: productCentrifuge, tag: "Sample Prep" },
  { title: "Precision Analytical Balance", category: "lab", image: productBalance, tag: "Measurement" },
  { title: "Full-Body Articulated Skeleton", category: "medical", image: productSkeleton, tag: "Anatomy" },
  { title: "Advanced CPR Training Manikin", category: "medical", image: productCpr, tag: "Simulation" },
  { title: "Detailed Anatomical Heart Model", category: "medical", image: productHeart, tag: "Cardiology" },
  { title: "Illuminated Political Globe", category: "maps", image: productGlobe, tag: "Geography" },
  { title: "Wall-Sized Educational World Map", category: "maps", image: productMap, tag: "Cartography" },
];

const filters: Array<{ key: Category; label: string }> = [
  { key: "all", label: "All Products" },
  { key: "lab", label: "Laboratory" },
  { key: "medical", label: "Medical" },
  { key: "maps", label: "Maps & GIS" },
];

export function FeaturedProducts() {
  const [active, setActive] = useState<Category>("all");
  const visible = products.filter((p) => active === "all" || p.category === active);

  return (
    <section id="products" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">
              Featured Equipment
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold font-display text-slate-900 leading-[1.1]">
              A curated catalogue of precision-grade instruments
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                  active === f.key
                    ? "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/10"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-slate-900"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                className="group relative bg-white rounded-3xl border border-slate-100 overflow-hidden hover:border-slate-200 hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300"
              >
                <div className="aspect-square bg-gradient-to-br from-slate-50 to-slate-100/60 overflow-hidden relative">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md text-xs font-semibold text-slate-700 border border-white/60">
                    {p.tag}
                  </div>
                </div>

                <div className="p-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-slate-900 leading-snug">{p.title}</h3>
                    <button className="mt-3 text-sm font-semibold text-blue-600 inline-flex items-center gap-1 hover:gap-2 transition-all">
                      View Details
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-14 flex justify-center">
          <Button
            variant="outline"
            className="rounded-full px-8 h-12 text-sm font-semibold border-slate-200 hover:border-slate-400 hover:bg-slate-50"
          >
            Browse the Full Catalogue
          </Button>
        </div>
      </div>
    </section>
  );
}
