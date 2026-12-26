"""Builds app/samples-ideas.js: projects that are ideas, stories or systems rather than code. Usage: python3 scripts/build_idea_samples.py"""
import json, os
from samplekit import Sample, write
EX = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "examples")
OURS = "Written for abstractCORE."

# ---------------------------------------------------------------- the store, in plain words
p = Sample("clothes", "Software", "A clothing store, in plain words", "The same kind of store, described by someone who doesn't write code.", "From the first Idea tree demo.",
  "An online clothing store", ["What it does", "The details", "Finer details"],
  "This store was described by someone who designs clothes and doesn’t write code. Everything is in their words, and nothing technical is asked of them.\n\nGreen parts are what they said. Purple parts are what the agent filled in. Red marks are questions only they can answer.\n\nTry this: double-click “Buy and pay”, then “Delivery”. After that, open “Threadline” to see a store like this from a programmer’s side.")
n, e = p.n, p.e
n("browse", None, "Browse my clothes", "", "How people look through what I sell.", by="you", at=(0, 0))
n("buy", None, "Buy and pay", "", "Checkout, payment and delivery.", by="you", at=(1, 0))
n("acct", None, "Have an account", "", "Signing in and saved details.", by="you", at=(2, 1.4))
n("track", None, "Track their order", "", "After someone has paid.", by="you", at=(2, 0))
n("fav", None, "Save favourites", "", "A wishlist for later. Kept on their own device, so no account is needed.", by="you", at=(1, 1.4))
n("rev", None, "Leave reviews", "", "What other shoppers say.", by="you", gap=("Who can leave a review?", "Anyone", "Only people who bought the item"), at=(3, 0))
n("admin", None, "Manage my store", "", "Your side of it: add clothes, watch stock and see orders. It wasn't on the list, but every store needs one.", at=(0, 1.4))
n("where", None, "Where it lives", "", "A website first. A phone app could come later.", kind="note", by="you", at=(3, 1.3))
e(("browse", "buy", "Found something"), ("buy", "track", "Paid"), ("acct", "buy", "Remembers them", "thin"), ("fav", "buy", "Comes back to", "thin"), ("track", "rev", "Once it arrives"), ("admin", "browse", "Adds clothes"), ("track", "acct", "Kept in", "thin"))
n("b_find", "browse", "Finding things", "", "By category, or with a search bar.", by="you")
n("b_photo", "browse", "Photos", "", "A few of each item, from different angles.", by="you")
n("b_size", "browse", "Size guide", "", "A chart people can read. Clothes come back less often when sizes are explained.")
n("b_out", "browse", "When a size sells out", "", "It happens to every popular item.", gap=("What should people see when a size is gone?", "Hide that size", "Show it as sold out", "Let them ask to be told when it's back"))
e(("b_find", "b_photo", "Opens"), ("b_photo", "b_size", "Will it fit?"), ("b_size", "b_out", "If it's gone", "broken"))
n("y_cart", "buy", "The cart", "", "Holds what they picked until they're ready.", at=(0, 0))
n("y_code", "buy", "Discount codes", "", "Money off at checkout, for launches and sales.", gap=("Can someone use more than one code at once?", "No, one code per order", "Yes, they can combine codes"), at=(1, 0))
n("y_del", "buy", "Delivery", "", "Getting orders to people, by courier.", by="you", at=(2, 0))
n("y_pay", "buy", "Payment", "", "How the money reaches me.", by="you", gap=("How will you get paid?", "Card payments online", "Bank transfer", "Pay on delivery"), at=(2, 1.35))
n("y_fail", "buy", "If payment fails", "", "The cart is kept, so they can try again without starting over.", at=(1, 1.35))
n("y_rec", "buy", "Receipt", "", "Sent after every order, as proof of what they bought.", at=(3, 1.35))
e(("y_cart", "y_code"), ("y_code", "y_del"), ("y_del", "y_pay", "Full price"), ("y_pay", "y_rec", "Paid"), ("y_pay", "y_fail", "Didn't work", "broken"), ("y_fail", "y_cart", "Back to", "thin"))
n("d_fee", "y_del", "The fee", "", "What delivery costs the shopper.", by="you", gap=("In your own words, how much is delivery?", ))
n("d_free", "y_del", "Free delivery", "", "Free above a certain amount.", by="you", gap=("Does that amount count before or after discounts?", "Before discounts", "After discounts"))
n("d_far", "y_del", "How far", "", "Across the country.", by="you")
e(("d_far", "d_fee", "Changes"), ("d_free", "d_fee", "Cancels", "broken"))
n("a_in", "acct", "Signing in", "", "A code sent to their email, so there's no password to forget.")
n("a_guest", "acct", "Buying without one", "", "Some people won't want to sign up.", gap=("Can people buy without an account?", "Yes, as a guest", "No, they sign up first"))
n("a_del", "acct", "Leaving", "", "People can ask for their details to be removed.", gap=("If someone asks you to delete their details, what do you keep?", "Delete everything", "Keep order records, delete the rest"))
e(("a_guest", "a_in", "Or"), ("a_in", "a_del", "One day", "thin"))
n("t_news", "track", "Updates", "", "Sent by email and WhatsApp.", by="you")
n("t_can", "track", "Changing their mind", "", "Cancelling after they've paid.", gap=("Can they cancel after paying?", "No", "Yes, until it ships", "Yes, within a set time"))
n("t_ret", "track", "Sending it back", "", "When it doesn't fit.", gap=("Do you accept returns?", "No returns", "Exchanges only", "Returns with a refund"))
e(("t_news", "t_can", "Before it ships"), ("t_news", "t_ret", "After it arrives"))
n("m_add", "admin", "Add clothes", "", "One at a time, with a simple form.")
n("m_stock", "admin", "Stock", "", "How many are left in each size.")
n("m_ord", "admin", "Orders", "", "What to pack today.")
e(("m_add", "m_stock", "Starts the count"), ("m_ord", "m_stock", "Takes away from"))
clothes = p

