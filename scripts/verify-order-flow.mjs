/**
 * Verifies the order flow end-to-end against a running dev/prod server.
 * Run this AFTER `npm run dev` (or against a deployed URL) with your real
 * Supabase env vars in place.
 *
 * Usage:
 *   node scripts/verify-order-flow.mjs
 *   node scripts/verify-order-flow.mjs https://your-deployed-url.com
 *
 * This talks to the app's own API (never Supabase directly), so it never
 * needs your Supabase credentials - it's testing what a real checkout
 * would do.
 */

const BASE_URL = process.argv[2] || "http://localhost:3000";

let passed = 0;
let failed = 0;

function pass(label) {
  console.log(`✅ ${label}`);
  passed++;
}
function fail(label, detail) {
  console.log(`❌ ${label}`);
  if (detail) console.log(`   ${detail}`);
  failed++;
}

const validPayload = {
  items: [
    {
      productId: "1",
      slug: "vigilante-pullover-hoodie",
      name: "Vigilante Pullover Hoodie",
      price: 68,
      image: "/images/products/vigilante-pullover-hoodie.svg",
      size: "L",
      quantity: 2,
    },
  ],
  shippingDetails: {
    fullName: "Test Customer",
    phone: "+1 555 000 1234",
    email: "test@example.com",
    address: "123 Verification St",
    city: "Test City",
    state: "TC",
    pincode: "00000",
  },
};

async function testOrderCreation() {
  console.log("\n--- 1. Order creation ---");
  const res = await fetch(`${BASE_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(validPayload),
  });
  const data = await res.json();

  if (res.status !== 201) {
    fail(`Expected 201, got ${res.status}`, JSON.stringify(data));
    return null;
  }
  pass("API returned 201 Created");

  const order = data.order;
  if (!order?.id) return fail("Response missing order.id");
  pass(`Order saved with id: ${order.id}`);

  if (!order.orderNumber?.startsWith("OC-")) return fail("Order number missing or malformed", order.orderNumber);
  pass(`Order number generated: ${order.orderNumber}`);

  const expectedSubtotal = 68 * 2;
  if (order.subtotal !== expectedSubtotal) {
    fail(`Subtotal mismatch: expected ${expectedSubtotal}, got ${order.subtotal}`);
  } else {
    pass(`Subtotal calculated correctly server-side: $${order.subtotal}`);
  }

  if (order.status !== "pending") {
    fail(`Expected initial status "pending", got "${order.status}"`);
  } else {
    pass('Initial status is "pending"');
  }

  if (order.items?.length !== 1 || order.items[0].quantity !== 2) {
    fail("Order items not persisted correctly", JSON.stringify(order.items));
  } else {
    pass("Order items persisted correctly");
  }

  if (order.shippingDetails?.city !== "Test City") {
    fail("Shipping address not persisted correctly", JSON.stringify(order.shippingDetails));
  } else {
    pass("Shipping address persisted correctly");
  }

  return order;
}

async function testValidationErrors() {
  console.log("\n--- 2. Error handling: invalid input ---");

  const emptyRes = await fetch(`${BASE_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  if (emptyRes.status === 400) pass("Empty body correctly rejected with 400");
  else fail(`Empty body: expected 400, got ${emptyRes.status}`);

  const noItemsRes = await fetch(`${BASE_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: [], shippingDetails: validPayload.shippingDetails }),
  });
  if (noItemsRes.status === 400) pass("Empty cart correctly rejected with 400");
  else fail(`Empty cart: expected 400, got ${noItemsRes.status}`);

  const badShippingRes = await fetch(`${BASE_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: validPayload.items, shippingDetails: { fullName: "Missing Fields" } }),
  });
  if (badShippingRes.status === 400) pass("Incomplete shipping details correctly rejected with 400");
  else fail(`Bad shipping: expected 400, got ${badShippingRes.status}`);

  const malformedJsonRes = await fetch(`${BASE_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{not valid json",
  });
  if (malformedJsonRes.status === 400) pass("Malformed JSON correctly rejected with 400 (not a 500 crash)");
  else fail(`Malformed JSON: expected 400, got ${malformedJsonRes.status}`);
}

async function testOwnerDashboardProtection() {
  console.log("\n--- 3. Owner dashboard protection ---");
  const res = await fetch(`${BASE_URL}/owner/orders`, { redirect: "manual" });
  if (res.status === 307 || res.status === 302) {
    pass("Unauthenticated request to /owner/orders correctly redirected");
  } else {
    fail(`Expected a redirect (307/302), got ${res.status}`, "Check OWNER_DASHBOARD_PASSWORD is set and middleware is active.");
  }
}

async function main() {
  console.log(`Verifying order flow against ${BASE_URL}\n`);

  const order = await testOrderCreation();
  await testValidationErrors();
  await testOwnerDashboardProtection();

  console.log("\n--- Summary ---");
  console.log(`${passed} passed, ${failed} failed`);

  if (order) {
    console.log(`\nTest order created: ${order.orderNumber}`);
    console.log("Manually check it now appears in /owner/orders (log in with your OWNER_DASHBOARD_PASSWORD).");
  }

  process.exit(failed > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error("\n💥 Script crashed - is the dev server running?\n", err);
  process.exit(1);
});
