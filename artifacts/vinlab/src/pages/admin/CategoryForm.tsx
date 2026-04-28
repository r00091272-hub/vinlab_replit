import { useEffect, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import { ArrowLeft } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useCreateCategory,
  useUpdateCategory,
  useGetCategory,
  getListCategoriesQueryKey,
  getGetCategoryQueryKey,
} from "@workspace/api-client-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminCategoryForm() {
  const [, params] = useRoute<{ id: string }>("/admin/categories/:id/edit");
  const [, navigate] = useLocation();
  const id = params?.id ? Number(params.id) : null;
  const isEdit = id !== null;
  const qc = useQueryClient();
  const { toast } = useToast();

  const existing = useGetCategory(id ?? 0, {
    query: {
      enabled: isEdit,
      queryKey: getGetCategoryQueryKey(id ?? 0),
    },
  });

  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    icon: "Package",
  });
  const [slugTouched, setSlugTouched] = useState(false);

  useEffect(() => {
    if (existing.data) {
      setForm({
        name: existing.data.name,
        slug: existing.data.slug,
        description: existing.data.description,
        icon: existing.data.icon,
      });
      setSlugTouched(true);
    }
  }, [existing.data]);

  const create = useCreateCategory({
    mutation: {
      onSuccess: () => {
        toast({ title: "Category created" });
        qc.invalidateQueries({ queryKey: getListCategoriesQueryKey() });
        navigate("/admin/categories");
      },
      onError: (err) =>
        toast({
          title: "Could not create",
          description: err instanceof Error ? err.message : "Try again.",
          variant: "destructive",
        }),
    },
  });

  const update = useUpdateCategory({
    mutation: {
      onSuccess: () => {
        toast({ title: "Category updated" });
        qc.invalidateQueries({ queryKey: getListCategoriesQueryKey() });
        navigate("/admin/categories");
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
    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim() || slugify(form.name),
      description: form.description,
      icon: form.icon || "Package",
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
      title={isEdit ? "Edit category" : "New category"}
      description={
        isEdit
          ? "Update the details of this category."
          : "Create a new product category."
      }
      actions={
        <Link href="/admin/categories">
          <Button variant="outline" className="rounded-full">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </Button>
        </Link>
      }
    >
      <form
        onSubmit={submit}
        className="bg-white border border-slate-200 rounded-xl p-6 max-w-2xl space-y-5"
      >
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
            placeholder="Laboratory Equipment"
          />
        </Field>
        <Field label="Slug" required hint="Used in URLs. Lowercase, hyphenated.">
          <input
            required
            value={form.slug}
            onChange={(e) => {
              setSlugTouched(true);
              setForm((f) => ({ ...f, slug: slugify(e.target.value) }));
            }}
            className="input font-mono text-sm"
            placeholder="laboratory-equipment"
          />
        </Field>
        <Field label="Description">
          <textarea
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
            rows={3}
            className="input"
            placeholder="What kinds of products live in this category?"
          />
        </Field>
        <Field
          label="Icon"
          hint="Any lucide-react icon name (e.g. FlaskConical, HeartPulse, Globe)."
        >
          <input
            value={form.icon}
            onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))}
            className="input"
            placeholder="Package"
          />
        </Field>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Link href="/admin/categories">
            <Button type="button" variant="outline" className="rounded-full">
              Cancel
            </Button>
          </Link>
          <Button
            type="submit"
            disabled={submitting}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full"
          >
            {submitting ? "Saving…" : isEdit ? "Save changes" : "Create category"}
          </Button>
        </div>
      </form>

      <style>{`.input{width:100%;border:1px solid #e2e8f0;border-radius:0.5rem;padding:0.625rem 0.875rem;font-size:0.875rem;background:white;outline:none}.input:focus{border-color:#2563eb;box-shadow:0 0 0 3px rgba(37,99,235,0.1)}`}</style>
    </AdminLayout>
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
