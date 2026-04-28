import { Link } from "wouter";
import { Plus, Pencil, Trash2 } from "lucide-react";
import {
  useListCategories,
  useListProducts,
  useDeleteCategory,
  getListCategoriesQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function AdminCategoriesList() {
  const { data: categories = [], isLoading } = useListCategories();
  const { data: products = [] } = useListProducts();
  const qc = useQueryClient();
  const { toast } = useToast();

  const del = useDeleteCategory({
    mutation: {
      onSuccess: () => {
        toast({ title: "Category deleted" });
        qc.invalidateQueries({ queryKey: getListCategoriesQueryKey() });
      },
      onError: (err) => {
        toast({
          title: "Could not delete",
          description:
            err instanceof Error
              ? err.message
              : "Categories with products cannot be deleted.",
          variant: "destructive",
        });
      },
    },
  });

  return (
    <AdminLayout
      title="Categories"
      description="Group your products into browsable categories."
      actions={
        <Link href="/admin/categories/new">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full">
            <Plus className="w-4 h-4 mr-1" /> New category
          </Button>
        </Link>
      }
    >
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="text-left font-semibold px-5 py-3">Name</th>
              <th className="text-left font-semibold px-5 py-3">Slug</th>
              <th className="text-left font-semibold px-5 py-3">Products</th>
              <th className="text-right font-semibold px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading && (
              <tr>
                <td colSpan={4} className="px-5 py-10 text-center text-slate-500">
                  Loading…
                </td>
              </tr>
            )}
            {!isLoading && categories.length === 0 && (
              <tr>
                <td colSpan={4} className="px-5 py-10 text-center text-slate-500">
                  No categories yet.{" "}
                  <Link
                    href="/admin/categories/new"
                    className="text-blue-600 hover:underline"
                  >
                    Add one
                  </Link>
                  .
                </td>
              </tr>
            )}
            {categories.map((c) => {
              const count = products.filter((p) => p.categoryId === c.id).length;
              return (
                <tr key={c.id} className="hover:bg-slate-50/50">
                  <td className="px-5 py-4">
                    <div className="font-semibold">{c.name}</div>
                    {c.description && (
                      <div className="text-xs text-slate-500 mt-0.5 line-clamp-1 max-w-md">
                        {c.description}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <code className="text-xs bg-slate-100 px-2 py-1 rounded">
                      {c.slug}
                    </code>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{count}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/categories/${c.id}/edit`}>
                        <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors">
                          <Pencil className="w-4 h-4" />
                        </button>
                      </Link>
                      <button
                        disabled={del.isPending || count > 0}
                        onClick={() => {
                          if (
                            confirm(
                              `Delete category "${c.name}"? This cannot be undone.`,
                            )
                          ) {
                            del.mutate({ id: c.id });
                          }
                        }}
                        title={
                          count > 0
                            ? "Move products out of this category before deleting"
                            : "Delete category"
                        }
                        className="p-2 rounded-lg hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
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
