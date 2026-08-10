# Pre-Deploy Testing Checklist

Do these in order. Each one builds on the last, so if something fails, stop and fix it before moving on.

## 0. Setup
- [ ] Ran `supabase/migrations/0001_init.sql` in the Supabase SQL Editor with no errors
- [ ] Confirmed 3 tables exist in Supabase: Table Editor → `shipping_addresses`, `orders`, `order_items`
- [ ] `.env.local` has real values for `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `OWNER_DASHBOARD_PASSWORD`
- [ ] `npm install` then `npm run dev` starts with no errors in the terminal

## 1. Automated check (run this first)
```
node scripts/verify-order-flow.mjs
```
- [ ] All checks print ✅ (order creation, server-side totals, validation errors, dashboard protection)
- [ ] If anything fails, the script tells you exactly what — fix before continuing

## 2. Order creation (manual, real browser)
- [ ] Add 2-3 different products to cart, different sizes
- [ ] Go to `/cart` — quantities, sizes, subtotal, free-shipping progress all look right
- [ ] Go to `/checkout`, fill in shipping info with a **fake but valid-looking** test address
- [ ] Click "Place Order" — button shows "Placing Order…" then redirects to `/checkout/success`
- [ ] Success page shows the same items, sizes, quantities, and total you ordered
- [ ] In Supabase Table Editor, open `orders` — your test order is there with the right `order_number`
- [ ] Open `order_items` — the right number of rows, matching products/sizes/quantities
- [ ] Open `shipping_addresses` — your test address is there
- [ ] Confirm `orders.subtotal` / `.shipping` / `.total` match what you saw on-screen (this also confirms the server recalculated totals rather than trusting the browser)

## 3. WhatsApp handoff
- [ ] On the success page, tap "Complete Order on WhatsApp"
- [ ] WhatsApp opens (app or web) with a message pre-filled
- [ ] Message includes: Order ID, your name, phone, full shipping address, every item with size/qty, and the total
- [ ] **Don't forget:** this still points at the placeholder number in `src/config/orderCompletion.ts` until you swap in your real WhatsApp Business number

## 4. Order retrieval — Owner Dashboard
- [ ] Visit `/owner/orders` directly without logging in first → redirected to `/owner/login`
- [ ] Log in with the **wrong** password → see "Incorrect password" error, stays on login page
- [ ] Log in with the **correct** `OWNER_DASHBOARD_PASSWORD` → lands on `/owner/orders`
- [ ] Your test order from step 2 appears in the list with correct customer, items, address, total
- [ ] Change the order's status via the dropdown (e.g. pending → confirmed)
- [ ] Refresh the page — the new status persisted (didn't reset to pending)
- [ ] Check Supabase directly: `orders.status` reflects the change, and `orders.updated_at` is newer than `created_at`
- [ ] Click "Log Out" → redirected to login, and `/owner/orders` is inaccessible again without logging back in

## 5. Error handling
- [ ] Try submitting checkout with an empty required field (e.g. no phone number) → inline validation error, form doesn't submit
- [ ] Temporarily set `SUPABASE_SERVICE_ROLE_KEY` to something wrong in `.env.local`, restart the dev server, try placing an order → you get a clean error message on the checkout page (not a blank screen or raw crash)
- [ ] With the same broken key, visit `/owner/orders` → you see the friendly "Couldn't load orders" error page, not a Next.js crash screen
- [ ] Restore the correct key and restart — confirm everything works again

## 6. Mobile responsiveness (do this on an actual phone, or Chrome DevTools device mode)
- [ ] Full checkout flow (browse → cart → checkout → success → WhatsApp) works on a narrow screen with no horizontal scrolling
- [ ] `/owner/orders` cards stack cleanly and the status dropdown is comfortably tappable on mobile
- [ ] Cart/checkout form inputs don't cause zoom-in-on-focus issues on iOS

## 7. Before you actually deploy
- [ ] Real WhatsApp Business number is set in `src/config/orderCompletion.ts` (not the placeholder)
- [ ] `OWNER_DASHBOARD_PASSWORD` in production is a real, strong password — not the one you used for local testing
- [ ] Production environment variables are set in your hosting platform (Vercel, etc.), not just `.env.local`
- [ ] Delete or note your test order(s) from Supabase so they don't confuse real order tracking later
- [ ] Re-read the "Owner dashboard security" note in `README.md` — the password gate is a stopgap, not real auth
