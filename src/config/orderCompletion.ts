/**
 * Order completion / support contact configuration.
 *
 * Payment now happens BEFORE the order is created (see the Checkout page
 * and /api/razorpay/verify) - by the time a customer reaches the Success
 * page, the order is already paid and confirmed. WHATSAPP_BUSINESS_NUMBER
 * below is only used for an optional "message us" support link on that
 * page, not for completing the order.
 */

// TODO: replace with the real OFF CREST business WhatsApp number
// (digits only, with country code, no leading +, e.g. "15551234567").
export const WHATSAPP_BUSINESS_NUMBER = "9284255832";
