# Katuv migration report

This report describes the application as it exists now. No feature was redesigned, simplified, or removed to produce it.

Katuv (כתוב) is a Biblical Hebrew study app for *Basics of Biblical Hebrew*. The lesson content ships inside the project. Learner progress is stored in the browser and, when a database is configured, in Postgres.

## 1. Technology stack

| Layer | What it is |
|---|---|
| UI | React 19, TypeScript |
| Routing and server functions | TanStack Start and TanStack Router |
| Data fetching | TanStack Query |
| Styling | Tailwind CSS v4, Radix UI primitives, Lucide icons |
| Build | Vite 8, Nitro (Vercel preset) |
| Language | TypeScript 5 |
| App server | The Nitro/Vite server bundle. There is no separate Express or Next.js server. |
| Database | Postgres via `pg` when `DATABASE_URL` is set. Otherwise embedded PGLite (`@electric-sql/pglite`) on disk. |
| Query style | Tagged SQL through `getSql()` in `src/lib/db.ts`. Kysely is used only as the Better Auth dialect for PGLite. |
| Auth | Better Auth at `/api/auth/*`. Federated Google and X sign-in go through the Grok auth broker. Email/password is this app's own Better Auth user store. |
| Hosting target | Vercel, via Nitro's `vercel` preset and `vercel.json`. The current publish button is Grok's deployer, not a project you control. |
| Fonts | Frank Ruhl Libre and David Libre, loaded from Google Fonts. |
| Tests | Node's test runner, ESLint, Playwright (dev only). |

Runtime requirement: Node.js 22.

## 2. External services and integrations

Used by Katuv itself:

- **Postgres.** Production uses whatever host is in `DATABASE_URL`. On Grok's deployer that is a Neon database the platform creates. This workspace does not contain that production URL or a copy of production rows.
- **Grok auth broker.** Google and X sign-in are not direct Google/X apps. They are OAuth clients of the Grok issuer (`GROK_AUTH_ISSUER`, defaulting to the platform broker). The broker then talks to Google or X.
- **Grok gate identity.** When the app is opened inside Grok, a signed `x-grok-identity` header can create a session without the user clicking sign-in. That only exists on Grok hosting.
- **Google Fonts.** Stylesheets from `fonts.googleapis.com` and `fonts.gstatic.com`.
- **Public STUN servers.** Multiplayer code can use `VITE_STUN_URLS` or Google's public STUN servers. This is optional WebRTC, not the study flow.
- **Grok PWA chrome.** Every HTML response can have `https://grok.com/grok-app-builder/extensions.js` injected. That script is the "Created with Grok / Remix" banner. It is not required for study.

Present in the tree but not called by Katuv's screens:

- **`connectors.grok.me` / App Data.** Library code under `src/lib/app-data/` can call Grok connectors (Drive, Gmail, and so on). No study, grammar, or progress screen imports it. It can be left unused.
- **xAI API.** Not used by Katuv.

There is no Stripe, email-delivery provider, or file-upload service. Pictures and audio are static files, not user uploads.

## 3. Where data lives

**Lesson content (not user data).** Vocabulary, grammar, readings, Ruth, Jonah, paradigms, pictures, audio, and video are files:

- TypeScript catalogs in `src/data/`
- Media in `public/vocab/`, `public/books/`, `public/readings/`, `public/stories/`
- The title background is `public/manuscript.jpg`

Copying the project copies the course. Nothing has to be exported from a CMS.

**Learner progress, in the browser.** Each browser keeps a JSON snapshot in `localStorage`, scoped by account id. The keys are:

- `bbh-memory-v1` (spaced-repetition state)
- `bbh-quiz-v1` (chapters passed)
- `bbh-picture-v1` and `bbh-picture-lock-v1`
- `bbh-vocab-pick-v1`
- `bbh-shown-v1`
- `bbh-readings-v1`
- `bbh-matching-v1` (matching game)
- chapter slider and course id keys

Auth tokens, when present, are in `localStorage` / `sessionStorage` under `grok-auth.bearer-token` and the cookie `__Host-grok-auth.session_token`. Those tokens are sessions, not course content. Do not publish them.

