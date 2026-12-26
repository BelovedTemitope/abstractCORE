import Stripe from "stripe";

/* Turns a Stripe error into something you can show or act on. */
export function explain(error) {
  if (error instanceof Stripe.errors.StripeCardError) return { show: error.message, retry: true };
  if (error instanceof Stripe.errors.StripeRateLimitError) return { show: "Busy right now. Try again shortly.", retry: true };
  if (error instanceof Stripe.errors.StripeConnectionError) return { show: "We couldn't reach the payment service.", retry: true };
  return { show: "Something went wrong on our side.", retry: false };
}
