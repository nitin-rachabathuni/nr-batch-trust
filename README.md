# NR Trust Lab — Every Batch Verified

Portfolio demo by **Nitin Rachabathuni**: look up independent batch certificates with SSR + SEO / AEO / GEO.

## Live

- App: https://nr-batch-trust.vercel.app
- GitHub: https://github.com/nitin-rachabathuni/nr-batch-trust

## Stack

- **Next.js 15** App Router (SSR via `force-dynamic`)
- Metadata API · Open Graph · Twitter cards
- JSON-LD (Organization, WebSite, FAQ, HowTo, Product, ItemList)
- `sitemap.xml` · `robots.txt` (incl. AI crawlers)
- Dynamic `/opengraph-image` & `/twitter-image`

## Develop

```bash
source ~/.nvm/nvm.sh && nvm use 20
cd /Users/nitin_m5/Documents/mygit/nr-batch-trust
npm run dev
```

## Build

```bash
npm run build && npm start
```

## Data

`src/data/catalog.json` — public Trustified / Eurofins batch facts + Unbox Health context.
