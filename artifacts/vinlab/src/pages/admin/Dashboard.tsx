import { Link } from "wouter";
import {
  Package,
  FolderTree,
  Star,
  PackageX,
  Plus,
  ArrowRight,
} from "lucide-react";
import {
  useListCategories,
  useListProducts,
} from "@workspace/api-client-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { resolveProductImage } from "@/lib/productImages";

function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: typeof Package;
  accent: string;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </span>
        <div
          className={`w-9 h-9 rounded-lg flex items-center justify-center ${accent}`}
        >
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div className="text-3xl font-bold tracking-tight">{value}</div>
      {hint && <div className="text-xs text-slate-500 mt-1">{hint}</div>}
    </div>
  );
}

export default function AdminDashboard() {
  const products = useListProducts();
  const categories = useListCategories();

  const all = products.data ?? [];
  const cats = categories.data ?? [];
  const featured = all.filter((p) => p.featured).length;
  const outOfStock = all.filter((p) => !p.inStock).length;

  const recent = [...all]
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 5);

  return (
    <AdminLayout
      title="Dashboard"
      description="At-a-glance overview of your catalogue."
      actions={
        <Link href="/admin/products/new">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full">
            <Plus className="w-4 h-4 mr-1" /> New product
          </Button>
        </Link>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total products"
          value={all.length}
          icon={Package}
          accent="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Categories"
          value={cats.length}
          icon={FolderTree}
          accent="bg-purple-50 text-purple-600"
        />
        <StatCard
          label="Featured"
          value={featured}
          hint="Shown on home page"
          icon={Star}
          accent="bg-amber-50 text-amber-600"
        />
        <StatCard
          label="Out of stock"
          value={outOfStock}
          icon={PackageX}
          accent="bg-rose-50 text-rose-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h2 className="text-base font-semibold">Recent products</h2>
            <Link
              href="/admin/products"
              className="text-xs font-medium text-blue-600 hover:underline flex items-center gap-1"
            >
              Manage all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          {recent.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              No products yet.{" "}
              <Link
                href="/admin/products/new"
                className="text-blue-600 hover:underline"
              >
                Add the first one
              </Link>
              .
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recent.map((p) => {
                const cat = cats.find((c) => c.id === p.categoryId);
                return (
                  <li
                    key={p.id}
                    className="flex items-center gap-4 p-4 hover:bg-slate-50/50"
                  >
                    <img
                      src={resolveProductImage(p.image)}
                      alt={p.name}
                      className="w-12 h-12 rounded-lg object-cover bg-slate-100 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold truncate">
                        {p.name}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {cat?.name ?? "Uncategorized"} · {p.tag || "—"}
                      </div>
                    </div>
                    <div className="text-xs text-slate-500 shrink-0">
                      {p.inStock ? (
                        <span className="text-emerald-600 font-medium">
                          In stock
                        </span>
                      ) : (
                        <span className="text-rose-600 font-medium">
                          Out of stock
                        </span>
                      )}
                    </div>
                    <Link
                      href={`/admin/products/${p.id}/edit`}
                      className="text-xs text-blue-600 hover:underline font-medium shrink-0"
                    >
                      Edit
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h2 className="text-base font-semibold">Categories</h2>
            <Link
              href="/admin/categories"
              className="text-xs font-medium text-blue-600 hover:underline flex items-center gap-1"
            >
              Manage <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          {cats.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              No categories yet.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {cats.map((c) => {
                const count = all.filter((p) => p.categoryId === c.id).length;
                return (
                  <li key={c.id} className="flex items-center gap-3 p-4">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 text-xs font-bold uppercase shrink-0">
                      {c.name.slice(0, 2)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold truncate">
                        {c.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {count} {count === 1 ? "product" : "products"}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
