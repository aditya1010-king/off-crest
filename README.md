# OFF CREST — Phase 2: Real Order Flow (Supabase + WhatsApp)

Orders now persist to Supabase instead of just sessionStorage. Products still come from local JSON
(intentionally — not migrated yet, see below). No payment gateway yet — orders are completed manually
via WhatsApp, architected so Razorpay can replace that one step later without touching anything else.

## 🚀 Setup

### 1. Install dependencies
```
npm install
```

### 2. Create a Supabase project
Go to [supabase.com](https://supabase.com), create a free project, then open the **SQL Editor** and run
the contents of `supabase/migrations/0001_init.sql`. This creates three tables: `shipping_addresses`,
`orders`, `order_items`, with Row Level Security enabled (public can only INSERT — reading/updating
requires the service role key, used only server-side).

### 3. Set environment variables
Copy `.env.local.example` to `.env.local` and fill in:
```
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key      # Settings -> API -> service_role (secret!)
OWNER_DASHBOARD_PASSWORD=pick-a-real-password
```
Also set the real WhatsApp business number in `src/config/orderCompletion.ts` (still a placeholder).

### 4. Run it
```
npm run dev
```

## Order flow (now backed by a real database)
1. Customer checks out on `/checkout` → the page POSTs to `/api/orders`.
2. The API route validates the payload, then calls `orderService.placeOrder()`, which:
   - recalculates subtotal/shipping/total **server-side** from the cart items (never trusts a client-sent total)
   - saves the shipping address, the order, and every order item to Supabase
   - generates a unique Order ID (`OC-XXXXXX`)
3. Customer lands on `/checkout/success` showing the confirmed order.
4. Customer taps **"Complete Order on WhatsApp"** → opens WhatsApp with Order ID, name, phone, address,
   products, sizes, quantities, and total pre-filled.
5. You manage the order at **`/owner/orders`** — view every order, update its status (pending → confirmed
   → processing → shipped → delivered, or cancelled) via a dropdown that saves instantly.

## Architecture (repository/service pattern)
- `src/lib/supabase/database.types.ts` — hand-written types mirroring the SQL schema exactly (regenerate
  later with `supabase gen types typescript` once you have the CLI set up)
- `src/lib/supabase/server.ts` — the **only** place a Supabase client is created; server-only (enforced by
  the `server-only` package — importing it from a Client Component is a build error)
- `src/lib/repositories/orderRepository.ts` — raw Supabase queries only, no business logic
- `src/lib/services/orderService.ts` — business logic (order numbers, totals, validation), the only layer
  API routes/Server Actions call
- `src/app/api/orders/route.ts` — POST endpoint the checkout page calls
- `src/app/owner/` — dashboard (Server Component fetching via `orderService` directly, no extra API
  round-trip), protected by `src/middleware.ts`

## Products are still JSON — on purpose
Per your instructions, products were **not** migrated to Supabase. `order_items` stores `product_id`,
`product_slug`, `product_name`, `product_image` as plain columns (not a foreign key) specifically so that
migrating products later means adding one FK column, not restructuring this schema.

## Razorpay swap point (already wired for later)
- `src/config/orderCompletion.ts` — one flag, `ORDER_COMPLETION_PROVIDER`, controls which flow is active
- `src/components/checkout/CompleteOrderAction.tsx` — the **only** component to touch for Phase 2.5. Add
  a `"razorpay"` branch (opens the Razorpay checkout modal), flip the config flag. The checkout page, the
  `/api/orders` route, and order generation all stay exactly as they are.

## ⚠️ Owner dashboard security — read this before deploying
`/owner/orders` holds real customer PII (names, phone numbers, addresses). Per your Phase 1/2 scope, full
authentication wasn't in scope yet, but shipping that page completely open would be a real privacy risk.
So it's protected by a **basic single-password gate** (`src/middleware.ts` + `OWNER_DASHBOARD_PASSWORD`):
no accounts, no roles, just one shared password behind an httpOnly cookie. This is a stopgap, not real
auth — replace it with proper authentication (e.g. Supabase Auth) before giving dashboard access to
anyone beyond yourself, or before this handles a meaningful volume of real customer data.

## QA performed
- `tsc --noEmit` — clean
- `next lint` — clean
- `next build` — 21/21 routes generated; `/api/orders`, `/owner/login`, `/owner/orders` correctly render
  as **dynamic** (server-rendered on demand), confirming no accidental build-time database calls
- Production server tested: all public routes 200, unknown product slugs 404, `/owner/orders` correctly
  redirects unauthenticated visitors to `/owner/login` (middleware verified working), `/api/orders`
  returns 400 on invalid input and a graceful (non-crashing) 500 with a friendly message when Supabase
  is unreachable
- WhatsApp message formatting/URL-encoding tested standalone
- **Not tested**: an actual end-to-end order write against a live Supabase project, since this
  environment has no real Supabase credentials and no network access to supabase.co. Once you've added
  your real credentials, place one test order and confirm it appears in `/owner/orders` before trusting
  this in production.

## Explicitly not built yet (by design)
Razorpay payment integration, product database migration, customer accounts, email confirmations,
real multi-user auth for the owner dashboard.

## Next (Phase 2.5 / 3)
Razorpay (via the swap point above), email confirmations on order placement, then eventually migrating
products to Supabase and building real auth for the owner dashboard.
