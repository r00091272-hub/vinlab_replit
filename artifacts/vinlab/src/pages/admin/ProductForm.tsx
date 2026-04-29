import { useEffect, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useCreateProduct,
  useUpdateProduct,
  useGetProduct,
  useListCategories,
  getListProductsQueryKey,
  getGetProductQueryKey,
} from "@workspace/api-client-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { resolveProductImage } from "@/lib/productImages";

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

type FormState = {
  name: string;
  slug: string;
  categoryId: number | "";
  shortDescription: string;
  description: string;
  image: string;
  tag: string;
  price: string;
  sku: string;
  inStock: boolean;
  featured: boolean;
  features: string[];
  specifications: Array<{ key: string; value: string }>;
};

const empty: FormState = {
  name: "",
  slug: "",
  categoryId: "",
  shortDescription: "",
  description: "",
  image: "",
  tag: "",
  price: "",
  sku: "",
  inStock: true,
  featured: false,
  features: [""],
  specifications: [{ key: "", value: "" }],
};

export default function AdminProductForm() {
  const [, params] = useRoute<{ id: string }>("/admin/products/:id/edit");
  const [, navigate] = useLocation();
  const id = params?.id ? Number(params.id) : null;
  const isEdit = id !== null;
  const qc = useQueryClient();
  const { toast } = useToast();

  const { data: categories = [] } = useListCategories();
  const existing = useGetProduct(id ?? 0, {
    query: {
      enabled: isEdit,
      queryKey: getGetProductQueryKey(id ?? 0),
    },
  });

  const [form, setForm] = useState<FormState>(empty);
  const [slugTouched, setSlugTouched] = useState(false);

  useEffect(() => {
    if (existing.data) {
      const p = existing.data;
      setForm({
        name: p.name,
        slug: p.slug,
        categoryId: p.categoryId,
        shortDescription: p.shortDescription,
        description: p.description,
        image: p.image,
        tag: p.tag,
        price: p.price,
        sku: p.sku,
        inStock: p.inStock,
        featured: p.featured,
        features: p.features.length > 0 ? p.features : [""],
        specifications:
          Object.keys(p.specifications).length > 0
            ? Object.entries(p.specifications).map(([key, value]) => ({
                key,
                value,
              }))
            : [{ key: "", value: "" }],
      });
      setSlugTouched(true);
    }
  }, [existing.data]);

  const create = useCreateProduct({
    mutation: {
      onSuccess: () => {
        toast({ title: "Product created" });
        qc.invalidateQueries({ queryKey: getListProductsQueryKey() });
        navigate("/admin/products");
      },
      onError: (err) =>
        toast({
          title: "Could not create",
          description: err instanceof Error ? err.message : "Try again.",
          variant: "destructive",
        }),
    },
  });
  const update = useUpdateProduct({
    mutation: {
      onSuccess: () => {
        toast({ title: "Product updated" });
        qc.invalidateQueries({ queryKey: getListProductsQueryKey() });
        navigate("/admin/products");
      },
      onError: (err) =>
        toast({
          title: "Could not update",
          description: err instanceof Error ? err.message : "Try again.",
          variant: "destructive",
        }),
    },
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.categoryId === "") {
      toast({ title: "Pick a category", variant: "destructive" });
      return;
    }
    const features = form.features.map((f) => f.trim()).filter(Boolean);
    const specifications = Object.fromEntries(
      form.specifications
        .map((s) => [s.key.trim(), s.value.trim()] as const)
        .filter(([k, v]) => k && v),
    );
    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim() || slugify(form.name),
      categoryId: form.categoryId,
      shortDescription: form.shortDescription,
      description: form.description,
      image: form.image,
      tag: form.tag,
      price: form.price,
      sku: form.sku,
      inStock: form.inStock,
      featured: form.featured,
      features,
      specifications,
    };
    if (isEdit && id !== null) {
      update.mutate({ id, data: payload });
    } else {
      create.mutate({ data: payload });
    }
  };

  const submitting = create.isPending || update.isPending;

  return (
    <AdminLayout
      title={isEdit ? "Edit product" : "New product"}
      description={
        isEdit
          ? "Update product information, pricing and visibility."
          : "Add a new item to your catalogue."
      }
      actions={
        <Link href="/admin/products">
          <Button variant="outline" className="rounded-full">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </Button>
        </Link>
      }
    >
      <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Basics">
            <Field label="Name" required>
              <input
                required
                value={form.name}
                onChange={(e) => {
                  const name = e.target.value;
                  setForm((f) => ({
                    ...f,
                    name,
                    slug: slugTouched ? f.slug : slugify(name),
                  }));
                }}
                className="input"
                placeholder="Trinocular Research Microscope"
              />
            </Field>
            <Field label="Slug" required hint="Used in the product URL.">
              <input
                required
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setForm((f) => ({ ...f, slug: slugify(e.target.value) }));
                }}
                className="input font-mono text-sm"
              />
            </Field>
            <Field label="Short description">
              <textarea
                value={form.shortDescription}
                onChange={(e) =>
                  setForm((f) => ({ ...f, shortDescription: e.target.value }))
                }
                rows={2}
                className="input"
                placeholder="One-line summary shown on listing cards."
              />
            </Field>
            <Field label="Long description">
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                rows={6}
                className="input"
                placeholder="Full product description shown on the detail page."
              />
            </Field>
          </Card>

          <Card title="Key features">
            <div className="space-y-2">
              {form.features.map((feat, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    value={feat}
                    onChange={(e) =>
                      setForm((f) => {
                        const next = [...f.features];
                        next[i] = e.target.value;
                        return { ...f, features: next };
                      })
                    }
                    className="input flex-1"
                    placeholder="A short bullet point about a feature"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((f) => ({
                        ...f,
                        features: f.features.filter((_, j) => j !== i),
                      }))
                    }
                    className="p-2 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setForm((f) => ({ ...f, features: [...f.features, ""] }))
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                <Plus className="w-3.5 h-3.5" /> Add feature
              </button>
            </div>
          </Card>

          <Card title="Specifications">
            <div className="space-y-2">
              {form.specifications.map((spec, i) => (
                <div key={i} className="grid grid-cols-[1fr_2fr_auto] gap-2">
                  <input
                    value={spec.key}
                    onChange={(e) =>
                      setForm((f) => {
                        const next = [...f.specifications];
                        next[i] = { ...next[i]!, key: e.target.value };
                        return { ...f, specifications: next };
                      })
                    }
                    className="input"
                    placeholder="Capacity"
                  />
                  <input
                    value={spec.value}
                    onChange={(e) =>
                      setForm((f) => {
                        const next = [...f.specifications];
                        next[i] = { ...next[i]!, value: e.target.value };
                        return { ...f, specifications: next };
                      })
                    }
                    className="input"
                    placeholder="220 g"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((f) => ({
                        ...f,
                        specifications: f.specifications.filter(
                          (_, j) => j !== i,
                        ),
                      }))
                    }
                    className="p-2 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setForm((f) => ({
                    ...f,
                    specifications: [
                      ...f.specifications,
                      { key: "", value: "" },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                <Plus className="w-3.5 h-3.5" /> Add specification
              </button>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Visibility">
            <Field label="Category" required>
              <select
                required
                value={form.categoryId}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    categoryId:
                      e.target.value === "" ? "" : Number(e.target.value),
                  }))
                }
                className="input"
              >
                <option value="">Select a category…</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>
            <label className="flex items-center gap-3 py-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.inStock}
                onChange={(e) =>
                  setForm((f) => ({ ...f, inStock: e.target.checked }))
                }
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-medium">In stock</span>
            </label>
            <label className="flex items-center gap-3 py-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm((f) => ({ ...f, featured: e.target.checked }))
                }
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-medium">
                Featured on home page
              </span>
            </label>
          </Card>

          <Card title="Image">
            <Field
              label="Image URL or filename"
              hint="Paste any image URL, or use one of the bundled file names like product-microscope.png."
            >
              <input
                value={form.image}
                onChange={(e) =>
                  setForm((f) => ({ ...f, image: e.target.value }))
                }
                className="input"
                placeholder="https://…/photo.jpg"
              />
            </Field>
            <div className="mt-3 rounded-lg overflow-hidden border border-slate-200 bg-slate-50 aspect-[4/3] flex items-center justify-center">
              <img
                src={resolveProductImage(form.image)}
                alt="Preview"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </Card>

          <Card title="Catalogue">
            <Field label="Tag" hint="Short label shown on product cards.">
              <input
                value={form.tag}
                onChange={(e) =>
                  setForm((f) => ({ ...f, tag: e.target.value }))
                }
                className="input"
                placeholder="Optics"
              />
            </Field>
            <Field label="SKU">
              <input
                value={form.sku}
                onChange={(e) =>
                  setForm((f) => ({ ...f, sku: e.target.value }))
                }
                className="input font-mono text-sm"
                placeholder="VL-LAB-MIC-3001"
              />
            </Field>
            <Field label="Price" hint="Free text, e.g. 'On request' or '$12,500'.">
              <input
                value={form.price}
                onChange={(e) =>
                  setForm((f) => ({ ...f, price: e.target.value }))
                }
                className="input"
                placeholder="On request"
              />
            </Field>
          </Card>
        </div>

        <div className="lg:col-span-3 flex items-center justify-end gap-3">
          <Link href="/admin/products">
            <Button type="button" variant="outline" className="rounded-full">
              Cancel
            </Button>
          </Link>
          <Button
            type="submit"
            disabled={submitting}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6"
          >
            {submitting ? "Saving…" : isEdit ? "Save changes" : "Create product"}
          </Button>
        </div>
      </form>

      <style>{`.input{width:100%;border:1px solid #e2e8f0;border-radius:0.5rem;padding:0.625rem 0.875rem;font-size:0.875rem;background:white;outline:none}.input:focus{border-color:#2563eb;box-shadow:0 0 0 3px rgba(37,99,235,0.1)}`}</style>
    </AdminLayout>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5">
      <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          {label}
          {required && <span className="text-rose-500 ml-1">*</span>}
        </span>
      </div>
      {children}
      {hint && <div className="text-xs text-slate-400 mt-1">{hint}</div>}
    </label>
  );
}
