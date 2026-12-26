/* Built by scripts/build_code_samples.py from examples/projects. Don't edit by hand. */
"use strict";
EXAMPLES.push({
 "id": "stripe",
 "group": "APIs and libraries",
 "card": {
  "title": "Taking a payment with Stripe",
  "about": "What really happens between “Pay” and “Thank you”, and where money can go missing.",
  "credit": "Example code written for abstractCORE. Not made by Stripe."
 },
 "hello": "This sample shows how an online payment works with Stripe’s API. The code is a small example we wrote, not Stripe’s own.\n\nTry this path:\n1. Slide the timeline to follow one payment from cart to refund\n2. Double-click “Hear back from Stripe”\n3. Double-click “Is it really Stripe?” to land on the code\n\nThe part with a red mark is still open. Only the shop’s owner can answer it.",
 "main": "checkout.js",
 "doc": {
  "id": "stripe",
  "name": "Taking a payment with Stripe",
  "layers": [
   "The payment",
   "Inside each part",
   "Steps"
  ],
  "nodes": {
   "buyer": {
    "id": "buyer",
    "parent": null,
    "title": "The shopper",
    "tech": "Browser",
    "note": "Presses Pay, and later sees a thank-you page.",
    "kind": "part",
    "by": "you",
    "x": 0,
    "y": 0,
    "states": {
     "cart": "Choosing",
     "pay": "Typing their card, on Stripe's page",
     "paid": "Sees the thank-you page",
     "back": "Sees the money come back"
    }
   },
   "start": {
    "id": "start",
    "parent": null,
    "title": "Start the payment",
    "tech": "Checkout Session",
    "note": "Your server tells Stripe what's being bought and gets a payment page back.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "states": {
     "cart": "Waiting",
     "pay": "Made one payment page for this order",
     "paid": "Finished",
     "back": "Finished"
    },
    "done": true
   },
   "page": {
    "id": "page",
    "parent": null,
    "title": "Stripe's payment page",
    "tech": "Stripe Checkout",
    "note": "Stripe collects the card, so card numbers never touch your server.",
    "kind": "outside",
    "by": "agent",
    "x": 740,
    "y": 0,
    "states": {
     "cart": "Not opened",
     "pay": "Open",
     "paid": "Closed",
     "back": "Closed"
    },
    "done": true
   },
   "hook": {
    "id": "hook",
    "parent": null,
    "title": "Hear back from Stripe",
    "tech": "Webhook",
    "note": "Stripe sends your server a message when the money arrives. Trust this, not the thank-you page.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 280,
    "states": {
     "cart": "Listening",
     "pay": "Listening",
     "paid": "Got “checkout.session.completed”",
     "back": "Listening"
    },
    "done": true
   },
   "order": {
    "id": "order",
    "parent": null,
    "title": "Send the order",
    "tech": "Fulfilment",
    "note": "Packs the order once, even if the message arrives twice.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 280,
    "code": "/* Safe to call twice for the same order. */\nexport function fulfil(session) {\n  const order = session.client_reference_id;\n  if (fulfilled.has(order)) return \"already sent\";\n  fulfilled.set(order, session.payment_intent);\n  return \"packing the order\";\n}",
    "lang": "javascript",
    "src": [
     "orders.js",
     [
      [
       3,
       9
      ]
     ]
    ],
    "states": {
     "cart": "Nothing to do",
     "pay": "Not yet",
     "paid": "Packing",
     "back": "Already sent"
    },
    "done": true
   },
   "refund": {
    "id": "refund",
    "parent": null,
    "title": "Give the money back",
    "tech": "Refund",
    "note": "Returns all of it, or part of it.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 280,
    "code": "/* Leave the amount out to give everything back. */\nexport async function refund(paymentIntent, amount) {\n  return stripe.refunds.create({ payment_intent: paymentIntent, ...(amount && { amount }) });\n}",
    "lang": "javascript",
    "src": [
     "refund.js",
     [
      [
       3,
       6
      ]
     ]
    ],
    "states": {
     "paid": "Possible",
     "back": "Done"
    },
    "done": true
   },
   "key": {
    "id": "key",
    "parent": null,
    "title": "The secret key",
    "tech": "STRIPE_SECRET_KEY",
    "note": "Anyone who has it can act as your shop. It stays on the server, never in the page.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 516,
    "code": "/* The secret key can move money, so it lives only on the server. */\nexport const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? \"sk_test_not_set\");",
    "lang": "javascript",
    "src": [
     "stripe.js",
     [
      [
       3,
       4
      ]
     ]
    ],
    "done": true
   },
   "err": {
    "id": "err",
    "parent": null,
    "title": "If something fails",
    "tech": "Stripe errors",
    "note": "Tells apart a refused card, a busy service and a mistake of ours.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 516,
    "code": "/* Turns a Stripe error into something you can show or act on. */\nexport function explain(error) {\n  if (error instanceof Stripe.errors.StripeCardError) return { show: error.message, retry: true };\n  if (error instanceof Stripe.errors.StripeRateLimitError) return { show: \"Busy right now. Try again shortly.\", retry: true };\n  if (error instanceof Stripe.errors.StripeConnectionError) return { show: \"We couldn't reach the payment service.\", retry: true };\n  return { show: \"Something went wrong on our side.\", retry: false };\n}",
    "lang": "javascript",
    "src": [
     "errors.js",
     [
      [
       3,
       9
      ]
     ]
    ],
    "done": true
   },
   "late": {
    "id": "late",
    "parent": null,
    "title": "Sold out while they paid",
    "tech": "",
    "note": "Two people can pay for the last one at the same moment.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 591,
    "gap": {
     "question": "If the last one sells while someone is paying, what should they get?",
     "options": [
      "Their money back",
      "A wait for new stock",
      "Hold it for them when they start paying"
     ]
    }
   },
   "s_price": {
    "id": "s_price",
    "parent": "start",
    "title": "Look up the price",
    "tech": "toLineItem",
    "note": "The price comes from your own list. If the page sent it, anyone could change it.",
    "kind": "part",
    "by": "agent",
    "code": "export function toLineItem({ id, quantity }) {\n  const product = PRODUCTS[id];\n  if (!product) throw new Error(\"We don't sell that\");\n  return {\n    quantity,\n    price_data: { currency: product.currency, unit_amount: product.amount, product_data: { name: product.name } },\n  };\n}",
    "lang": "javascript",
    "src": [
     "checkout.js",
     [
      [
       6,
       13
      ]
     ]
    ],
    "done": true
   },
   "s_make": {
    "id": "s_make",
    "parent": "start",
    "title": "Ask for a payment page",
    "tech": "checkout.sessions.create",
    "note": "Sends the items, your order number and where to return to.",
    "kind": "part",
    "by": "agent",
    "code": "/* Asks Stripe for a payment page and gives back its address. */\nexport async function startCheckout(orderId, items, site) {\n  const session = await stripe.checkout.sessions.create({\n    mode: \"payment\",\n    line_items: items.map(toLineItem),\n    client_reference_id: orderId,\n    success_url: `${site}/thanks?session_id={CHECKOUT_SESSION_ID}`,\n  }, { idempotencyKey: `checkout-${orderId}` });\n  return session.url;\n}",
    "lang": "javascript",
    "src": [
     "checkout.js",
     [
      [
       15,
       24
      ]
     ]
    ],
    "done": true
   },
   "s_once": {
    "id": "s_once",
    "parent": "start",
    "title": "Don't charge twice",
    "tech": "idempotencyKey",
    "note": "If the same request is sent again, Stripe gives the same page back instead of making a second one.",
    "kind": "part",
    "by": "agent",
    "code": "}, { idempotencyKey: `checkout-${orderId}` });",
    "lang": "javascript",
    "src": [
     "checkout.js",
     [
      [
       22,
       22
      ]
     ]
    ],
    "done": true
   },
   "s_go": {
    "id": "s_go",
    "parent": "start",
    "title": "Send them there",
    "tech": "session.url",
    "note": "Gives back the address of the payment page.",
    "kind": "part",
    "by": "agent",
    "code": "return session.url;",
    "lang": "javascript",
    "src": [
     "checkout.js",
     [
      [
       23,
       23
      ]
     ]
    ],
    "done": true
   },
   "h_real": {
    "id": "h_real",
    "parent": "hook",
    "title": "Is it really Stripe?",
    "tech": "constructEvent",
    "note": "Checks the signature. It needs the message exactly as it arrived, before anything reads it.",
    "kind": "part",
    "by": "agent",
    "code": "/* Throws unless the message really came from Stripe. Needs the body exactly as it arrived. */\nexport function readEvent(rawBody, signature, secret = process.env.STRIPE_WEBHOOK_SECRET) {\n  return stripe.webhooks.constructEvent(rawBody, signature, secret);\n}",
    "lang": "javascript",
    "src": [
     "webhook.js",
     [
      [
       6,
       9
      ]
     ]
    ],
    "done": true
   },
   "h_seen": {
    "id": "h_seen",
    "parent": "hook",
    "title": "Have we seen this one?",
    "tech": "event.id",
    "note": "Stripe may send a message more than once, so each number is remembered.",
    "kind": "part",
    "by": "agent",
    "code": "const seen = new Set();   // sample only: keep these in your database\n\nif (seen.has(event.id)) return \"already handled\";\nseen.add(event.id);",
    "lang": "javascript",
    "src": [
     "webhook.js",
     [
      [
       4,
       4
      ],
      [
       12,
       13
      ]
     ]
    ],
    "done": true
   },
   "h_kind": {
    "id": "h_kind",
    "parent": "hook",
    "title": "What happened?",
    "tech": "event.type",
    "note": "Acts on the messages that matter and ignores the rest. Some ways to pay take days to arrive.",
    "kind": "part",
    "by": "agent",
    "code": "switch (event.type) {\n  case \"checkout.session.completed\":\n  case \"checkout.session.async_payment_succeeded\":\n    return event.data.object.payment_status === \"unpaid\" ? \"waiting for the money\" : fulfil(event.data.object);\n  default:\n    return \"not needed\";",
    "lang": "javascript",
    "src": [
     "webhook.js",
     [
      [
       14,
       19
      ]
     ]
    ],
    "done": true
   },
   "h_reply": {
    "id": "h_reply",
    "parent": "hook",
    "title": "Answer quickly",
    "tech": "2xx",
    "note": "Say “got it” first and do slow work after. If you don't answer, Stripe keeps trying for up to three days.",
    "kind": "note",
    "by": "agent",
    "done": true
   }
  },
  "edges": [
   {
    "from": "buyer",
    "to": "start",
    "label": "Presses Pay",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "start",
    "to": "page",
    "label": "Opens",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "page",
    "to": "hook",
    "label": "Money arrived",
    "line": "glow",
    "by": "agent"
   },
   {
    "from": "hook",
    "to": "order",
    "label": "Go ahead",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "order",
    "to": "refund",
    "label": "If they return it",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "key",
    "to": "start",
    "label": "Signs in with",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "start",
    "to": "err",
    "label": "If refused",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "late",
    "to": "order",
    "label": "Not decided",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "s_price",
    "to": "s_make",
    "label": "Items and prices",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "s_once",
    "to": "s_make",
    "label": "Travels with",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "s_make",
    "to": "s_go",
    "label": "A page",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "h_real",
    "to": "h_seen",
    "label": "Genuine",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "h_seen",
    "to": "h_kind",
    "label": "New",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "h_kind",
    "to": "order",
    "label": "Paid",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "h_reply",
    "to": "h_kind",
    "label": "",
    "line": "thin",
    "by": "agent"
   }
  ],
  "credit": "Example code written for abstractCORE. Not made by Stripe.",
  "time": {
   "on": true,
   "at": 0,
   "moments": [
    {
     "id": "cart",
     "name": "In the cart"
    },
    {
     "id": "pay",
     "name": "Paying"
    },
    {
     "id": "paid",
     "name": "Paid"
    },
    {
     "id": "back",
     "name": "Refunded"
    }
   ]
  },
  "source": "stripe"
 },
 "files": {
  "README.md": "# Taking a payment with Stripe\n\nA small example written for abstractCORE. It is not made by Stripe.\n\nIt needs two secrets from your Stripe account, set as STRIPE_SECRET_KEY and\nSTRIPE_WEBHOOK_SECRET. Use the test ones first. Never put them in the page\npeople see or in the code.\n\nPrices are placeholders. Amounts are in the smallest unit of the currency.\n",
  "checkout.js": "import { stripe } from \"./stripe.js\";\n\n/* What you sell. Prices are looked up here and never taken from the page. */\nconst PRODUCTS = { shirt: { name: \"Ankara shirt\", amount: 2500, currency: \"usd\" } };\n\nexport function toLineItem({ id, quantity }) {\n  const product = PRODUCTS[id];\n  if (!product) throw new Error(\"We don't sell that\");\n  return {\n    quantity,\n    price_data: { currency: product.currency, unit_amount: product.amount, product_data: { name: product.name } },\n  };\n}\n\n/* Asks Stripe for a payment page and gives back its address. */\nexport async function startCheckout(orderId, items, site) {\n  const session = await stripe.checkout.sessions.create({\n    mode: \"payment\",\n    line_items: items.map(toLineItem),\n    client_reference_id: orderId,\n    success_url: `${site}/thanks?session_id={CHECKOUT_SESSION_ID}`,\n  }, { idempotencyKey: `checkout-${orderId}` });\n  return session.url;\n}\n",
  "errors.js": "import Stripe from \"stripe\";\n\n/* Turns a Stripe error into something you can show or act on. */\nexport function explain(error) {\n  if (error instanceof Stripe.errors.StripeCardError) return { show: error.message, retry: true };\n  if (error instanceof Stripe.errors.StripeRateLimitError) return { show: \"Busy right now. Try again shortly.\", retry: true };\n  if (error instanceof Stripe.errors.StripeConnectionError) return { show: \"We couldn't reach the payment service.\", retry: true };\n  return { show: \"Something went wrong on our side.\", retry: false };\n}\n",
  "orders.js": "const fulfilled = new Map();   // sample only: keep these in your database\n\n/* Safe to call twice for the same order. */\nexport function fulfil(session) {\n  const order = session.client_reference_id;\n  if (fulfilled.has(order)) return \"already sent\";\n  fulfilled.set(order, session.payment_intent);\n  return \"packing the order\";\n}\n",
  "package.json": "{\n  \"name\": \"stripe-payments-example\",\n  \"private\": true,\n  \"type\": \"module\",\n  \"dependencies\": { \"stripe\": \"^23.4.0\" }\n}\n",
  "refund.js": "import { stripe } from \"./stripe.js\";\n\n/* Leave the amount out to give everything back. */\nexport async function refund(paymentIntent, amount) {\n  return stripe.refunds.create({ payment_intent: paymentIntent, ...(amount && { amount }) });\n}\n",
  "stripe.js": "import Stripe from \"stripe\";\n\n/* The secret key can move money, so it lives only on the server. */\nexport const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? \"sk_test_not_set\");\n",
  "webhook.js": "import { stripe } from \"./stripe.js\";\nimport { fulfil } from \"./orders.js\";\n\nconst seen = new Set();   // sample only: keep these in your database\n\n/* Throws unless the message really came from Stripe. Needs the body exactly as it arrived. */\nexport function readEvent(rawBody, signature, secret = process.env.STRIPE_WEBHOOK_SECRET) {\n  return stripe.webhooks.constructEvent(rawBody, signature, secret);\n}\n\nexport function handleEvent(event) {\n  if (seen.has(event.id)) return \"already handled\";\n  seen.add(event.id);\n  switch (event.type) {\n    case \"checkout.session.completed\":\n    case \"checkout.session.async_payment_succeeded\":\n      return event.data.object.payment_status === \"unpaid\" ? \"waiting for the money\" : fulfil(event.data.object);\n    default:\n      return \"not needed\";\n  }\n}\n"
 }
},
{
 "id": "weather",
 "group": "APIs and libraries",
 "card": {
  "title": "A weather API, start to finish",
  "about": "The simplest useful API call. Type a place, get one sentence back.",
  "credit": "Example code written for abstractCORE. Uses the public Open-Meteo service."
 },
 "hello": "A good first API to look at: it’s small and has no secret key. The code is a short example we wrote, and you can read all of it.\n\nTry this:\n1. Slide the timeline to follow one question there and back\n2. Double-click “Ask the service”, which every API call shares\n3. Double-click “Put the question in the address” to see its code",
 "main": "main.js",
 "doc": {
  "id": "weather",
  "name": "A weather API, start to finish",
  "layers": [
   "The trip",
   "Steps"
  ],
  "nodes": {
   "you": {
    "id": "you",
    "parent": null,
    "title": "You type a place",
    "tech": "“Lagos”",
    "note": "All the program gets is a name.",
    "kind": "part",
    "by": "you",
    "x": 0,
    "y": 0,
    "states": {
     "ask": "Types “Lagos”",
     "find": "Waits",
     "get": "Waits",
     "say": "Reads one sentence"
    }
   },
   "main": {
    "id": "main",
    "parent": null,
    "title": "The plan",
    "tech": "weatherFor",
    "note": "Three steps, one after another. Each needs the answer from the one before.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "code": "export async function weatherFor(name) {\n  const place = await findPlace(name);\n  const weather = await getWeather(place);\n  return describe(place, weather);\n}",
    "lang": "javascript",
    "src": [
     "main.js",
     [
      [
       5,
       9
      ]
     ]
    ],
    "done": true
   },
   "place": {
    "id": "place",
    "parent": null,
    "title": "Find it on the map",
    "tech": "Geocoding",
    "note": "Turns the name into a position, because weather is stored by position.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "code": "/* Weather services work with a position on the map, not a name. */\nexport async function findPlace(name) {\n  const answer = await ask(\"https://geocoding-api.open-meteo.com/v1/search\", { name, count: 1, language: \"en\" });\n  const place = answer.results?.[0];\n  if (!place) throw new Error(`Couldn't find a place called ${name}`);\n  return { name: place.name, country: place.country, latitude: place.latitude, longitude: place.longitude };\n}",
    "lang": "javascript",
    "src": [
     "places.js",
     [
      [
       3,
       9
      ]
     ]
    ],
    "states": {
     "ask": "Waiting",
     "find": "Has “Lagos”, wants its position",
     "get": "Done: about 6.5 north, 3.4 east",
     "say": "Done"
    },
    "done": true
   },
   "cast": {
    "id": "cast",
    "parent": null,
    "title": "Get the weather there",
    "tech": "Forecast",
    "note": "Asks for three things: temperature, sky and wind.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 0,
    "code": "export async function getWeather({ latitude, longitude }) {\n  const answer = await ask(\"https://api.open-meteo.com/v1/forecast\", {\n    latitude,\n    longitude,\n    current: \"temperature_2m,weather_code,wind_speed_10m\",\n    timezone: \"auto\",\n  });\n  return {\n    temperature: answer.current.temperature_2m,\n    wind: answer.current.wind_speed_10m,\n    code: answer.current.weather_code,\n  };\n}",
    "lang": "javascript",
    "src": [
     "forecast.js",
     [
      [
       3,
       15
      ]
     ]
    ],
    "states": {
     "ask": "Waiting",
     "find": "Waiting for a position",
     "get": "Asking",
     "say": "Done"
    },
    "done": true
   },
   "words": {
    "id": "words",
    "parent": null,
    "title": "Say it in words",
    "tech": "describe",
    "note": "Turns numbers into a sentence a person would say.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 301,
    "states": {
     "say": "Writes the sentence"
    },
    "done": true
   },
   "ask": {
    "id": "ask",
    "parent": null,
    "title": "Ask the service",
    "tech": "fetch",
    "note": "Every question goes through here, so mistakes are handled in one place.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 301,
    "done": true
   },
   "om": {
    "id": "om",
    "parent": null,
    "title": "Open-Meteo",
    "tech": "Public API",
    "note": "A weather service with no key needed for non-commercial use.",
    "kind": "outside",
    "by": "agent",
    "x": 740,
    "y": 559,
    "done": true
   },
   "same": {
    "id": "same",
    "parent": null,
    "title": "Which Lagos?",
    "tech": "",
    "note": "Portugal has a Lagos too. This takes the first match.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 301,
    "gap": {
     "question": "When several places share a name, what should happen?",
     "options": [
      "Take the best match and say which country",
      "Show a list to pick from",
      "Prefer places near the person"
     ]
    }
   },
   "a_url": {
    "id": "a_url",
    "parent": "ask",
    "title": "Put the question in the address",
    "tech": "searchParams",
    "note": "Adds each detail to the end of the address, safely, even with spaces or accents.",
    "kind": "part",
    "by": "agent",
    "code": "const url = new URL(address);\nfor (const [name, value] of Object.entries(details)) url.searchParams.set(name, value);",
    "lang": "javascript",
    "src": [
     "ask.js",
     [
      [
       3,
       4
      ]
     ]
    ],
    "done": true
   },
   "a_send": {
    "id": "a_send",
    "parent": "ask",
    "title": "Send it, but don't wait forever",
    "tech": "AbortSignal.timeout",
    "note": "Gives up after ten seconds.",
    "kind": "part",
    "by": "agent",
    "code": "const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });",
    "lang": "javascript",
    "src": [
     "ask.js",
     [
      [
       6,
       6
      ]
     ]
    ],
    "done": true
   },
   "a_read": {
    "id": "a_read",
    "parent": "ask",
    "title": "Read the reply",
    "tech": "response.json",
    "note": "The reply is text shaped like data. This turns it into something the program can use.",
    "kind": "part",
    "by": "agent",
    "code": "const answer = await response.json().catch(() => ({}));",
    "lang": "javascript",
    "src": [
     "ask.js",
     [
      [
       7,
       7
      ]
     ]
    ],
    "done": true
   },
   "a_ok": {
    "id": "a_ok",
    "parent": "ask",
    "title": "Did it say yes?",
    "tech": "response.ok",
    "note": "A refusal still counts as a reply, so it has to be checked.",
    "kind": "part",
    "by": "agent",
    "code": "if (!response.ok) throw new Error(answer.reason ?? `The weather service answered ${response.status}`);",
    "lang": "javascript",
    "src": [
     "ask.js",
     [
      [
       8,
       8
      ]
     ]
    ],
    "done": true
   },
   "w_sky": {
    "id": "w_sky",
    "parent": "words",
    "title": "What the sky number means",
    "tech": "weather_code",
    "note": "The service sends a number for the sky. This looks up the word.",
    "kind": "part",
    "by": "agent",
    "code": "const SKY = [[0, \"clear\"], [3, \"partly cloudy or overcast\"], [48, \"foggy\"], [57, \"drizzling\"], [67, \"raining\"],\n  [77, \"snowing\"], [82, \"showery\"], [86, \"snowing in showers\"], [99, \"stormy\"]];\n\nexport function skyInWords(code) {\n  return SKY.find(([last]) => code <= last)?.[1] ?? \"hard to describe\";\n}",
    "lang": "javascript",
    "src": [
     "words.js",
     [
      [
       2,
       3
      ],
      [
       5,
       7
      ]
     ]
    ],
    "done": true
   },
   "w_line": {
    "id": "w_line",
    "parent": "words",
    "title": "Write the sentence",
    "tech": "describe",
    "note": "Rounds the numbers and puts everything together.",
    "kind": "part",
    "by": "agent",
    "code": "export function describe(place, { temperature, wind, code }) {\n  return `${place.name} is ${skyInWords(code)}, ${Math.round(temperature)}°C with wind at ${Math.round(wind)} km/h.`;\n}",
    "lang": "javascript",
    "src": [
     "words.js",
     [
      [
       9,
       11
      ]
     ]
    ],
    "done": true
   }
  },
  "edges": [
   {
    "from": "you",
    "to": "main",
    "label": "A name",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "main",
    "to": "place",
    "label": "First",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "place",
    "to": "cast",
    "label": "Position",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "cast",
    "to": "words",
    "label": "Numbers",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "place",
    "to": "ask",
    "label": "Asks through",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "cast",
    "to": "ask",
    "label": "Asks through",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "ask",
    "to": "om",
    "label": "Over the internet",
    "line": "glow",
    "by": "agent"
   },
   {
    "from": "same",
    "to": "place",
    "label": "Not decided",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "a_url",
    "to": "a_send",
    "label": "Full address",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "a_send",
    "to": "a_read",
    "label": "Reply",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "a_read",
    "to": "a_ok",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "w_sky",
    "to": "w_line",
    "label": "A word",
    "line": "solid",
    "by": "agent"
   }
  ],
  "credit": "Example code written for abstractCORE. Uses the public Open-Meteo service.",
  "time": {
   "on": true,
   "at": 0,
   "moments": [
    {
     "id": "ask",
     "name": "You ask"
    },
    {
     "id": "find",
     "name": "Finding the place"
    },
    {
     "id": "get",
     "name": "Getting the weather"
    },
    {
     "id": "say",
     "name": "Answered"
    }
   ]
  },
  "source": "weather"
 },
 "files": {
  "README.md": "# Weather in a sentence\n\nType a place and get its weather in one sentence.\n\n    node main.js Lagos\n\nIt uses Open-Meteo, which needs no key for non-commercial use. Check their\nterms before you put it in something you sell. This example was written for\nabstractCORE and is not made by Open-Meteo.\n",
  "ask.js": "/* Sends one question to a web address and gives back the answer as data. */\nexport async function ask(address, details) {\n  const url = new URL(address);\n  for (const [name, value] of Object.entries(details)) url.searchParams.set(name, value);\n\n  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });\n  const answer = await response.json().catch(() => ({}));\n  if (!response.ok) throw new Error(answer.reason ?? `The weather service answered ${response.status}`);\n  return answer;\n}\n",
  "forecast.js": "import { ask } from \"./ask.js\";\n\nexport async function getWeather({ latitude, longitude }) {\n  const answer = await ask(\"https://api.open-meteo.com/v1/forecast\", {\n    latitude,\n    longitude,\n    current: \"temperature_2m,weather_code,wind_speed_10m\",\n    timezone: \"auto\",\n  });\n  return {\n    temperature: answer.current.temperature_2m,\n    wind: answer.current.wind_speed_10m,\n    code: answer.current.weather_code,\n  };\n}\n",
  "main.js": "import { findPlace } from \"./places.js\";\nimport { getWeather } from \"./forecast.js\";\nimport { describe } from \"./words.js\";\n\nexport async function weatherFor(name) {\n  const place = await findPlace(name);\n  const weather = await getWeather(place);\n  return describe(place, weather);\n}\n\nconst asked = process.argv.slice(2).join(\" \");\nif (asked) {\n  try { console.log(await weatherFor(asked)); }\n  catch (error) { console.error(error.message); process.exitCode = 1; }\n}\n",
  "package.json": "{\n  \"name\": \"weather-in-a-sentence\",\n  \"private\": true,\n  \"type\": \"module\",\n  \"scripts\": { \"start\": \"node main.js\", \"test\": \"node --test\" }\n}\n",
  "places.js": "import { ask } from \"./ask.js\";\n\n/* Weather services work with a position on the map, not a name. */\nexport async function findPlace(name) {\n  const answer = await ask(\"https://geocoding-api.open-meteo.com/v1/search\", { name, count: 1, language: \"en\" });\n  const place = answer.results?.[0];\n  if (!place) throw new Error(`Couldn't find a place called ${name}`);\n  return { name: place.name, country: place.country, latitude: place.latitude, longitude: place.longitude };\n}\n",
  "weather.test.js": "import test from \"node:test\";\nimport assert from \"node:assert/strict\";\nimport { weatherFor } from \"./main.js\";\n\n/* Made-up answers, so the check runs without the internet. */\nconst pretend = (status, body) => new Response(JSON.stringify(body), { status });\n\ntest(\"a place becomes a sentence\", async () => {\n  const asked = [];\n  globalThis.fetch = async url => {\n    asked.push(url);\n    return url.hostname.startsWith(\"geocoding\")\n      ? pretend(200, { results: [{ name: \"Lagos\", country: \"Nigeria\", latitude: 6.45, longitude: 3.39 }] })\n      : pretend(200, { current: { temperature_2m: 30.6, weather_code: 2, wind_speed_10m: 11.2 } });\n  };\n  assert.equal(await weatherFor(\"Lagos\"), \"Lagos is partly cloudy or overcast, 31°C with wind at 11 km/h.\");\n  assert.equal(asked[1].searchParams.get(\"latitude\"), \"6.45\");\n});\n\ntest(\"an unknown place and a refused request are explained\", async () => {\n  globalThis.fetch = async () => pretend(200, {});\n  await assert.rejects(weatherFor(\"Nowhereville\"), /Couldn't find/);\n  globalThis.fetch = async () => pretend(400, { error: true, reason: \"Bad latitude\" });\n  await assert.rejects(weatherFor(\"Lagos\"), /Bad latitude/);\n});\n",
  "words.js": "/* The service sends a number for the sky. Each range covers one kind of weather. */\nconst SKY = [[0, \"clear\"], [3, \"partly cloudy or overcast\"], [48, \"foggy\"], [57, \"drizzling\"], [67, \"raining\"],\n  [77, \"snowing\"], [82, \"showery\"], [86, \"snowing in showers\"], [99, \"stormy\"]];\n\nexport function skyInWords(code) {\n  return SKY.find(([last]) => code <= last)?.[1] ?? \"hard to describe\";\n}\n\nexport function describe(place, { temperature, wind, code }) {\n  return `${place.name} is ${skyInWords(code)}, ${Math.round(temperature)}°C with wind at ${Math.round(wind)} km/h.`;\n}\n"
 }
},
{
 "id": "three",
 "group": "APIs and libraries",
 "card": {
  "title": "A 3D scene with Three.js",
  "about": "How a web page draws 3D: the stage, the shape, the light and the camera.",
  "credit": "Example code written for abstractCORE. Uses Three.js by mrdoob and contributors, MIT licence."
 },
 "hello": "Three.js is the library behind a lot of 3D on the web. This sample is one small scene: a knot on a floor, with a light and a shadow. The code is a short example we wrote, and it runs.\n\nTry this path:\n1. Double-click “The shape”\n2. Double-click “How the surface looks” to land on its code\n3. Slide the timeline to see what happens once, what happens every frame, and what a click does",
 "main": "main.js",
 "doc": {
  "id": "three",
  "name": "A 3D scene with Three.js",
  "layers": [
   "The scene",
   "Inside each part"
  ],
  "nodes": {
   "scene": {
    "id": "scene",
    "parent": null,
    "title": "The stage",
    "tech": "THREE.Scene",
    "note": "Holds everything that can be seen.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "code": "export function makeScene() {\n  const scene = new THREE.Scene();\n  scene.background = new THREE.Color(0x151923);\n  return scene;\n}",
    "lang": "javascript",
    "src": [
     "stage.js",
     [
      [
       3,
       7
      ]
     ]
    ],
    "states": {
     "once": "Being filled",
     "frame": "Holds everything",
     "click": "Holds everything"
    },
    "done": true
   },
   "shape": {
    "id": "shape",
    "parent": null,
    "title": "The shape",
    "tech": "THREE.Mesh",
    "note": "The knot. It's a form with a surface on it.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "states": {
     "once": "Made once",
     "frame": "Turns a little",
     "click": "Changes colour"
    },
    "done": true
   },
   "light": {
    "id": "light",
    "parent": null,
    "title": "The light",
    "tech": "THREE.Light",
    "note": "Soft light from the sky, and one strong light that casts the shadow.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 237,
    "code": "/* Soft light from the sky, and one strong light that casts the shadow. */\nexport function makeLights() {\n  const sky = new THREE.HemisphereLight(0xffffff, 0x20242e, 1.2);\n  const sun = new THREE.DirectionalLight(0xffffff, 2.5);\n  sun.position.set(4, 6, 3);\n  sun.castShadow = true;\n  return [sky, sun];\n}",
    "lang": "javascript",
    "src": [
     "lights.js",
     [
      [
       3,
       10
      ]
     ]
    ],
    "done": true
   },
   "cam": {
    "id": "cam",
    "parent": null,
    "title": "The camera",
    "tech": "PerspectiveCamera",
    "note": "The point you're looking from. Near things look bigger, as they do to your eye.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 237,
    "code": "/* 45 degrees of view. Nothing nearer than 0.1 or further than 100 is drawn. */\nexport function makeCamera(aspect) {\n  const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 100);\n  camera.position.set(3, 2.5, 5);\n  return camera;\n}",
    "lang": "javascript",
    "src": [
     "stage.js",
     [
      [
       9,
       14
      ]
     ]
    ],
    "done": true
   },
   "render": {
    "id": "render",
    "parent": null,
    "title": "The painter",
    "tech": "WebGLRenderer",
    "note": "Takes the stage and the camera, and draws one picture.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 108,
    "code": "function makeRenderer() {\n  const renderer = new THREE.WebGLRenderer({ antialias: true });\n  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));\n  renderer.setSize(innerWidth, innerHeight);\n  renderer.shadowMap.enabled = true;\n  document.body.append(renderer.domElement);\n  return renderer;\n}",
    "lang": "javascript",
    "src": [
     "main.js",
     [
      [
       17,
       24
      ]
     ]
    ],
    "states": {
     "once": "Set up once",
     "frame": "Draws a new picture",
     "click": "Draws the new colour next frame"
    },
    "done": true
   },
   "gpu": {
    "id": "gpu",
    "parent": null,
    "title": "The graphics card",
    "tech": "WebGL 2",
    "note": "Does the actual drawing, very fast.",
    "kind": "outside",
    "by": "agent",
    "x": 1110,
    "y": 108,
    "done": true
   },
   "loop": {
    "id": "loop",
    "parent": null,
    "title": "Again and again",
    "tech": "setAnimationLoop",
    "note": "Runs before every new picture, often 60 times a second.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 366,
    "code": "/* Runs before every new picture on screen. */\nfunction frame(time) {\n  shape.rotation.y = time / 2000;\n  controls.update();\n  renderer.render(scene, camera);\n}\n\nrenderer.setAnimationLoop(frame);",
    "lang": "javascript",
    "src": [
     "main.js",
     [
      [
       26,
       31
      ],
      [
       45,
       45
      ]
     ]
    ],
    "states": {
     "once": "Not started",
     "frame": "Running",
     "click": "Still running"
    },
    "done": true
   },
   "touch": {
    "id": "touch",
    "parent": null,
    "title": "What people do",
    "tech": "Input",
    "note": "Drag to look around, or click the shape.",
    "kind": "part",
    "by": "you",
    "x": 370,
    "y": 473,
    "states": {
     "click": "A click arrives"
    }
   },
   "three": {
    "id": "three",
    "parent": null,
    "title": "Three.js",
    "tech": "three",
    "note": "The library. Everything named THREE comes from here.",
    "kind": "outside",
    "by": "agent",
    "x": 1110,
    "y": 366,
    "done": true
   },
   "g_form": {
    "id": "g_form",
    "parent": "shape",
    "title": "The form",
    "tech": "TorusKnotGeometry",
    "note": "Points joined into triangles. More of them look smoother and cost more to draw.",
    "kind": "part",
    "by": "agent",
    "code": "/* The points and triangles. Bigger numbers are smoother but cost more. */\nexport function makeGeometry() {\n  return new THREE.TorusKnotGeometry(0.7, 0.24, 160, 24);\n}",
    "lang": "javascript",
    "src": [
     "objects.js",
     [
      [
       3,
       6
      ]
     ]
    ],
    "done": true
   },
   "g_mat": {
    "id": "g_mat",
    "parent": "shape",
    "title": "How the surface looks",
    "tech": "MeshStandardMaterial",
    "note": "Its colour, how rough it is and how much it's like metal.",
    "kind": "part",
    "by": "agent",
    "code": "/* How the surface meets light. */\nexport function makeMaterial() {\n  return new THREE.MeshStandardMaterial({ color: 0x43c6a6, roughness: 0.35, metalness: 0.1 });\n}",
    "lang": "javascript",
    "src": [
     "objects.js",
     [
      [
       8,
       11
      ]
     ]
    ],
    "done": true
   },
   "g_mesh": {
    "id": "g_mesh",
    "parent": "shape",
    "title": "Put them together",
    "tech": "THREE.Mesh",
    "note": "Form plus surface makes something you can see. It's then lifted off the floor.",
    "kind": "part",
    "by": "agent",
    "code": "/* Shape and surface together make something you can see. */\nexport function makeShape() {\n  const shape = new THREE.Mesh(makeGeometry(), makeMaterial());\n  shape.position.y = 1.2;\n  shape.castShadow = true;\n  return shape;\n}",
    "lang": "javascript",
    "src": [
     "objects.js",
     [
      [
       13,
       19
      ]
     ]
    ],
    "done": true
   },
   "g_floor": {
    "id": "g_floor",
    "parent": "shape",
    "title": "The floor",
    "tech": "CircleGeometry",
    "note": "A flat disc. It's here to catch the shadow.",
    "kind": "part",
    "by": "agent",
    "code": "export function makeFloor() {\n  const floor = new THREE.Mesh(new THREE.CircleGeometry(4, 64), new THREE.MeshStandardMaterial({ color: 0x323a4b }));\n  floor.rotation.x = -Math.PI / 2;\n  floor.receiveShadow = true;\n  return floor;\n}",
    "lang": "javascript",
    "src": [
     "objects.js",
     [
      [
       21,
       26
      ]
     ]
    ],
    "done": true
   },
   "t_orbit": {
    "id": "t_orbit",
    "parent": "touch",
    "title": "Drag to look around",
    "tech": "OrbitControls",
    "note": "Moves the camera around the shape. This comes with Three.js as an extra.",
    "kind": "part",
    "by": "agent",
    "code": "const controls = new OrbitControls(camera, renderer.domElement);\ncontrols.target.copy(shape.position);",
    "lang": "javascript",
    "src": [
     "main.js",
     [
      [
       14,
       15
      ]
     ]
    ],
    "done": true
   },
   "t_ray": {
    "id": "t_ray",
    "parent": "touch",
    "title": "What did they click?",
    "tech": "Raycaster",
    "note": "Sends a line from the camera through the click and sees what it meets.",
    "kind": "part",
    "by": "agent",
    "code": "/* Turns a click into a line going into the scene, and returns the first thing it hits. */\nexport function shapeUnder(event, camera, shapes) {\n  pointer.set((event.clientX / innerWidth) * 2 - 1, -(event.clientY / innerHeight) * 2 + 1);\n  ray.setFromCamera(pointer, camera);\n  return ray.intersectObjects(shapes)[0]?.object ?? null;\n}",
    "lang": "javascript",
    "src": [
     "picking.js",
     [
      [
       6,
       11
      ]
     ]
    ],
    "done": true
   },
   "t_col": {
    "id": "t_col",
    "parent": "touch",
    "title": "Change its colour",
    "tech": "setHSL",
    "note": "Picks a new colour at random.",
    "kind": "part",
    "by": "agent",
    "code": "export function recolour(shape) {\n  shape.material.color.setHSL(Math.random(), 0.55, 0.55);\n}",
    "lang": "javascript",
    "src": [
     "picking.js",
     [
      [
       13,
       15
      ]
     ]
    ],
    "done": true
   },
   "t_size": {
    "id": "t_size",
    "parent": "touch",
    "title": "Resize the window",
    "tech": "updateProjectionMatrix",
    "note": "Fits the picture to the new size, so nothing looks squashed.",
    "kind": "part",
    "by": "agent",
    "code": "function fitWindow() {\n  camera.aspect = innerWidth / innerHeight;\n  camera.updateProjectionMatrix();\n  renderer.setSize(innerWidth, innerHeight);\n}",
    "lang": "javascript",
    "src": [
     "main.js",
     [
      [
       33,
       37
      ]
     ]
    ],
    "done": true
   }
  },
  "edges": [
   {
    "from": "shape",
    "to": "scene",
    "label": "Placed on",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "light",
    "to": "scene",
    "label": "Lights up",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "scene",
    "to": "render",
    "label": "What to draw",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "cam",
    "to": "render",
    "label": "From where",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "render",
    "to": "gpu",
    "label": "Drawn by",
    "line": "glow",
    "by": "agent"
   },
   {
    "from": "loop",
    "to": "render",
    "label": "Draw again",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "touch",
    "to": "cam",
    "label": "Drag moves",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "touch",
    "to": "loop",
    "label": "Seen in the next one",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "three",
    "to": "render",
    "label": "",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "g_form",
    "to": "g_mesh",
    "label": "Form",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "g_mat",
    "to": "g_mesh",
    "label": "Surface",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "g_mesh",
    "to": "g_floor",
    "label": "Casts a shadow on",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "t_ray",
    "to": "t_col",
    "label": "Hit the shape",
    "line": "solid",
    "by": "agent"
   }
  ],
  "credit": "Example code written for abstractCORE. Uses Three.js by mrdoob and contributors, MIT licence.",
  "time": {
   "on": true,
   "at": 0,
   "moments": [
    {
     "id": "once",
     "name": "Setting up"
    },
    {
     "id": "frame",
     "name": "Every frame"
    },
    {
     "id": "click",
     "name": "Someone clicks"
    }
   ]
  },
  "source": "three"
 },
 "files": {
  "README.md": "# A small 3D scene with Three.js\n\nA minimal example written for abstractCORE, for Three.js 0.188. It is not part of Three.js.\n\nServe the folder with any local web server and open it. Click the shape to change its colour.\n",
  "index.html": "<!doctype html>\n<html lang=\"en\">\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width\">\n<title>A small 3D scene<\/title>\n<style>body { margin: 0; overflow: hidden }<\/style>\n<script type=\"importmap\">\n  { \"imports\": {\n    \"three\": \"https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js\",\n    \"three/addons/\": \"https://cdn.jsdelivr.net/npm/three@0.188.0/examples/jsm/\"\n  } }\n<\/script>\n<script type=\"module\" src=\"main.js\"><\/script>\n<\/html>\n",
  "lights.js": "import * as THREE from \"three\";\n\n/* Soft light from the sky, and one strong light that casts the shadow. */\nexport function makeLights() {\n  const sky = new THREE.HemisphereLight(0xffffff, 0x20242e, 1.2);\n  const sun = new THREE.DirectionalLight(0xffffff, 2.5);\n  sun.position.set(4, 6, 3);\n  sun.castShadow = true;\n  return [sky, sun];\n}\n",
  "main.js": "import * as THREE from \"three\";\nimport { OrbitControls } from \"three/addons/controls/OrbitControls.js\";\nimport { makeScene, makeCamera } from \"./stage.js\";\nimport { makeShape, makeFloor } from \"./objects.js\";\nimport { makeLights } from \"./lights.js\";\nimport { shapeUnder, recolour } from \"./picking.js\";\n\nconst scene = makeScene();\nconst camera = makeCamera(innerWidth / innerHeight);\nconst shape = makeShape();\nscene.add(shape, makeFloor(), ...makeLights());\n\nconst renderer = makeRenderer();\nconst controls = new OrbitControls(camera, renderer.domElement);\ncontrols.target.copy(shape.position);\n\nfunction makeRenderer() {\n  const renderer = new THREE.WebGLRenderer({ antialias: true });\n  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));\n  renderer.setSize(innerWidth, innerHeight);\n  renderer.shadowMap.enabled = true;\n  document.body.append(renderer.domElement);\n  return renderer;\n}\n\n/* Runs before every new picture on screen. */\nfunction frame(time) {\n  shape.rotation.y = time / 2000;\n  controls.update();\n  renderer.render(scene, camera);\n}\n\nfunction fitWindow() {\n  camera.aspect = innerWidth / innerHeight;\n  camera.updateProjectionMatrix();\n  renderer.setSize(innerWidth, innerHeight);\n}\n\nfunction onClick(event) {\n  if (shapeUnder(event, camera, [shape])) recolour(shape);\n}\n\naddEventListener(\"resize\", fitWindow);\nrenderer.domElement.addEventListener(\"click\", onClick);\nrenderer.setAnimationLoop(frame);\n",
  "objects.js": "import * as THREE from \"three\";\n\n/* The points and triangles. Bigger numbers are smoother but cost more. */\nexport function makeGeometry() {\n  return new THREE.TorusKnotGeometry(0.7, 0.24, 160, 24);\n}\n\n/* How the surface meets light. */\nexport function makeMaterial() {\n  return new THREE.MeshStandardMaterial({ color: 0x43c6a6, roughness: 0.35, metalness: 0.1 });\n}\n\n/* Shape and surface together make something you can see. */\nexport function makeShape() {\n  const shape = new THREE.Mesh(makeGeometry(), makeMaterial());\n  shape.position.y = 1.2;\n  shape.castShadow = true;\n  return shape;\n}\n\nexport function makeFloor() {\n  const floor = new THREE.Mesh(new THREE.CircleGeometry(4, 64), new THREE.MeshStandardMaterial({ color: 0x323a4b }));\n  floor.rotation.x = -Math.PI / 2;\n  floor.receiveShadow = true;\n  return floor;\n}\n",
  "picking.js": "import * as THREE from \"three\";\n\nconst ray = new THREE.Raycaster();\nconst pointer = new THREE.Vector2();\n\n/* Turns a click into a line going into the scene, and returns the first thing it hits. */\nexport function shapeUnder(event, camera, shapes) {\n  pointer.set((event.clientX / innerWidth) * 2 - 1, -(event.clientY / innerHeight) * 2 + 1);\n  ray.setFromCamera(pointer, camera);\n  return ray.intersectObjects(shapes)[0]?.object ?? null;\n}\n\nexport function recolour(shape) {\n  shape.material.color.setHSL(Math.random(), 0.55, 0.55);\n}\n",
  "stage.js": "import * as THREE from \"three\";\n\nexport function makeScene() {\n  const scene = new THREE.Scene();\n  scene.background = new THREE.Color(0x151923);\n  return scene;\n}\n\n/* 45 degrees of view. Nothing nearer than 0.1 or further than 100 is drawn. */\nexport function makeCamera(aspect) {\n  const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 100);\n  camera.position.set(3, 2.5, 5);\n  return camera;\n}\n"
 }
},
{
 "id": "threadline",
 "group": "Software",
 "card": {
  "title": "Threadline, an online store",
  "about": "A clothing store as a programmer sees it, down to the code that takes the order.",
  "credit": "Example code written for abstractCORE. Rebuilt from the first abstractCORE demo."
 },
 "hello": "Threadline is the store from the first abstractCORE demo, rebuilt here as a small project whose code runs. Payments and email are stand-ins, so no money moves.\n\nTry this path:\n1. Double-click “Back end”\n2. Go into “Checkout”\n3. Double-click “Work out the total” to see where the missing tax rules matter\n\nRed marks are decisions nobody has made yet. For the same kind of store in everyday words, open “A clothing store, in plain words”.",
 "main": "backend/checkout.js",
 "doc": {
  "id": "threadline",
  "name": "Threadline store",
  "layers": [
   "Main parts",
   "Services",
   "Functions"
  ],
  "nodes": {
   "ui": {
    "id": "ui",
    "parent": null,
    "title": "What shoppers see",
    "tech": "Storefront UI",
    "note": "The page with the clothes, the search box and the cart.",
    "kind": "part",
    "by": "you",
    "x": 0,
    "y": 0
   },
   "auth": {
    "id": "auth",
    "parent": null,
    "title": "Who's asking",
    "tech": "Auth",
    "note": "Remembers who has signed in.",
    "kind": "part",
    "by": "you",
    "x": 370,
    "y": 280
   },
   "api": {
    "id": "api",
    "parent": null,
    "title": "Back end",
    "tech": "Backend API",
    "note": "Does the work: finds clothes, keeps the cart and takes the order.",
    "kind": "part",
    "by": "you",
    "x": 370,
    "y": 0
   },
   "db": {
    "id": "db",
    "parent": null,
    "title": "What it remembers",
    "tech": "Database",
    "note": "Clothes, carts, orders and sign-ins. Kept in memory here so it runs anywhere.",
    "kind": "part",
    "by": "you",
    "x": 740,
    "y": 0
   },
   "pay": {
    "id": "pay",
    "parent": null,
    "title": "Taking the money",
    "tech": "Payment gateway",
    "note": "A stand-in for now. It can pretend to accept or refuse a card.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 280,
    "code": "/* Stand-in for a payment company. The provider hasn't been chosen, so this only pretends. */\nexport async function charge({ amount, card, reference }) {\n  if (card === \"declined\") throw new Error(\"the card was declined\");\n  return { id: `pay_${reference}_${Date.now()}`, amount };\n}",
    "lang": "javascript",
    "src": [
     "services/payments.js",
     [
      [
       1,
       5
      ]
     ]
    ],
    "gap": {
     "question": "Which payment company will the store use?",
     "options": [
      "Stripe",
      "Paystack",
      "Flutterwave"
     ]
    }
   },
   "mail": {
    "id": "mail",
    "parent": null,
    "title": "Telling the customer",
    "tech": "Email service",
    "note": "Sends the confirmation. A stand-in that keeps messages instead of sending them.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 0,
    "code": "export async function send(to, subject, text) {\n  outbox.push({ to, subject, text });\n}",
    "lang": "javascript",
    "src": [
     "services/email.js",
     [
      [
       4,
       6
      ]
     ]
    ],
    "done": true
   },
   "tests": {
    "id": "tests",
    "parent": null,
    "title": "Does it work?",
    "tech": "Tests",
    "note": "Buys a shirt, refuses a card and tries to order too many.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 280,
    "code": "test(\"someone can buy a shirt\", async () => {\n  const token = await signIn(\"ada@example.com\");\n  await route(\"POST\", \"/api/cart\", { productId: \"ankara\", size: \"XL\" }, token);\n  const order = await route(\"POST\", \"/api/checkout\", { card: \"sample\" }, token);\n  assert.equal(order.total, 1850000);\n  assert.equal(products.get(\"ankara\").stock.XL, 0);\n  assert.equal(outbox.at(-1).to, \"ada@example.com\");\n  assert.deepEqual(await route(\"GET\", \"/api/cart\", {}, token), []);\n});",
    "lang": "javascript",
    "src": [
     "checkout.test.js",
     [
      [
       9,
       17
      ]
     ]
    ],
    "done": true
   },
   "u_list": {
    "id": "u_list",
    "parent": "ui",
    "title": "Show the clothes",
    "tech": "showProducts",
    "note": "Lists what matches the search. A size that's sold out can't be pressed.",
    "kind": "part",
    "by": "agent",
    "code": "async function showProducts() {\n  const list = await ask(\"GET\", `/api/products?search=${encodeURIComponent(find(\"search\").value)}`);\n  find(\"products\").replaceChildren(...list.map(product => {\n    const item = document.createElement(\"li\");\n    item.append(`${product.name}, ${money(product.price)} `);\n    for (const [size, left] of Object.entries(product.stock)) {\n      const button = document.createElement(\"button\");\n      button.textContent = size;\n      button.disabled = left === 0;\n      button.onclick = () => attempt(async () => showCart(await ask(\"POST\", \"/api/cart\", { productId: product.id, size })));\n      item.append(button);\n    }\n    return item;\n  }));\n}",
    "lang": "javascript",
    "src": [
     "ui/app.js",
     [
      [
       16,
       30
      ]
     ]
    ],
    "done": true
   },
   "u_cart": {
    "id": "u_cart",
    "parent": "ui",
    "title": "Show the cart",
    "tech": "showCart",
    "note": "What's been picked and what it costs.",
    "kind": "part",
    "by": "agent",
    "code": "function showCart(lines) {\n  find(\"cart\").replaceChildren(...lines.map(line => {\n    const item = document.createElement(\"li\");\n    item.textContent = `${line.quantity} × ${line.name} (${line.size}), ${money(line.price * line.quantity)}`;\n    return item;\n  }));\n}",
    "lang": "javascript",
    "src": [
     "ui/app.js",
     [
      [
       32,
       38
      ]
     ]
    ],
    "done": true
   },
   "u_in": {
    "id": "u_in",
    "parent": "ui",
    "title": "Sign in",
    "tech": "signIn",
    "note": "Asks for an email.",
    "kind": "part",
    "by": "agent",
    "code": "async function signIn(event) {\n  event.preventDefault();\n  ({ token } = await ask(\"POST\", \"/api/session\", { email: new FormData(event.target).get(\"email\") }));\n  find(\"message\").textContent = \"Signed in\";\n}",
    "lang": "javascript",
    "src": [
     "ui/app.js",
     [
      [
       40,
       44
      ]
     ]
    ],
    "done": true
   },
   "u_pay": {
    "id": "u_pay",
    "parent": "ui",
    "title": "Pay",
    "tech": "payNow",
    "note": "Places the order and shows its number.",
    "kind": "part",
    "by": "agent",
    "code": "async function payNow() {\n  const order = await ask(\"POST\", \"/api/checkout\", { card: \"sample\" });\n  showCart([]);\n  find(\"message\").textContent = `Order ${order.number} placed, ${money(order.total)}`;\n  await showProducts();\n}",
    "lang": "javascript",
    "src": [
     "ui/app.js",
     [
      [
       46,
       51
      ]
     ]
    ],
    "done": true
   },
   "u_ask": {
    "id": "u_ask",
    "parent": "ui",
    "title": "Talk to the back end",
    "tech": "ask",
    "note": "Every button goes through here, so errors are always shown in words.",
    "kind": "part",
    "by": "agent",
    "code": "async function ask(method, path, body) {\n  const response = await fetch(path, {\n    method,\n    headers: { \"content-type\": \"application/json\", authorization: token ?? \"\" },\n    body: body && JSON.stringify(body),\n  });\n  const answer = await response.json();\n  if (!response.ok) throw new Error(answer.error);\n  return answer;\n}\n\nasync function attempt(job) {\n  try { await job(); } catch (error) { find(\"message\").textContent = error.message; }\n}",
    "lang": "javascript",
    "src": [
     "ui/app.js",
     [
      [
       5,
       14
      ],
      [
       53,
       55
      ]
     ]
    ],
    "done": true
   },
   "a_start": {
    "id": "a_start",
    "parent": "auth",
    "title": "Start a visit",
    "tech": "startSession",
    "note": "Gives the shopper a pass that lasts a week. A real store must first prove they own the email.",
    "kind": "part",
    "by": "agent",
    "code": "/* Sample only: a real store must prove the person owns this email first. */\nexport function startSession(email) {\n  if (!/^\\S+@\\S+\\.\\S+$/.test(email ?? \"\")) throw Object.assign(new Error(\"That email doesn't look right\"), { status: 400 });\n  const token = randomUUID();\n  sessions.set(token, { id: email.toLowerCase(), email, expires: Date.now() + ONE_WEEK });\n  return { token };\n}",
    "lang": "javascript",
    "src": [
     "auth/sessions.js",
     [
      [
       6,
       12
      ]
     ]
    ],
    "done": true
   },
   "a_check": {
    "id": "a_check",
    "parent": "auth",
    "title": "Check the pass",
    "tech": "verifySession",
    "note": "Turns away anyone without a pass, or with an old one.",
    "kind": "part",
    "by": "agent",
    "code": "export function verifySession(token) {\n  const session = sessions.get(token);\n  if (!session || session.expires < Date.now()) {\n    throw Object.assign(new Error(\"Please sign in\"), { status: 401 });\n  }\n  return session;\n}",
    "lang": "javascript",
    "src": [
     "auth/sessions.js",
     [
      [
       14,
       20
      ]
     ]
    ],
    "done": true
   },
   "a_guest": {
    "id": "a_guest",
    "parent": "auth",
    "title": "Buying without an account",
    "tech": "Guest checkout",
    "note": "Easier for shoppers, but harder to help them later.",
    "kind": "part",
    "by": "agent",
    "gap": {
     "question": "Can people buy without signing in?",
     "options": [
      "Yes, guest checkout is fine",
      "No, they must sign in first"
     ]
    }
   },
   "route": {
    "id": "route",
    "parent": "api",
    "title": "Send it to the right place",
    "tech": "Request router",
    "note": "Reads the address and hands the request to the part that knows what to do.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 118,
    "code": "/* Every request arrives here and is sent to the part that handles it. */\nexport async function route(method, path, body, token) {\n  if (method === \"GET\" && path === \"/api/products\") return listProducts(body);\n  if (method === \"POST\" && path === \"/api/session\") return startSession(body.email);\n\n  const customer = verifySession(token);\n  if (method === \"GET\" && path === \"/api/cart\") return viewCart(customer.id);\n  if (method === \"POST\" && path === \"/api/cart\") return addToCart(customer.id, body.productId, body.size);\n  if (method === \"DELETE\" && path === \"/api/cart\") return removeFromCart(customer.id, body.productId, body.size);\n  if (method === \"POST\" && path === \"/api/checkout\") return checkout(customer, body.card);\n  throw Object.assign(new Error(\"Nothing lives at this address\"), { status: 404 });\n}",
    "lang": "javascript",
    "src": [
     "server.js",
     [
      [
       10,
       21
      ]
     ]
    ],
    "done": true
   },
   "cat": {
    "id": "cat",
    "parent": "api",
    "title": "Clothes",
    "tech": "Catalog service",
    "note": "Finds clothes by kind or by name.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": -75,
    "code": "export function listProducts({ category, search } = {}) {\n  const words = (search ?? \"\").toLowerCase();\n  return [...products.values()].filter(product =>\n    (!category || product.category === category) &&\n    product.name.toLowerCase().includes(words));\n}\n\nexport function getProduct(id) {\n  const product = products.get(id);\n  if (!product) throw Object.assign(new Error(\"We don't sell that\"), { status: 404 });\n  return product;\n}",
    "lang": "javascript",
    "src": [
     "backend/catalog.js",
     [
      [
       3,
       8
      ],
      [
       10,
       14
      ]
     ]
    ],
    "done": true
   },
   "cart": {
    "id": "cart",
    "parent": "api",
    "title": "Cart",
    "tech": "Cart service",
    "note": "Keeps what each shopper has picked.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 290,
    "done": true
   },
   "chk": {
    "id": "chk",
    "parent": "api",
    "title": "Checkout",
    "tech": "Checkout service",
    "note": "Turns a cart into a paid order.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 118,
    "code": "/* The whole journey, in order. */\nexport async function checkout(customer, card) {\n  const lines = viewCart(customer.id);\n  validateCart(lines);\n  const total = calculateTotal(lines);\n  takeStock(lines);\n  const payment = await chargePayment(customer, total, card).catch(error => handlePaymentFailure(lines, error));\n  const order = createOrder(customer, lines, total, payment);\n  await sendConfirmation(customer, order);\n  return order;\n}",
    "lang": "javascript",
    "src": [
     "backend/checkout.js",
     [
      [
       7,
       17
      ]
     ]
    ],
    "done": true
   },
   "k_add": {
    "id": "k_add",
    "parent": "cart",
    "title": "Put in",
    "tech": "addToCart",
    "note": "Adds one, or one more if it's already there.",
    "kind": "part",
    "by": "agent",
    "code": "export function addToCart(customerId, productId, size) {\n  const product = getProduct(productId);\n  if (!(size in product.stock)) throw Object.assign(new Error(\"Pick a size\"), { status: 400 });\n  const cart = carts.get(customerId) ?? [];\n  const line = cart.find(l => l.productId === productId && l.size === size);\n  if (line) line.quantity += 1;\n  else cart.push({ productId, size, quantity: 1 });\n  carts.set(customerId, cart);\n  return viewCart(customerId);\n}",
    "lang": "javascript",
    "src": [
     "backend/cart.js",
     [
      [
       4,
       13
      ]
     ]
    ],
    "done": true
   },
   "k_rem": {
    "id": "k_rem",
    "parent": "cart",
    "title": "Take out",
    "tech": "removeFromCart",
    "note": "Removes that item in that size.",
    "kind": "part",
    "by": "agent",
    "code": "export function removeFromCart(customerId, productId, size) {\n  const cart = carts.get(customerId) ?? [];\n  carts.set(customerId, cart.filter(l => l.productId !== productId || l.size !== size));\n  return viewCart(customerId);\n}",
    "lang": "javascript",
    "src": [
     "backend/cart.js",
     [
      [
       15,
       19
      ]
     ]
    ],
    "done": true
   },
   "k_view": {
    "id": "k_view",
    "parent": "cart",
    "title": "Look inside",
    "tech": "viewCart",
    "note": "Adds today's name and price to each line, so an old price can't slip through.",
    "kind": "part",
    "by": "agent",
    "code": "export function viewCart(customerId) {\n  return (carts.get(customerId) ?? []).map(line => {\n    const { name, price } = getProduct(line.productId);\n    return { ...line, name, price };\n  });\n}",
    "lang": "javascript",
    "src": [
     "backend/cart.js",
     [
      [
       21,
       26
      ]
     ]
    ],
    "done": true
   },
   "c_val": {
    "id": "c_val",
    "parent": "chk",
    "title": "Is it all there?",
    "tech": "validateCart",
    "note": "Stops if the cart is empty or a size has run out.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "code": "export function validateCart(lines) {\n  if (lines.length === 0) throw Object.assign(new Error(\"Your cart is empty\"), { status: 400 });\n  for (const line of lines) {\n    const left = products.get(line.productId).stock[line.size];\n    if (left < line.quantity) {\n      throw Object.assign(new Error(`Only ${left} left of ${line.name} in ${line.size}`), { status: 409 });\n    }\n  }\n}",
    "lang": "javascript",
    "src": [
     "backend/checkout.js",
     [
      [
       19,
       27
      ]
     ]
    ],
    "done": true
   },
   "c_tot": {
    "id": "c_tot",
    "parent": "chk",
    "title": "Work out the total",
    "tech": "calculateTotal",
    "note": "Adds up the prices in whole numbers, so nothing is lost to rounding.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "code": "/* Prices are whole numbers in the smallest unit, so nothing is lost to rounding. */\nexport function calculateTotal(lines) {\n  // NEEDS A DECISION: tax rules. Until they are set, no tax is added.\n  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);\n}",
    "lang": "javascript",
    "src": [
     "backend/checkout.js",
     [
      [
       29,
       33
      ]
     ]
    ],
    "gap": {
     "question": "How should tax be worked out?",
     "options": [
      "Prices already include it",
      "Add it at checkout",
      "Not sure yet"
     ]
    }
   },
   "c_stock": {
    "id": "c_stock",
    "parent": "chk",
    "title": "Hold the clothes",
    "tech": "takeStock",
    "note": "Takes them off the shelf before charging, so nobody else buys them meanwhile.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "code": "export function takeStock(lines) {\n  for (const line of lines) products.get(line.productId).stock[line.size] -= line.quantity;\n}",
    "lang": "javascript",
    "src": [
     "database/orders.js",
     [
      [
       3,
       5
      ]
     ]
    ],
    "done": true
   },
   "c_pay": {
    "id": "c_pay",
    "parent": "chk",
    "title": "Take the payment",
    "tech": "chargePayment",
    "note": "Asks the payment company for the money.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 0,
    "code": "export async function chargePayment(customer, total, card) {\n  return charge({ amount: total, card, reference: customer.id });\n}",
    "lang": "javascript",
    "src": [
     "backend/checkout.js",
     [
      [
       35,
       37
      ]
     ]
    ],
    "done": true
   },
   "c_fail": {
    "id": "c_fail",
    "parent": "chk",
    "title": "If it's refused",
    "tech": "handlePaymentFailure",
    "note": "Puts the clothes back, keeps the cart and says why.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 258,
    "code": "/* Nothing was paid, so the clothes go back on the shelf and the cart stays as it was. */\nexport function handlePaymentFailure(lines, error) {\n  returnStock(lines);\n  throw Object.assign(new Error(`Payment didn't go through: ${error.message}`), { status: 402 });\n}",
    "lang": "javascript",
    "src": [
     "backend/checkout.js",
     [
      [
       39,
       43
      ]
     ]
    ],
    "done": true
   },
   "c_ord": {
    "id": "c_ord",
    "parent": "chk",
    "title": "Write down the order",
    "tech": "createOrder",
    "note": "Saves it with a number and empties the cart.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 258,
    "code": "export function createOrder(customer, lines, total, payment) {\n  const order = saveOrder({ customer: customer.id, lines, total, payment: payment.id });\n  carts.delete(customer.id);\n  return order;\n}",
    "lang": "javascript",
    "src": [
     "backend/checkout.js",
     [
      [
       45,
       49
      ]
     ]
    ],
    "done": true
   },
   "c_send": {
    "id": "c_send",
    "parent": "chk",
    "title": "Say thank you",
    "tech": "sendConfirmation",
    "note": "Sends the email. If that fails, the order still stands.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 258,
    "code": "/* The order is already paid, so a mail problem must not undo it. */\nexport async function sendConfirmation(customer, order) {\n  try {\n    await send(customer.email, `Order ${order.number}`, `Thank you. We are packing ${order.lines.length} item(s).`);\n  } catch (error) {\n    console.error(\"Confirmation not sent\", order.number, error.message);\n  }\n}",
    "lang": "javascript",
    "src": [
     "backend/checkout.js",
     [
      [
       51,
       58
      ]
     ]
    ],
    "done": true
   },
   "d_tab": {
    "id": "d_tab",
    "parent": "db",
    "title": "The shelves",
    "tech": "tables",
    "note": "Clothes with sizes and stock, plus carts, orders and sign-ins.",
    "kind": "part",
    "by": "agent",
    "code": "export const products = new Map([\n  [\"tee\", { id: \"tee\", name: \"Everyday tee\", category: \"tops\", price: 850000, stock: { S: 4, M: 6, L: 2 } }],\n  [\"ankara\", { id: \"ankara\", name: \"Ankara shirt\", category: \"tops\", price: 1850000, stock: { M: 3, L: 3, XL: 1 } }],\n  [\"trousers\", { id: \"trousers\", name: \"Linen trousers\", category: \"bottoms\", price: 1600000, stock: { S: 2, M: 2, L: 0 } }],\n]);\nexport const carts = new Map();\nexport const orders = new Map();\nexport const sessions = new Map();",
    "lang": "javascript",
    "src": [
     "database/tables.js",
     [
      [
       2,
       9
      ]
     ]
    ],
    "done": true
   },
   "d_stock": {
    "id": "d_stock",
    "parent": "db",
    "title": "Stock in and out",
    "tech": "takeStock / returnStock",
    "note": "Counts sizes down when sold and back up if the payment fails.",
    "kind": "part",
    "by": "agent",
    "code": "export function takeStock(lines) {\n  for (const line of lines) products.get(line.productId).stock[line.size] -= line.quantity;\n}\n\nexport function returnStock(lines) {\n  for (const line of lines) products.get(line.productId).stock[line.size] += line.quantity;\n}",
    "lang": "javascript",
    "src": [
     "database/orders.js",
     [
      [
       3,
       5
      ],
      [
       7,
       9
      ]
     ]
    ],
    "done": true
   },
   "d_save": {
    "id": "d_save",
    "parent": "db",
    "title": "Keep the order",
    "tech": "saveOrder",
    "note": "Gives each order the next number.",
    "kind": "part",
    "by": "agent",
    "code": "export function saveOrder(details) {\n  const order = { number: 1001 + orders.size, placed: new Date().toISOString(), ...details };\n  orders.set(order.number, order);\n  return order;\n}",
    "lang": "javascript",
    "src": [
     "database/orders.js",
     [
      [
       11,
       15
      ]
     ]
    ],
    "done": true
   }
  },
  "edges": [
   {
    "from": "ui",
    "to": "api",
    "label": "Requests",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "api",
    "to": "auth",
    "label": "Checks",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "api",
    "to": "db",
    "label": "Reads and saves",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "api",
    "to": "pay",
    "label": "Charges",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "api",
    "to": "mail",
    "label": "Confirms",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "tests",
    "to": "api",
    "label": "Tries out",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "u_list",
    "to": "u_cart",
    "label": "Adds to",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "u_in",
    "to": "u_pay",
    "label": "Needed for",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "u_cart",
    "to": "u_pay",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "u_list",
    "to": "u_ask",
    "label": "",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "u_pay",
    "to": "u_ask",
    "label": "",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "u_ask",
    "to": "route",
    "label": "Requests",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "a_start",
    "to": "a_check",
    "label": "A pass",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "a_guest",
    "to": "a_check",
    "label": "Would change",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "route",
    "to": "cat",
    "label": "Browsing",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "route",
    "to": "cart",
    "label": "Picking",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "route",
    "to": "chk",
    "label": "Buying",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "cart",
    "to": "chk",
    "label": "What they picked",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "cat",
    "to": "cart",
    "label": "Name and price",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "route",
    "to": "a_check",
    "label": "Who is this?",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "k_add",
    "to": "k_view",
    "label": "Then shows",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "k_rem",
    "to": "k_view",
    "label": "Then shows",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "c_val",
    "to": "c_tot",
    "label": "All there",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "c_tot",
    "to": "c_stock",
    "label": "Total",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "c_stock",
    "to": "c_pay",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "c_pay",
    "to": "c_ord",
    "label": "Paid",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "c_pay",
    "to": "c_fail",
    "label": "Refused",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "c_ord",
    "to": "c_send",
    "label": "Order number",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "c_pay",
    "to": "pay",
    "label": "Charges",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "c_send",
    "to": "mail",
    "label": "Sends",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "d_stock",
    "to": "d_tab",
    "label": "Changes",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "d_save",
    "to": "d_tab",
    "label": "Adds to",
    "line": "solid",
    "by": "agent"
   }
  ],
  "credit": "Example code written for abstractCORE. Rebuilt from the first abstractCORE demo.",
  "source": "threadline"
 },
 "files": {
  "README.md": "# Threadline store\n\nA tiny clothing store, small enough to read in one sitting.\n\n- `node server.js` starts it at http://localhost:3000\n- `node --test` runs the checks\n\nPayments and email are stand-ins. No money moves and no mail is sent.\nTax is left out on purpose: nobody has decided the rules yet.\n",
  "checkout.test.js": "import test from \"node:test\";\nimport assert from \"node:assert/strict\";\nimport { route } from \"./server.js\";\nimport { products, orders } from \"./database/tables.js\";\nimport { outbox } from \"./services/email.js\";\n\nconst signIn = async email => (await route(\"POST\", \"/api/session\", { email })).token;\n\ntest(\"someone can buy a shirt\", async () => {\n  const token = await signIn(\"ada@example.com\");\n  await route(\"POST\", \"/api/cart\", { productId: \"ankara\", size: \"XL\" }, token);\n  const order = await route(\"POST\", \"/api/checkout\", { card: \"sample\" }, token);\n  assert.equal(order.total, 1850000);\n  assert.equal(products.get(\"ankara\").stock.XL, 0);\n  assert.equal(outbox.at(-1).to, \"ada@example.com\");\n  assert.deepEqual(await route(\"GET\", \"/api/cart\", {}, token), []);\n});\n\ntest(\"a declined card puts the clothes back and keeps the cart\", async () => {\n  const token = await signIn(\"bisi@example.com\");\n  await route(\"POST\", \"/api/cart\", { productId: \"tee\", size: \"L\" }, token);\n  const before = orders.size;\n  await assert.rejects(route(\"POST\", \"/api/checkout\", { card: \"declined\" }, token), { status: 402 });\n  assert.equal(products.get(\"tee\").stock.L, 2);\n  assert.equal(orders.size, before);\n  assert.equal((await route(\"GET\", \"/api/cart\", {}, token)).length, 1);\n});\n\ntest(\"nobody can order more than there is, or without signing in\", async () => {\n  const token = await signIn(\"chidi@example.com\");\n  await route(\"POST\", \"/api/cart\", { productId: \"trousers\", size: \"L\" }, token);\n  await assert.rejects(route(\"POST\", \"/api/checkout\", { card: \"sample\" }, token), { status: 409 });\n  await assert.rejects(route(\"GET\", \"/api/cart\", {}), { status: 401 });\n});\n",
  "package.json": "{\n  \"name\": \"threadline-store\",\n  \"private\": true,\n  \"type\": \"module\",\n  \"scripts\": { \"start\": \"node server.js\", \"test\": \"node --test\" }\n}\n",
  "server.js": "import http from \"node:http\";\nimport { readFile } from \"node:fs/promises\";\nimport { startSession, verifySession } from \"./auth/sessions.js\";\nimport { listProducts } from \"./backend/catalog.js\";\nimport { addToCart, removeFromCart, viewCart } from \"./backend/cart.js\";\nimport { checkout } from \"./backend/checkout.js\";\n\nconst PAGES = { \"/\": [\"ui/index.html\", \"text/html\"], \"/app.js\": [\"ui/app.js\", \"text/javascript\"] };\n\n/* Every request arrives here and is sent to the part that handles it. */\nexport async function route(method, path, body, token) {\n  if (method === \"GET\" && path === \"/api/products\") return listProducts(body);\n  if (method === \"POST\" && path === \"/api/session\") return startSession(body.email);\n\n  const customer = verifySession(token);\n  if (method === \"GET\" && path === \"/api/cart\") return viewCart(customer.id);\n  if (method === \"POST\" && path === \"/api/cart\") return addToCart(customer.id, body.productId, body.size);\n  if (method === \"DELETE\" && path === \"/api/cart\") return removeFromCart(customer.id, body.productId, body.size);\n  if (method === \"POST\" && path === \"/api/checkout\") return checkout(customer, body.card);\n  throw Object.assign(new Error(\"Nothing lives at this address\"), { status: 404 });\n}\n\nasync function readBody(request) {\n  let text = \"\";\n  for await (const chunk of request) text += chunk;\n  return text ? JSON.parse(text) : {};\n}\n\nexport const server = http.createServer(async (request, response) => {\n  const url = new URL(request.url, \"http://localhost\");\n  try {\n    const page = PAGES[url.pathname];\n    if (page) {\n      response.setHeader(\"content-type\", page[1]);\n      return response.end(await readFile(new URL(page[0], import.meta.url)));\n    }\n    const body = request.method === \"GET\" ? Object.fromEntries(url.searchParams) : await readBody(request);\n    const answer = await route(request.method, url.pathname, body, request.headers.authorization);\n    response.setHeader(\"content-type\", \"application/json\");\n    response.end(JSON.stringify(answer));\n  } catch (error) {\n    response.statusCode = error.status ?? 500;\n    response.end(JSON.stringify({ error: error.status ? error.message : \"Something went wrong\" }));\n  }\n});\n\nif (process.argv[1] === new URL(import.meta.url).pathname) server.listen(3000);\n",
  "auth/sessions.js": "import { randomUUID } from \"node:crypto\";\nimport { sessions } from \"../database/tables.js\";\n\nconst ONE_WEEK = 7 * 24 * 60 * 60 * 1000;\n\n/* Sample only: a real store must prove the person owns this email first. */\nexport function startSession(email) {\n  if (!/^\\S+@\\S+\\.\\S+$/.test(email ?? \"\")) throw Object.assign(new Error(\"That email doesn't look right\"), { status: 400 });\n  const token = randomUUID();\n  sessions.set(token, { id: email.toLowerCase(), email, expires: Date.now() + ONE_WEEK });\n  return { token };\n}\n\nexport function verifySession(token) {\n  const session = sessions.get(token);\n  if (!session || session.expires < Date.now()) {\n    throw Object.assign(new Error(\"Please sign in\"), { status: 401 });\n  }\n  return session;\n}\n",
  "backend/cart.js": "import { carts } from \"../database/tables.js\";\nimport { getProduct } from \"./catalog.js\";\n\nexport function addToCart(customerId, productId, size) {\n  const product = getProduct(productId);\n  if (!(size in product.stock)) throw Object.assign(new Error(\"Pick a size\"), { status: 400 });\n  const cart = carts.get(customerId) ?? [];\n  const line = cart.find(l => l.productId === productId && l.size === size);\n  if (line) line.quantity += 1;\n  else cart.push({ productId, size, quantity: 1 });\n  carts.set(customerId, cart);\n  return viewCart(customerId);\n}\n\nexport function removeFromCart(customerId, productId, size) {\n  const cart = carts.get(customerId) ?? [];\n  carts.set(customerId, cart.filter(l => l.productId !== productId || l.size !== size));\n  return viewCart(customerId);\n}\n\nexport function viewCart(customerId) {\n  return (carts.get(customerId) ?? []).map(line => {\n    const { name, price } = getProduct(line.productId);\n    return { ...line, name, price };\n  });\n}\n",
  "backend/catalog.js": "import { products } from \"../database/tables.js\";\n\nexport function listProducts({ category, search } = {}) {\n  const words = (search ?? \"\").toLowerCase();\n  return [...products.values()].filter(product =>\n    (!category || product.category === category) &&\n    product.name.toLowerCase().includes(words));\n}\n\nexport function getProduct(id) {\n  const product = products.get(id);\n  if (!product) throw Object.assign(new Error(\"We don't sell that\"), { status: 404 });\n  return product;\n}\n",
  "backend/checkout.js": "import { takeStock, returnStock, saveOrder } from \"../database/orders.js\";\nimport { carts, products } from \"../database/tables.js\";\nimport { charge } from \"../services/payments.js\";\nimport { send } from \"../services/email.js\";\nimport { viewCart } from \"./cart.js\";\n\n/* The whole journey, in order. */\nexport async function checkout(customer, card) {\n  const lines = viewCart(customer.id);\n  validateCart(lines);\n  const total = calculateTotal(lines);\n  takeStock(lines);\n  const payment = await chargePayment(customer, total, card).catch(error => handlePaymentFailure(lines, error));\n  const order = createOrder(customer, lines, total, payment);\n  await sendConfirmation(customer, order);\n  return order;\n}\n\nexport function validateCart(lines) {\n  if (lines.length === 0) throw Object.assign(new Error(\"Your cart is empty\"), { status: 400 });\n  for (const line of lines) {\n    const left = products.get(line.productId).stock[line.size];\n    if (left < line.quantity) {\n      throw Object.assign(new Error(`Only ${left} left of ${line.name} in ${line.size}`), { status: 409 });\n    }\n  }\n}\n\n/* Prices are whole numbers in the smallest unit, so nothing is lost to rounding. */\nexport function calculateTotal(lines) {\n  // NEEDS A DECISION: tax rules. Until they are set, no tax is added.\n  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);\n}\n\nexport async function chargePayment(customer, total, card) {\n  return charge({ amount: total, card, reference: customer.id });\n}\n\n/* Nothing was paid, so the clothes go back on the shelf and the cart stays as it was. */\nexport function handlePaymentFailure(lines, error) {\n  returnStock(lines);\n  throw Object.assign(new Error(`Payment didn't go through: ${error.message}`), { status: 402 });\n}\n\nexport function createOrder(customer, lines, total, payment) {\n  const order = saveOrder({ customer: customer.id, lines, total, payment: payment.id });\n  carts.delete(customer.id);\n  return order;\n}\n\n/* The order is already paid, so a mail problem must not undo it. */\nexport async function sendConfirmation(customer, order) {\n  try {\n    await send(customer.email, `Order ${order.number}`, `Thank you. We are packing ${order.lines.length} item(s).`);\n  } catch (error) {\n    console.error(\"Confirmation not sent\", order.number, error.message);\n  }\n}\n",
  "database/orders.js": "import { orders, products } from \"./tables.js\";\n\nexport function takeStock(lines) {\n  for (const line of lines) products.get(line.productId).stock[line.size] -= line.quantity;\n}\n\nexport function returnStock(lines) {\n  for (const line of lines) products.get(line.productId).stock[line.size] += line.quantity;\n}\n\nexport function saveOrder(details) {\n  const order = { number: 1001 + orders.size, placed: new Date().toISOString(), ...details };\n  orders.set(order.number, order);\n  return order;\n}\n",
  "database/tables.js": "/* Kept in memory so the example runs anywhere. A real store would use a database. */\nexport const products = new Map([\n  [\"tee\", { id: \"tee\", name: \"Everyday tee\", category: \"tops\", price: 850000, stock: { S: 4, M: 6, L: 2 } }],\n  [\"ankara\", { id: \"ankara\", name: \"Ankara shirt\", category: \"tops\", price: 1850000, stock: { M: 3, L: 3, XL: 1 } }],\n  [\"trousers\", { id: \"trousers\", name: \"Linen trousers\", category: \"bottoms\", price: 1600000, stock: { S: 2, M: 2, L: 0 } }],\n]);\nexport const carts = new Map();\nexport const orders = new Map();\nexport const sessions = new Map();\n",
  "services/email.js": "/* Stand-in for an email service. It keeps messages instead of sending them. */\nexport const outbox = [];\n\nexport async function send(to, subject, text) {\n  outbox.push({ to, subject, text });\n}\n",
  "services/payments.js": "/* Stand-in for a payment company. The provider hasn't been chosen, so this only pretends. */\nexport async function charge({ amount, card, reference }) {\n  if (card === \"declined\") throw new Error(\"the card was declined\");\n  return { id: `pay_${reference}_${Date.now()}`, amount };\n}\n",
  "ui/app.js": "let token = null;\nconst find = id => document.getElementById(id);\nconst money = amount => new Intl.NumberFormat(\"en-NG\", { style: \"currency\", currency: \"NGN\" }).format(amount / 100);\n\nasync function ask(method, path, body) {\n  const response = await fetch(path, {\n    method,\n    headers: { \"content-type\": \"application/json\", authorization: token ?? \"\" },\n    body: body && JSON.stringify(body),\n  });\n  const answer = await response.json();\n  if (!response.ok) throw new Error(answer.error);\n  return answer;\n}\n\nasync function showProducts() {\n  const list = await ask(\"GET\", `/api/products?search=${encodeURIComponent(find(\"search\").value)}`);\n  find(\"products\").replaceChildren(...list.map(product => {\n    const item = document.createElement(\"li\");\n    item.append(`${product.name}, ${money(product.price)} `);\n    for (const [size, left] of Object.entries(product.stock)) {\n      const button = document.createElement(\"button\");\n      button.textContent = size;\n      button.disabled = left === 0;\n      button.onclick = () => attempt(async () => showCart(await ask(\"POST\", \"/api/cart\", { productId: product.id, size })));\n      item.append(button);\n    }\n    return item;\n  }));\n}\n\nfunction showCart(lines) {\n  find(\"cart\").replaceChildren(...lines.map(line => {\n    const item = document.createElement(\"li\");\n    item.textContent = `${line.quantity} × ${line.name} (${line.size}), ${money(line.price * line.quantity)}`;\n    return item;\n  }));\n}\n\nasync function signIn(event) {\n  event.preventDefault();\n  ({ token } = await ask(\"POST\", \"/api/session\", { email: new FormData(event.target).get(\"email\") }));\n  find(\"message\").textContent = \"Signed in\";\n}\n\nasync function payNow() {\n  const order = await ask(\"POST\", \"/api/checkout\", { card: \"sample\" });\n  showCart([]);\n  find(\"message\").textContent = `Order ${order.number} placed, ${money(order.total)}`;\n  await showProducts();\n}\n\nasync function attempt(job) {\n  try { await job(); } catch (error) { find(\"message\").textContent = error.message; }\n}\n\nfind(\"signin\").onsubmit = event => attempt(() => signIn(event));\nfind(\"search\").oninput = () => attempt(showProducts);\nfind(\"pay\").onclick = () => attempt(payNow);\nattempt(showProducts);\n",
  "ui/index.html": "<!doctype html>\n<html lang=\"en\">\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width\">\n<title>Threadline<\/title>\n<h1>Threadline<\/h1>\n<form id=\"signin\"><input name=\"email\" type=\"email\" placeholder=\"Your email\" required> <button>Sign in<\/button><\/form>\n<input id=\"search\" placeholder=\"Search clothes\">\n<ul id=\"products\"><\/ul>\n<h2>Cart<\/h2>\n<ul id=\"cart\"><\/ul>\n<button id=\"pay\">Pay now<\/button>\n<p id=\"message\" role=\"status\"><\/p>\n<script type=\"module\" src=\"app.js\"><\/script>\n<\/html>\n"
 }
});
