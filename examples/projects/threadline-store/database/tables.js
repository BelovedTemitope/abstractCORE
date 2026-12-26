/* Kept in memory so the example runs anywhere. A real store would use a database. */
export const products = new Map([
  ["tee", { id: "tee", name: "Everyday tee", category: "tops", price: 850000, stock: { S: 4, M: 6, L: 2 } }],
  ["ankara", { id: "ankara", name: "Ankara shirt", category: "tops", price: 1850000, stock: { M: 3, L: 3, XL: 1 } }],
  ["trousers", { id: "trousers", name: "Linen trousers", category: "bottoms", price: 1600000, stock: { S: 2, M: 2, L: 0 } }],
]);
export const carts = new Map();
export const orders = new Map();
export const sessions = new Map();