# ---------------------------------------------------------------- stem separation
code = {k: v["code"] for k, v in json.load(open(f"{EX}/stem-splitter.acore.json"))["nodes"].items() if v.get("code")}
strip = lambda k: "\n".join(l for l in code[k]["source"].split("\n") if not l.startswith("//"))
p = Sample("stems", "Software", "A tool that splits songs", "Pull a song apart into vocals, drums, bass and the rest.", "From the first Idea graph studio demo. The code is a sketch.",
  "A stem separation tool", ["The tool", "Inside each part", "Steps"],
  "This is the stem separation tool from the first Idea graph studio demo.\n\nThe heart of it is one real choice: send the song to a service online, or split it on the person’s own computer. Double-click “Split into stems” to see both ways side by side.\n\nThe little code here is a sketch to show the idea, not a finished program.")
n, e = p.n, p.e
n("load", None, "Load a song", "File reader", "WAV, MP3 and FLAC, which covers almost every song people have.", by="you")
n("split", None, "Split into stems", "Source separation", "Vocals, drums, bass and everything else, as separate tracks.", by="you", gap=("Where should the splitting happen?", "Online, with a service", "On the person's own computer", "Let them choose"))
n("listen", None, "Listen to each stem", "Mixer", "Solo or mute each one, and see its waveform.", by="you")
n("save", None, "Save the stems", "Export", "Each stem as its own WAV file, named after the song.", by="you")
n("plug", None, "Works as a plugin", "Audio plugin", "Runs inside music software, so producers can split a track without leaving their session.", gap=("Which music software should it work in?", "Ableton, FL Studio and others (VST3)", "Logic Pro (AU)", "Both"))
e(("load", "split", "The song"), ("split", "listen", "Four stems"), ("listen", "save", "Happy with it"), ("plug", "split", "Another way in", "broken"))
n("o_up", "split", "Way 1: send it online", "Separation API", "Fastest to build. It costs money per song, needs internet, and the song leaves their computer.", kind="outside", at=(0, 0))
n("o_back", "split", "Four stems come back", "", "Vocals, drums, bass and other.", at=(1, 0))
n("l_model", "split", "Way 2: use a model here", "Local model", "Private and free to run, but the model makes the download much bigger.", by="you", at=(0, 1.2))
n("l_lib", "split", "Model runtime library", "Library", "A ready-made library that runs AI models on a computer.", kind="outside", at=(0, 2.4))
n("l_run", "split", "Work in 10-second pieces", "Chunking", "Shows progress as it goes and keeps memory use low.", by="you", code=strip("s-run"), lang="cpp", at=(1, 1.2))
n("l_gpu", "split", "Use the graphics card", "GPU", "Much faster if there is one. Falls back to the processor.", by="you", at=(1, 2.4))
n("bleed", "split", "Reduce bleed", "Post-processing", "Lowers what each stem picks up from the others, such as faint drums in the vocals.", at=(2, .6))
n("back", "split", "Lead and backing vocals", "", "Two vocal stems instead of one. Useful for remixes and karaoke.", at=(3, .6))
e(("o_up", "o_back", "Waits for"), ("o_back", "bleed"), ("l_model", "l_run", "Runs on"), ("l_lib", "l_model", "Opens", "thin"), ("l_gpu", "l_run", "Speeds up", "thin"), ("l_run", "bleed", "Four stems"), ("bleed", "back", "Could also", "broken"))
n("b_open", "l_lib", "Load a model file", "loadModel", "Opens the file and gets it ready.")
n("b_run", "l_lib", "Run it on some audio", "run", "Sound goes in as numbers, and four sets of numbers come out.", code=strip("l2"), lang="cpp")
n("b_dev", "l_lib", "Choose what runs it", "setDevice", "The processor or the graphics card.")
e(("b_open", "b_run", "The model"), ("b_dev", "b_run", "Where", "thin"))
n("p_list", "plug", "Shows up in the plugin list", "", "People add it to a track like any other effect.")
n("p_in", "plug", "Takes sound from its track", "", "There's no file to load.")
n("p_out", "plug", "Sends each stem to its own track", "", "So people can mix them right away.")
e(("p_list", "p_in", "Added"), ("p_in", "p_out", "Split"))
n("v_wave", "listen", "See the sound", "Waveform", "A picture of each stem, to jump to any moment.")
n("v_solo", "listen", "Solo and mute", "", "Hear one alone, or drop one out.")
e(("v_wave", "v_solo"))
stems = p

