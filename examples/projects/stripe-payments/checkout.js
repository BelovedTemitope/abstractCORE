import { stripe } from "./stripe.js";

/* What you sell. Prices are looked up here and never taken from the page. */
const PRODUCTS = { shirt: { name: "Ankara shirt", amount: 2500, currency: "usd" } };

export function toLineItem({ id, quantity }) {
  const product = PRODUCTS[id];
  if (!product) throw new Error("We don't sell that");
  return {
    quantity,
    price_data: { currency: product.currency, unit_amount: product.amount, product_data: { name: product.name } },
  };
}

/* Asks Stripe for a payment page and gives back its address. */
export async function startCheckout(orderId, items, site) {
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: items.map(toLineItem),
    client_reference_id: orderId,
    success_url: `${site}/thanks?session_id={CHECKOUT_SESSION_ID}`,
  }, { idempotencyKey: `checkout-${orderId}` });
  return session.url;
}
