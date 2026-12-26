"""Builds app/samples-code.js from the small projects in examples/projects. Usage: python3 scripts/build_code_samples.py"""
import os
from samplekit import Sample, write
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "examples", "projects")
OURS = "Example code written for abstractCORE."

# ---------------------------------------------------------------- Stripe
p = Sample("stripe", "APIs and libraries", "Taking a payment with Stripe", "What really happens between “Pay” and “Thank you”, and where money can go missing.", OURS + " Not made by Stripe.",
  "Taking a payment with Stripe", ["The payment", "Inside each part", "Steps"],
  "This sample shows how an online payment works with Stripe’s API. The code is a small example we wrote, not Stripe’s own.\n\nTry this path:\n1. Slide the timeline to follow one payment from cart to refund\n2. Double-click “Hear back from Stripe”\n3. Double-click “Is it really Stripe?” to land on the code\n\nThe part with a red mark is still open. Only the shop’s owner can answer it.",
  root=f"{P}/stripe-payments", main="checkout.js", moments=[("cart", "In the cart"), ("pay", "Paying"), ("paid", "Paid"), ("back", "Refunded")])
n, e = p.n, p.e
n("buyer", None, "The shopper", "Browser", "Presses Pay, and later sees a thank-you page.", by="you", at=(0, 0), states=("Choosing", "Typing their card, on Stripe's page", "Sees the thank-you page", "Sees the money come back"))
n("start", None, "Start the payment", "Checkout Session", "Your server tells Stripe what's being bought and gets a payment page back.", at=(1, 0), states=("Waiting", "Made one payment page for this order", "Finished", "Finished"))
n("page", None, "Stripe's payment page", "Stripe Checkout", "Stripe collects the card, so card numbers never touch your server.", kind="outside", at=(2, 0), states=("Not opened", "Open", "Closed", "Closed"))
n("hook", None, "Hear back from Stripe", "Webhook", "Stripe sends your server a message when the money arrives. Trust this, not the thank-you page.", at=(2, 1.3), states=("Listening", "Listening", "Got “checkout.session.completed”", "Listening"))
n("order", None, "Send the order", "Fulfilment", "Packs the order once, even if the message arrives twice.", (["orders.js", "fulfil"]), at=(1, 1.3), states=("Nothing to do", "Not yet", "Packing", "Already sent"))
n("refund", None, "Give the money back", "Refund", "Returns all of it, or part of it.", (["refund.js", "refund"]), at=(0, 1.3), states=("", "", "Possible", "Done"))
n("key", None, "The secret key", "STRIPE_SECRET_KEY", "Anyone who has it can act as your shop. It stays on the server, never in the page.", (["stripe.js", "The secret key ... new Stripe"]), at=(0, 2.4))
n("err", None, "If something fails", "Stripe errors", "Tells apart a refused card, a busy service and a mistake of ours.", (["errors.js", "explain"]), at=(1, 2.4))
n("late", None, "Sold out while they paid", "", "Two people can pay for the last one at the same moment.", gap=("If the last one sells while someone is paying, what should they get?", "Their money back", "A wait for new stock", "Hold it for them when they start paying"), at=(2, 2.75))
e(("buyer", "start", "Presses Pay"), ("start", "page", "Opens"), ("page", "hook", "Money arrived", "glow"), ("hook", "order", "Go ahead"), ("order", "refund", "If they return it", "broken"), ("key", "start", "Signs in with", "thin"), ("start", "err", "If refused", "broken"), ("late", "order", "Not decided", "broken"))
n("s_price", "start", "Look up the price", "toLineItem", "The price comes from your own list. If the page sent it, anyone could change it.", ["checkout.js", "toLineItem"])
n("s_make", "start", "Ask for a payment page", "checkout.sessions.create", "Sends the items, your order number and where to return to.", ["checkout.js", "startCheckout"])
n("s_once", "start", "Don't charge twice", "idempotencyKey", "If the same request is sent again, Stripe gives the same page back instead of making a second one.", ["checkout.js", "idempotencyKey"])
n("s_go", "start", "Send them there", "session.url", "Gives back the address of the payment page.", ["checkout.js", "return session.url"])
e(("s_price", "s_make", "Items and prices"), ("s_once", "s_make", "Travels with", "thin"), ("s_make", "s_go", "A page"))
n("h_real", "hook", "Is it really Stripe?", "constructEvent", "Checks the signature. It needs the message exactly as it arrived, before anything reads it.", ["webhook.js", "readEvent"])
n("h_seen", "hook", "Have we seen this one?", "event.id", "Stripe may send a message more than once, so each number is remembered.", ["webhook.js", "const seen = new Set", "if (seen.has(event.id)) ... seen.add"])
n("h_kind", "hook", "What happened?", "event.type", "Acts on the messages that matter and ignores the rest. Some ways to pay take days to arrive.", ["webhook.js", "switch (event.type) ... return \"not needed\""])
n("h_reply", "hook", "Answer quickly", "2xx", "Say “got it” first and do slow work after. If you don't answer, Stripe keeps trying for up to three days.", kind="note")
e(("h_real", "h_seen", "Genuine"), ("h_seen", "h_kind", "New"), ("h_kind", "order", "Paid"), ("h_reply", "h_kind", "", "thin"))
stripe = p

