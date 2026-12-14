# Invoice Intake — manual acceptance

1. Set `APP_PASSWORD`, `SESSION_SECRET`, `EXTRACTION_MODE=mock` in `.env`; run migrate + seed.
2. Open `/intake` (no login unless `INTAKE_REQUIRE_AUTH=true`).
3. Upload a sample PDF from `sample-invoices/`; review opens within ~15s (mock).
4. Confirm document preview and editable fields; flags show in plain English for `sample-3-bad-totals.pdf`.
5. Save edits; audit log shows field_update at `/intake/audit`.
6. Approve with open flags only after ticking “I have checked this”.
7. On `/intake/approved`, export CSV; open in Excel — amounts have 2 decimals, no `$`.
8. Export again with “Include already exported”; batch id recorded (exported count on row).
9. Change CSV preset to Xero on Settings; export headers match Xero import template.
10. Delete glue + `ai-powered/invoice-intake/` per `REMOVAL.md`; marketing home still loads.