**Learner progress, on the server.** When a database is connected, the same snapshot is also written to Postgres:

| Table | Contents |
|---|---|
| `learner_progress` | One JSON document per user (`data`), plus email and `updated_at` |
| `card_flags` | Learner reports on cards (label, note, resolved) |
| `account_requests` | Emails waiting for or granted access |
| `"user"`, `"session"`, `"account"`, `"verification"` | Better Auth identity. Defined in `migrations/0001_auth.sql` |

**Local preview database.** With no `DATABASE_URL`, the server uses PGLite at `/workspace/.data/pglite`. That directory is this sandbox's preview database only. It is not the published site's database.

**Published user rows.** Those are in the Neon database Grok attached when the app was published. They are not in this workspace. This archive cannot include them.

## 4. How to export and keep data

**Course content.** Keep this archive. It is the course.

**This sandbox's preview database.** If you need the progress created while previewing here, copy the directory `.data/pglite` and open it with PGLite, or run `pg_dump` against it after starting PGLite. Do this before the sandbox is discarded. Do not commit that directory to a public repository; it can contain emails and password hashes.

**The published site's database.** You need the production `DATABASE_URL` from the Grok project that actually published Katuv. It is not stored in this workspace. With that URL:

```bash
pg_dump --format=custom --no-owner --file=katuv.dump "$DATABASE_URL"
```

Restore into your own Postgres with `pg_restore`. Tables to keep: `learner_progress`, `card_flags`, `account_requests`, and the Better Auth tables `"user"`, `"session"`, `"account"`, `"verification"`.

If you cannot get that URL, published server-side progress cannot be copied from here. Each learner still has a copy in their own browser's `localStorage` until they clear site data. There is no admin export button.

**Browser-only progress.** On a signed-in browser, the snapshot is the JSON in the keys listed above. A learner can copy those values from the browser's application storage. There is no bulk export of other people's browsers.

## 5. What depends on Grok, and what replaces it

| Grok piece | What breaks off Grok | Replacement |
|---|---|---|
| Publish button and `*.grok-sandbox.com` preview | Hosting and the preview OAuth popup | Any Node host. Vercel already matches the Nitro preset. A VPS running `node .output/server/index.mjs` also works after `npm run build`. |
| `DATABASE_URL` injected by Grok | No production database | Your own Postgres (Neon, RDS, or any other). Put its URL in `DATABASE_URL`. |
| Grok auth broker (`GROK_AUTH_CLIENT_ID` / `SECRET` / `ISSUER`) | "Sign in with Google" and "Sign in with X" as they work today | Register your own Google and X OAuth apps and point Better Auth at them, or keep email/password only. The broker client will reject a callback that is not a Grok host. |
| `x-grok-identity` gate | Automatic sign-in for someone already inside Grok | Remove that path. Users sign in on your site. |
| `extensions.js` from grok.com | The "Created with Grok" banner | Stop injecting it (`scripts/grok-pwa-shared.mjs`). The study UI does not need it. |
| Preview auth client baked into `src/lib/auth/server.ts` | Harmless if unused. It is a fallback client for sandbox hosts only. | Leave it unused. Set `BETTER_AUTH_URL` and your own auth secret. Do not rely on the preview client. |
| App Data connectors | Nothing in the study UI | Ignore, or delete later. Not required to run Katuv. |

Email/password accounts, the owner approval list, vocabulary, grammar, readings, paradigms, and games do not call Grok. They run as long as Node, the static files, and Postgres are yours.

One behavior to know: `VITE_AUTH_ENABLED=false` together with a real `DATABASE_URL` refuses to use the shared dev user. For a real deployment, set `VITE_AUTH_ENABLED` to `true` or leave it unset, and set `DATABASE_URL`.

## 6. Run it without Grok

On a machine with Node 22:

```bash
npm install
# set the variables in section 7
npm run db:migrate
npm run build
npm run preview
```

`npm run dev` is the development server (port 8080). `npm run build` only builds. It does not migrate. Apply the schema with `npm run db:migrate` before the first boot, or let the server apply `migrations/*.sql` on the first database connection. Both paths use the same SQL files.

