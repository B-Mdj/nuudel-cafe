# Нүүдэл · Nuudel Café

Demo website for a **fictional** Mongolian café in Ulaanbaatar. It is a portfolio piece: the café does not exist, and no real orders or payments are taken.

## Architecture

```
 Browser
   │  pages                          │  JSON (CORS: WEB_ORIGIN only)
   ▼                                 ▼
┌──────────────────────┐   ┌──────────────────────────┐        ┌──────────────┐
│ nuudel-web           │   │ nuudel-api               │ live   │ QPay         │
│ Next.js + OpenNext   │   │ Express + httpServerHandler ─────▶│ Merchant API │
│ Cloudflare Worker    │   │ Cloudflare Worker        │        └──────────────┘
└──────────┬───────────┘   └──────┬─────────────┬─────┘
           │                      │             ▼
           │                      │      ┌─────────────┐
           ▼                      ▼      │ D1          │
      ┌───────────────────────────────┐  │ nuudel-db   │
      │ packages/shared               │  └─────────────┘
      │ zod schemas, menu, helpers    │
      └───────────────────────────────┘
```

The web app never touches the database. The API looks up every price in the shared menu, so a client cannot set its own total.

| Route | Purpose |
| --- | --- |
| `GET /health` | Liveness check |
| `POST /orders` | Save a pending order and create a QPay invoice |
| `POST /payments/check` | Check an invoice and mark the order paid |
| `POST /bookings` | Save a table booking |

Errors are always `{ "error": string, "fields"?: { [path]: string } }`.

## Run locally

Needs Node 22.19 or newer. No Cloudflare account is required.

```sh
npm install
npm run db:migrate:local
npm run dev
```

The web app runs on http://localhost:3000 and the API on http://localhost:8787, with a local D1 database in `apps/api/.wrangler`.

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

On Windows, OpenNext support is limited. `npm run dev` and `npm run build` are the normal local workflow; run `npm run preview -w @nuudel/web` in WSL if it fails natively.

### Environment variables

| Variable | Where | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | web, at build time | Defaults to `http://localhost:8787` in dev. See `apps/web/.env.example` |
| `WEB_ORIGIN` | api, `wrangler.jsonc` | The only origin CORS allows. `npm run dev` sets `http://localhost:3000` |
| `QPAY_USERNAME`, `QPAY_PASSWORD`, `QPAY_INVOICE_CODE` | api, Worker secrets | Optional. See `apps/api/.dev.vars.example` |
| `QPAY_BASE_URL` | api | Optional. Defaults to `https://merchant.qpay.mn/v2` |

## Create the D1 database

```sh
cd apps/api
npx wrangler login
npx wrangler d1 create nuudel-db
```

Copy the printed `database_id` into `apps/api/wrangler.jsonc`, replacing the placeholder of zeros. Then, from the repo root:

```sh
npm run db:migrate:remote
```

## Deploy

1. Create the D1 database as above.
2. In `apps/api/wrangler.jsonc`, set `WEB_ORIGIN` to the web Worker's URL, such as `https://nuudel-web.<your-subdomain>.workers.dev`.
3. In the GitHub repo settings, under Secrets and variables → Actions, add:
   - Secret `CLOUDFLARE_API_TOKEN`: a token that can edit Workers and D1.
   - Variable `NEXT_PUBLIC_API_URL`: the API Worker's URL, such as `https://nuudel-api.<your-subdomain>.workers.dev`.
   - Variable `CLOUDFLARE_ACCOUNT_ID`: needed if the token covers more than one account.
   - Variable `DEPLOY_ENABLED`: `true`.
4. Push to `main`. GitHub Actions runs the checks, applies the migrations, then deploys the API and the web app.

To deploy by hand, run `npm run deploy:api`, then `npm run deploy:web` with `NEXT_PUBLIC_API_URL` set.

## Mock and live QPay

**Mock** is the default. It stores no extra state: the invoice ID is `demo_<timestamp>_<reference>`, and the invoice counts as paid 6 seconds after that timestamp. The QR code cannot be paid.

**Live** starts when all three credentials are set as Worker secrets:

```sh
cd apps/api
npx wrangler secret put QPAY_USERNAME
npx wrangler secret put QPAY_PASSWORD
npx wrangler secret put QPAY_INVOICE_CODE
```

Setting only some of them stops the API from starting, so that it cannot fall back to mock and mark real orders as paid. The live client has not been tested against QPay. Check it against https://developer.qpay.mn before using it.
