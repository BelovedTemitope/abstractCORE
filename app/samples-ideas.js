/* Built by scripts/build_idea_samples.py. Don't edit by hand. */
"use strict";
EXAMPLES.push({
 "id": "clothes",
 "group": "Software",
 "card": {
  "title": "A clothing store, in plain words",
  "about": "The same kind of store, described by someone who doesn't write code.",
  "credit": "From the first Idea tree demo."
 },
 "hello": "This store was described by someone who designs clothes and doesn’t write code. Everything is in their words, and nothing technical is asked of them.\n\nGreen parts are what they said. Purple parts are what the agent filled in. Red marks are questions only they can answer.\n\nTry this: double-click “Buy and pay”, then “Delivery”. After that, open “Threadline” to see a store like this from a programmer’s side.",
 "main": null,
 "doc": {
  "id": "clothes",
  "name": "An online clothing store",
  "layers": [
   "What it does",
   "The details",
   "Finer details"
  ],
  "nodes": {
   "browse": {
    "id": "browse",
    "parent": null,
    "title": "Browse my clothes",
    "tech": "",
    "note": "How people look through what I sell.",
    "kind": "part",
    "by": "you",
    "x": 0,
    "y": 0
   },
   "buy": {
    "id": "buy",
    "parent": null,
    "title": "Buy and pay",
    "tech": "",
    "note": "Checkout, payment and delivery.",
    "kind": "part",
    "by": "you",
    "x": 370,
    "y": 0
   },
   "acct": {
    "id": "acct",
    "parent": null,
    "title": "Have an account",
    "tech": "",
    "note": "Signing in and saved details.",
    "kind": "part",
    "by": "you",
    "x": 740,
    "y": 301
   },
   "track": {
    "id": "track",
    "parent": null,
    "title": "Track their order",
    "tech": "",
    "note": "After someone has paid.",
    "kind": "part",
    "by": "you",
    "x": 740,
    "y": 0
   },
   "fav": {
    "id": "fav",
    "parent": null,
    "title": "Save favourites",
    "tech": "",
    "note": "A wishlist for later. Kept on their own device, so no account is needed.",
    "kind": "part",
    "by": "you",
    "x": 370,
    "y": 301
   },
   "rev": {
    "id": "rev",
    "parent": null,
    "title": "Leave reviews",
    "tech": "",
    "note": "What other shoppers say.",
    "kind": "part",
    "by": "you",
    "x": 1110,
    "y": 0,
    "gap": {
     "question": "Who can leave a review?",
     "options": [
      "Anyone",
      "Only people who bought the item"
     ]
    }
   },
   "admin": {
    "id": "admin",
    "parent": null,
    "title": "Manage my store",
    "tech": "",
    "note": "Your side of it: add clothes, watch stock and see orders. It wasn't on the list, but every store needs one.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 301,
    "done": true
   },
   "where": {
    "id": "where",
    "parent": null,
    "title": "Where it lives",
    "tech": "",
    "note": "A website first. A phone app could come later.",
    "kind": "note",
    "by": "you",
    "x": 1110,
    "y": 280
   },
   "b_find": {
    "id": "b_find",
    "parent": "browse",
    "title": "Finding things",
    "tech": "",
    "note": "By category, or with a search bar.",
    "kind": "part",
    "by": "you"
   },
   "b_photo": {
    "id": "b_photo",
    "parent": "browse",
    "title": "Photos",
    "tech": "",
    "note": "A few of each item, from different angles.",
    "kind": "part",
    "by": "you"
   },
   "b_size": {
    "id": "b_size",
    "parent": "browse",
    "title": "Size guide",
    "tech": "",
    "note": "A chart people can read. Clothes come back less often when sizes are explained.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "b_out": {
    "id": "b_out",
    "parent": "browse",
    "title": "When a size sells out",
    "tech": "",
    "note": "It happens to every popular item.",
    "kind": "part",
    "by": "agent",
    "gap": {
     "question": "What should people see when a size is gone?",
     "options": [
      "Hide that size",
      "Show it as sold out",
      "Let them ask to be told when it's back"
     ]
    }
   },
   "y_cart": {
    "id": "y_cart",
    "parent": "buy",
    "title": "The cart",
    "tech": "",
    "note": "Holds what they picked until they're ready.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "done": true
   },
   "y_code": {
    "id": "y_code",
    "parent": "buy",
    "title": "Discount codes",
    "tech": "",
    "note": "Money off at checkout, for launches and sales.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "gap": {
     "question": "Can someone use more than one code at once?",
     "options": [
      "No, one code per order",
      "Yes, they can combine codes"
     ]
    }
   },
   "y_del": {
    "id": "y_del",
    "parent": "buy",
    "title": "Delivery",
    "tech": "",
    "note": "Getting orders to people, by courier.",
    "kind": "part",
    "by": "you",
    "x": 740,
    "y": 0
   },
   "y_pay": {
    "id": "y_pay",
    "parent": "buy",
    "title": "Payment",
    "tech": "",
    "note": "How the money reaches me.",
    "kind": "part",
    "by": "you",
    "x": 740,
    "y": 290,
    "gap": {
     "question": "How will you get paid?",
     "options": [
      "Card payments online",
      "Bank transfer",
      "Pay on delivery"
     ]
    }
   },
   "y_fail": {
    "id": "y_fail",
    "parent": "buy",
    "title": "If payment fails",
    "tech": "",
    "note": "The cart is kept, so they can try again without starting over.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 290,
    "done": true
   },
   "y_rec": {
    "id": "y_rec",
    "parent": "buy",
    "title": "Receipt",
    "tech": "",
    "note": "Sent after every order, as proof of what they bought.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 290,
    "done": true
   },
   "d_fee": {
    "id": "d_fee",
    "parent": "y_del",
    "title": "The fee",
    "tech": "",
    "note": "What delivery costs the shopper.",
    "kind": "part",
    "by": "you",
    "gap": {
     "question": "In your own words, how much is delivery?",
     "options": []
    }
   },
   "d_free": {
    "id": "d_free",
    "parent": "y_del",
    "title": "Free delivery",
    "tech": "",
    "note": "Free above a certain amount.",
    "kind": "part",
    "by": "you",
    "gap": {
     "question": "Does that amount count before or after discounts?",
     "options": [
      "Before discounts",
      "After discounts"
     ]
    }
   },
   "d_far": {
    "id": "d_far",
    "parent": "y_del",
    "title": "How far",
    "tech": "",
    "note": "Across the country.",
    "kind": "part",
    "by": "you"
   },
   "a_in": {
    "id": "a_in",
    "parent": "acct",
    "title": "Signing in",
    "tech": "",
    "note": "A code sent to their email, so there's no password to forget.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "a_guest": {
    "id": "a_guest",
    "parent": "acct",
    "title": "Buying without one",
    "tech": "",
    "note": "Some people won't want to sign up.",
    "kind": "part",
    "by": "agent",
    "gap": {
     "question": "Can people buy without an account?",
     "options": [
      "Yes, as a guest",
      "No, they sign up first"
     ]
    }
   },
   "a_del": {
    "id": "a_del",
    "parent": "acct",
    "title": "Leaving",
    "tech": "",
    "note": "People can ask for their details to be removed.",
    "kind": "part",
    "by": "agent",
    "gap": {
     "question": "If someone asks you to delete their details, what do you keep?",
     "options": [
      "Delete everything",
      "Keep order records, delete the rest"
     ]
    }
   },
   "t_news": {
    "id": "t_news",
    "parent": "track",
    "title": "Updates",
    "tech": "",
    "note": "Sent by email and WhatsApp.",
    "kind": "part",
    "by": "you"
   },
   "t_can": {
    "id": "t_can",
    "parent": "track",
    "title": "Changing their mind",
    "tech": "",
    "note": "Cancelling after they've paid.",
    "kind": "part",
    "by": "agent",
    "gap": {
     "question": "Can they cancel after paying?",
     "options": [
      "No",
      "Yes, until it ships",
      "Yes, within a set time"
     ]
    }
   },
   "t_ret": {
    "id": "t_ret",
    "parent": "track",
    "title": "Sending it back",
    "tech": "",
    "note": "When it doesn't fit.",
    "kind": "part",
    "by": "agent",
    "gap": {
     "question": "Do you accept returns?",
     "options": [
      "No returns",
      "Exchanges only",
      "Returns with a refund"
     ]
    }
   },
   "m_add": {
    "id": "m_add",
    "parent": "admin",
    "title": "Add clothes",
    "tech": "",
    "note": "One at a time, with a simple form.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "m_stock": {
    "id": "m_stock",
    "parent": "admin",
    "title": "Stock",
    "tech": "",
    "note": "How many are left in each size.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "m_ord": {
    "id": "m_ord",
    "parent": "admin",
    "title": "Orders",
    "tech": "",
    "note": "What to pack today.",
    "kind": "part",
    "by": "agent",
    "done": true
   }
  },
  "edges": [
   {
    "from": "browse",
    "to": "buy",
    "label": "Found something",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "buy",
    "to": "track",
    "label": "Paid",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "acct",
    "to": "buy",
    "label": "Remembers them",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "fav",
    "to": "buy",
    "label": "Comes back to",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "track",
    "to": "rev",
    "label": "Once it arrives",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "admin",
    "to": "browse",
    "label": "Adds clothes",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "track",
    "to": "acct",
    "label": "Kept in",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "b_find",
    "to": "b_photo",
    "label": "Opens",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_photo",
    "to": "b_size",
    "label": "Will it fit?",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_size",
    "to": "b_out",
    "label": "If it's gone",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "y_cart",
    "to": "y_code",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "y_code",
    "to": "y_del",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "y_del",
    "to": "y_pay",
    "label": "Full price",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "y_pay",
    "to": "y_rec",
    "label": "Paid",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "y_pay",
    "to": "y_fail",
    "label": "Didn't work",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "y_fail",
    "to": "y_cart",
    "label": "Back to",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "d_far",
    "to": "d_fee",
    "label": "Changes",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "d_free",
    "to": "d_fee",
    "label": "Cancels",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "a_guest",
    "to": "a_in",
    "label": "Or",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "a_in",
    "to": "a_del",
    "label": "One day",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "t_news",
    "to": "t_can",
    "label": "Before it ships",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "t_news",
    "to": "t_ret",
    "label": "After it arrives",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "m_add",
    "to": "m_stock",
    "label": "Starts the count",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "m_ord",
    "to": "m_stock",
    "label": "Takes away from",
    "line": "solid",
    "by": "agent"
   }
  ],
  "credit": "From the first Idea tree demo."
 }
},
{
 "id": "stems",
 "group": "Software",
 "card": {
  "title": "A tool that splits songs",
  "about": "Pull a song apart into vocals, drums, bass and the rest.",
  "credit": "From the first Idea graph studio demo. The code is a sketch."
 },
 "hello": "This is the stem separation tool from the first Idea graph studio demo.\n\nThe heart of it is one real choice: send the song to a service online, or split it on the person’s own computer. Double-click “Split into stems” to see both ways side by side.\n\nThe little code here is a sketch to show the idea, not a finished program.",
 "main": null,
 "doc": {
  "id": "stems",
  "name": "A stem separation tool",
  "layers": [
   "The tool",
   "Inside each part",
   "Steps"
  ],
  "nodes": {
   "load": {
    "id": "load",
    "parent": null,
    "title": "Load a song",
    "tech": "File reader",
    "note": "WAV, MP3 and FLAC, which covers almost every song people have.",
    "kind": "part",
    "by": "you"
   },
   "split": {
    "id": "split",
    "parent": null,
    "title": "Split into stems",
    "tech": "Source separation",
    "note": "Vocals, drums, bass and everything else, as separate tracks.",
    "kind": "part",
    "by": "you",
    "gap": {
     "question": "Where should the splitting happen?",
     "options": [
      "Online, with a service",
      "On the person's own computer",
      "Let them choose"
     ]
    }
   },
   "listen": {
    "id": "listen",
    "parent": null,
    "title": "Listen to each stem",
    "tech": "Mixer",
    "note": "Solo or mute each one, and see its waveform.",
    "kind": "part",
    "by": "you"
   },
   "save": {
    "id": "save",
    "parent": null,
    "title": "Save the stems",
    "tech": "Export",
    "note": "Each stem as its own WAV file, named after the song.",
    "kind": "part",
    "by": "you"
   },
   "plug": {
    "id": "plug",
    "parent": null,
    "title": "Works as a plugin",
    "tech": "Audio plugin",
    "note": "Runs inside music software, so producers can split a track without leaving their session.",
    "kind": "part",
    "by": "agent",
    "gap": {
     "question": "Which music software should it work in?",
     "options": [
      "Ableton, FL Studio and others (VST3)",
      "Logic Pro (AU)",
      "Both"
     ]
    }
   },
   "o_up": {
    "id": "o_up",
    "parent": "split",
    "title": "Way 1: send it online",
    "tech": "Separation API",
    "note": "Fastest to build. It costs money per song, needs internet, and the song leaves their computer.",
    "kind": "outside",
    "by": "agent",
    "x": 0,
    "y": 0,
    "done": true
   },
   "o_back": {
    "id": "o_back",
    "parent": "split",
    "title": "Four stems come back",
    "tech": "",
    "note": "Vocals, drums, bass and other.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "done": true
   },
   "l_model": {
    "id": "l_model",
    "parent": "split",
    "title": "Way 2: use a model here",
    "tech": "Local model",
    "note": "Private and free to run, but the model makes the download much bigger.",
    "kind": "part",
    "by": "you",
    "x": 0,
    "y": 258
   },
   "l_lib": {
    "id": "l_lib",
    "parent": "split",
    "title": "Model runtime library",
    "tech": "Library",
    "note": "A ready-made library that runs AI models on a computer.",
    "kind": "outside",
    "by": "agent",
    "x": 0,
    "y": 516,
    "done": true
   },
   "l_run": {
    "id": "l_run",
    "parent": "split",
    "title": "Work in 10-second pieces",
    "tech": "Chunking",
    "note": "Shows progress as it goes and keeps memory use low.",
    "kind": "part",
    "by": "you",
    "x": 370,
    "y": 258,
    "code": "for (int start = 0; start < song.length(); start += 10 * song.sampleRate) {\n  auto stems = run(model, song.slice(start, 10 * song.sampleRate));\n  append(result, stems);\n  progress(start / (float) song.length());\n}",
    "lang": "cpp"
   },
   "l_gpu": {
    "id": "l_gpu",
    "parent": "split",
    "title": "Use the graphics card",
    "tech": "GPU",
    "note": "Much faster if there is one. Falls back to the processor.",
    "kind": "part",
    "by": "you",
    "x": 370,
    "y": 516
   },
   "bleed": {
    "id": "bleed",
    "parent": "split",
    "title": "Reduce bleed",
    "tech": "Post-processing",
    "note": "Lowers what each stem picks up from the others, such as faint drums in the vocals.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 129,
    "done": true
   },
   "back": {
    "id": "back",
    "parent": "split",
    "title": "Lead and backing vocals",
    "tech": "",
    "note": "Two vocal stems instead of one. Useful for remixes and karaoke.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 129,
    "done": true
   },
   "b_open": {
    "id": "b_open",
    "parent": "l_lib",
    "title": "Load a model file",
    "tech": "loadModel",
    "note": "Opens the file and gets it ready.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "b_run": {
    "id": "b_run",
    "parent": "l_lib",
    "title": "Run it on some audio",
    "tech": "run",
    "note": "Sound goes in as numbers, and four sets of numbers come out.",
    "kind": "part",
    "by": "agent",
    "code": "std::vector<Stem> run(Model& m, const AudioBuffer& chunk) {\n  auto input = toTensor(chunk);          // samples → model input\n  auto output = m.forward(input);        // vocals, drums, bass, other\n  return toStems(output, chunk.sampleRate);\n}",
    "lang": "cpp",
    "done": true
   },
   "b_dev": {
    "id": "b_dev",
    "parent": "l_lib",
    "title": "Choose what runs it",
    "tech": "setDevice",
    "note": "The processor or the graphics card.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "p_list": {
    "id": "p_list",
    "parent": "plug",
    "title": "Shows up in the plugin list",
    "tech": "",
    "note": "People add it to a track like any other effect.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "p_in": {
    "id": "p_in",
    "parent": "plug",
    "title": "Takes sound from its track",
    "tech": "",
    "note": "There's no file to load.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "p_out": {
    "id": "p_out",
    "parent": "plug",
    "title": "Sends each stem to its own track",
    "tech": "",
    "note": "So people can mix them right away.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "v_wave": {
    "id": "v_wave",
    "parent": "listen",
    "title": "See the sound",
    "tech": "Waveform",
    "note": "A picture of each stem, to jump to any moment.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "v_solo": {
    "id": "v_solo",
    "parent": "listen",
    "title": "Solo and mute",
    "tech": "",
    "note": "Hear one alone, or drop one out.",
    "kind": "part",
    "by": "agent",
    "done": true
   }
  },
  "edges": [
   {
    "from": "load",
    "to": "split",
    "label": "The song",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "split",
    "to": "listen",
    "label": "Four stems",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "listen",
    "to": "save",
    "label": "Happy with it",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "plug",
    "to": "split",
    "label": "Another way in",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "o_up",
    "to": "o_back",
    "label": "Waits for",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "o_back",
    "to": "bleed",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "l_model",
    "to": "l_run",
    "label": "Runs on",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "l_lib",
    "to": "l_model",
    "label": "Opens",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "l_gpu",
    "to": "l_run",
    "label": "Speeds up",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "l_run",
    "to": "bleed",
    "label": "Four stems",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "bleed",
    "to": "back",
    "label": "Could also",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "b_open",
    "to": "b_run",
    "label": "The model",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_dev",
    "to": "b_run",
    "label": "Where",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "p_list",
    "to": "p_in",
    "label": "Added",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "p_in",
    "to": "p_out",
    "label": "Split",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "v_wave",
    "to": "v_solo",
    "label": "",
    "line": "solid",
    "by": "agent"
   }
  ],
  "credit": "From the first Idea graph studio demo. The code is a sketch."
 }
},
{
 "id": "retopo",
 "group": "Software",
 "card": {
  "title": "A retopology tool that thinks like an artist",
  "about": "AI rebuilds a messy 3D model, and the artist keeps the final say.",
  "credit": "Written for abstractCORE. An idea, not a finished tool."
 },
 "hello": "An idea for a tool that rebuilds a dense 3D model as a clean one that’s ready to animate. It works in the order an artist would: understand it, take it apart, finish the hidden bits, then rebuild.\n\nTry this path:\n1. Double-click “Rebuild each piece”\n2. Go into “Follow how it moves”\n3. Slide the timeline to see the same model at each stage\n\nRed marks are real open questions.",
 "main": null,
 "doc": {
  "id": "retopo",
  "name": "Artist-led retopology",
  "layers": [
   "The tool",
   "Steps",
   "Finer steps"
  ],
  "nodes": {
   "mesh": {
    "id": "mesh",
    "parent": null,
    "title": "The messy model",
    "tech": "High-poly mesh",
    "note": "A sculpt, a scan or something an AI made.",
    "kind": "part",
    "by": "you",
    "x": 0,
    "y": 0,
    "states": {
     "raw": "Millions of tiny triangles, all one lump",
     "parts": "Separate pieces with holes where they met",
     "whole": "Whole pieces, still dense",
     "clean": "Light and clean, ready to rig"
    }
   },
   "know": {
    "id": "know",
    "parent": null,
    "title": "Understand what it is",
    "tech": "Recognition",
    "note": "Is it a person, a chair, a jacket? The answer changes every step after this.",
    "kind": "part",
    "by": "you",
    "x": 370,
    "y": 0,
    "states": {
     "raw": "Working",
     "parts": "Done",
     "whole": "Done",
     "clean": "Done"
    }
   },
   "sep": {
    "id": "sep",
    "parent": null,
    "title": "Take it apart",
    "tech": "Segmentation",
    "note": "Splits it into the pieces an artist would model on their own.",
    "kind": "part",
    "by": "you",
    "x": 740,
    "y": 0,
    "states": {
     "raw": "Waiting",
     "parts": "Done",
     "whole": "Done",
     "clean": "Done"
    }
   },
   "fill": {
    "id": "fill",
    "parent": null,
    "title": "Finish the hidden bits",
    "tech": "Completion",
    "note": "Once a jacket comes off, there's a hole behind it. This makes each piece whole.",
    "kind": "part",
    "by": "you",
    "x": 1110,
    "y": 0,
    "states": {
     "raw": "Waiting",
     "parts": "Waiting",
     "whole": "Done",
     "clean": "Done"
    }
   },
   "build": {
    "id": "build",
    "parent": null,
    "title": "Rebuild each piece",
    "tech": "Retopology",
    "note": "Lays a clean new surface over each one.",
    "kind": "part",
    "by": "you",
    "x": 1110,
    "y": 312,
    "states": {
     "raw": "Waiting",
     "parts": "Waiting",
     "whole": "Waiting",
     "clean": "Done"
    }
   },
   "look": {
    "id": "look",
    "parent": null,
    "title": "The artist decides",
    "tech": "Review",
    "note": "Every step can be stopped, corrected and carried on. The tool suggests and the artist has the final say.",
    "kind": "part",
    "by": "you",
    "x": 740,
    "y": 312
   },
   "out": {
    "id": "out",
    "parent": null,
    "title": "Send it on",
    "tech": "Export",
    "note": "Back to whatever they work in.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 312,
    "gap": {
     "question": "Which file types matter most?",
     "options": [
      "FBX",
      "glTF",
      "OBJ",
      "All of them"
     ]
    }
   },
   "k_kind": {
    "id": "k_kind",
    "parent": "know",
    "title": "What kind of thing?",
    "tech": "Classification",
    "note": "Something that bends, or something hard like metal.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "k_move": {
    "id": "k_move",
    "parent": "know",
    "title": "Will it move?",
    "tech": "Purpose",
    "note": "A model that's animated needs loops where it bends. A prop doesn't.",
    "kind": "part",
    "by": "agent",
    "gap": {
     "question": "Should the tool ask what the model is for, or work it out?",
     "options": [
      "Ask every time",
      "Guess, then let them correct it"
     ]
    }
   },
   "s_find": {
    "id": "s_find",
    "parent": "sep",
    "title": "Find the edges between things",
    "tech": "Boundaries",
    "note": "Where skin meets cloth, or a button meets a shirt.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "s_name": {
    "id": "s_name",
    "parent": "sep",
    "title": "Name each piece",
    "tech": "Labels",
    "note": "Head, jacket, left boot. Names carry through to the final file.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "s_fix": {
    "id": "s_fix",
    "parent": "sep",
    "title": "Let the artist repaint",
    "tech": "Correction",
    "note": "Brush over anything it got wrong.",
    "kind": "part",
    "by": "you"
   },
   "f_guess": {
    "id": "f_guess",
    "parent": "fill",
    "title": "Work out what's missing",
    "tech": "Shape completion",
    "note": "Uses the other side, or the shape around the hole.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "f_mark": {
    "id": "f_mark",
    "parent": "fill",
    "title": "Mark what was guessed",
    "tech": "Confidence",
    "note": "Guessed areas are shown in another colour, so nothing made up passes as real.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "b_flow": {
    "id": "b_flow",
    "parent": "build",
    "title": "Follow how it moves",
    "tech": "Edge flow",
    "note": "Rings around eyes, mouth and joints, so it bends without breaking.",
    "kind": "part",
    "by": "you",
    "x": 0,
    "y": 0
   },
   "b_count": {
    "id": "b_count",
    "parent": "build",
    "title": "Spend detail where it counts",
    "tech": "Polygon budget",
    "note": "More on the face and hands, less on the back of a coat.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 258,
    "gap": {
     "question": "Who sets the number of polygons?",
     "options": [
      "The artist types it",
      "Pick a target, such as mobile or film",
      "The tool suggests one"
     ]
    }
   },
   "b_lay": {
    "id": "b_lay",
    "parent": "build",
    "title": "Lay the new surface",
    "tech": "Quad layout",
    "note": "Mostly four-sided faces, sitting on the old shape.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 108,
    "done": true
   },
   "b_test": {
    "id": "b_test",
    "parent": "build",
    "title": "Bend it and see",
    "tech": "Deformation test",
    "note": "Moves it through a few poses and marks where it pinches.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 108,
    "done": true
   },
   "w_joint": {
    "id": "w_joint",
    "parent": "b_flow",
    "title": "Around joints",
    "tech": "",
    "note": "At least three rings at an elbow or a knee, so it folds cleanly.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "w_face": {
    "id": "w_face",
    "parent": "b_flow",
    "title": "Around the face",
    "tech": "",
    "note": "Circles around the eyes and mouth, because that's how the muscles pull.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "w_draw": {
    "id": "w_draw",
    "parent": "b_flow",
    "title": "Drawn by hand",
    "tech": "Guide curves",
    "note": "The artist can draw a line and the surface follows it.",
    "kind": "part",
    "by": "you"
   }
  },
  "edges": [
   {
    "from": "mesh",
    "to": "know",
    "label": "Opens",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "know",
    "to": "sep",
    "label": "What it is",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "sep",
    "to": "fill",
    "label": "Pieces",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "fill",
    "to": "build",
    "label": "Whole pieces",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "build",
    "to": "look",
    "label": "For checking",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "look",
    "to": "out",
    "label": "Approved",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "look",
    "to": "sep",
    "label": "Try that part again",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "k_kind",
    "to": "k_move",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "s_find",
    "to": "s_name",
    "label": "Pieces",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "s_name",
    "to": "s_fix",
    "label": "Checked by",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "f_guess",
    "to": "f_mark",
    "label": "Always",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_flow",
    "to": "b_lay",
    "label": "Where the rings go",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_count",
    "to": "b_lay",
    "label": "How many",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_lay",
    "to": "b_test",
    "label": "A clean model",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_test",
    "to": "b_flow",
    "label": "Fix the pinches",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "w_draw",
    "to": "w_joint",
    "label": "Overrides",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "w_draw",
    "to": "w_face",
    "label": "Overrides",
    "line": "solid",
    "by": "agent"
   }
  ],
  "credit": "Written for abstractCORE. An idea, not a finished tool.",
  "time": {
   "on": true,
   "at": 0,
   "moments": [
    {
     "id": "raw",
     "name": "Raw model"
    },
    {
     "id": "parts",
     "name": "Taken apart"
    },
    {
     "id": "whole",
     "name": "Completed"
    },
    {
     "id": "clean",
     "name": "Rebuilt"
    }
   ]
  }
 }
},
{
 "id": "dracula",
 "group": "Stories, games, research and systems",
 "card": {
  "title": "Dracula, and how everyone changes",
  "about": "Characters, ages, powers and rules, and what each one is like as the story moves.",
  "credit": "From Bram Stoker's novel, 1897."
 },
 "hello": "This is Bram Stoker’s Dracula, laid out the way a writer might keep track of a story. It gives away the ending.\n\nSlide the timeline at the bottom and watch each person change: who grows younger, who falls ill, who loses hope.\n\nThen double-click “Count Dracula” to see what he can do, what stops him, and when each one matters.",
 "main": null,
 "doc": {
  "id": "dracula",
  "name": "Dracula, character by character",
  "layers": [
   "The people",
   "What they're made of",
   "Detail"
  ],
  "nodes": {
   "drac": {
    "id": "drac",
    "parent": null,
    "title": "Count Dracula",
    "tech": "Centuries old",
    "note": "A nobleman from Transylvania who wants a new country to feed on.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "states": {
     "castle": "An old man with white hair, a careful host",
     "whitby": "Arrives by ship, in the shape of a great dog",
     "london": "Looks younger, and moves through the city",
     "hunt": "Loses his hiding places one by one",
     "chase": "Flees home in a box of earth, and is destroyed"
    },
    "done": true
   },
   "jon": {
    "id": "jon",
    "parent": null,
    "title": "Jonathan Harker",
    "tech": "A young solicitor",
    "note": "Goes to Transylvania to sell a house, and finds he's a prisoner.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "states": {
     "castle": "Starts as a guest, ends up locked in",
     "whitby": "Missing. Then found ill in Budapest",
     "london": "Married and home, but doubting his own mind",
     "hunt": "Learns it was all real, and gets his nerve back",
     "chase": "Strikes one of the two final blows"
    },
    "done": true
   },
   "mina": {
    "id": "mina",
    "parent": null,
    "title": "Mina Harker",
    "tech": "Mina Murray at first",
    "note": "Jonathan's fiancée, then his wife. She gathers everyone's diaries into one record.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 290,
    "states": {
     "castle": "Waiting for his letters",
     "whitby": "Watches Lucy sleepwalk",
     "london": "Types up the diaries that explain everything",
     "hunt": "Attacked by Dracula, and starting to change",
     "chase": "Uses her link to him to help track him, then is freed"
    },
    "done": true
   },
   "lucy": {
    "id": "lucy",
    "parent": null,
    "title": "Lucy Westenra",
    "tech": "19, about to turn 20",
    "note": "Mina's friend. Three men propose to her on the same day.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 290,
    "states": {
     "castle": "Happy, and choosing Arthur",
     "whitby": "Sleepwalks, and is bitten",
     "london": "Fades in spite of every effort, and dies",
     "hunt": "Rises as a vampire, then is laid to rest"
    },
    "done": true
   },
   "van": {
    "id": "van",
    "parent": null,
    "title": "Van Helsing",
    "tech": "Professor",
    "note": "Seward's old teacher. He's the first to understand what they're facing.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 0,
    "states": {
     "london": "Called in to treat Lucy, and suspects the truth",
     "hunt": "Leads the hunt",
     "chase": "Goes ahead to the castle with Mina"
    },
    "done": true,
    "from": "london"
   },
   "team": {
    "id": "team",
    "parent": null,
    "title": "The three who loved Lucy",
    "tech": "Seward, Arthur, Quincey",
    "note": "A doctor, a lord and a Texan. Losing her makes them hunters.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 290,
    "states": {
     "castle": "Rivals, and still friends",
     "whitby": "Arthur is engaged to her",
     "london": "Each gives his own blood to save her",
     "hunt": "Swear to end it together",
     "chase": "All ride for the castle. Quincey doesn't live"
    },
    "done": true
   },
   "ren": {
    "id": "ren",
    "parent": null,
    "title": "Renfield",
    "tech": "59, a patient",
    "note": "Lives in Seward's asylum and eats flies, spiders and birds.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "states": {
     "castle": "Collects flies",
     "whitby": "Grows restless as Dracula comes near",
     "london": "Calls for his master",
     "hunt": "Tries to protect Mina, and is killed for it"
    },
    "done": true,
    "until": "hunt"
   },
   "rec": {
    "id": "rec",
    "parent": null,
    "title": "The diaries",
    "tech": "How it's told",
    "note": "The whole book is letters, diaries and cuttings. Nobody sees the full picture until they're put together.",
    "kind": "note",
    "by": "agent",
    "x": 1110,
    "y": 290,
    "done": true
   },
   "d_can": {
    "id": "d_can",
    "parent": "drac",
    "title": "What he can do",
    "tech": "Powers",
    "note": "The more he feeds, the stronger and younger he gets.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "done": true
   },
   "d_cant": {
    "id": "d_cant",
    "parent": "drac",
    "title": "What stops him",
    "tech": "Limits",
    "note": "He's bound by rules, and that's the only reason he can be beaten.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 258,
    "done": true
   },
   "d_want": {
    "id": "d_want",
    "parent": "drac",
    "title": "What he wants",
    "tech": "Goal",
    "note": "A crowded new city, where nobody believes in him.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "done": true
   },
   "d_age": {
    "id": "d_age",
    "parent": "drac",
    "title": "His age",
    "tech": "Appearance",
    "note": "He looks as young as he is well fed.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "states": {
     "castle": "White-haired and old",
     "whitby": "Getting stronger",
     "london": "Dark-haired. Jonathan barely recognises him",
     "hunt": "Still young, now with a scarred forehead",
     "chase": "At peace in his last moment"
    },
    "done": true
   },
   "d_home": {
    "id": "d_home",
    "parent": "drac",
    "title": "Fifty boxes of earth",
    "tech": "Resting places",
    "note": "He has to rest in the soil of his homeland, so he ships it with him.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 258,
    "states": {
     "castle": "Being filled at the castle",
     "whitby": "Landed at Whitby",
     "london": "Spread around London",
     "hunt": "Found and spoiled, all but one",
     "chase": "He travels home inside the last one"
    },
    "done": true
   },
   "c_shape": {
    "id": "c_shape",
    "parent": "d_can",
    "title": "Change shape",
    "tech": "",
    "note": "A wolf, a bat, or mist.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "done": true
   },
   "c_strong": {
    "id": "c_strong",
    "parent": "d_can",
    "title": "Great strength",
    "tech": "",
    "note": "Van Helsing puts it at twenty men.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "done": true
   },
   "c_beast": {
    "id": "c_beast",
    "parent": "d_can",
    "title": "Command animals",
    "tech": "",
    "note": "Wolves, rats and bats obey him.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "done": true
   },
   "c_storm": {
    "id": "c_storm",
    "parent": "d_can",
    "title": "Raise storms and fog",
    "tech": "",
    "note": "Within limits, and only around him.",
    "kind": "part",
    "by": "agent",
    "x": 185.0,
    "y": 215,
    "states": {
     "whitby": "Brings the ship in through a storm",
     "chase": "Hides in fog on the way home"
    },
    "done": true
   },
   "c_mind": {
    "id": "c_mind",
    "parent": "d_can",
    "title": "Reach into minds",
    "tech": "",
    "note": "It works both ways. That's how Mina can sense where he is.",
    "kind": "part",
    "by": "agent",
    "x": 555.0,
    "y": 215,
    "states": {
     "whitby": "Calls Lucy out at night",
     "london": "Calls to Renfield",
     "hunt": "Ties Mina to him",
     "chase": "She turns it against him"
    },
    "done": true
   },
   "l_in": {
    "id": "l_in",
    "parent": "d_cant",
    "title": "He must be invited",
    "tech": "",
    "note": "Just the first time. After that he can come as he likes.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "done": true
   },
   "l_day": {
    "id": "l_day",
    "parent": "d_cant",
    "title": "Weak by day",
    "tech": "",
    "note": "He can walk in daylight, but his powers leave him.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "done": true
   },
   "l_turn": {
    "id": "l_turn",
    "parent": "d_cant",
    "title": "Only at certain moments",
    "tech": "",
    "note": "By day he can change shape only at noon, or exactly at sunrise or sunset.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "done": true
   },
   "l_water": {
    "id": "l_water",
    "parent": "d_cant",
    "title": "Running water",
    "tech": "",
    "note": "He can cross it only at the turn of the tide.",
    "kind": "part",
    "by": "agent",
    "x": 185.0,
    "y": 215,
    "done": true
   },
   "l_holy": {
    "id": "l_holy",
    "parent": "d_cant",
    "title": "Garlic and holy things",
    "tech": "",
    "note": "They hold him back, but don't destroy him.",
    "kind": "part",
    "by": "agent",
    "x": 555.0,
    "y": 215,
    "done": true
   },
   "t_sew": {
    "id": "t_sew",
    "parent": "team",
    "title": "Dr John Seward",
    "tech": "29",
    "note": "Runs the asylum and keeps his diary on a phonograph.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "t_art": {
    "id": "t_art",
    "parent": "team",
    "title": "Arthur Holmwood",
    "tech": "Later Lord Godalming",
    "note": "The one Lucy chose.",
    "kind": "part",
    "by": "agent",
    "states": {
     "castle": "Accepted by Lucy",
     "whitby": "Called away by his father's illness",
     "london": "Loses his father and Lucy within days",
     "hunt": "Is the one who sets her free",
     "chase": "Rides with Jonathan and the others"
    },
    "done": true
   },
   "t_quin": {
    "id": "t_quin",
    "parent": "team",
    "title": "Quincey Morris",
    "tech": "From Texas",
    "note": "Cheerful, brave and good with a knife.",
    "kind": "part",
    "by": "agent",
    "states": {
     "castle": "Turned down, and stays a friend",
     "london": "Gives blood for Lucy",
     "hunt": "Joins the hunt",
     "chase": "Strikes the other final blow, and dies of his wounds"
    },
    "done": true
   }
  },
  "edges": [
   {
    "from": "drac",
    "to": "jon",
    "label": "Keeps prisoner",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "jon",
    "to": "mina",
    "label": "Loves",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "mina",
    "to": "lucy",
    "label": "Friends",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "drac",
    "to": "lucy",
    "label": "Feeds on",
    "line": "glow",
    "by": "agent"
   },
   {
    "from": "team",
    "to": "lucy",
    "label": "Love",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "ren",
    "to": "drac",
    "label": "Serves",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "van",
    "to": "team",
    "label": "Teaches",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "van",
    "to": "drac",
    "label": "Hunts",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "rec",
    "to": "van",
    "label": "Shows him the truth",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "d_want",
    "to": "d_can",
    "label": "Feeds",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "d_can",
    "to": "d_age",
    "label": "Changes",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "d_cant",
    "to": "d_home",
    "label": "Why he needs them",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "d_cant",
    "to": "d_can",
    "label": "Holds back",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "t_sew",
    "to": "t_art",
    "label": "Old friends",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "t_art",
    "to": "t_quin",
    "label": "Old friends",
    "line": "solid",
    "by": "agent"
   }
  ],
  "credit": "From Bram Stoker's novel, 1897.",
  "time": {
   "on": true,
   "at": 0,
   "moments": [
    {
     "id": "castle",
     "name": "The castle"
    },
    {
     "id": "whitby",
     "name": "Whitby"
    },
    {
     "id": "london",
     "name": "London"
    },
    {
     "id": "hunt",
     "name": "The hunt"
    },
    {
     "id": "chase",
     "name": "The last chase"
    }
   ]
  }
 }
},
{
 "id": "creature",
 "group": "Stories, games, research and systems",
 "card": {
  "title": "A creature that grows three ways",
  "about": "A game idea where how you raise it decides what it becomes.",
  "credit": "Written for abstractCORE. An original idea."
 },
 "hello": "An original game idea: you raise a small stone creature called a Pebblekin, and what you do with it decides what it turns into.\n\nSlide the timeline to see all three paths grow side by side. Then double-click “The Tide path”, or go into “How it chooses” to find the rule written as code.\n\nRed marks are choices the designer still has to make.",
 "main": null,
 "doc": {
  "id": "creature",
  "name": "The Pebblekin game",
  "layers": [
   "The game",
   "Paths and rules",
   "Detail"
  ],
  "nodes": {
   "peb": {
    "id": "peb",
    "parent": null,
    "title": "Pebblekin",
    "tech": "The creature",
    "note": "Round, curious and made of stone. It copies whoever raises it.",
    "kind": "part",
    "by": "you",
    "x": 0,
    "y": 0,
    "states": {
     "egg": "A warm, smooth stone",
     "small": "Rolls after you everywhere",
     "mid": "Picks a path",
     "full": "One of six final forms"
    }
   },
   "raise": {
    "id": "raise",
    "parent": null,
    "title": "How you raise it",
    "tech": "Player choices",
    "note": "Where you take it, what you feed it and how you play.",
    "kind": "part",
    "by": "you",
    "x": 0,
    "y": 280,
    "states": {
     "egg": "Keep it warm",
     "small": "Counts the most",
     "mid": "Still matters",
     "full": "No longer changes it"
    }
   },
   "pick": {
    "id": "pick",
    "parent": null,
    "title": "How it chooses",
    "tech": "Evolution rule",
    "note": "It becomes the thing it spent most time around.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 140,
    "states": {
     "small": "Counting quietly",
     "mid": "Decides"
    },
    "done": true
   },
   "tide": {
    "id": "tide",
    "parent": null,
    "title": "The Tide path",
    "tech": "Water",
    "note": "Smooth and quick. For players who explore.",
    "kind": "part",
    "by": "you",
    "x": 740,
    "y": -150,
    "states": {
     "mid": "Rillkin: smooth, blue and slippery",
     "full": "Splits into two forms"
    }
   },
   "ember": {
    "id": "ember",
    "parent": null,
    "title": "The Ember path",
    "tech": "Fire",
    "note": "Cracked and glowing. For players who fight.",
    "kind": "part",
    "by": "you",
    "x": 740,
    "y": 140,
    "states": {
     "mid": "Cinderkin: warm to touch, quick to anger",
     "full": "Splits into two forms"
    }
   },
   "root": {
    "id": "root",
    "parent": null,
    "title": "The Root path",
    "tech": "Forest",
    "note": "Slow and mossy. For players who build.",
    "kind": "part",
    "by": "you",
    "x": 740,
    "y": 430,
    "states": {
     "mid": "Mosskin: small plants grow on its back",
     "full": "Splits into two forms"
    }
   },
   "fair": {
    "id": "fair",
    "parent": null,
    "title": "Keeping it fair",
    "tech": "Balance",
    "note": "Each path beats one and loses to another, so none is simply best.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 140,
    "done": true
   },
   "undo": {
    "id": "undo",
    "parent": null,
    "title": "Changing your mind",
    "tech": "",
    "note": "Players will ask for this.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 419,
    "gap": {
     "question": "Can a player go back and choose another path?",
     "options": [
      "Never. That's what makes it matter",
      "Once, at a price",
      "Any time"
     ]
    }
   },
   "k_count": {
    "id": "k_count",
    "parent": "pick",
    "title": "Count the time",
    "tech": "Timers",
    "note": "Adds up the minutes spent near water, fire and forest. The player never sees the numbers.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "k_rule": {
    "id": "k_rule",
    "parent": "pick",
    "title": "Take the biggest",
    "tech": "choosePath",
    "note": "The largest one wins. If it's a tie, forest comes first, then water.",
    "kind": "part",
    "by": "agent",
    "code": "-- Decides what a creature becomes, from how its player has raised it.\nlocal function choosePath(time)\n  local best, most = \"root\", time.forest\n  if time.water > most then best, most = \"tide\", time.water end\n  if time.fire > most then best, most = \"ember\", time.fire end\n  return best\nend",
    "lang": "lua",
    "done": true
   },
   "k_hint": {
    "id": "k_hint",
    "parent": "pick",
    "title": "Drop hints",
    "tech": "Feedback",
    "note": "Its colour slowly shifts, so the change isn't a shock.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "tide_q": {
    "id": "tide_q",
    "parent": "tide",
    "title": "What splits it",
    "tech": "Second choice",
    "note": "If you explored together, or alone.",
    "kind": "part",
    "by": "agent",
    "states": {
     "mid": "Counting again",
     "full": "Decided"
    },
    "done": true
   },
   "tide_a": {
    "id": "tide_a",
    "parent": "tide",
    "title": "Glasswhale",
    "tech": "Final form",
    "note": "Huge and calm. Carries you across deep water.",
    "kind": "part",
    "by": "you",
    "from": "full"
   },
   "tide_b": {
    "id": "tide_b",
    "parent": "tide",
    "title": "Needlefin",
    "tech": "Final form",
    "note": "Small and very fast. Finds hidden caves.",
    "kind": "part",
    "by": "you",
    "from": "full"
   },
   "ember_q": {
    "id": "ember_q",
    "parent": "ember",
    "title": "What splits it",
    "tech": "Second choice",
    "note": "If you protected others, or attacked first.",
    "kind": "part",
    "by": "agent",
    "states": {
     "mid": "Counting again",
     "full": "Decided"
    },
    "done": true
   },
   "ember_a": {
    "id": "ember_a",
    "parent": "ember",
    "title": "Kilnback",
    "tech": "Final form",
    "note": "A walking forge. It repairs your tools.",
    "kind": "part",
    "by": "you",
    "from": "full"
   },
   "ember_b": {
    "id": "ember_b",
    "parent": "ember",
    "title": "Flarehorn",
    "tech": "Final form",
    "note": "All attack. Strong, but tires quickly.",
    "kind": "part",
    "by": "you",
    "from": "full"
   },
   "root_q": {
    "id": "root_q",
    "parent": "root",
    "title": "What splits it",
    "tech": "Second choice",
    "note": "If you planted, or defended.",
    "kind": "part",
    "by": "agent",
    "states": {
     "mid": "Counting again",
     "full": "Decided"
    },
    "done": true
   },
   "root_a": {
    "id": "root_a",
    "parent": "root",
    "title": "Elderstump",
    "tech": "Final form",
    "note": "Plants grow faster around it.",
    "kind": "part",
    "by": "you",
    "from": "full"
   },
   "root_b": {
    "id": "root_b",
    "parent": "root",
    "title": "Thornwall",
    "tech": "Final form",
    "note": "Stands still and blocks anything.",
    "kind": "part",
    "by": "you",
    "from": "full"
   },
   "f_ring": {
    "id": "f_ring",
    "parent": "fair",
    "title": "Tide beats Ember",
    "tech": "",
    "note": "Water cools it down.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "f_ring2": {
    "id": "f_ring2",
    "parent": "fair",
    "title": "Ember beats Root",
    "tech": "",
    "note": "Fire burns through moss.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "f_ring3": {
    "id": "f_ring3",
    "parent": "fair",
    "title": "Root beats Tide",
    "tech": "",
    "note": "Roots drink it dry.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "f_num": {
    "id": "f_num",
    "parent": "fair",
    "title": "By how much?",
    "tech": "",
    "note": "Too little and it doesn't matter. Too much and the match is over before it starts.",
    "kind": "part",
    "by": "agent",
    "gap": {
     "question": "How big should the advantage be?",
     "options": [
      "Small, so skill decides",
      "Medium",
      "Test it with players first"
     ]
    }
   }
  },
  "edges": [
   {
    "from": "peb",
    "to": "raise",
    "label": "Learns from",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "raise",
    "to": "pick",
    "label": "Time spent",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "pick",
    "to": "tide",
    "label": "Mostly water",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "pick",
    "to": "ember",
    "label": "Mostly fire",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "pick",
    "to": "root",
    "label": "Mostly forest",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "tide",
    "to": "fair",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "ember",
    "to": "fair",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "root",
    "to": "fair",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "undo",
    "to": "pick",
    "label": "Not decided",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "k_count",
    "to": "k_rule",
    "label": "Three totals",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "k_count",
    "to": "k_hint",
    "label": "Shows as",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "tide_q",
    "to": "tide_a",
    "label": "First",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "tide_q",
    "to": "tide_b",
    "label": "Second",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "ember_q",
    "to": "ember_a",
    "label": "First",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "ember_q",
    "to": "ember_b",
    "label": "Second",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "root_q",
    "to": "root_a",
    "label": "First",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "root_q",
    "to": "root_b",
    "label": "Second",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "f_ring",
    "to": "f_ring2",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "f_ring2",
    "to": "f_ring3",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "f_num",
    "to": "f_ring",
    "label": "Applies to all three",
    "line": "broken",
    "by": "agent"
   }
  ],
  "credit": "Written for abstractCORE. An original idea.",
  "time": {
   "on": true,
   "at": 0,
   "moments": [
    {
     "id": "egg",
     "name": "Egg"
    },
    {
     "id": "small",
     "name": "Young"
    },
    {
     "id": "mid",
     "name": "First change"
    },
    {
     "id": "full",
     "name": "Fully grown"
    }
   ]
  }
 }
},
{
 "id": "nigeria",
 "group": "Stories, games, research and systems",
 "card": {
  "title": "How Nigeria's government fits together",
  "about": "Three arms, what each one does, and how they hold each other back.",
  "credit": "Based on the 1999 Constitution. It has been amended, so check the current text."
 },
 "hello": "This lays out Nigeria’s federal government from the 1999 Constitution. Press “Technical” to see which section each part comes from.\n\nSlide the timeline to follow one bill from an idea to a law. The lines between the three arms are some of the ways they check each other.\n\nIt’s a simplified picture, not legal advice.",
 "main": null,
 "doc": {
  "id": "nigeria",
  "name": "Nigeria's government",
  "layers": [
   "The three arms",
   "Inside each arm",
   "Detail"
  ],
  "nodes": {
   "ppl": {
    "id": "ppl",
    "parent": null,
    "title": "The people",
    "tech": "Voters",
    "note": "Choose the President and the members of both houses.",
    "kind": "outside",
    "by": "agent",
    "x": 0,
    "y": 150,
    "done": true
   },
   "leg": {
    "id": "leg",
    "parent": null,
    "title": "The legislature",
    "tech": "Section 4",
    "note": "Makes the laws. It's called the National Assembly.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "states": {
     "idea": "Reads and debates it",
     "pass": "Agrees on one text",
     "sign": "Waits. It can still override a refusal",
     "law": "Can change the law later"
    },
    "done": true
   },
   "exe": {
    "id": "exe",
    "parent": null,
    "title": "The executive",
    "tech": "Section 5",
    "note": "Runs the government, led by the President, who can refuse to sign a bill.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 301,
    "states": {
     "idea": "Can propose bills too",
     "sign": "Has 30 days to sign or refuse",
     "law": "Puts it into action"
    },
    "done": true
   },
   "jud": {
    "id": "jud",
    "parent": null,
    "title": "The judiciary",
    "tech": "Section 6",
    "note": "The courts. They settle disputes, and can overrule the other two arms.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 150,
    "states": {
     "law": "Can strike it down if it breaks the Constitution"
    },
    "done": true
   },
   "con": {
    "id": "con",
    "parent": null,
    "title": "The Constitution",
    "tech": "Section 1",
    "note": "Above all three. Any law that goes against it doesn't stand.",
    "kind": "note",
    "by": "agent",
    "x": 1110,
    "y": 150,
    "done": true
   },
   "inec": {
    "id": "inec",
    "parent": null,
    "title": "The election body",
    "tech": "INEC, section 153",
    "note": "The Independent National Electoral Commission runs the elections.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 408,
    "done": true
   },
   "l_sen": {
    "id": "l_sen",
    "parent": "leg",
    "title": "The Senate",
    "tech": "Section 48",
    "note": "109 members: three from each of the 36 states, and one from Abuja.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "done": true
   },
   "l_rep": {
    "id": "l_rep",
    "parent": "leg",
    "title": "House of Representatives",
    "tech": "Section 49",
    "note": "360 members, each from an area with about the same number of people.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 237,
    "done": true
   },
   "l_bill": {
    "id": "l_bill",
    "parent": "leg",
    "title": "Turn a bill into law",
    "tech": "Section 58",
    "note": "Both houses must pass it, and then it goes to the President.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "done": true
   },
   "l_money": {
    "id": "l_money",
    "parent": "leg",
    "title": "Approve the budget",
    "tech": "Section 81",
    "note": "The President proposes the year's spending. The Assembly has to agree to it.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 237,
    "done": true
   },
   "l_probe": {
    "id": "l_probe",
    "parent": "leg",
    "title": "Look into problems",
    "tech": "Section 88",
    "note": "Can investigate, to make better laws or to expose corruption and waste.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "done": true
   },
   "l_out": {
    "id": "l_out",
    "parent": "leg",
    "title": "Remove a President",
    "tech": "Section 143",
    "note": "Only for gross misconduct. It takes an investigation and two-thirds of all members in each house.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 237,
    "done": true
   },
   "b_one": {
    "id": "b_one",
    "parent": "l_bill",
    "title": "Start in either house",
    "tech": "",
    "note": "A senator or a representative brings it in. It's debated and voted on.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "states": {
     "idea": "Here now",
     "pass": "Done",
     "sign": "Done",
     "law": "Done"
    },
    "done": true
   },
   "b_two": {
    "id": "b_two",
    "parent": "l_bill",
    "title": "Pass the other one",
    "tech": "",
    "note": "Both have to agree on the same words.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "states": {
     "pass": "Here now",
     "sign": "Done",
     "law": "Done"
    },
    "done": true
   },
   "b_pres": {
    "id": "b_pres",
    "parent": "l_bill",
    "title": "The President signs or refuses",
    "tech": "Assent",
    "note": "There are 30 days to decide.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "states": {
     "sign": "Here now",
     "law": "Done"
    },
    "done": true
   },
   "b_over": {
    "id": "b_over",
    "parent": "l_bill",
    "title": "Override a refusal",
    "tech": "Section 58(5)",
    "note": "If two-thirds of each house passes it again, it becomes law without a signature.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 258,
    "states": {
     "sign": "Only if refused"
    },
    "done": true
   },
   "b_law": {
    "id": "b_law",
    "parent": "l_bill",
    "title": "It's a law",
    "tech": "Act",
    "note": "Everyone is bound by it, and courts can be asked to test it.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 0,
    "states": {
     "law": "Here now"
    },
    "done": true
   },
   "x_pres": {
    "id": "x_pres",
    "parent": "exe",
    "title": "The President",
    "tech": "Sections 130 to 137",
    "note": "Head of state and of government. Four years at a time, and elected no more than twice.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "done": true
   },
   "x_vice": {
    "id": "x_vice",
    "parent": "exe",
    "title": "The Vice-President",
    "tech": "Section 141",
    "note": "Elected together with the President, and takes over if the office falls empty.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 237,
    "done": true
   },
   "x_min": {
    "id": "x_min",
    "parent": "exe",
    "title": "Ministers",
    "tech": "Section 147",
    "note": "Run the ministries. The Senate must confirm them, and every state must have at least one.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "done": true
   },
   "x_work": {
    "id": "x_work",
    "parent": "exe",
    "title": "The civil service",
    "tech": "Section 169",
    "note": "The people who do the daily work, whoever is in power.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "done": true
   },
   "j_sup": {
    "id": "j_sup",
    "parent": "jud",
    "title": "Supreme Court",
    "tech": "Section 230",
    "note": "The last word. The Chief Justice, and up to 21 other justices.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "done": true
   },
   "j_app": {
    "id": "j_app",
    "parent": "jud",
    "title": "Court of Appeal",
    "tech": "Section 237",
    "note": "Looks again at what lower courts decided.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "done": true
   },
   "j_high": {
    "id": "j_high",
    "parent": "jud",
    "title": "Federal and State High Courts",
    "tech": "Sections 249 and 270",
    "note": "Where many serious cases begin.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "done": true
   },
   "j_njc": {
    "id": "j_njc",
    "parent": "jud",
    "title": "National Judicial Council",
    "tech": "Section 153",
    "note": "Recommends who becomes a judge, and looks into complaints about them.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 237,
    "done": true
   },
   "j_pick": {
    "id": "j_pick",
    "parent": "jud",
    "title": "Choosing the Chief Justice",
    "tech": "Section 231",
    "note": "The Council recommends, the President appoints, and the Senate has to confirm.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 237,
    "done": true
   }
  },
  "edges": [
   {
    "from": "ppl",
    "to": "leg",
    "label": "Elect",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "ppl",
    "to": "exe",
    "label": "Elect",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "leg",
    "to": "exe",
    "label": "Approves its spending",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "exe",
    "to": "jud",
    "label": "Appoints top judges",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "leg",
    "to": "jud",
    "label": "Confirms top judges",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "con",
    "to": "jud",
    "label": "Guides",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "inec",
    "to": "ppl",
    "label": "Runs the vote",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "l_sen",
    "to": "l_bill",
    "label": "Votes on",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "l_rep",
    "to": "l_bill",
    "label": "Votes on",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "l_sen",
    "to": "l_money",
    "label": "",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "l_rep",
    "to": "l_money",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "l_money",
    "to": "l_probe",
    "label": "Watches how it's spent",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_one",
    "to": "b_two",
    "label": "Passed",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_two",
    "to": "b_pres",
    "label": "Agreed text",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_pres",
    "to": "b_law",
    "label": "Signed",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_pres",
    "to": "b_over",
    "label": "Refused",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "b_over",
    "to": "b_law",
    "label": "Two-thirds",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "x_pres",
    "to": "x_min",
    "label": "Nominates",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "x_vice",
    "to": "x_pres",
    "label": "Stands in for",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "x_min",
    "to": "x_work",
    "label": "Direct",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "j_high",
    "to": "j_app",
    "label": "Appeals go to",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "j_app",
    "to": "j_sup",
    "label": "Appeals go to",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "j_njc",
    "to": "j_pick",
    "label": "Recommends",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "j_pick",
    "to": "j_sup",
    "label": "Leads",
    "line": "solid",
    "by": "agent"
   }
  ],
  "credit": "Based on the 1999 Constitution. It has been amended, so check the current text.",
  "time": {
   "on": true,
   "at": 0,
   "moments": [
    {
     "id": "idea",
     "name": "A bill is proposed"
    },
    {
     "id": "pass",
     "name": "Both houses pass it"
    },
    {
     "id": "sign",
     "name": "On the President's desk"
    },
    {
     "id": "law",
     "name": "It becomes law"
    }
   ]
  }
 }
},
{
 "id": "shade",
 "group": "Stories, games, research and systems",
 "card": {
  "title": "A research question, planned out",
  "about": "Do street trees make a street feel cooler? How someone could find out.",
  "credit": "Written for abstractCORE. A plan, with no results."
 },
 "hello": "A small research plan: does a street with trees feel cooler to walk down than one without?\n\nThere are no results here, because nothing has been measured. It shows how a question turns into something you can test, and where it could fool you.\n\nTry “What could fool us”, then slide the timeline from the plan to the write-up.",
 "main": null,
 "doc": {
  "id": "shade",
  "name": "Do trees cool a street?",
  "layers": [
   "The study",
   "Inside each part"
  ],
  "nodes": {
   "q": {
    "id": "q",
    "parent": null,
    "title": "The question",
    "tech": "Research question",
    "note": "Does a street with trees feel cooler to walk down than one without?",
    "kind": "part",
    "by": "you",
    "x": 370,
    "y": 0,
    "states": {
     "plan": "Being sharpened",
     "out": "Fixed",
     "read": "Fixed",
     "tell": "Answered, or not"
    }
   },
   "why": {
    "id": "why",
    "parent": null,
    "title": "Why it matters",
    "tech": "Motivation",
    "note": "People walk to school and work in the heat. Trees are one of the few things a street can add.",
    "kind": "part",
    "by": "you",
    "x": 0,
    "y": 0
   },
   "known": {
    "id": "known",
    "parent": null,
    "title": "What's already known",
    "tech": "Literature review",
    "note": "Read what others measured before measuring again.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 290,
    "states": {
     "plan": "Reading",
     "read": "Compared with what we found",
     "tell": "Cited"
    },
    "gap": {
     "question": "Which city or climate should the reading focus on?",
     "options": [
      "Hot and humid, like Lagos",
      "Hot and dry",
      "Any, then compare"
     ]
    }
   },
   "guess": {
    "id": "guess",
    "parent": null,
    "title": "What we expect",
    "tech": "Hypothesis",
    "note": "Cooler in the afternoon, with little difference at night.",
    "kind": "part",
    "by": "you",
    "x": 740,
    "y": 0,
    "states": {
     "plan": "Written down first, so it can't be bent later",
     "out": "Not touched",
     "read": "Checked",
     "tell": "Reported, even if wrong"
    }
   },
   "how": {
    "id": "how",
    "parent": null,
    "title": "How we'll find out",
    "tech": "Method",
    "note": "Pairs of similar streets, one with trees and one without, measured at the same time.",
    "kind": "part",
    "by": "you",
    "x": 1110,
    "y": 0,
    "states": {
     "plan": "Designed",
     "out": "Running",
     "read": "Done",
     "tell": "Described so others can repeat it"
    }
   },
   "trap": {
    "id": "trap",
    "parent": null,
    "title": "What could fool us",
    "tech": "Confounders",
    "note": "Things other than trees that could make a street cooler.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 290,
    "states": {
     "plan": "Listed",
     "out": "Watched for",
     "read": "Checked again",
     "tell": "Admitted"
    },
    "done": true
   },
   "read": {
    "id": "read",
    "parent": null,
    "title": "Reading the numbers",
    "tech": "Analysis",
    "note": "Compare each pair, then all the pairs together.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 290,
    "states": {
     "plan": "Decided before measuring",
     "read": "Working",
     "tell": "Shown in full"
    },
    "done": true
   },
   "tell": {
    "id": "tell",
    "parent": null,
    "title": "Telling people",
    "tech": "Write-up",
    "note": "One page for the city, and one paper for researchers.",
    "kind": "part",
    "by": "you",
    "x": 1110,
    "y": 548,
    "states": {
     "tell": "Being written"
    }
   },
   "h_pair": {
    "id": "h_pair",
    "parent": "how",
    "title": "Choose the streets",
    "tech": "Sampling",
    "note": "Same width, same direction, same kind of traffic. Only the trees differ.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "h_num": {
    "id": "h_num",
    "parent": "how",
    "title": "How many pairs?",
    "tech": "Sample size",
    "note": "Too few, and one odd street decides the answer.",
    "kind": "part",
    "by": "agent",
    "gap": {
     "question": "How many pairs of streets can you really visit?",
     "options": [
      "About 5",
      "About 10",
      "20 or more"
     ]
    }
   },
   "h_what": {
    "id": "h_what",
    "parent": "how",
    "title": "What to measure",
    "tech": "Variables",
    "note": "Air temperature, humidity, wind, and the heat coming off the ground.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "h_ask": {
    "id": "h_ask",
    "parent": "how",
    "title": "Ask people walking by",
    "tech": "Survey",
    "note": "“How hot does it feel?” A thermometer can't answer that.",
    "kind": "part",
    "by": "you"
   },
   "h_when": {
    "id": "h_when",
    "parent": "how",
    "title": "When",
    "tech": "Schedule",
    "note": "Morning, mid-afternoon and after dark, both streets at once.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "t_shade": {
    "id": "t_shade",
    "parent": "trap",
    "title": "Shade from buildings",
    "tech": "",
    "note": "A tall building cools a street too.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "t_road": {
    "id": "t_road",
    "parent": "trap",
    "title": "The road surface",
    "tech": "",
    "note": "Dark tarmac holds more heat than pale concrete.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "t_pick": {
    "id": "t_pick",
    "parent": "trap",
    "title": "Greener streets are often richer",
    "tech": "",
    "note": "They may differ in many other ways.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "t_day": {
    "id": "t_day",
    "parent": "trap",
    "title": "One strange day",
    "tech": "",
    "note": "Rain the night before changes everything.",
    "kind": "part",
    "by": "agent",
    "done": true
   },
   "t_fix": {
    "id": "t_fix",
    "parent": "trap",
    "title": "What we do about it",
    "tech": "Controls",
    "note": "Match the streets, repeat on different days, and write down what we couldn't match.",
    "kind": "part",
    "by": "agent",
    "done": true
   }
  },
  "edges": [
   {
    "from": "why",
    "to": "q",
    "label": "Leads to",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "q",
    "to": "guess",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "known",
    "to": "guess",
    "label": "Informs",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "guess",
    "to": "how",
    "label": "Tested by",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "trap",
    "to": "how",
    "label": "Shapes",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "how",
    "to": "read",
    "label": "Measurements",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "read",
    "to": "tell",
    "label": "What it shows",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "trap",
    "to": "read",
    "label": "Weakens",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "h_pair",
    "to": "h_num",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "h_num",
    "to": "h_when",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "h_when",
    "to": "h_what",
    "label": "Each visit",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "h_when",
    "to": "h_ask",
    "label": "Each visit",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "t_shade",
    "to": "t_fix",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "t_road",
    "to": "t_fix",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "t_pick",
    "to": "t_fix",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "t_day",
    "to": "t_fix",
    "label": "",
    "line": "solid",
    "by": "agent"
   }
  ],
  "credit": "Written for abstractCORE. A plan, with no results.",
  "time": {
   "on": true,
   "at": 0,
   "moments": [
    {
     "id": "plan",
     "name": "Planning"
    },
    {
     "id": "out",
     "name": "Measuring"
    },
    {
     "id": "read",
     "name": "Making sense"
    },
    {
     "id": "tell",
     "name": "Writing it up"
    }
   ]
  }
 }
});
