# AI Growth Strategy Analyst

Enterprise AI-powered business intelligence and strategy platform built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, Vercel AI SDK, Recharts, and PptxGenJS.

## Features

- Structured analysis across revenue, marketing, corporate strategy, SWOT, operations, customers, partnerships, KPIs, risk, and 30/60/90-day planning
- Executive SaaS dashboard with scorecards, tables, priority charts, matrices, and risk visualization
- Six complete sample company profiles
- Copy and Markdown report export
- Downloadable 13-slide consulting-style PowerPoint strategy deck
- OpenAI-powered production mode with an automatic local demo fallback
- Server-side API routes and no permanent user data storage

## Local development

1. Copy `.env.example` to `.env.local`.
2. Add `OPENAI_API_KEY` to enable live analysis. Without it, the platform runs in demo mode.
3. Install and run:

```bash
pnpm install
pnpm dev
```

Open the local URL shown by Next.js.

## Validation

```bash
pnpm typecheck
pnpm lint
pnpm build
```

## API routes

- `POST /api/analyze-company`
- `POST /api/generate-strategy`
- `POST /api/generate-deck`

## Deployment

Deploy to Vercel and configure `OPENAI_API_KEY` and, optionally, `OPENAI_MODEL` in project environment variables.
