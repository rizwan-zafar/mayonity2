# Deploy Mayonity (Next.js + MySQL/Prisma) to cPanel

Playbook for **this repo**: Next.js 16 (App Router), **Prisma client engine + MariaDB adapter**, custom **`server.js`**, and **GitHub Actions → SSH → cPanel**. For a short local setup and secret list, see [README.md](../README.md).

---

## Architecture at a glance

```mermaid
flowchart LR
  subgraph dev [Developer]
    Git[Git push main]
  end
  subgraph gha [GitHub Actions]
    Build[npm ci + prisma generate + next build]
    Pack[mayonity-release.tar.gz]
    SSH[scp + ssh]
  end
  subgraph cpanel [cPanel server]
    AppRoot["/home/mayonity/subdomains/mayonity"]
    NodeApp[Setup Node.js App]
    MySQL[(MySQL 127.0.0.1:3306)]
    Public["public_html / domain"]
  end
  Git --> Build --> Pack --> SSH --> AppRoot
  AppRoot --> NodeApp
  Public -->|Passenger / proxy| NodeApp
  NodeApp --> MySQL
```

| Piece | Role |
| --- | --- |
| **Application root** | Full app outside `public_html`, e.g. `/home/mayonity/subdomains/mayonity` (`CPANEL_APP_PATH`) |
| **Document root** | Domain document root / `public_html` — cPanel/Passenger proxies to Node |
| **Startup file** | [`server.js`](../server.js) (CommonJS wrapper around Next’s request handler) |
| **Database** | MySQL/MariaDB on the server only via `127.0.0.1:3306` in production |
| **Build** | On **GitHub Actions** or your PC via [`scripts/cpanel-pack.sh`](../scripts/cpanel-pack.sh); the server does **not** run `npm ci` |

---

## One-time cPanel setup

### 1. MySQL

1. **MySQL Databases** → create database and user (cPanel-prefixed names, e.g. `mayonity_db`).
2. Add the user to the database with **All Privileges**.
3. Import schema/data manually (phpMyAdmin, `npx prisma db push` over SSH/tunnel, or SQL). **Deploy does not create or alter tables.**

**Production `DATABASE_URL` (on server only):**

```env
DATABASE_URL="mysql://USER:URL_ENCODED_PASSWORD@127.0.0.1:3306/DB_NAME"
```

- Use **`127.0.0.1`**, not the server’s public IP.
- URL-encode special characters in the password (`&` → `%26`, `#` → `%23`, etc.).

**Local dev against live DB:** cPanel blocks remote MySQL by default. Use an **SSH tunnel** (README: local port `3307` → server `3306`), **Remote MySQL** + IP allowlist, or a **local** MySQL copy.

### 2. Node.js application

**Setup Node.js App** (CloudLinux Node.js Selector):

| Setting | Value |
| --- | --- |
| Node.js version | **20** (match CI) |
| Application mode | Production |
| Application root | `CPANEL_APP_PATH` (e.g. `/home/mayonity/subdomains/mayonity`) |
| Application URL | `https://mayonity.com` (`/`) |
| Application startup file | **`server.js`** |

After save, cPanel may inject Passenger rules and set **`PORT`** for the app.

### 3. Folder layout

```
/home/mayonity/
├── public_html/          ← domain document root (do not put the Next app here)
└── subdomains/mayonity/  ← deploy target (CPANEL_APP_PATH)
    ├── .env              ← written by GitHub Actions or created manually
    ├── server.js
    ├── .next/            ← built on CI / cpanel:pack
    ├── node_modules/     ← from CI / cpanel:pack (includes Linux Prisma + SWC)
    └── public/uploads/   ← user uploads; persist on disk (created on deploy)
```

Do not deploy the app inside `public_html`. Another CMS in `public_html` can break `/_next/` if paths overlap.

### 4. SSH for GitHub Actions

1. **SSH Access → Manage SSH Keys** → generate or import key.
2. **Authorize** the public key.
3. Store the **private** key in GitHub: `CPANEL_SSH_KEY`.
4. If the key has a passphrase, add `CPANEL_SSH_PASSPHRASE`.

Test:

```bash
ssh -p 22 mayonity@YOUR_HOST "echo SSH_OK"
```

---

## Application requirements (this repo)

### Custom `server.js`

cPanel/Passenger expects a Node entry file. This project uses **CommonJS** (not ESM):

```js
'use strict';

const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

const port = Number(process.env.PORT) || 3000;
const hostname = process.env.HOSTNAME || '127.0.0.1';
const app = next({ dev: false, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => {
    handle(req, res, parse(req.url, true));
  }).listen(port, hostname, () => {
    console.log(`Mayonity ready on ${hostname}:${port}`);
  });
});
```

