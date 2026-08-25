# NR Trust Lab — Every Batch Verified

Portfolio demo by **Nitin Rachabathuni**: a polished “look up your batch certificate” experience inspired by healthcare every-batch-tested flows.

## Features

- Searchable product picker
- Batch selection with status (Passed / Expired)
- Interactive on-page certificate (assays, contaminants, source link)
- Real public batch facts from Trustified (Eurofins) + context from Unbox Health
- Clear demo disclaimer — not affiliated with Tata 1mg

## Run locally

```bash
cd /Users/nitin_m5/Documents/mygit/nr-batch-trust
python3 -m http.server 5173 --directory public
```

Open http://localhost:5173

## Deploy

Static site via Vercel (`vercel.json` routes `public/`).

## Data

See `public/data/catalog.json` and `docs/superpowers/specs/2026-08-25-nr-batch-trust-design.md`.