# ---------------------------------------------------------------- retopology
p = Sample("retopo", "Software", "A retopology tool that thinks like an artist", "AI rebuilds a messy 3D model, and the artist keeps the final say.", OURS + " An idea, not a finished tool.",
  "Artist-led retopology", ["The tool", "Steps", "Finer steps"],
  "An idea for a tool that rebuilds a dense 3D model as a clean one that’s ready to animate. It works in the order an artist would: understand it, take it apart, finish the hidden bits, then rebuild.\n\nTry this path:\n1. Double-click “Rebuild each piece”\n2. Go into “Follow how it moves”\n3. Slide the timeline to see the same model at each stage\n\nRed marks are real open questions.",
  moments=[("raw", "Raw model"), ("parts", "Taken apart"), ("whole", "Completed"), ("clean", "Rebuilt")])
n, e = p.n, p.e
n("mesh", None, "The messy model", "High-poly mesh", "A sculpt, a scan or something an AI made.", by="you", states=("Millions of tiny triangles, all one lump", "Separate pieces with holes where they met", "Whole pieces, still dense", "Light and clean, ready to rig"), at=(0, 0))
n("know", None, "Understand what it is", "Recognition", "Is it a person, a chair, a jacket? The answer changes every step after this.", by="you", states=("Working", "Done", "Done", "Done"), at=(1, 0))
n("sep", None, "Take it apart", "Segmentation", "Splits it into the pieces an artist would model on their own.", by="you", states=("Waiting", "Done", "Done", "Done"), at=(2, 0))
n("fill", None, "Finish the hidden bits", "Completion", "Once a jacket comes off, there's a hole behind it. This makes each piece whole.", by="you", states=("Waiting", "Waiting", "Done", "Done"), at=(3, 0))
n("build", None, "Rebuild each piece", "Retopology", "Lays a clean new surface over each one.", by="you", states=("Waiting", "Waiting", "Waiting", "Done"), at=(3, 1.45))
n("look", None, "The artist decides", "Review", "Every step can be stopped, corrected and carried on. The tool suggests and the artist has the final say.", by="you", at=(2, 1.45))
n("out", None, "Send it on", "Export", "Back to whatever they work in.", gap=("Which file types matter most?", "FBX", "glTF", "OBJ", "All of them"), at=(1, 1.45))
e(("mesh", "know", "Opens"), ("know", "sep", "What it is"), ("sep", "fill", "Pieces"), ("fill", "build", "Whole pieces"), ("build", "look", "For checking"), ("look", "out", "Approved"), ("look", "sep", "Try that part again", "broken"))
n("k_kind", "know", "What kind of thing?", "Classification", "Something that bends, or something hard like metal.")
n("k_move", "know", "Will it move?", "Purpose", "A model that's animated needs loops where it bends. A prop doesn't.", gap=("Should the tool ask what the model is for, or work it out?", "Ask every time", "Guess, then let them correct it"))
e(("k_kind", "k_move"))
n("s_find", "sep", "Find the edges between things", "Boundaries", "Where skin meets cloth, or a button meets a shirt.")
n("s_name", "sep", "Name each piece", "Labels", "Head, jacket, left boot. Names carry through to the final file.")
n("s_fix", "sep", "Let the artist repaint", "Correction", "Brush over anything it got wrong.", by="you")
e(("s_find", "s_name", "Pieces"), ("s_name", "s_fix", "Checked by"))
n("f_guess", "fill", "Work out what's missing", "Shape completion", "Uses the other side, or the shape around the hole.")
n("f_mark", "fill", "Mark what was guessed", "Confidence", "Guessed areas are shown in another colour, so nothing made up passes as real.")
e(("f_guess", "f_mark", "Always"))
n("b_flow", "build", "Follow how it moves", "Edge flow", "Rings around eyes, mouth and joints, so it bends without breaking.", by="you", at=(0, 0))
n("b_count", "build", "Spend detail where it counts", "Polygon budget", "More on the face and hands, less on the back of a coat.", gap=("Who sets the number of polygons?", "The artist types it", "Pick a target, such as mobile or film", "The tool suggests one"), at=(0, 1.2))
n("b_lay", "build", "Lay the new surface", "Quad layout", "Mostly four-sided faces, sitting on the old shape.", at=(1, 0.5))
n("b_test", "build", "Bend it and see", "Deformation test", "Moves it through a few poses and marks where it pinches.", at=(2, 0.5))
e(("b_flow", "b_lay", "Where the rings go"), ("b_count", "b_lay", "How many"), ("b_lay", "b_test", "A clean model"), ("b_test", "b_flow", "Fix the pinches", "broken"))
n("w_joint", "b_flow", "Around joints", "", "At least three rings at an elbow or a knee, so it folds cleanly.")
n("w_face", "b_flow", "Around the face", "", "Circles around the eyes and mouth, because that's how the muscles pull.")
n("w_draw", "b_flow", "Drawn by hand", "Guide curves", "The artist can draw a line and the surface follows it.", by="you")
e(("w_draw", "w_joint", "Overrides"), ("w_draw", "w_face", "Overrides"))
retopo = p

