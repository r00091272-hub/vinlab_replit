import { Link, useRoute } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Truck,
  Headphones,
  PackageX,
} from "lucide-react";
import {
  useGetProductBySlug,
  useListCategories,
  useListProducts,
} from "@workspace/api-client-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/not-found";
import { resolveProductImage } from "@/lib/productImages";

export default function ProductDetailPage() {
  const [, params] = useRoute<{ slug: string }>("/products/:slug");
  const slug = params?.slug ?? "";
  const { data: product, isLoading, error } = useGetProductBySlug(slug);
  const { data: categories = [] } = useListCategories();
  const { data: allProducts = [] } = useListProducts();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white text-slate-900">
        <Header />
        <div className="pt-32 pb-20 container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="aspect-square rounded-2xl bg-slate-100 animate-pulse" />
            <div className="space-y-4">
              <div className="h-4 w-32 bg-slate-100 rounded animate-pulse" />
              <div className="h-10 w-3/4 bg-slate-100 rounded animate-pulse" />
              <div className="h-4 bg-slate-100 rounded animate-pulse" />
              <div className="h-4 bg-slate-100 rounded animate-pulse" />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return <NotFound />;
  }

  const category = categories.find((c) => c.id === product.categoryId);
  const related = allProducts
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main>
        <div className="pt-28 pb-6 bg-slate-50/60 border-b border-slate-100">
          <div className="container mx-auto px-4 md:px-6">
            <nav className="flex items-center gap-2 text-xs text-slate-500">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/products"
                className="hover:text-blue-600 transition-colors"
              >
                Products
              </Link>
              {category && (
                <>
                  <span>/</span>
                  <span>{category.name}</span>
                </>
              )}
              <span>/</span>
              <span className="text-slate-700 font-medium truncate">
                {product.name}
              </span>
            </nav>
          </div>
        </div>

        <section className="container mx-auto px-4 md:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:sticky lg:top-28"
            >
              <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-slate-50 to-blue-50/40 border border-slate-200/60 overflow-hidden">
                <img
                  src={resolveProductImage(product.image)}
                  alt={product.name}
                  className="w-full h-full object-contain p-10"
                />
                {product.tag && (
                  <span className="absolute top-5 left-5 text-xs font-bold uppercase tracking-wider bg-white/90 backdrop-blur text-slate-700 px-3 py-1.5 rounded-full">
                    {product.tag}
                  </span>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 mb-4"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to all products
              </Link>

              {category && (
                <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">
                  {category.name}
                </div>
              )}

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] mb-4">
                {product.name}
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                {product.shortDescription}
              </p>

              <div className="flex items-center gap-3 mb-8">
                {product.inStock ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    In stock
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-rose-700 bg-rose-50 px-3 py-1.5 rounded-full">
                    <PackageX className="w-3.5 h-3.5" />
                    Out of stock
                  </span>
                )}
                {product.sku && (
                  <span className="text-xs text-slate-500">
                    SKU: <code className="font-mono">{product.sku}</code>
                  </span>
                )}
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 mb-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Price
                </div>
                <div className="text-2xl font-bold text-slate-900">
                  {product.price || "On request"}
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-5">
                  <Button
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-7 h-12 font-semibold shadow-md"
                  >
                    Request Quote
                    <ArrowUpRight className="ml-1 w-4 h-4" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-7 h-12 font-semibold"
                  >
                    Download spec sheet
                  </Button>
                </div>
              </div>

              {product.features.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Key features
                  </h2>
                  <ul className="space-y-2.5">
                    {product.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span className="text-sm text-slate-700">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-100">
                <Trust icon={ShieldCheck} label="ISO Certified" />
                <Trust icon={Truck} label="Global Shipping" />
                <Trust icon={Headphones} label="Expert Support" />
              </div>
            </motion.div>
          </div>

          {(product.description ||
            Object.keys(product.specifications).length > 0) && (
            <div className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-3 gap-10">
              {product.description && (
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-bold tracking-tight mb-4">
                    Overview
                  </h2>
                  <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-line">
                    {product.description}
                  </div>
                </div>
              )}

              {Object.keys(product.specifications).length > 0 && (
                <aside>
                  <h2 className="text-2xl font-bold tracking-tight mb-4">
                    Specifications
                  </h2>
                  <dl className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
                    {Object.entries(product.specifications).map(([k, v]) => (
                      <div
                        key={k}
                        className="flex justify-between gap-4 px-5 py-3.5 text-sm"
                      >
                        <dt className="text-slate-500 font-medium">{k}</dt>
                        <dd className="text-slate-900 font-semibold text-right">
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              )}
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-20 lg:mt-28">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                    {category?.name ?? "Related"}
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight">
                    Related products
                  </h2>
                </div>
                <Link
                  href="/products"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700 hidden md:inline-flex items-center gap-1"
                >
                  Browse all <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {related.map((p) => (
                  <Link key={p.id} href={`/products/${p.slug}`}>
                    <article className="group cursor-pointer h-full bg-white border border-slate-200/70 rounded-2xl overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all">
                      <div className="aspect-square bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
                        <img
                          src={resolveProductImage(p.image)}
                          alt={p.name}
                          className="w-full h-full object-contain p-5 group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-sm text-slate-900 leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                          {p.name}
                        </h3>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Trust({
  icon: Icon,
  label,
}: {
  icon: typeof ShieldCheck;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center text-center gap-1.5">
      <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
        <Icon className="w-4 h-4" />
      </div>
      <div className="text-xs font-medium text-slate-600">{label}</div>
    </div>
  );
}
