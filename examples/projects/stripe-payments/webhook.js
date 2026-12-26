import { stripe } from "./stripe.js";
import { fulfil } from "./orders.js";

const seen = new Set();   // sample only: keep these in your database

/* Throws unless the message really came from Stripe. Needs the body exactly as it arrived. */
export function readEvent(rawBody, signature, secret = process.env.STRIPE_WEBHOOK_SECRET) {
  return stripe.webhooks.constructEvent(rawBody, signature, secret);
}

export function handleEvent(event) {
  if (seen.has(event.id)) return "already handled";
  seen.add(event.id);
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded":
      return event.data.object.payment_status === "unpaid" ? "waiting for the money" : fulfil(event.data.object);
    default:
      return "not needed";
  }
}
