import { carts } from "../database/tables.js";
import { getProduct } from "./catalog.js";

export function addToCart(customerId, productId, size) {
  const product = getProduct(productId);
  if (!(size in product.stock)) throw Object.assign(new Error("Pick a size"), { status: 400 });
  const cart = carts.get(customerId) ?? [];
  const line = cart.find(l => l.productId === productId && l.size === size);
  if (line) line.quantity += 1;
  else cart.push({ productId, size, quantity: 1 });
  carts.set(customerId, cart);
  return viewCart(customerId);
}

export function removeFromCart(customerId, productId, size) {
  const cart = carts.get(customerId) ?? [];
  carts.set(customerId, cart.filter(l => l.productId !== productId || l.size !== size));
  return viewCart(customerId);
}

export function viewCart(customerId) {
  return (carts.get(customerId) ?? []).map(line => {
    const { name, price } = getProduct(line.productId);
    return { ...line, name, price };
  });
}
