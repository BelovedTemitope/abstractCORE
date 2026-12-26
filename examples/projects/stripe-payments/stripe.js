import Stripe from "stripe";

/* The secret key can move money, so it lives only on the server. */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "sk_test_not_set");
