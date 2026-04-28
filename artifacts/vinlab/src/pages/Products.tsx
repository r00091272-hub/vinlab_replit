import { useMemo, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, ArrowUpRight } from "lucide-react";
import {
  useListProducts,
  useListCategories,
} from "@workspace/api-client-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { resolveProductImage } from "@/lib/productImages";

export default function ProductsPage() {
  const { data: products = [], isLoading } = useListProducts();
  const { data: categories = [] } = useListCategories();
  const [active, setActive] = useState<"all" | number>("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((p) => {
      if (active !== "all" && p.categoryId !== active) return false;
      if (
        term &&
        !`${p.name} ${p.tag} ${p.shortDescription}`
          .toLowerCase()
          .includes(term)
      )
        return false;
      return true;
    });
  }, [products, active, search]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main className="pt-32 pb-20">
        <section className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100/60 border border-blue-200 text-blue-700 text-xs font-semibold mb-4">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              Catalogue
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              All Products
            </h1>
            <p className="text-lg text-slate-600">
              Browse the complete Vinlab range across laboratory equipment,
              medical training models, and educational maps.
            </p>
          </div>

          <div className="mt-10 flex flex-col lg:flex-row lg:items-center gap-4 lg:justify-between">
            <div className="flex flex-wrap gap-2">
              <FilterPill
                active={active === "all"}
                onClick={() => setActive("all")}
              >
                All
              </FilterPill>
              {categories.map((c) => (
                <FilterPill
                  key={c.id}
                  active={active === c.id}
                  onClick={() => setActive(c.id)}
                >
                  {c.name}
                </FilterPill>
              ))}
            </div>
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products…"
                className="w-full pl-10 pr-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-full outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {isLoading &&
              Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[4/5] rounded-2xl bg-slate-100 animate-pulse"
                />
              ))}

            {!isLoading && filtered.length === 0 && (
              <div className="col-span-full py-20 text-center text-slate-500">
                No products match the current filters.
              </div>
            )}

            {filtered.map((p, i) => {
              const cat = categories.find((c) => c.id === p.categoryId);
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                >
                  <Link href={`/products/${p.slug}`}>
                    <article className="group cursor-pointer h-full bg-white border border-slate-200/70 rounded-2xl overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all">
                      <div className="aspect-square bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden relative">
                        <img
                          src={resolveProductImage(p.image)}
                          alt={p.name}
                          className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
                        />
                        {p.tag && (
                          <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-white/90 backdrop-blur text-slate-700 px-2.5 py-1 rounded-full">
                            {p.tag}
                          </span>
                        )}
                        <span className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="p-5">
                        <div className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1.5">
                          {cat?.name ?? "Product"}
                        </div>
                        <h3 className="font-bold text-slate-900 leading-snug line-clamp-2 mb-1.5 group-hover:text-blue-600 transition-colors">
                          {p.name}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2">
                          {p.shortDescription}
                        </p>
                      </div>
                    </article>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
        active
          ? "bg-slate-900 text-white shadow"
          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
      }`}
    >
      {children}
    </button>
  );
}
