import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Plus, Pencil, Trash2, Search, Star, ExternalLink } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useListProducts,
  useListCategories,
  useDeleteProduct,
  getListProductsQueryKey,
} from "@workspace/api-client-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { resolveProductImage } from "@/lib/productImages";

export default function AdminProductsList() {
  const { data: products = [], isLoading } = useListProducts();
  const { data: categories = [] } = useListCategories();
  const qc = useQueryClient();
  const { toast } = useToast();

  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState<"all" | number>("all");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryId !== "all" && p.categoryId !== categoryId) return false;
      if (
        term &&
        !`${p.name} ${p.tag} ${p.sku} ${p.shortDescription}`
          .toLowerCase()
          .includes(term)
      )
        return false;
      return true;
    });
  }, [products, search, categoryId]);

  const del = useDeleteProduct({
    mutation: {
      onSuccess: () => {
        toast({ title: "Product deleted" });
        qc.invalidateQueries({ queryKey: getListProductsQueryKey() });
      },
      onError: (err) =>
        toast({
          title: "Could not delete",
          description: err instanceof Error ? err.message : "Try again.",
          variant: "destructive",
        }),
    },
  });

  return (
    <AdminLayout
      title="Products"
      description="All items shown in your catalogue."
      actions={
        <Link href="/admin/products/new">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full">
            <Plus className="w-4 h-4 mr-1" /> New product
          </Button>
        </Link>
      }
    >
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, SKU, tag…"
            className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <select
          value={categoryId}
          onChange={(e) =>
            setCategoryId(
              e.target.value === "all" ? "all" : Number(e.target.value),
            )
          }
          className="px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 min-w-[180px]"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="text-left font-semibold px-5 py-3">Product</th>
              <th className="text-left font-semibold px-5 py-3">Category</th>
              <th className="text-left font-semibold px-5 py-3">SKU</th>
              <th className="text-left font-semibold px-5 py-3">Status</th>
              <th className="text-right font-semibold px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                  Loading…
                </td>
              </tr>
            )}
            {!isLoading && filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                  {products.length === 0 ? (
                    <>
                      No products yet.{" "}
                      <Link
                        href="/admin/products/new"
                        className="text-blue-600 hover:underline"
                      >
                        Add the first one
                      </Link>
                      .
                    </>
                  ) : (
                    "No products match your filters."
                  )}
                </td>
              </tr>
            )}
            {filtered.map((p) => {
              const cat = categories.find((c) => c.id === p.categoryId);
              return (
                <tr key={p.id} className="hover:bg-slate-50/50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={resolveProductImage(p.image)}
                        alt={p.name}
                        className="w-12 h-12 rounded-lg object-cover bg-slate-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold flex items-center gap-1.5">
                          <span className="truncate">{p.name}</span>
                          {p.featured && (
                            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400 shrink-0" />
                          )}
                        </div>
                        <div className="text-xs text-slate-500 truncate max-w-md">
                          {p.shortDescription || p.tag}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {cat?.name ?? "—"}
                  </td>
                  <td className="px-5 py-4">
                    <code className="text-xs bg-slate-100 px-2 py-1 rounded">
                      {p.sku || "—"}
                    </code>
                  </td>
                  <td className="px-5 py-4">
                    {p.inStock ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        In stock
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-700 bg-rose-50 px-2 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                        Out of stock
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <Link href={`/products/${p.slug}`}>
                        <button
                          title="View on storefront"
                          className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </Link>
                      <Link href={`/admin/products/${p.id}/edit`}>
                        <button
                          title="Edit"
                          className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                      </Link>
                      <button
                        title="Delete"
                        disabled={del.isPending}
                        onClick={() => {
                          if (
                            confirm(
                              `Delete "${p.name}"? This cannot be undone.`,
                            )
                          ) {
                            del.mutate({ id: p.id });
                          }
                        }}
                        className="p-2 rounded-lg hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors disabled:opacity-30"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
