# Invoice Intake by Mayonity

Australian supplier invoice intake: AI extraction, rule checks, human approval, CSV export.

## Setup

1. Add intake vars to **repo root** `.env` (see [`.env.example`](../../.env.example) — do not create `.env` inside `ai-powered/`). To run **without marketing MySQL**, set `SKIP_MYSQL=1`.
2. `npm install`
3. `npm run db:intake:migrate`
4. `npm run db:intake:seed` (sample PDFs/images)
5. `npm run dev` → open `/intake` (open access; set `INTAKE_REQUIRE_AUTH=true` to require login)

Use `EXTRACTION_MODE=mock` for CI only. For client demos use real AI — see [`DEMO.md`](DEMO.md).

## Scripts

- `npm test` — Vitest (rules + CSV)
- `npm run e2e:intake` — Playwright smoke (requires dev server)
- `npm run intake:retention` — delete upload files older than settings.retentionDays

## Deploy (Node / cPanel / pm2)

- Writable `ai-powered/invoice-intake/data/` (SQLite + uploads)
- Run `npm run db:intake:migrate` on deploy
- **Backup:** copy `data/intake.db` and `data/uploads/` with your site backups
- Schedule `npm run intake:retention` nightly (cron)

Not legal, tax, or compliance advice.