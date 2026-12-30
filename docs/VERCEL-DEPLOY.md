# Deploy CanGrants to Vercel

The production site is served by Vercel project **cangrants-betterhalf**:

- https://www.canadianartgrants.com/
- https://cangrants-betterhalf.vercel.app/

## Connect Git

1. Vercel → project **cangrants-betterhalf** → **Settings → Git**
2. Repository should be: `criticalthinker7/Cangrants`
3. Production branch: `cursor/restore-cangrants-c334`
4. If the project is still connected to `criticalthinker7/Asset-Manager`, disconnect that repo and connect `criticalthinker7/Cangrants`

## Environment variables

Set these in **Vercel → Settings → Environment Variables**:

| Name | Purpose |
|------|---------|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase publishable/anon key |
| `VITE_SITE_URL` | `https://www.canadianartgrants.com` |
| `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` | AI Grant Assistant |
| `GOOGLE_*` / `VITE_WISHLIST_ENDPOINT` | Wishlist and newsletter, if still used |

Redeploy after changing environment variables.

## Deploy latest code

After Git is connected, a push to the production branch deploys the site.

```bash
git push origin cursor/restore-cangrants-c334
```

## Catalog data

Grant records live in Supabase table `public.grants`. Frontend deploys do not by themselves change catalog rows. Apply SQL from `supabase/migrations/` to the live database when the catalog changes.

## CLI deploy (optional)

```bash
npm i -g vercel
cd Cangrants
vercel link
vercel --prod
```