# ---------------------------------------------------------------- Dracula
p = Sample("dracula", "Stories, games, research and systems", "Dracula, and how everyone changes", "Characters, ages, powers and rules, and what each one is like as the story moves.", "From Bram Stoker's novel, 1897.",
  "Dracula, character by character", ["The people", "What they're made of", "Detail"],
  "This is Bram Stoker’s Dracula, laid out the way a writer might keep track of a story. It gives away the ending.\n\nSlide the timeline at the bottom and watch each person change: who grows younger, who falls ill, who loses hope.\n\nThen double-click “Count Dracula” to see what he can do, what stops him, and when each one matters.",
  moments=[("castle", "The castle"), ("whitby", "Whitby"), ("london", "London"), ("hunt", "The hunt"), ("chase", "The last chase")])
n, e = p.n, p.e
n("drac", None, "Count Dracula", "Centuries old", "A nobleman from Transylvania who wants a new country to feed on.", states=("An old man with white hair, a careful host", "Arrives by ship, in the shape of a great dog", "Looks younger, and moves through the city", "Loses his hiding places one by one", "Flees home in a box of earth, and is destroyed"), at=(1, 0))
n("jon", None, "Jonathan Harker", "A young solicitor", "Goes to Transylvania to sell a house, and finds he's a prisoner.", states=("Starts as a guest, ends up locked in", "Missing. Then found ill in Budapest", "Married and home, but doubting his own mind", "Learns it was all real, and gets his nerve back", "Strikes one of the two final blows"), at=(0, 0))
n("mina", None, "Mina Harker", "Mina Murray at first", "Jonathan's fiancée, then his wife. She gathers everyone's diaries into one record.", states=("Waiting for his letters", "Watches Lucy sleepwalk", "Types up the diaries that explain everything", "Attacked by Dracula, and starting to change", "Uses her link to him to help track him, then is freed"), at=(0, 1.35))
n("lucy", None, "Lucy Westenra", "19, about to turn 20", "Mina's friend. Three men propose to her on the same day.", states=("Happy, and choosing Arthur", "Sleepwalks, and is bitten", "Fades in spite of every effort, and dies", "Rises as a vampire, then is laid to rest", ""), at=(1, 1.35))
n("van", None, "Van Helsing", "Professor", "Seward's old teacher. He's the first to understand what they're facing.", states=("", "", "Called in to treat Lucy, and suspects the truth", "Leads the hunt", "Goes ahead to the castle with Mina"), since="london", at=(3, 0))
n("team", None, "The three who loved Lucy", "Seward, Arthur, Quincey", "A doctor, a lord and a Texan. Losing her makes them hunters.", states=("Rivals, and still friends", "Arthur is engaged to her", "Each gives his own blood to save her", "Swear to end it together", "All ride for the castle. Quincey doesn't live"), at=(2, 1.35))
n("ren", None, "Renfield", "59, a patient", "Lives in Seward's asylum and eats flies, spiders and birds.", states=("Collects flies", "Grows restless as Dracula comes near", "Calls for his master", "Tries to protect Mina, and is killed for it", ""), at=(2, 0), until="hunt")
n("rec", None, "The diaries", "How it's told", "The whole book is letters, diaries and cuttings. Nobody sees the full picture until they're put together.", kind="note", at=(3, 1.35))
e(("drac", "jon", "Keeps prisoner"), ("jon", "mina", "Loves"), ("mina", "lucy", "Friends"), ("drac", "lucy", "Feeds on", "glow"), ("team", "lucy", "Love"), ("ren", "drac", "Serves", "thin"), ("van", "team", "Teaches"), ("van", "drac", "Hunts", "broken"), ("rec", "van", "Shows him the truth", "thin"))
n("d_can", "drac", "What he can do", "Powers", "The more he feeds, the stronger and younger he gets.", at=(1, 0))
n("d_cant", "drac", "What stops him", "Limits", "He's bound by rules, and that's the only reason he can be beaten.", at=(1, 1.2))
n("d_want", "drac", "What he wants", "Goal", "A crowded new city, where nobody believes in him.", at=(0, 0))
n("d_age", "drac", "His age", "Appearance", "He looks as young as he is well fed.", states=("White-haired and old", "Getting stronger", "Dark-haired. Jonathan barely recognises him", "Still young, now with a scarred forehead", "At peace in his last moment"), at=(2, 0))
n("d_home", "drac", "Fifty boxes of earth", "Resting places", "He has to rest in the soil of his homeland, so he ships it with him.", states=("Being filled at the castle", "Landed at Whitby", "Spread around London", "Found and spoiled, all but one", "He travels home inside the last one"), at=(2, 1.2))
e(("d_want", "d_can", "Feeds"), ("d_can", "d_age", "Changes"), ("d_cant", "d_home", "Why he needs them"), ("d_cant", "d_can", "Holds back", "broken"))
n("c_shape", "d_can", "Change shape", "", "A wolf, a bat, or mist.", at=(0, 0))
n("c_strong", "d_can", "Great strength", "", "Van Helsing puts it at twenty men.", at=(1, 0))
n("c_beast", "d_can", "Command animals", "", "Wolves, rats and bats obey him.", at=(2, 0))
n("c_storm", "d_can", "Raise storms and fog", "", "Within limits, and only around him.", states=("", "Brings the ship in through a storm", "", "", "Hides in fog on the way home"), at=(0.5, 1))
n("c_mind", "d_can", "Reach into minds", "", "It works both ways. That's how Mina can sense where he is.", states=("", "Calls Lucy out at night", "Calls to Renfield", "Ties Mina to him", "She turns it against him"), at=(1.5, 1))
n("l_in", "d_cant", "He must be invited", "", "Just the first time. After that he can come as he likes.", at=(0, 0))
n("l_day", "d_cant", "Weak by day", "", "He can walk in daylight, but his powers leave him.", at=(1, 0))
n("l_turn", "d_cant", "Only at certain moments", "", "By day he can change shape only at noon, or exactly at sunrise or sunset.", at=(2, 0))
n("l_water", "d_cant", "Running water", "", "He can cross it only at the turn of the tide.", at=(0.5, 1))
n("l_holy", "d_cant", "Garlic and holy things", "", "They hold him back, but don't destroy him.", at=(1.5, 1))
n("t_sew", "team", "Dr John Seward", "29", "Runs the asylum and keeps his diary on a phonograph.")
n("t_art", "team", "Arthur Holmwood", "Later Lord Godalming", "The one Lucy chose.", states=("Accepted by Lucy", "Called away by his father's illness", "Loses his father and Lucy within days", "Is the one who sets her free", "Rides with Jonathan and the others"))
n("t_quin", "team", "Quincey Morris", "From Texas", "Cheerful, brave and good with a knife.", states=("Turned down, and stays a friend", "", "Gives blood for Lucy", "Joins the hunt", "Strikes the other final blow, and dies of his wounds"))
e(("t_sew", "t_art", "Old friends"), ("t_art", "t_quin", "Old friends"))
dracula = p