# ---------------------------------------------------------------- Weather
p = Sample("weather", "APIs and libraries", "A weather API, start to finish", "The simplest useful API call. Type a place, get one sentence back.", OURS + " Uses the public Open-Meteo service.",
  "A weather API, start to finish", ["The trip", "Steps"],
  "A good first API to look at: it’s small and has no secret key. The code is a short example we wrote, and you can read all of it.\n\nTry this:\n1. Slide the timeline to follow one question there and back\n2. Double-click “Ask the service”, which every API call shares\n3. Double-click “Put the question in the address” to see its code",
  root=f"{P}/weather-in-a-sentence", main="main.js", moments=[("ask", "You ask"), ("find", "Finding the place"), ("get", "Getting the weather"), ("say", "Answered")])
n, e = p.n, p.e
n("you", None, "You type a place", "“Lagos”", "All the program gets is a name.", by="you", at=(0, 0), states=("Types “Lagos”", "Waits", "Waits", "Reads one sentence"))
n("main", None, "The plan", "weatherFor", "Three steps, one after another. Each needs the answer from the one before.", ["main.js", "weatherFor"], at=(1, 0))
n("place", None, "Find it on the map", "Geocoding", "Turns the name into a position, because weather is stored by position.", ["places.js", "findPlace"], states=("Waiting", "Has “Lagos”, wants its position", "Done: about 6.5 north, 3.4 east", "Done"), at=(2, 0))
n("cast", None, "Get the weather there", "Forecast", "Asks for three things: temperature, sky and wind.", ["forecast.js", "getWeather"], states=("Waiting", "Waiting for a position", "Asking", "Done"), at=(3, 0))
n("words", None, "Say it in words", "describe", "Turns numbers into a sentence a person would say.", states=("", "", "", "Writes the sentence"), at=(3, 1.4))
n("ask", None, "Ask the service", "fetch", "Every question goes through here, so mistakes are handled in one place.", at=(2, 1.4))
n("om", None, "Open-Meteo", "Public API", "A weather service with no key needed for non-commercial use.", kind="outside", at=(2, 2.6))
n("same", None, "Which Lagos?", "", "Portugal has a Lagos too. This takes the first match.", gap=("When several places share a name, what should happen?", "Take the best match and say which country", "Show a list to pick from", "Prefer places near the person"), at=(1, 1.4))
e(("you", "main", "A name"), ("main", "place", "First"), ("place", "cast", "Position"), ("cast", "words", "Numbers"), ("place", "ask", "Asks through"), ("cast", "ask", "Asks through"), ("ask", "om", "Over the internet", "glow"), ("same", "place", "Not decided", "broken"))
n("a_url", "ask", "Put the question in the address", "searchParams", "Adds each detail to the end of the address, safely, even with spaces or accents.", ["ask.js", "const url = new URL ... url.searchParams.set"])
n("a_send", "ask", "Send it, but don't wait forever", "AbortSignal.timeout", "Gives up after ten seconds.", ["ask.js", "const response = await fetch"])
n("a_read", "ask", "Read the reply", "response.json", "The reply is text shaped like data. This turns it into something the program can use.", ["ask.js", "const answer = await"])
n("a_ok", "ask", "Did it say yes?", "response.ok", "A refusal still counts as a reply, so it has to be checked.", ["ask.js", "if (!response.ok)"])
e(("a_url", "a_send", "Full address"), ("a_send", "a_read", "Reply"), ("a_read", "a_ok"))
n("w_sky", "words", "What the sky number means", "weather_code", "The service sends a number for the sky. This looks up the word.", ["words.js", "const SKY ... [77", "skyInWords"])
n("w_line", "words", "Write the sentence", "describe", "Rounds the numbers and puts everything together.", ["words.js", "describe"])
e(("w_sky", "w_line", "A word"))
weather = p

