# Remove LeadFlow from this repo

1. Delete `ai-powered/leadflow/`
2. Delete `src/app/leadflow/` and `src/app/api/leadflow/`
3. Revert LeadFlow branches in `src/proxy.js` (remove `leadflowMiddleware` import and `/leadflow` matchers)
4. Remove from `package.json` scripts: `test:leadflow`, `db:leadflow:*`, `leadflow:jobs`
5. Restore `package.json` `build` / `postinstall` / `test` so they no longer call LeadFlow generate or tests
6. Remove `@ai-powered/leadflow/*` path from `tsconfig.json` and `jsconfig.json`
7. Remove `LEADFLOW_DATABASE_URL` from `next.config.mjs`
8. Remove `/leadflow` from `src/app/robots.js`
9. Remove LeadFlow env vars from `.env` / `.env.example`
10. Remove LeadFlow data excludes and `mkdir` from `.github/workflows/deploy.yml`
11. Remove the LeadFlow row from `ai-powered/README.md`
12. Remove the LeadFlow demo link from `src/app/workflow-automation/page.js` if it was added
13. Remove LeadFlow ignore rules from `.gitignore` (keep `!.env.example` if other env examples still need it)

If no other apps remain, delete `ai-powered/README.md` or the whole `ai-powered/` folder.

After removal, `/` and `/intake` should still load.