`package.json`: `"start": "node server.js"`.

### Prisma + MySQL on cPanel

- Schema uses **`engineType = "client"`** (see [`prisma/schema.prisma`](../prisma/schema.prisma)).
- Runtime: [`src/lib/prisma.js`](../src/lib/prisma.js) with **`@prisma/adapter-mariadb`** and URL parsing (decoded user/password).
- Production uses **`connectionLimit: 1`** so shared-host `max_user_connections` is not exhausted.
- The Rust query engine is **not** used on the server (avoids OpenSSL issues on this host stack).
- This repo does **not** rely on `serverExternalPackages` in `next.config.mjs`; keep adapter imports server-side only.

### Build-time database access

CI and `cpanel-pack.sh` set **`SKIP_DB_BUILD=1`** so `next build` on GitHub does not open MySQL (cPanel `127.0.0.1` is unreachable from the runner). Prisma reads are skipped via [`src/lib/build-skip-db.js`](../src/lib/build-skip-db.js) and [`src/lib/data.js`](../src/lib/data.js); slug `generateStaticParams` return `[]` and the sitemap falls back to static URLs until the app runs on the server.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | MySQL connection (server: `127.0.0.1:3306`) |
| `AUTH_SECRET` | Session/JWT signing (`jose` / admin login) |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, e.g. `https://mayonity.com` |
| `NEXT_PUBLIC_GA_ID` | Optional GA4 |
| `NODE_ENV` | `production` on server |
| `SMTP_*` | Optional contact form email (form still saves if SMTP fails) |
| `ADMIN_NOTIFY_EMAIL` | Optional override for admin contact notifications |

Never commit `.env`. GitHub Actions writes production `.env` on deploy.

---

## Automated deploy (GitHub Actions)

Workflow: [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml)

**Trigger:** push to `main` (or `workflow_dispatch`).

**Build job (ubuntu-latest, Node 20):**

1. `npm ci`
2. `npx prisma generate`
3. `npx prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script > prisma/deploy.sql` (reference SQL only; **not** applied on server)
4. `NODE_ENV=production` + `SKIP_DB_BUILD=1` → `npm run build` (uses `next build --webpack` for `next/font` on CI)
5. Tarball → `mayonity-release.tar.gz` (excludes `.git`, `.github`, `.env`, `public/uploads`, local SSH keys)
6. SSH: upload `.env` from secrets, extract tarball into `CPANEL_APP_PATH`
7. Run [`scripts/cpanel-build.sh`](../scripts/cpanel-build.sh) (restart Node app; **does not** sync schema)

### Required GitHub secrets

| Secret | Notes |
| --- | --- |
| `CPANEL_HOST` | Server IP or hostname |
| `CPANEL_USERNAME` | cPanel user (`mayonity`), not email |
| `CPANEL_PORT` | `22` |
| `CPANEL_SSH_KEY` | Full **private** key |
| `CPANEL_SSH_PASSPHRASE` | Only if the key is encrypted |
| `CPANEL_APP_PATH` | e.g. `/home/mayonity/subdomains/mayonity` — must start with `/home/` |
| `CPANEL_NODEVENV` | Node selector activate path or `bin` dir, e.g. `…/nodevenv/subdomains/mayonity/20/bin/activate` |
| `ENV_DATABASE_URL` | Production DB URL (`127.0.0.1:3306`) |
| `ENV_AUTH_SECRET` | Random secret |
| `ENV_NEXT_PUBLIC_SITE_URL` | `https://mayonity.com` |
| `ENV_NEXT_PUBLIC_GA_ID` | Optional |
| `ENV_SMTP_HOST`, `ENV_SMTP_PORT`, `ENV_SMTP_USER`, `ENV_SMTP_PASS`, `ENV_SMTP_FROM`, `ENV_SMTP_SECURE`, `ENV_SMTP_TLS_REJECT_UNAUTHORIZED` | Optional |
| `ENV_ADMIN_NOTIFY_EMAIL` | Optional |

`CPANEL_APP_PATH` must be under `/home/USERNAME/...`. Paths like `/subdomains/...` at filesystem root fail with permission errors.

### Server script: `scripts/cpanel-build.sh`

After extract, this script:

- Resolves **real** Node binaries (avoids CloudLinux wrapper traps)
- Verifies `node_modules` and `.next` exist
- Sources `.env`, sets `NODE_ENV=production`, `NODE_OPTIONS=--max-old-space-size=384`
- Ensures `public/uploads` and `tmp/` exist
- Logs **“Skipping database schema (managed manually with dumps).”**
- Touches `tmp/restart.txt`, calls `cloudlinux-selector restart` when available

