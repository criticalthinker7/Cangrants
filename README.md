# CanGrants

AI-powered grant discovery and management for Canadian artists and producers. Built by BetterHalf Labs.

This is the single source repository for CanGrants and [canadianartgrants.com](https://www.canadianartgrants.com/).

**Demo login:** `demo@betterhalffilms.com` / `demo123`

## Live site

| Surface | URL |
| --- | --- |
| Production domain | https://www.canadianartgrants.com/ |
| Vercel project | `cangrants-betterhalf` |
| Vercel URL | https://cangrants-betterhalf.vercel.app/ |

The live catalog is stored in Supabase (`public.grants`). The app loads active grants from Supabase and falls back to `src/data/grants.ts` if Supabase is unavailable.

## Stack

React 18, TypeScript, Vite 5, Tailwind CSS v4, Radix UI primitives, wouter for routing, TanStack Query for data, framer-motion for animation, Supabase for auth and catalog data.

## Getting started

```
npm install
cp .env.example .env
npm run dev
```

The app runs at http://localhost:5173. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to load the live catalog.

## Scripts

- `npm run dev` — Vite dev server (UI only; APIs need `vercel dev`)
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built app locally
- `npm run typecheck` — TypeScript check without emit

## Catalog updates

1. Update `public.grants` in Supabase, or add a SQL file under `supabase/migrations/`.
2. Keep `src/data/grants.ts` in sync so the fallback catalog matches the live site.
3. Deploy from this repository through the Vercel project `cangrants-betterhalf`.

See [docs/VERCEL-DEPLOY.md](docs/VERCEL-DEPLOY.md) and [supabase/README.md](supabase/README.md).

## License

Proprietary. (c) BetterHalf Films Ltd.
