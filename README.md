# polar-task-api

> The backend for [PolarTask](https://github.com/drayilara/polartask-ext) — the Next.js service that holds the secrets a Chrome extension can't: Stripe billing, Resend email, Firebase Admin, and Slack, behind signed HTTP endpoints.

**Status:** Backend for a published product (the [PolarTask](https://chromewebstore.google.com/detail/polartask/mcfeeoofpneohdbgcohjpkbnbfceoand) Chrome extension)

A browser extension can't safely carry server secrets or make cross-origin calls to Stripe/Resend. This service is the other half of PolarTask: the extension's background worker calls these endpoints, and everything privileged — payments, transactional email, scheduled reminders, server-authoritative billing state — happens here.

## Architecture

```mermaid
flowchart LR
  EXT[PolarTask extension<br/>background worker] -->|signed requests| API[polar-task-api<br/>Next.js 15]
  CRON[Vercel Cron<br/>hourly · every 5m] --> API
  API <-->|checkout · portal · seats · webhook| STRIPE[Stripe]
  API --> RESEND[Resend<br/>transactional email]
  API --> SLACK[Slack<br/>support / feedback]
  API --> FA[(Firebase Admin<br/>billing / trials)]
```

The matching client is [polartask-ext](https://github.com/drayilara/polartask-ext). This repo also serves PolarTask's marketing, privacy, and invite-claim pages.

## Why these choices

| Choice | Why for this use case | Alternative considered |
|--------|----------------------|------------------------|
| **A thin Next.js backend for the extension** | A Chrome extension can't hold Stripe/Resend/Firebase-Admin secrets or make CORS-bound calls. This service owns them and exposes consistent `{ ok, error }` endpoints the extension's background worker calls | Secrets in the extension bundle — exposed and CORS-blocked |
| **Firebase Admin SDK** | Billing and trial state must be server-authoritative; the client reads Firestore but can't be trusted to enforce entitlements | Client-only Firestore rules — can't enforce billing/trials server-side |
| **Stripe seat-based subscriptions + webhook** | Team pricing scales with members; `sync-subscription-quantity` keeps Stripe seats equal to workspace members, and the Stripe webhook reconciles subscription state | Flat pricing or manual seat management |
| **Resend + hand-written table-based HTML templates** | Email clients need table layouts, not modern CSS. Pure TS template functions render branded, per-event emails (assignment, completion, update-with-change-tracking, due-soon, overdue, invite) | A heavyweight email platform, or fragile string concatenation |
| **Vercel Cron** (hourly + every 5 min) | Due-date reminders and the reminder queue must fire on a schedule whether or not the extension is open | Client-triggered reminders — unreliable |

## What it handles

- **Billing** — Stripe checkout + customer portal sessions, seat-count sync, and webhook reconciliation (`app/api/billing/*`, `app/api/webhooks/stripe`).
- **Transactional email** — Resend-sent, server-rendered templates for task assignment/completion/update, due-soon/overdue reminders, and single/batch workspace invites (`app/api/emails/*`).
- **Scheduled reminders** — Vercel cron hits `/api/cron/due-date-reminders` (hourly) and `/api/cron/process-reminders` (every 5 min).
- **Support & feedback** — Slack Block Kit messages with user/workspace/environment metadata (`app/api/slack/send-notification`).
- **Lifecycle** — invite claim, trial checks, setup-failure and uninstall-feedback hooks.

Every route returns `{ ok: true, ... }` or `{ ok: false, error }` and logs with a route-prefixed tag (`[send-invite]`, `[slack]`, …) for traceable server logs.

## Tech stack

- **Framework:** Next.js 15 (App Router, Turbopack), TypeScript
- **Payments:** Stripe (Checkout, Billing Portal, webhooks)
- **Email:** Resend + `@react-email/render`, table-based HTML templates
- **Data/auth:** Firebase Admin
- **Scheduling:** Vercel Cron
- **Misc:** Slack Block Kit, Cal.com embed, Vercel Analytics

## Running locally

```bash
npm install
npm run dev          # Next.js on :3000 (Turbopack)
```

Environment: `RESEND_API_KEY`, `STRIPE_SECRET_KEY` + `STRIPE_WEBHOOK_SECRET`, Firebase Admin credentials, `SLACK_SUPPORT_URL`, `SLACK_FEEDBACK_URL`, `CHROME_STORE_URL`.

## Contact

Sodiq Ayilara — [ayilarasodiq1@gmail.com](mailto:ayilarasodiq1@gmail.com) · [LinkedIn](https://linkedin.com/in/sodiq-ayilara-76b25b156)
