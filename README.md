# Digital Project Archive — Informatics Portfolio

An editorial personal portfolio and project archive built with Next.js (App Router), TypeScript, and Tailwind CSS v4.

## Architecture & Content Management

```
Vercel (this Next.js app) ──► Render (backend/, Hono API) ──► Supabase (PostgreSQL)
```

- **Projects** are stored in the database and managed at **`/admin`** (create / edit / delete). The site reads them from the API with ISR caching, and the API refreshes the cache after every change.
- **`src/data/site.ts`** — Personal identity, hero copy, exploration areas, academic timeline, and contact links.
- **`src/data/projects.ts`** — Project types and the bundled entries used as the database seed and as a fallback when `NEXT_PUBLIC_API_URL` is not set.

## Routes

- `/` — Editorial homepage (Masthead Hero + Specimen Inspector, Featured Engineering Dossiers, Interactive Project Index Ledger, About & Exploration, Contact Footer)
- `/archive` — Searchable catalog with Category, Year, and Technology filters plus Ledger/Grid view toggle
- `/projects/[slug]` — Project dossiers (prerendered; new slugs render on first visit)
- `/admin` — Project manager (requires the API's `ADMIN_API_KEY`; not indexed)
- `/api/revalidate` — Cache refresh hook called by the API

## Commands

```bash
npm install
npm run dev      # Local development server
npm run build    # Production build + static generation
npm run lint     # ESLint checks

cd backend
npm run dev      # API on :8080 (needs backend/.env)
npm test         # API tests
npm run db:migrate && npm run db:seed
```