# ---------------------------------------------------------------- creature game
RULE = '''-- Decides what a creature becomes, from how its player has raised it.
local function choosePath(time)
  local best, most = "root", time.forest
  if time.water > most then best, most = "tide", time.water end
  if time.fire > most then best, most = "ember", time.fire end
  return best
end'''
p = Sample("creature", "Stories, games, research and systems", "A creature that grows three ways", "A game idea where how you raise it decides what it becomes.", OURS + " An original idea.",
  "The Pebblekin game", ["The game", "Paths and rules", "Detail"],
  "An original game idea: you raise a small stone creature called a Pebblekin, and what you do with it decides what it turns into.\n\nSlide the timeline to see all three paths grow side by side. Then double-click “The Tide path”, or go into “How it chooses” to find the rule written as code.\n\nRed marks are choices the designer still has to make.",
  moments=[("egg", "Egg"), ("small", "Young"), ("mid", "First change"), ("full", "Fully grown")])
n, e = p.n, p.e
n("peb", None, "Pebblekin", "The creature", "Round, curious and made of stone. It copies whoever raises it.", by="you", states=("A warm, smooth stone", "Rolls after you everywhere", "Picks a path", "One of six final forms"), at=(0, 0))
n("raise", None, "How you raise it", "Player choices", "Where you take it, what you feed it and how you play.", by="you", states=("Keep it warm", "Counts the most", "Still matters", "No longer changes it"), at=(0, 1.3))
n("pick", None, "How it chooses", "Evolution rule", "It becomes the thing it spent most time around.", states=("", "Counting quietly", "Decides", ""), at=(1, 0.65))
n("tide", None, "The Tide path", "Water", "Smooth and quick. For players who explore.", by="you", states=("", "", "Rillkin: smooth, blue and slippery", "Splits into two forms"), at=(2, -0.7))
n("ember", None, "The Ember path", "Fire", "Cracked and glowing. For players who fight.", by="you", states=("", "", "Cinderkin: warm to touch, quick to anger", "Splits into two forms"), at=(2, 0.65))
n("root", None, "The Root path", "Forest", "Slow and mossy. For players who build.", by="you", states=("", "", "Mosskin: small plants grow on its back", "Splits into two forms"), at=(2, 2))
n("fair", None, "Keeping it fair", "Balance", "Each path beats one and loses to another, so none is simply best.", at=(3, 0.65))
n("undo", None, "Changing your mind", "", "Players will ask for this.", gap=("Can a player go back and choose another path?", "Never. That's what makes it matter", "Once, at a price", "Any time"), at=(1, 1.95))
e(("peb", "raise", "Learns from"), ("raise", "pick", "Time spent"), ("pick", "tide", "Mostly water"), ("pick", "ember", "Mostly fire"), ("pick", "root", "Mostly forest"), ("tide", "fair"), ("ember", "fair"), ("root", "fair"), ("undo", "pick", "Not decided", "broken"))
n("k_count", "pick", "Count the time", "Timers", "Adds up the minutes spent near water, fire and forest. The player never sees the numbers.")
n("k_rule", "pick", "Take the biggest", "choosePath", "The largest one wins. If it's a tie, forest comes first, then water.", code=RULE, lang="lua")
n("k_hint", "pick", "Drop hints", "Feedback", "Its colour slowly shifts, so the change isn't a shock.")
e(("k_count", "k_rule", "Three totals"), ("k_count", "k_hint", "Shows as"))
for k, a, b, w in (("tide", ("Glasswhale", "Huge and calm. Carries you across deep water."), ("Needlefin", "Small and very fast. Finds hidden caves."), "If you explored together, or alone"),
                   ("ember", ("Kilnback", "A walking forge. It repairs your tools."), ("Flarehorn", "All attack. Strong, but tires quickly."), "If you protected others, or attacked first"),
                   ("root", ("Elderstump", "Plants grow faster around it."), ("Thornwall", "Stands still and blocks anything."), "If you planted, or defended")):
    n(k + "_q", k, "What splits it", "Second choice", w + ".", states=("", "", "Counting again", "Decided"))
    n(k + "_a", k, a[0], "Final form", a[1], by="you", since="full"); n(k + "_b", k, b[0], "Final form", b[1], by="you", since="full")
    e((k + "_q", k + "_a", "First"), (k + "_q", k + "_b", "Second"))
