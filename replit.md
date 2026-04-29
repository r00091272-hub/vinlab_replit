# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

- `artifacts/vinlab` — Vinlab premium B2B site (React + Vite + wouter + framer-motion, served at `/`). Multi-domain scientific solutions company (Lab Equipment, Medical Training Models, Educational Charts/Maps/GIS).
  - Marketing pages: `/` (Home), `/home-2` (alt Home). Section components in `src/components/sections/` and `src/components/sections2/`.
  - Storefront: `/products` (filterable listing) and `/products/:slug` (single product detail). Both backed by the API.
  - Admin: `/admin` (dashboard), `/admin/products` (CRUD), `/admin/categories` (CRUD), with create + edit forms. Admin pages in `src/pages/admin/`, layout in `src/components/admin/AdminLayout.tsx`.
  - Image helper: `src/lib/productImages.ts` resolves a stored image string (bundled filename or URL) to a renderable src, with fallback placeholder.
- `artifacts/api-server` — shared Express API server at `/api`.
  - Routes for `/categories` and `/products` (full CRUD + product lookup by slug + product list filters).
  - Seed script: `pnpm --filter @workspace/api-server exec tsx src/seed.ts` (idempotent — skips if data exists).
- `artifacts/mockup-sandbox` — design canvas at `/__mockup`.

## Database schema (`lib/db/src/schema/`)

- `categoriesTable` — id, slug (unique), name, description, icon, timestamps.
- `productsTable` — id, slug (unique), name, categoryId (FK → categories, restrict on delete), shortDescription, description, image, tag, price, sku, features (text[]), specifications (jsonb<string,string>), inStock, featured, timestamps.

The OpenAPI spec (`lib/api-spec/openapi.yaml`) is the source of truth — edit it then run codegen to regenerate React Query hooks (`@workspace/api-client-react`) and Zod schemas (`@workspace/api-zod`).

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
