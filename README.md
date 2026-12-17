# MiniMe AI

Upload photos of both parents and generate an AI prediction of their child at age 5 (OpenAI Images), gated by a Stripe one-time payment.

Live site: [https://myminime.space](https://myminime.space)

Pages: the landing is `/` (`index.html` + `landing/`), the app is `/app` (`app.html` + `App.tsx`). Both share `styles/minime.css`.

## Security model (required for public launch)

1. **OpenAI API key is server-only** — never `VITE_*`, never Vite `define`, never Docker build-arg into the SPA.
2. **Browser calls `/api/generate-baby`** — it cannot call OpenAI directly.
3. **Stripe Checkout amount is set on the server** — the client may choose currency only.
4. **After `payment_status === paid`**, the API issues a **HMAC one-time `paymentToken`** (TTL).
5. **`/api/generate-baby` verifies payment, generates, then consumes the token** (failed AI calls can retry; one successful generation per payment).
6. Rate limits on checkout and generate.

## Local development

```bash
cp .env.example .env
# set OPENAI_API_KEY, STRIPE_SECRET_KEY, PAYMENT_TOKEN_SECRET

npm install
npm run dev:api   # Express on :8080
npm run dev       # Vite on :3000, proxies /api → :8080
```

## Production (recomendado: Railway)

Guía paso a paso (sin Google Cloud): **[DEPLOY.md](./DEPLOY.md)**

```bash
npm run build
npm start   # serves dist/ + /api/* on $PORT
```

Dockerfile builds the SPA **without** secrets, then runs `node server/index.mjs`. Inject at **runtime**:

| Env | Purpose |
|-----|---------|
| `OPENAI_API_KEY` | Server-side OpenAI Images (`sk-…` from platform.openai.com) |
| `OPENAI_IMAGE_MODEL` | Optional, default `gpt-image-2.6-sunburst` |
| `STRIPE_SECRET_KEY` | Checkout + session verify |
| `PAYMENT_TOKEN_SECRET` | HMAC for one-time tokens (use a dedicated secret) |
| `APP_BASE_URL` | Public HTTPS URL (Railway domain or `https://myminime.space`) |
| `PRICE_EUR_CENTS` / `PRICE_USD_CENTS` | Fixed prices (default 100 / 110) |

## API

| Method | Path | Notes |
|--------|------|-------|
| POST | `/api/create-checkout-session` | Body: `{ currency }` only |
| GET | `/api/verify-session?session_id=` | Returns `{ paymentToken }` iff paid & unused |
| POST | `/api/generate-baby` | Requires `paymentToken`; consumes after success |
| GET | `/api/health` | Config presence (no secrets) |

## Stack

- Vite 6 + React 19 + TypeScript (SPA)
- Express API (Stripe + OpenAI Images)
- Cloud Run