n("f_ring", "fair", "Tide beats Ember", "", "Water cools it down.")
n("f_ring2", "fair", "Ember beats Root", "", "Fire burns through moss.")
n("f_ring3", "fair", "Root beats Tide", "", "Roots drink it dry.")
n("f_num", "fair", "By how much?", "", "Too little and it doesn't matter. Too much and the match is over before it starts.", gap=("How big should the advantage be?", "Small, so skill decides", "Medium", "Test it with players first"))
e(("f_ring", "f_ring2"), ("f_ring2", "f_ring3"), ("f_num", "f_ring", "Applies to all three", "broken"))
creature = p

# ---------------------------------------------------------------- Nigeria
p = Sample("nigeria", "Stories, games, research and systems", "How Nigeria's government fits together", "Three arms, what each one does, and how they hold each other back.", "Based on the 1999 Constitution. It has been amended, so check the current text.",
  "Nigeria's government", ["The three arms", "Inside each arm", "Detail"],
  "This lays out Nigeria’s federal government from the 1999 Constitution. Press “Technical” to see which section each part comes from.\n\nSlide the timeline to follow one bill from an idea to a law. The lines between the three arms are some of the ways they check each other.\n\nIt’s a simplified picture, not legal advice.",
  moments=[("idea", "A bill is proposed"), ("pass", "Both houses pass it"), ("sign", "On the President's desk"), ("law", "It becomes law")])