For Vercel: import the repository, set the environment variables, and set the install command to `npm install --omit=dev --no-audit --no-fund` (already in `vercel.json`). Framework output is Nitro's `.vercel/output`. Build command: `npm run build`. Run `npm run db:migrate` once against production, or rely on the first-request migration in `src/lib/db.ts`.

For a VPS: `npm run build`, then run the Nitro node server from the build output with the same environment variables. Put a reverse proxy in front for HTTPS. `BETTER_AUTH_URL` must be that public `https` origin.

Static media is served from `public/`. Do not put `public/` behind a separate origin unless you also change every `/vocab/...` and `/books/...` URL.

## 7. Environment variables

Set these in the host's secret store. Do not commit them.

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | Yes, for shared progress | Postgres connection string. Use `sslmode=verify-full` for a hosted database. |
| `BETTER_AUTH_SECRET` | Yes, in production | Long random string. Signs sessions. If unset, the process invents one at startup and every restart logs everyone out. |
| `BETTER_AUTH_URL` | Yes, in production | Public origin, for example `https://katuv.example.com`. No trailing path. |
| `VITE_AUTH_ENABLED` | Recommended `true` | `false` turns sign-in off. On a real database that combination rejects requests that expect a user. |
| `GROK_AUTH_ISSUER` | Only if you still use the Grok broker | Issuer URL of the OAuth broker. |
| `GROK_AUTH_CLIENT_ID` | Only for the Grok broker | OAuth client id. A preview fallback exists and will not work on your own domain. |
| `GROK_AUTH_CLIENT_SECRET` | Only for the Grok broker | OAuth client secret. Same limitation. |
| `GROK_PROJECT_ID` | No | Grok project id. Used by the gate and the banner. Leave unset off Grok. |
| `GROK_GATE_ORIGIN` | No | Origin checked for the Grok identity header. |
| `GROK_CONNECTORS_URL` | No | Connectors host. Unused by Katuv screens. |
| `GROK_CONNECTOR_ACCESS_TOKEN` | No | Connector token. Unused by Katuv screens. |
| `VITE_STUN_URLS` | No | Comma-separated STUN URLs for the unused-by-default multiplayer helper. |

`src/lib/account-gate.server.ts` also contains a hardcoded owner password, and `src/lib/owner-email.ts` contains the owner email. Those are in the source on purpose today. Move the password to an environment variable before you put the repository anywhere public. This report does not repeat the password.

No API key for xAI is required.

## 8. What does not move unchanged

- **Grok Google/X sign-in.** The broker only accepts Grok callback URLs. Existing broker-linked accounts will not open a session on your domain until those users sign in again with a provider you control. Email/password users can move if you restore the `"user"` and `"account"` rows and keep `BETTER_AUTH_SECRET` stable. If you cannot copy the old secret, those password hashes still work (they are in the `account` table) but old session cookies do not.
- **People who only have progress in their browser** and never synced are not in Postgres. You cannot pull that from the server.
- **Production Neon data** is not in this archive. Without the old `DATABASE_URL`, it stays on Grok's side.
- **PGLite's data directory is hardcoded** to `/workspace/.data/pglite` in `src/lib/db.ts`. On your own machine, run with `DATABASE_URL` so this path is never used. Without `DATABASE_URL`, that directory must exist and be writable.
- **The Grok banner and preview popup** (`/auth/popup`, `*.grok-sandbox.com`) are sandbox features. They are not part of studying and will not work, and do not need to, on your domain.
- **Serverless function size.** The server bundle is small. The large part is static media (about 136 MB under `public/`). Hosts that cap deployment upload size can reject the project even though the build succeeds. Put media on the same host only if that host allows the size, or serve `public/` from object storage later. That would be a later change, not part of this archive.
- **Google Fonts** must be reachable from the user's browser, or Hebrew text falls back to whatever serif font the system has. The characters are still in the pages either way.

## 9. Source archive

The archive next to this report contains the application source, configuration, migrations, and the `public/` media. It does not contain `node_modules` (reinstall with `npm install`), the local preview database, or Grok's production database.

Build after unpacking with the commands in section 6.
