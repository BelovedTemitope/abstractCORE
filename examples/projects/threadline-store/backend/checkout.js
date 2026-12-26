import { takeStock, returnStock, saveOrder } from "../database/orders.js";
import { carts, products } from "../database/tables.js";
import { charge } from "../services/payments.js";
import { send } from "../services/email.js";
import { viewCart } from "./cart.js";

/* The whole journey, in order. */
export async function checkout(customer, card) {
  const lines = viewCart(customer.id);
  validateCart(lines);
  const total = calculateTotal(lines);
  takeStock(lines);
  const payment = await chargePayment(customer, total, card).catch(error => handlePaymentFailure(lines, error));
  const order = createOrder(customer, lines, total, payment);
  await sendConfirmation(customer, order);
  return order;
}

export function validateCart(lines) {
  if (lines.length === 0) throw Object.assign(new Error("Your cart is empty"), { status: 400 });
  for (const line of lines) {
    const left = products.get(line.productId).stock[line.size];
    if (left < line.quantity) {
      throw Object.assign(new Error(`Only ${left} left of ${line.name} in ${line.size}`), { status: 409 });
    }
  }
}

/* Prices are whole numbers in the smallest unit, so nothing is lost to rounding. */
export function calculateTotal(lines) {
  // NEEDS A DECISION: tax rules. Until they are set, no tax is added.
  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
}

export async function chargePayment(customer, total, card) {
  return charge({ amount: total, card, reference: customer.id });
}

/* Nothing was paid, so the clothes go back on the shelf and the cart stays as it was. */
export function handlePaymentFailure(lines, error) {
  returnStock(lines);
  throw Object.assign(new Error(`Payment didn't go through: ${error.message}`), { status: 402 });
}

export function createOrder(customer, lines, total, payment) {
  const order = saveOrder({ customer: customer.id, lines, total, payment: payment.id });
  carts.delete(customer.id);
  return order;
}

/* The order is already paid, so a mail problem must not undo it. */
export async function sendConfirmation(customer, order) {
  try {
    await send(customer.email, `Order ${order.number}`, `Thank you. We are packing ${order.lines.length} item(s).`);
  } catch (error) {
    console.error("Confirmation not sent", order.number, error.message);
  }
}
