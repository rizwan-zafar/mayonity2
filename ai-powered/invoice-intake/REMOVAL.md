# Remove Invoice Intake from this repo

1. Delete `ai-powered/invoice-intake/`
2. Delete `src/app/intake/` and `src/app/api/intake/`
3. Revert intake branches in `src/proxy.js` (remove `intakeMiddleware` import and `/intake` matchers)
4. Remove from `package.json` scripts: `test`, `test:intake`, `db:intake:*`, `e2e:intake`, `intake:retention`
5. Remove npm deps: `@anthropic-ai/sdk`, `vitest`, `@playwright/test`, `pdf-lib`, `typescript` (if unused elsewhere)
6. Remove `@ai-powered/invoice-intake/*` path from `tsconfig.json` and `jsconfig.json`
7. Remove intake env vars from `.env` / `.env.example` (see `env.example`)

If no other apps remain, delete `ai-powered/README.md` or the whole `ai-powered/` folder.