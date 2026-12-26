import { stripe } from "./stripe.js";

/* Leave the amount out to give everything back. */
export async function refund(paymentIntent, amount) {
  return stripe.refunds.create({ payment_intent: paymentIntent, ...(amount && { amount }) });
}
