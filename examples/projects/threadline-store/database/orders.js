import { orders, products } from "./tables.js";

export function takeStock(lines) {
  for (const line of lines) products.get(line.productId).stock[line.size] -= line.quantity;
}

export function returnStock(lines) {
  for (const line of lines) products.get(line.productId).stock[line.size] += line.quantity;
}

export function saveOrder(details) {
  const order = { number: 1001 + orders.size, placed: new Date().toISOString(), ...details };
  orders.set(order.number, order);
  return order;
}
