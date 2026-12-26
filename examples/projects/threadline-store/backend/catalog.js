import { products } from "../database/tables.js";

export function listProducts({ category, search } = {}) {
  const words = (search ?? "").toLowerCase();
  return [...products.values()].filter(product =>
    (!category || product.category === category) &&
    product.name.toLowerCase().includes(words));
}

export function getProduct(id) {
  const product = products.get(id);
  if (!product) throw Object.assign(new Error("We don't sell that"), { status: 404 });
  return product;
}