# ---------------------------------------------------------------- Three.js
p = Sample("three", "APIs and libraries", "A 3D scene with Three.js", "How a web page draws 3D: the stage, the shape, the light and the camera.", OURS + " Uses Three.js by mrdoob and contributors, MIT licence.",
  "A 3D scene with Three.js", ["The scene", "Inside each part"],
  "Three.js is the library behind a lot of 3D on the web. This sample is one small scene: a knot on a floor, with a light and a shadow. The code is a short example we wrote, and it runs.\n\nTry this path:\n1. Double-click “The shape”\n2. Double-click “How the surface looks” to land on its code\n3. Slide the timeline to see what happens once, what happens every frame, and what a click does",
  root=f"{P}/three-scene", main="main.js", moments=[("once", "Setting up"), ("frame", "Every frame"), ("click", "Someone clicks")])
n, e = p.n, p.e
n("scene", None, "The stage", "THREE.Scene", "Holds everything that can be seen.", ["stage.js", "makeScene"], at=(1, 0), states=("Being filled", "Holds everything", "Holds everything"))
n("shape", None, "The shape", "THREE.Mesh", "The knot. It's a form with a surface on it.", at=(0, 0), states=("Made once", "Turns a little", "Changes colour"))
n("light", None, "The light", "THREE.Light", "Soft light from the sky, and one strong light that casts the shadow.", ["lights.js", "makeLights"], at=(0, 1.1))
n("cam", None, "The camera", "PerspectiveCamera", "The point you're looking from. Near things look bigger, as they do to your eye.", ["stage.js", "makeCamera"], at=(1, 1.1))
n("render", None, "The painter", "WebGLRenderer", "Takes the stage and the camera, and draws one picture.", ["main.js", "makeRenderer"], at=(2, .5), states=("Set up once", "Draws a new picture", "Draws the new colour next frame"))
n("gpu", None, "The graphics card", "WebGL 2", "Does the actual drawing, very fast.", kind="outside", at=(3, .5))
n("loop", None, "Again and again", "setAnimationLoop", "Runs before every new picture, often 60 times a second.", ["main.js", "frame", "renderer.setAnimationLoop"], at=(2, 1.7), states=("Not started", "Running", "Still running"))
n("touch", None, "What people do", "Input", "Drag to look around, or click the shape.", at=(1, 2.2), by="you", states=("", "", "A click arrives"))
n("three", None, "Three.js", "three", "The library. Everything named THREE comes from here.", kind="outside", at=(3, 1.7))
e(("shape", "scene", "Placed on"), ("light", "scene", "Lights up"), ("scene", "render", "What to draw"), ("cam", "render", "From where"), ("render", "gpu", "Drawn by", "glow"), ("loop", "render", "Draw again"), ("touch", "cam", "Drag moves"), ("touch", "loop", "Seen in the next one", "thin"), ("three", "render", "", "thin"))
n("g_form", "shape", "The form", "TorusKnotGeometry", "Points joined into triangles. More of them look smoother and cost more to draw.", ["objects.js", "makeGeometry"])
n("g_mat", "shape", "How the surface looks", "MeshStandardMaterial", "Its colour, how rough it is and how much it's like metal.", ["objects.js", "makeMaterial"])
n("g_mesh", "shape", "Put them together", "THREE.Mesh", "Form plus surface makes something you can see. It's then lifted off the floor.", ["objects.js", "makeShape"])
n("g_floor", "shape", "The floor", "CircleGeometry", "A flat disc. It's here to catch the shadow.", ["objects.js", "makeFloor"])
e(("g_form", "g_mesh", "Form"), ("g_mat", "g_mesh", "Surface"), ("g_mesh", "g_floor", "Casts a shadow on"))
n("t_orbit", "touch", "Drag to look around", "OrbitControls", "Moves the camera around the shape. This comes with Three.js as an extra.", ["main.js", "const controls ... controls.target"])
n("t_ray", "touch", "What did they click?", "Raycaster", "Sends a line from the camera through the click and sees what it meets.", ["picking.js", "shapeUnder"])
n("t_col", "touch", "Change its colour", "setHSL", "Picks a new colour at random.", ["picking.js", "recolour"])
n("t_size", "touch", "Resize the window", "updateProjectionMatrix", "Fits the picture to the new size, so nothing looks squashed.", ["main.js", "fitWindow"])
e(("t_ray", "t_col", "Hit the shape"))
three = p

