import http from "node:http";
import { readFile } from "node:fs/promises";
import { startSession, verifySession } from "./auth/sessions.js";
import { listProducts } from "./backend/catalog.js";
import { addToCart, removeFromCart, viewCart } from "./backend/cart.js";
import { checkout } from "./backend/checkout.js";

const PAGES = { "/": ["ui/index.html", "text/html"], "/app.js": ["ui/app.js", "text/javascript"] };

/* Every request arrives here and is sent to the part that handles it. */
export async function route(method, path, body, token) {
  if (method === "GET" && path === "/api/products") return listProducts(body);
  if (method === "POST" && path === "/api/session") return startSession(body.email);

  const customer = verifySession(token);
  if (method === "GET" && path === "/api/cart") return viewCart(customer.id);
  if (method === "POST" && path === "/api/cart") return addToCart(customer.id, body.productId, body.size);
  if (method === "DELETE" && path === "/api/cart") return removeFromCart(customer.id, body.productId, body.size);
  if (method === "POST" && path === "/api/checkout") return checkout(customer, body.card);
  throw Object.assign(new Error("Nothing lives at this address"), { status: 404 });
}

async function readBody(request) {
  let text = "";
  for await (const chunk of request) text += chunk;
  return text ? JSON.parse(text) : {};
}

export const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, "http://localhost");
  try {
    const page = PAGES[url.pathname];
    if (page) {
      response.setHeader("content-type", page[1]);
      return response.end(await readFile(new URL(page[0], import.meta.url)));
    }
    const body = request.method === "GET" ? Object.fromEntries(url.searchParams) : await readBody(request);
    const answer = await route(request.method, url.pathname, body, request.headers.authorization);
    response.setHeader("content-type", "application/json");
    response.end(JSON.stringify(answer));
  } catch (error) {
    response.statusCode = error.status ?? 500;
    response.end(JSON.stringify({ error: error.status ? error.message : "Something went wrong" }));
  }
});

if (process.argv[1] === new URL(import.meta.url).pathname) server.listen(3000);
