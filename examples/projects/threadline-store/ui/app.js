let token = null;
const find = id => document.getElementById(id);
const money = amount => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(amount / 100);

async function ask(method, path, body) {
  const response = await fetch(path, {
    method,
    headers: { "content-type": "application/json", authorization: token ?? "" },
    body: body && JSON.stringify(body),
  });
  const answer = await response.json();
  if (!response.ok) throw new Error(answer.error);
  return answer;
}

async function showProducts() {
  const list = await ask("GET", `/api/products?search=${encodeURIComponent(find("search").value)}`);
  find("products").replaceChildren(...list.map(product => {
    const item = document.createElement("li");
    item.append(`${product.name}, ${money(product.price)} `);
    for (const [size, left] of Object.entries(product.stock)) {
      const button = document.createElement("button");
      button.textContent = size;
      button.disabled = left === 0;
      button.onclick = () => attempt(async () => showCart(await ask("POST", "/api/cart", { productId: product.id, size })));
      item.append(button);
    }
    return item;
  }));
}

function showCart(lines) {
  find("cart").replaceChildren(...lines.map(line => {
    const item = document.createElement("li");
    item.textContent = `${line.quantity} × ${line.name} (${line.size}), ${money(line.price * line.quantity)}`;
    return item;
  }));
}

async function signIn(event) {
  event.preventDefault();
  ({ token } = await ask("POST", "/api/session", { email: new FormData(event.target).get("email") }));
  find("message").textContent = "Signed in";
}

async function payNow() {
  const order = await ask("POST", "/api/checkout", { card: "sample" });
  showCart([]);
  find("message").textContent = `Order ${order.number} placed, ${money(order.total)}`;
  await showProducts();
}

async function attempt(job) {
  try { await job(); } catch (error) { find("message").textContent = error.message; }
}

find("signin").onsubmit = event => attempt(() => signIn(event));
find("search").oninput = () => attempt(showProducts);
find("pay").onclick = () => attempt(payNow);
attempt(showProducts);