# ---------------------------------------------------------------- Threadline
p = Sample("threadline", "Software", "Threadline, an online store", "A clothing store as a programmer sees it, down to the code that takes the order.", OURS + " Rebuilt from the first abstractCORE demo.",
  "Threadline store", ["Main parts", "Services", "Functions"],
  "Threadline is the store from the first abstractCORE demo, rebuilt here as a small project whose code runs. Payments and email are stand-ins, so no money moves.\n\nTry this path:\n1. Double-click “Back end”\n2. Go into “Checkout”\n3. Double-click “Work out the total” to see where the missing tax rules matter\n\nRed marks are decisions nobody has made yet. For the same kind of store in everyday words, open “A clothing store, in plain words”.",
  root=f"{P}/threadline-store", main="backend/checkout.js")
n, e = p.n, p.e
n("ui", None, "What shoppers see", "Storefront UI", "The page with the clothes, the search box and the cart.", at=(0, 0), by="you")
n("auth", None, "Who's asking", "Auth", "Remembers who has signed in.", at=(1, 1.3), by="you")
n("api", None, "Back end", "Backend API", "Does the work: finds clothes, keeps the cart and takes the order.", at=(1, 0), by="you")
n("db", None, "What it remembers", "Database", "Clothes, carts, orders and sign-ins. Kept in memory here so it runs anywhere.", at=(2, 0), by="you")
n("pay", None, "Taking the money", "Payment gateway", "A stand-in for now. It can pretend to accept or refuse a card.", ["services/payments.js", "charge"], at=(2, 1.3), gap=("Which payment company will the store use?", "Stripe", "Paystack", "Flutterwave"))
n("mail", None, "Telling the customer", "Email service", "Sends the confirmation. A stand-in that keeps messages instead of sending them.", ["services/email.js", "send"], at=(3, 0))
n("tests", None, "Does it work?", "Tests", "Buys a shirt, refuses a card and tries to order too many.", ["checkout.test.js", "test(\"someone can buy a shirt\" ... });"], at=(0, 1.3))
e(("ui", "api", "Requests"), ("api", "auth", "Checks"), ("api", "db", "Reads and saves"), ("api", "pay", "Charges"), ("api", "mail", "Confirms"), ("tests", "api", "Tries out", "broken"))
n("u_list", "ui", "Show the clothes", "showProducts", "Lists what matches the search. A size that's sold out can't be pressed.", ["ui/app.js", "showProducts"])
n("u_cart", "ui", "Show the cart", "showCart", "What's been picked and what it costs.", ["ui/app.js", "showCart"])
n("u_in", "ui", "Sign in", "signIn", "Asks for an email.", ["ui/app.js", "signIn"])
n("u_pay", "ui", "Pay", "payNow", "Places the order and shows its number.", ["ui/app.js", "payNow"])
n("u_ask", "ui", "Talk to the back end", "ask", "Every button goes through here, so errors are always shown in words.", ["ui/app.js", "ask", "attempt"])
e(("u_list", "u_cart", "Adds to"), ("u_in", "u_pay", "Needed for"), ("u_cart", "u_pay"), ("u_list", "u_ask", "", "thin"), ("u_pay", "u_ask", "", "thin"), ("u_ask", "route", "Requests"))
n("a_start", "auth", "Start a visit", "startSession", "Gives the shopper a pass that lasts a week. A real store must first prove they own the email.", ["auth/sessions.js", "startSession"])
n("a_check", "auth", "Check the pass", "verifySession", "Turns away anyone without a pass, or with an old one.", ["auth/sessions.js", "verifySession"])
n("a_guest", "auth", "Buying without an account", "Guest checkout", "Easier for shoppers, but harder to help them later.", gap=("Can people buy without signing in?", "Yes, guest checkout is fine", "No, they must sign in first"))
e(("a_start", "a_check", "A pass"), ("a_guest", "a_check", "Would change", "broken"))
n("route", "api", "Send it to the right place", "Request router", "Reads the address and hands the request to the part that knows what to do.", ["server.js", "route"], at=(0, 0.55))
n("cat", "api", "Clothes", "Catalog service", "Finds clothes by kind or by name.", ["backend/catalog.js", "listProducts", "getProduct"], at=(1, -0.35))
n("cart", "api", "Cart", "Cart service", "Keeps what each shopper has picked.", at=(1, 1.35))
n("chk", "api", "Checkout", "Checkout service", "Turns a cart into a paid order.", ["backend/checkout.js", "checkout"], at=(2, 0.55))
e(("route", "cat", "Browsing"), ("route", "cart", "Picking"), ("route", "chk", "Buying"), ("cart", "chk", "What they picked"), ("cat", "cart", "Name and price", "thin"), ("route", "a_check", "Who is this?"))
n("k_add", "cart", "Put in", "addToCart", "Adds one, or one more if it's already there.", ["backend/cart.js", "addToCart"])
n("k_rem", "cart", "Take out", "removeFromCart", "Removes that item in that size.", ["backend/cart.js", "removeFromCart"])
n("k_view", "cart", "Look inside", "viewCart", "Adds today's name and price to each line, so an old price can't slip through.", ["backend/cart.js", "viewCart"])
e(("k_add", "k_view", "Then shows"), ("k_rem", "k_view", "Then shows"))
n("c_val", "chk", "Is it all there?", "validateCart", "Stops if the cart is empty or a size has run out.", ["backend/checkout.js", "validateCart"], at=(0, 0))
n("c_tot", "chk", "Work out the total", "calculateTotal", "Adds up the prices in whole numbers, so nothing is lost to rounding.", ["backend/checkout.js", "calculateTotal"], at=(1, 0), gap=("How should tax be worked out?", "Prices already include it", "Add it at checkout", "Not sure yet"))
n("c_stock", "chk", "Hold the clothes", "takeStock", "Takes them off the shelf before charging, so nobody else buys them meanwhile.", ["database/orders.js", "takeStock"], at=(2, 0))
n("c_pay", "chk", "Take the payment", "chargePayment", "Asks the payment company for the money.", ["backend/checkout.js", "chargePayment"], at=(3, 0))
n("c_fail", "chk", "If it's refused", "handlePaymentFailure", "Puts the clothes back, keeps the cart and says why.", ["backend/checkout.js", "handlePaymentFailure"], at=(3, 1.2))
n("c_ord", "chk", "Write down the order", "createOrder", "Saves it with a number and empties the cart.", ["backend/checkout.js", "createOrder"], at=(2, 1.2))
n("c_send", "chk", "Say thank you", "sendConfirmation", "Sends the email. If that fails, the order still stands.", ["backend/checkout.js", "sendConfirmation"], at=(1, 1.2))
e(("c_val", "c_tot", "All there"), ("c_tot", "c_stock", "Total"), ("c_stock", "c_pay"), ("c_pay", "c_ord", "Paid"), ("c_pay", "c_fail", "Refused", "broken"), ("c_ord", "c_send", "Order number"), ("c_pay", "pay", "Charges"), ("c_send", "mail", "Sends"))
n("d_tab", "db", "The shelves", "tables", "Clothes with sizes and stock, plus carts, orders and sign-ins.", ["database/tables.js", "export const products ... export const sessions"])
n("d_stock", "db", "Stock in and out", "takeStock / returnStock", "Counts sizes down when sold and back up if the payment fails.", ["database/orders.js", "takeStock", "returnStock"])
n("d_save", "db", "Keep the order", "saveOrder", "Gives each order the next number.", ["database/orders.js", "saveOrder"])
e(("d_stock", "d_tab", "Changes"), ("d_save", "d_tab", "Adds to"))
thread = p

write("samples-code.js", "Built by scripts/build_code_samples.py from examples/projects. Don't edit by hand.", [stripe, weather, three, thread])
