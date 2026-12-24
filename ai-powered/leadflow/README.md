# LeadFlow AI by Mayonity

Public working demo of enquiry capture, AI classification, human approval, and follow-up for a fictional Australian bookkeeping firm.

## Setup

1. Add LeadFlow vars to the **repo root** `.env` (see `.env.example`). Do not create `.env` inside `ai-powered/`.
2. `npm install`
3. `npm run db:leadflow:push`
4. `npm run db:leadflow:seed`
5. Set `LEADFLOW_ENABLED=true`
6. `npm run dev` → open `/leadflow` for the customer view, or `/leadflow/owner` for the owner desk

Use `LEADFLOW_AI_MODE=mock` for CI. Live classification uses `GEMINI_API_KEY` when mock mode is off.

## Scripts

- `npm run test:leadflow` — Vitest
- `npm run leadflow:jobs` — process due follow-ups

## Isolation

All product code lives in this folder. Thin Next.js glue is listed in [`REMOVAL.md`](REMOVAL.md). Deleting this folder plus that glue must leave the marketing site and Invoice Intake working.

Not legal, tax, or compliance advice. Outbound messages stay in the simulated mailbox.