It **does not** run `npm ci` or `prisma migrate deploy` on the server.

---

## Manual deploy (without Actions)

From the project root on a machine that can build (Linux tarball targets cPanel):

```bash
npm ci
export CPANEL_SITE_URL="https://mayonity.com"
npm run cpanel:pack
```

[`scripts/cpanel-pack.sh`](../scripts/cpanel-pack.sh) also:

- Writes `prisma/deploy.sql` via `prisma migrate diff`
- Installs **`@next/swc-linux-x64-gnu`** for the Next version in `package.json` (so the archive runs on Linux cPanel)
- Builds with `SKIP_DB_BUILD=1`

Upload **`mayonity-cpanel.tar.gz`** via File Manager, extract into `CPANEL_APP_PATH`, create `.env`, **Setup Node.js App** → `server.js` → **Restart**.

Or run on server via SSH:

```bash
chmod +x /home/mayonity/subdomains/mayonity/scripts/cpanel-build.sh
/home/mayonity/subdomains/mayonity/scripts/cpanel-build.sh \
  /home/mayonity/subdomains/mayonity \
  /home/mayonity/nodevenv/subdomains/mayonity/20/bin/activate
```

---

## Database workflow

| Environment | Command | When |
| --- | --- | --- |
| Local dev | `npx prisma db push` | After `schema.prisma` changes (tunnel or local DB) |
| Production | Same via SSH/tunnel, or phpMyAdmin / SQL dump | **Not** part of GitHub deploy |
| Seed | `npm run db:seed` | Once, or when you need default admin data |
| Checklist SQL | [`prisma/sql/production-after-deploy.sql`](../prisma/sql/production-after-deploy.sql) | Hand-run one-off alters; comment what ran on live |

Pushing code to `main` **alone** does not add tables or columns. Plan schema changes before relying on new features in production.

---

## Post-deploy checks

- [ ] Site loads at `ENV_NEXT_PUBLIC_SITE_URL`
- [ ] `/_next/static/...` assets load (no `public_html` conflict)
- [ ] `/api/health/db` returns OK (Prisma can reach MySQL; no password in response)
- [ ] `/admin/login` works with production `AUTH_SECRET`
- [ ] Contact form saves; SMTP sends if configured
- [ ] Admin blog **Preview** iframe (`/blog/preview/[id]`) works when logged in (session cookie same-origin)

---

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Pool timeout / P1001 from **local** PC | Remote MySQL blocked | SSH tunnel (README) or local DB |
| `Permission denied (publickey)` | Key not authorized or wrong user | Authorize public key; match `CPANEL_SSH_KEY` |
| App path permission denied | `CPANEL_APP_PATH` not under `/home/user/` | Use full home path |
| Missing `node_modules` / `.next` on server | Uploaded source only | Build on CI/PC before tar |
| 500 on DB pages | Wrong `DATABASE_URL`, password not encoded | Fix `.env`; restart app |
| Broken styles / 404 on `/_next` | App in wrong folder or `.htaccess` conflict | Keep app outside `public_html` |
| Prisma / OpenSSL panic on host | Using Rust engine on cPanel | Confirm `engineType = "client"` + adapter (this repo) |
| `max_user_connections` | Too many Prisma pools | Production `connectionLimit: 1` in `src/lib/prisma.js` |
| Build on Mac, run on cPanel | Wrong SWC binary | Use `npm run cpanel:pack` (installs linux SWC) or deploy via Actions |
| Save/Restart locked in Node selector | Another process holds lock | Wait and retry |

---

## Files reference (this repo)

| File | Purpose |
| --- | --- |
| [`server.js`](../server.js) | cPanel Node entry |
| [`scripts/cpanel-build.sh`](../scripts/cpanel-build.sh) | Post-deploy restart on server |
| [`scripts/cpanel-pack.sh`](../scripts/cpanel-pack.sh) | Manual Linux-oriented tarball + build |
| [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) | CI build + SSH deploy |
| [`src/lib/prisma.js`](../src/lib/prisma.js) | MariaDB adapter + pool settings |
| [`prisma/sql/production-after-deploy.sql`](../prisma/sql/production-after-deploy.sql) | Optional manual production SQL |

---

## Related

- [README.md](../README.md) — local setup, env table, secrets summary  
- Do **not** point Vercel at cPanel MySQL; inbound `3306` is not open to the internet (README).