import "server-only";
import Razorpay from "razorpay";

/**
 * Server-only Razorpay client. Never import this from a Client Component —
 * it reads RAZORPAY_KEY_SECRET, which must never reach the browser.
 */
export function getRazorpayClient(): Razorpay {
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  if (!key_id || !key_secret) {
    throw new Error(
      "Missing RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET. Add them to .env.local (see .env.local.example)."
    );
  }

  return new Razorpay({ key_id, key_secret });
}
