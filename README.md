# JobSender Pro

Send tailored job applications — resume, subject line, and email body — straight from your own Gmail account in two clicks.

> **Status:** Phase 1 scaffold. Backend is fully implemented. Frontend shell, Dashboard, and New Email are fully implemented. Templates / Resumes / Companies / History / Statistics / Settings are wired to real API routes but use placeholder UI pending Phase 2.

---

## 1. What it does

JobSender Pro removes the busywork from applying to jobs by hand. You keep two ready-to-go application profiles — **Developer** and **Designer** — each pre-loaded with a subject line, an email template, and a resume. On the New Email screen you type one address, pick a card, confirm, and it's sent through your own Gmail account (OAuth2, or an app password as a fallback). Every send is logged automatically so History, Companies, and Statistics stay up to date without extra data entry.

## 2. Architecture

```
JobSender-Pro/
├── client/                 # React 19 + TypeScript + Vite SPA
│   └── src/
│       ├── components/     # Sidebar, AnimatedBackground, GlassCard, StatCard, Toast wrapper...
│       ├── pages/           # Dashboard, NewEmail, Templates, Resumes, Companies, History, Statistics, Settings
│       ├── hooks/           # useApi, useMousePosition, useCountUp
│       ├── lib/              # api client, types
│       └── styles/           # Tailwind entry + design tokens
├── server/                  # Node.js + Express API
│   └── src/
│       ├── routes/          # templates, companies, history, resumes, email, stats, settings
│       ├── services/         # emailService (Gmail OAuth2 + Nodemailer), statsService
│       ├── db/               # SQLite connection + schema + repositories
│       ├── middleware/       # error handler, upload (Multer), validation
│       └── utils/
├── database/                 # jobsender.db lives here at runtime (gitignored)
├── docs/                     # additional docs (OAuth setup, deployment)
├── assets/                   # default resumes / sample templates used on first run
├── .env.example
├── ROADMAP.md
└── CHANGELOG.md
```

**Why this split:** the backend never talks to SQLite directly from route handlers — every table has a repository (`server/src/db/repositories/*.js`) behind a service. Swapping SQLite for PostgreSQL later means rewriting the repository layer only; routes and services are untouched.

## 3. Tech stack

| Layer | Choice |
|---|---|
| Frontend | React 19, TypeScript, Vite, React Router 6, TailwindCSS, Framer Motion, React Icons, React Hot Toast |
| Backend | Node.js, Express, Nodemailer, googleapis (OAuth2), Multer |
| Database | SQLite via Node's built-in `node:sqlite` module (no native compilation step — requires Node ≥ 22.5), repository pattern for future Postgres/MySQL migration |

## 4. Installation

> **Requires Node.js 22.5 or newer** (the backend uses Node's built-in `node:sqlite` module, so there is nothing to compile — no build tools, no Python, no Visual Studio required).

```bash
# 1. clone / unzip, then from the project root:
cd server && npm install
cd ../client && npm install

# 2. configure environment
cd ../server
cp .env.example .env
# fill in the values — see section 6 below

# 3. run both processes (two terminals)
cd server && npm run dev      # http://localhost:4000
cd client && npm run dev      # http://localhost:5173
```

The client proxies `/api/*` to the server during development (see `client/vite.config.ts`).

## 5. How Gmail OAuth2 works

1. In [Google Cloud Console](https://console.cloud.google.com/), create a project → enable the **Gmail API** → configure the OAuth consent screen (External, add yourself as a test user) → create an **OAuth Client ID** of type "Desktop app" or "Web application" with redirect URI `http://localhost:4000/api/auth/google/callback`.
2. Copy the **Client ID** and **Client Secret** into `.env` as `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`.
3. Start the server and visit `http://localhost:4000/api/auth/google` once in a browser. Approve access. The server exchanges the code for a **refresh token** and stores it in the `settings` table (never in a file, never logged).
4. From then on, `emailService` uses the stored refresh token to mint short-lived access tokens automatically — no re-login needed.
5. If OAuth is not configured, the server falls back to Gmail's **App Password** flow (`GMAIL_USER` + `GMAIL_APP_PASSWORD` in `.env`) using plain SMTP via Nodemailer. This is intentionally the fallback, not the default — Google discourages app passwords and they bypass 2FA protections.

Never hardcode credentials anywhere in the codebase; everything required to send mail comes from environment variables or the `settings` table.

## 6. Environment variables

See `.env.example` for the full annotated list. Summary:

| Variable | Required | Purpose |
|---|---|---|
| `PORT` | no (default 4000) | API port |
| `CLIENT_URL` | yes | Used for CORS + OAuth redirect building |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | for OAuth mode | Gmail OAuth2 credentials |
| `GOOGLE_REDIRECT_URI` | for OAuth mode | Must match the Cloud Console entry |
| `GMAIL_USER` / `GMAIL_APP_PASSWORD` | for fallback mode | App-password SMTP auth |
| `DATABASE_PATH` | no | Where the SQLite file is created |
| `MAX_UPLOAD_MB` | no (default 10) | Resume upload size limit |

## 7. How to replace resumes

Open **Resumes** → drag a new PDF/DOCX onto the existing card (or the empty-state dropzone) → it replaces the file on disk (`server/uploads/resumes`) and updates the DB row in place, so every template referencing that resume automatically points at the new file. Old versions are not kept in Phase 1 (see Roadmap: version history).

## 8. How to create templates

Open **Templates** → **New Template** → fill in name, category (Developer / Designer / Custom), subject, HTML body, and attach a resume → **Save**. Templates can be duplicated, edited, previewed, or deleted. The two default templates (`Developer / ADS`, `Designer / UI UX`) that power the New Email screen's two cards are seeded on first run and can be edited but not deleted.

## 9. Build & deploy

```bash
cd client && npm run build     # outputs client/dist
cd server && npm run build     # transpiles TS if used, or is a no-op for plain JS
```

In production, serve `client/dist` as static files from the Express server (already wired in `server/src/index.js` when `NODE_ENV=production`) so the whole app runs as a single Node process. Point a process manager (pm2, systemd, Docker) at `server/src/index.js`.

## 10. Roadmap

See `ROADMAP.md`.

## 11. License

MIT — see `LICENSE`.
