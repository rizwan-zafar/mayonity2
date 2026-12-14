# Client-ready demo checklist

## Before a sales call

1. `npm run db:intake:push` and `npm run db:intake:seed`
2. For **real PDF reads** (free): get a key from [Google AI Studio](https://aistudio.google.com/apikey), set `GEMINI_API_KEY` and `EXTRACTION_MODE=live` (rate-limited free tier; fine for demos)
3. **Paid alternative**: `ANTHROPIC_API_KEY` + `ANTHROPIC_MODEL` (set `EXTRACTION_PROVIDER=anthropic` to force)
4. For **offline / no API**: `EXTRACTION_MODE=mock` (same fields every time — CI only)
5. `SKIP_MYSQL=1` is fine if marketing MySQL is down; open `/intake` only

## 5-minute live script

1. Queue → upload `sample-1-fake-widgets.pdf` → wait for review screen
2. Show document + line item **table** (not JSON)
3. Open `sample-3-bad-totals.pdf` → show **flags** → approve only with checkbox
4. Approved → **Export CSV** → open in Google Sheets
5. Mention: export to Xero/MYOB is manual CSV import; AI suggests, human approves

## Samples

All suppliers and ABNs are fictional. Files live in `sample-invoices/`.