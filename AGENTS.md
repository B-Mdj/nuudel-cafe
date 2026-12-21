# Nuudel Café

Demo website for a **fictional** Mongolian café in Ulaanbaatar, "Нүүдэл". Portfolio piece. npm workspaces.

| Path | What it is | Worker |
| --- | --- | --- |
| `apps/web` | Next.js App Router, Tailwind v4, deployed with OpenNext | `nuudel-web` |
| `apps/api` | Express 5 on Cloudflare Workers, with D1 | `nuudel-api` |
| `packages/shared` | zod schemas, types, menu data, `formatMNT`, `makeRef`, phone regex | none |

## Rules

- **All server logic and data live in `apps/api`.** In `apps/web`, no route handlers or server actions that touch data, and no D1 binding. The web app calls the API only through `apps/web/src/lib/api.ts`.
- **Prices come from `packages/shared/src/menu.ts`.** The client sends item IDs and quantities; the API computes totals. Never accept an amount from the client.
- **All UI text is mn/en in `apps/web/src/content/dictionary.ts`.** No hard-coded copy in components. Menu names and descriptions are the exception and live in the shared menu. Mongolian is the default locale.
- **API error messages are English and meant for developers.** In the UI, map the failure `kind` or field name to dictionary text.
- Request and response shapes are zod schemas in `packages/shared`. Change them there so both apps stay in step.
- Format money with `formatMNT`, not `Intl`.

## API

- `src/app.ts` builds the Express app; `src/worker.ts` wraps it with `httpServerHandler`. There is no plain Node entry because `cloudflare:workers` only resolves in the Workers runtime.
- Route files hold HTTP concerns, `src/db` holds SQL, `src/lib` holds logic. Keep `src/lib` free of `cloudflare:*` imports (except `qpay-client.ts`, through `config.ts`) so Vitest can run it.
- Throw `HttpError` for expected failures. The error handler returns `{ error, fields? }`. Express 5 forwards rejected promises, so handlers need no try/catch.
- Validate bodies with `parseBody(schema, req.body)`.
- Never log request bodies: they contain names and phone numbers.
- Schema changes are new files in `apps/api/migrations`. Never edit a migration that has been applied.
- After changing `apps/api/wrangler.jsonc`, run `npm run cf-typegen -w @nuudel/api` and commit the result.

## Web

- Next.js docs for the installed version are in `node_modules/next/dist/docs`. Read the relevant page before using an API; they change between versions.
- Server Components by default. Tailwind v4 theme tokens live in `src/app/globals.css`: `font-display` and `font-sans` are both Rubik, chosen because it draws Ө and Ү properly.

## Checks

`npm run typecheck && npm run lint && npm test && npm run build`

TypeScript is pinned to 6.0.x because `typescript-eslint` does not support 7 yet.