n, e = p.n, p.e
n("ppl", None, "The people", "Voters", "Choose the President and the members of both houses.", kind="outside", at=(0, 0.7))
n("leg", None, "The legislature", "Section 4", "Makes the laws. It's called the National Assembly.", states=("Reads and debates it", "Agrees on one text", "Waits. It can still override a refusal", "Can change the law later"), at=(1, 0))
n("exe", None, "The executive", "Section 5", "Runs the government, led by the President, who can refuse to sign a bill.", states=("Can propose bills too", "", "Has 30 days to sign or refuse", "Puts it into action"), at=(1, 1.4))
n("jud", None, "The judiciary", "Section 6", "The courts. They settle disputes, and can overrule the other two arms.", states=("", "", "", "Can strike it down if it breaks the Constitution"), at=(2, 0.7))
n("con", None, "The Constitution", "Section 1", "Above all three. Any law that goes against it doesn't stand.", kind="note", at=(3, 0.7))
n("inec", None, "The election body", "INEC, section 153", "The Independent National Electoral Commission runs the elections.", at=(0, 1.9))
e(("ppl", "leg", "Elect"), ("ppl", "exe", "Elect"), ("leg", "exe", "Approves its spending"), ("exe", "jud", "Appoints top judges"), ("leg", "jud", "Confirms top judges"), ("con", "jud", "Guides", "thin"), ("inec", "ppl", "Runs the vote", "thin"))
n("l_sen", "leg", "The Senate", "Section 48", "109 members: three from each of the 36 states, and one from Abuja.", at=(0, 0))
n("l_rep", "leg", "House of Representatives", "Section 49", "360 members, each from an area with about the same number of people.", at=(0, 1.1))
n("l_bill", "leg", "Turn a bill into law", "Section 58", "Both houses must pass it, and then it goes to the President.", at=(1, 0))
n("l_money", "leg", "Approve the budget", "Section 81", "The President proposes the year's spending. The Assembly has to agree to it.", at=(1, 1.1))
n("l_probe", "leg", "Look into problems", "Section 88", "Can investigate, to make better laws or to expose corruption and waste.", at=(2, 0))
n("l_out", "leg", "Remove a President", "Section 143", "Only for gross misconduct. It takes an investigation and two-thirds of all members in each house.", at=(2, 1.1))
e(("l_sen", "l_bill", "Votes on"), ("l_rep", "l_bill", "Votes on"), ("l_sen", "l_money", "", "thin"), ("l_rep", "l_money"), ("l_money", "l_probe", "Watches how it's spent"))
n("b_one", "l_bill", "Start in either house", "", "A senator or a representative brings it in. It's debated and voted on.", states=("Here now", "Done", "Done", "Done"), at=(0, 0))
n("b_two", "l_bill", "Pass the other one", "", "Both have to agree on the same words.", states=("", "Here now", "Done", "Done"), at=(1, 0))
n("b_pres", "l_bill", "The President signs or refuses", "Assent", "There are 30 days to decide.", states=("", "", "Here now", "Done"), at=(2, 0))
n("b_over", "l_bill", "Override a refusal", "Section 58(5)", "If two-thirds of each house passes it again, it becomes law without a signature.", states=("", "", "Only if refused", ""), at=(2, 1.2))
n("b_law", "l_bill", "It's a law", "Act", "Everyone is bound by it, and courts can be asked to test it.", states=("", "", "", "Here now"), at=(3, 0))
e(("b_one", "b_two", "Passed"), ("b_two", "b_pres", "Agreed text"), ("b_pres", "b_law", "Signed"), ("b_pres", "b_over", "Refused", "broken"), ("b_over", "b_law", "Two-thirds"))
n("x_pres", "exe", "The President", "Sections 130 to 137", "Head of state and of government. Four years at a time, and elected no more than twice.", at=(0, 0))
n("x_vice", "exe", "The Vice-President", "Section 141", "Elected together with the President, and takes over if the office falls empty.", at=(0, 1.1))
n("x_min", "exe", "Ministers", "Section 147", "Run the ministries. The Senate must confirm them, and every state must have at least one.", at=(1, 0))
n("x_work", "exe", "The civil service", "Section 169", "The people who do the daily work, whoever is in power.", at=(2, 0))
e(("x_pres", "x_min", "Nominates"), ("x_vice", "x_pres", "Stands in for", "thin"), ("x_min", "x_work", "Direct"))
n("j_sup", "jud", "Supreme Court", "Section 230", "The last word. The Chief Justice, and up to 21 other justices.", at=(2, 0))
n("j_app", "jud", "Court of Appeal", "Section 237", "Looks again at what lower courts decided.", at=(1, 0))
n("j_high", "jud", "Federal and State High Courts", "Sections 249 and 270", "Where many serious cases begin.", at=(0, 0))
n("j_njc", "jud", "National Judicial Council", "Section 153", "Recommends who becomes a judge, and looks into complaints about them.", at=(1, 1.1))
n("j_pick", "jud", "Choosing the Chief Justice", "Section 231", "The Council recommends, the President appoints, and the Senate has to confirm.", at=(2, 1.1))
e(("j_high", "j_app", "Appeals go to"), ("j_app", "j_sup", "Appeals go to"), ("j_njc", "j_pick", "Recommends"), ("j_pick", "j_sup", "Leads"))
nigeria = p

