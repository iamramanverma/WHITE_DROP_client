# WHITE DROP

A responsive event-water storefront and admin dashboard built with React 18, Vite, Express, and SQLite. Customers can explore bottle sizes, design a label preview, ask for a quantity estimate, request a quote, and contact the business. The server owns all AI calls and stores submitted orders and enquiries locally.

## Run locally

Requirements: Node.js 20+ and npm.

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). Vite proxies `/api` requests to Express on port `3001`.

Set these values in `.env` before using the protected dashboard or AI features:

| Variable | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Unique password of at least 12 characters for `/admin`; do not use a default or commit it. |
| `JWT_SECRET` | Random secret of at least 32 characters used to sign short-lived admin sessions. |
| `GEMINI_API_KEY` | Optional Gemini API key. It is read by Express only and never sent to the browser. Without it, AI tools return a clear configuration error; the quote summary still uses verified server-side pricing. |
| `GEMINI_MODEL` | Optional model identifier; defaults to `gemini-2.5-flash`. |
| `DATABASE_PATH` | SQLite file path; defaults to `./data/white-drop.sqlite`. Keep this location on persistent storage in production. |
| `SITE_ORIGIN` | Optional exact origin allowed by the API CORS policy. Leave unset for same-origin production or local Vite proxy use. |
| `BUSINESS_EMAIL` | Optional business email used to create a mailto action for generated quotes. No email was supplied, so it is blank by default. |
| `VITE_SITE_URL` | Public origin (for example `https://your-real-domain.in`) used at build time for canonical links and the sitemap. Set this before building for deployment. |

Generate a secure JWT secret, for example:

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

## Production

Set the real public `VITE_SITE_URL` in the build environment and the server secrets in the runtime environment. Then run:

```powershell
npm run build
npm start
```

Express serves the compiled Vite app and API from the same origin. The build creates `sitemap.xml` and a matching `robots.txt` only when `VITE_SITE_URL` is a valid origin; no real business domain was supplied. Deploy the SQLite database directory on persistent storage and back it up. Use HTTPS and a platform-managed secret store in production.

## Business configuration

- Product sizes are seeded as 200 ml, 500 ml, and 1 litre. Prices deliberately start unset; the site shows “Quote on request” until an admin enters confirmed prices under **Admin → Products**.
- Bulk discounts also start unset. Set confirmed quantity thresholds and percentages under **Admin → Products**. The example rates from the brief are not enabled automatically.
- Delivery is shown as Jaipur and Chomu. The application does not promise a specific delivery date or venue availability.
- WhatsApp and telephone use +91 84418 95325. Configure a real email using `BUSINESS_EMAIL` if required.
- Product standards, certification, and source details are intentionally not invented. Confirm those details for the actual product and provide current evidence to customers.
- Gallery photos are illustrative remote Unsplash images; replace them with event photos the business owns or has permission to use before launch.

## Included safeguards

- AI keys stay on the Express server. AI endpoints use rate limits, bounded request sizes, Zod input validation, strict prompts based on configured business data, and visible client-side loading/error states.
- The label-message generator sends only event type and tone to Gemini; customer names, dates, and uploaded logo images are not sent to the AI provider. The chat widget tells users not to share private details.
- Orders and enquiries are validated and saved to SQLite. The admin API requires a signed bearer token; login uses an environment-provided password and constant-time comparison.
- Helmet security headers, a same-origin-friendly CORS default, accessible form labels and focus states, reduced-motion support, semantic page structure, responsive layouts, and per-page metadata are included.

## Main folders

- `src/components/`, `src/pages/`, `src/context/`, `src/lib/` — React UI, routes, state, and client helpers.
- `server/` — Express API, validation, Gemini calls, authentication, and SQLite setup.
- `scripts/` — deployment sitemap generation.
- `public/` — static assets and crawler directives.
