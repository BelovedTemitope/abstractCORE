import test from "node:test";
import assert from "node:assert/strict";
import { route } from "./server.js";
import { products, orders } from "./database/tables.js";
import { outbox } from "./services/email.js";

const signIn = async email => (await route("POST", "/api/session", { email })).token;

test("someone can buy a shirt", async () => {
  const token = await signIn("ada@example.com");
  await route("POST", "/api/cart", { productId: "ankara", size: "XL" }, token);
  const order = await route("POST", "/api/checkout", { card: "sample" }, token);
  assert.equal(order.total, 1850000);
  assert.equal(products.get("ankara").stock.XL, 0);
  assert.equal(outbox.at(-1).to, "ada@example.com");
  assert.deepEqual(await route("GET", "/api/cart", {}, token), []);
});

test("a declined card puts the clothes back and keeps the cart", async () => {
  const token = await signIn("bisi@example.com");
  await route("POST", "/api/cart", { productId: "tee", size: "L" }, token);
  const before = orders.size;
  await assert.rejects(route("POST", "/api/checkout", { card: "declined" }, token), { status: 402 });
  assert.equal(products.get("tee").stock.L, 2);
  assert.equal(orders.size, before);
  assert.equal((await route("GET", "/api/cart", {}, token)).length, 1);
});

test("nobody can order more than there is, or without signing in", async () => {
  const token = await signIn("chidi@example.com");
  await route("POST", "/api/cart", { productId: "trousers", size: "L" }, token);
  await assert.rejects(route("POST", "/api/checkout", { card: "sample" }, token), { status: 409 });
  await assert.rejects(route("GET", "/api/cart", {}), { status: 401 });
});