# ---------------------------------------------------------------- research
p = Sample("shade", "Stories, games, research and systems", "A research question, planned out", "Do street trees make a street feel cooler? How someone could find out.", OURS + " A plan, with no results.",
  "Do trees cool a street?", ["The study", "Inside each part"],
  "A small research plan: does a street with trees feel cooler to walk down than one without?\n\nThere are no results here, because nothing has been measured. It shows how a question turns into something you can test, and where it could fool you.\n\nTry “What could fool us”, then slide the timeline from the plan to the write-up.",
  moments=[("plan", "Planning"), ("out", "Measuring"), ("read", "Making sense"), ("tell", "Writing it up")])
n, e = p.n, p.e
n("q", None, "The question", "Research question", "Does a street with trees feel cooler to walk down than one without?", by="you", states=("Being sharpened", "Fixed", "Fixed", "Answered, or not"), at=(1, 0))
n("why", None, "Why it matters", "Motivation", "People walk to school and work in the heat. Trees are one of the few things a street can add.", by="you", at=(0, 0))
n("known", None, "What's already known", "Literature review", "Read what others measured before measuring again.", gap=("Which city or climate should the reading focus on?", "Hot and humid, like Lagos", "Hot and dry", "Any, then compare"), states=("Reading", "", "Compared with what we found", "Cited"), at=(1, 1.35))
n("guess", None, "What we expect", "Hypothesis", "Cooler in the afternoon, with little difference at night.", by="you", states=("Written down first, so it can't be bent later", "Not touched", "Checked", "Reported, even if wrong"), at=(2, 0))
n("how", None, "How we'll find out", "Method", "Pairs of similar streets, one with trees and one without, measured at the same time.", by="you", states=("Designed", "Running", "Done", "Described so others can repeat it"), at=(3, 0))
n("trap", None, "What could fool us", "Confounders", "Things other than trees that could make a street cooler.", states=("Listed", "Watched for", "Checked again", "Admitted"), at=(2, 1.35))
n("read", None, "Reading the numbers", "Analysis", "Compare each pair, then all the pairs together.", states=("Decided before measuring", "", "Working", "Shown in full"), at=(3, 1.35))
n("tell", None, "Telling people", "Write-up", "One page for the city, and one paper for researchers.", by="you", states=("", "", "", "Being written"), at=(3, 2.55))
e(("why", "q", "Leads to"), ("q", "guess"), ("known", "guess", "Informs"), ("guess", "how", "Tested by"), ("trap", "how", "Shapes", "broken"), ("how", "read", "Measurements"), ("read", "tell", "What it shows"), ("trap", "read", "Weakens", "broken"))
n("h_pair", "how", "Choose the streets", "Sampling", "Same width, same direction, same kind of traffic. Only the trees differ.")
n("h_num", "how", "How many pairs?", "Sample size", "Too few, and one odd street decides the answer.", gap=("How many pairs of streets can you really visit?", "About 5", "About 10", "20 or more"))
n("h_what", "how", "What to measure", "Variables", "Air temperature, humidity, wind, and the heat coming off the ground.")
n("h_ask", "how", "Ask people walking by", "Survey", "“How hot does it feel?” A thermometer can't answer that.", by="you")
n("h_when", "how", "When", "Schedule", "Morning, mid-afternoon and after dark, both streets at once.")
e(("h_pair", "h_num"), ("h_num", "h_when"), ("h_when", "h_what", "Each visit"), ("h_when", "h_ask", "Each visit"))
n("t_shade", "trap", "Shade from buildings", "", "A tall building cools a street too.")
n("t_road", "trap", "The road surface", "", "Dark tarmac holds more heat than pale concrete.")
n("t_pick", "trap", "Greener streets are often richer", "", "They may differ in many other ways.")
n("t_day", "trap", "One strange day", "", "Rain the night before changes everything.")
n("t_fix", "trap", "What we do about it", "Controls", "Match the streets, repeat on different days, and write down what we couldn't match.")
e(("t_shade", "t_fix"), ("t_road", "t_fix"), ("t_pick", "t_fix"), ("t_day", "t_fix"))
shade = p

write("samples-ideas.js", "Built by scripts/build_idea_samples.py. Don't edit by hand.", [clothes, stems, retopo, dracula, creature, nigeria, shade])
