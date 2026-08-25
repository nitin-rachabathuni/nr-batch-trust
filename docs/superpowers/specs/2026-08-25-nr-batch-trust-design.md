# NR Trust Lab — Every Batch Verified (Design)

**Date:** 2026-08-25  
**Author:** Nitin Rachabathuni  
**Status:** Approved for implementation

## Understanding

- Portfolio demo of a batch-certificate lookup experience (inspired by 1mg’s “every batch tested” flow).
- Brand: **NR Trust Lab** — not affiliated with Tata 1mg.
- Core flow: select product → select batch → view interactive certificate.

## Approach

**Certificate Studio** — calm clinical + refined editorial UI; searchable product cards; rich on-page certificate.

## Data sources (public)

- [Trustified](https://www.trustified.in/passandfail) — batch IDs, lab (Eurofins), pass/fail, dates, qualitative assays
- [Unbox Health](https://www.unboxhealth.in/) — independent label-claim context for related SKUs
- Flow inspiration: [1mg every-batch-tested-report](https://www.1mg.com/information/every-batch-tested-report)

## Decision log

| Decision | Alternatives | Why |
|----------|--------------|-----|
| New project `nr-batch-trust` | Replace Kidzapp Untitled | Keeps prior work intact |
| Certificate Studio UI | Lab Bench / Editorial Proof | Best trust UX |
| Public third-party COA facts | Invented assays | User asked for real demo data |
| NR branding | 1mg clone branding | Avoid trademark misuse |

## Non-goals

- Live 1mg API integration
- Claiming NR manufactured these products
- Medical advice
