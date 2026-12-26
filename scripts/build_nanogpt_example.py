"""Builds app/example-nanogpt.js from a nanoGPT checkout, so every excerpt is copied from the source and never retyped.
Usage: python3 scripts/build_nanogpt_example.py path/to/nanoGPT"""
import json, sys, os
SRC = sys.argv[1]; F = {}
def src(name, *ranges):
    if name not in F: F[name] = open(os.path.join(SRC, name), encoding="utf-8").read().split("\n")
    out = []
    for a, b in ranges:
        L = F[name][a-1:b]; pad = min(len(l) - len(l.lstrip()) for l in L if l.strip()); out.append("\n".join(l[pad:] for l in L))
    where = ", ".join(f"{a}-{b}" if a != b else str(a) for a, b in ranges)
    src.last = [name, [list(r) for r in ranges]]
    return f"# {name}, line{'s' if len(ranges) > 1 or ranges[0][0] != ranges[0][1] else ''} {where}\n" + "\n\n# ...\n\n".join(out)
M, T, S, D = "model.py", "train.py", "sample.py", "data/shakespeare_char/prepare.py"
N, E = {}, []
def n(id, parent, col, row, title, tech, note, code=None, kind="part", by="agent", states=None):
    N[id] = dict(id=id, parent=parent, title=title, tech=tech, note=note, kind=kind, by=by, x=col*370, y=round(row*215))
    if code: N[id].update(code=code, lang="python", src=src.last)
    if states: N[id]["states"] = dict(zip(("new", "training", "writing"), states))
def e(a, b, label="", line="solid"): E.append({"from": a, "to": b, "label": label, "line": line, "by": "agent"})

# ---- the whole thing
n("text", None, 0, 0, "Text to learn from", "Dataset", "All of Shakespeare's plays in one file, turned into numbers the model can read.")
N["text"]["note"] = "A small file of Shakespeare, turned into numbers the model can read."
n("train", None, 1, 0, "Training", "train.py", "Show it real text, see how wrong its guess was, nudge it, and repeat.", states=("Nothing has happened yet", "Running, over and over", "Finished"))
n("model", None, 2, .5, "The model", "GPT", "Reads some text and scores every token that could come next. This is the AI itself.", src(M, (170, 193)), states=("Its numbers are random, so its guesses are noise", "Its numbers shift a little after every batch", "Its numbers no longer change"))
n("write", None, 3, .5, "Writing", "sample.py", "Asks the model for the next token, adds it to the text, and asks again.", states=("Would only produce nonsense", "Not used", "Running, one token at a time"))
n("prompt", None, 2, 1.75, "Your prompt", "start", "The words you give it to carry on from.", src(S, (14, 14)), by="you")
n("torch", None, 1, 1.35, "PyTorch", "torch", "Does the maths and works out how to correct the model.", kind="outside")
n("tik", None, 3, 1.75, "GPT-2's word splitter", "tiktoken", "Cuts text into tokens when the model wasn't trained on single characters.", kind="outside")
n("idea", None, 0, 1.35, "The one idea", "", "It only ever does one thing: guess the next token. Writing is that guess, repeated.", kind="note")
e("text", "train", "Batches of tokens"); e("train", "model", "Corrects"); e("model", "write", "Next-token scores"); e("prompt", "write", "Starts it off"); e("torch", "model", "Runs the maths", "thin"); e("torch", "train", "Finds the corrections", "thin"); e("tik", "write", "Splits and joins text", "broken")

# ---- text
n("t_get", "text", 0, 0, "Get the text", "download", "Downloads the file once and reads it in.", src(D, (12, 21)))
n("t_vocab", "text", 1, 0, "Give every character a number", "stoi / itos", "Lists each different character and numbers it. Here a token is one character, 65 in all.", src(D, (23, 35)))
n("t_split", "text", 2, 0, "Keep some back", "train / val split", "Learns from the first 90% and is tested on the last 10%, which it never trains on.", src(D, (37, 46)))
n("t_save", "text", 3, 0, "Save as numbers", "train.bin / val.bin", "Stores both parts, and the character list for turning numbers back into text.", src(D, (48, 61)))
e("t_get", "t_vocab", "Raw text"); e("t_vocab", "t_split", "Text and numbering"); e("t_split", "t_save", "Two parts"); e("t_save", "r_batch", "Read from disk")

# ---- model
n("m_emb", "model", 0, 0, "Turn tokens into vectors", "Embeddings", "Each token becomes a list of 768 numbers holding what it is and where it sits.")
n("m_block", "model", 1, 0, "Twelve blocks in a row", "Block", "Each one looks back at earlier tokens, then thinks over what it found. The same design, repeated.", src(M, (94, 106)))
n("m_norm", "model", 2, 0, "Level out", "ln_f", "Brings the numbers to a steady size before the last step.", src(M, (131, 131), (182, 182)))
n("m_head", "model", 3, 0, "Score every possible next token", "lm_head", "Gives one score to each token it knows. Higher means more likely.", src(M, (133, 133), (188, 191)))
n("m_loss", "model", 3, 1.15, "Measure how wrong it was", "cross_entropy", "Compares the scores with the real next token. Only used in training.", src(M, (184, 187)))
n("m_cfg", "model", 0, 1.15, "Size settings", "GPTConfig", "How many blocks, how wide, how far back it can read. These defaults match the smallest GPT-2.", src(M, (108, 116)))
n("m_init", "model", 1, 1.15, "Starting numbers", "_init_weights", "Fills a new model with small random numbers.", src(M, (140, 145), (162, 168)))
n("m_load", "model", 2, 1.15, "Borrow GPT-2's numbers", "from_pretrained", "Skips training by copying in the weights OpenAI released.", src(M, (206, 261)))
e("m_emb", "m_block", "768 numbers each"); e("m_block", "m_norm", "Now with context"); e("m_norm", "m_head", ""); e("m_head", "m_loss", "In training", "broken"); e("m_cfg", "m_emb", "Sets the size", "thin"); e("m_cfg", "m_init", "Shape", "thin"); e("m_init", "m_load", "Or instead", "broken")
n("em_tok", "m_emb", 0, 0, "What the token is", "wte", "Looks up the token's own list of numbers. Tokens used in similar ways end up with similar lists.", src(M, (127, 127), (177, 177)))
n("em_pos", "m_emb", 0, 1, "Where it sits", "wpe", "Looks up a list for its position: first, second, third and so on.", src(M, (128, 128), (174, 174), (178, 178)))
n("em_add", "m_emb", 1, .5, "Add the two", "tok_emb + pos_emb", "One list now carries both. In training, dropout can blank some of it so the model doesn't lean on any one number.", src(M, (129, 129), (179, 179)))
e("em_tok", "em_add", "Meaning"); e("em_pos", "em_add", "Position"); e("em_add", "b_ln1", "Into the first block")

# ---- one block
n("b_ln1", "m_block", 0, 0, "Level out", "ln_1", "Steadies the numbers before looking back.", src(M, (18, 27)))
n("b_attn", "m_block", 1, 0, "Look back at earlier tokens", "CausalSelfAttention", "Each token decides which earlier ones matter to it, and takes something from them.", src(M, (52, 76)))
n("b_add1", "m_block", 2, 0, "Add it on", "Residual connection", "Adds what it found to what it already had, so nothing is lost.", src(M, (104, 104)))
n("b_ln2", "m_block", 0, 1.2, "Level out again", "ln_2", "The same steadying step, before thinking.", src(M, (100, 100), (105, 105)))
n("b_mlp", "m_block", 1, 1.2, "Think it over", "MLP", "Each token works on its own with what it has gathered.", src(M, (87, 92)))
n("b_add2", "m_block", 2, 1.2, "Add it on", "Residual connection", "Then on to the next block, which does all of this again.", src(M, (105, 106)))
e("b_ln1", "b_attn"); e("b_attn", "b_add1", "What it found"); e("b_add1", "b_ln2", "Carries on"); e("b_ln2", "b_mlp"); e("b_mlp", "b_add2", "What it worked out")

# ---- attention
n("a_qkv", "b_attn", 0, 0, "Ask, offer, carry", "query, key, value", "Every token makes three lists: what it's looking for, what it offers, and what it will pass on.", src(M, (34, 35), (55, 56)))
n("a_heads", "b_attn", 1, 0, "Split into 12 heads", "n_head", "Twelve smaller searches side by side, 64 numbers each. Each can look for something different.", src(M, (57, 59)))
n("a_score", "b_attn", 2, 0, "Match questions to offers", "q @ k", "Compares each token's question with every token's offer. A good match scores high.", src(M, (67, 67)))
n("a_mask", "b_attn", 3, 0, "Hide the future", "Causal mask", "Blocks every token that comes later. Without this it could copy the answer.", src(M, (48, 50), (68, 68)))
n("a_soft", "b_attn", 3, 1.1, "Turn scores into shares", "softmax", "The scores become shares that add up to 1.", src(M, (69, 70)))
n("a_mix", "b_attn", 2, 1.1, "Collect what matters", "att @ v", "Takes from each earlier token in proportion to its share.", src(M, (71, 71)))
n("a_join", "b_attn", 1, 1.1, "Join the heads", "c_proj", "Puts the twelve results side by side and blends them into one.", src(M, (72, 76)))
n("a_fast", "b_attn", 2, 2.2, "The same, in one call", "scaled_dot_product_attention", "Newer versions of PyTorch do these four steps in one fast call.", src(M, (62, 64)), kind="outside")
e("a_qkv", "a_heads", "Three lists"); e("a_heads", "a_score", "Asks and offers"); e("a_heads", "a_mix", "What they carry", "thin"); e("a_score", "a_mask", "Scores"); e("a_mask", "a_soft", "Past only"); e("a_soft", "a_mix", "Shares"); e("a_mix", "a_join", "Twelve results"); e("a_heads", "a_fast", "Shortcut", "broken"); e("a_fast", "a_join", "", "broken"); e("a_join", "b_add1", "What it found")

# ---- mlp
n("f_up", "b_mlp", 0, 0, "Spread out", "c_fc", "Widens 768 numbers to 3,072, to give it room to work.", src(M, (82, 82), (88, 88)))
n("f_gelu", "b_mlp", 1, 0, "Keep what's useful", "GELU", "Lets strong signals through and quiets weak ones.", src(M, (83, 83), (89, 89)))
n("f_down", "b_mlp", 2, 0, "Bring it back", "c_proj", "Returns to 768 numbers so the next block can read it.", src(M, (84, 84), (90, 90)))
n("f_drop", "b_mlp", 3, 0, "Forget a little", "dropout", "In training it can blank some numbers at random. It's switched off when writing.", src(M, (85, 85), (91, 91)))
e("f_up", "f_gelu", "3,072 numbers"); e("f_gelu", "f_down"); e("f_down", "f_drop", "768 numbers")

# ---- training
n("r_batch", "train", 0, 0, "Pick some text", "get_batch", "Grabs random stretches of text. The answer is the same stretch, moved along by one.", src(T, (116, 131)))
n("r_lr", "train", 0, 1.15, "Set the pace", "get_lr", "Starts gently, speeds up, then slows down as it nears the end.", src(T, (231, 242)))
n("r_step", "train", 1, 0, "Guess and learn", "Forward and backward", "The model guesses, sees how wrong it was, and works out which numbers to blame.", src(T, (292, 305)))
n("r_opt", "train", 2, 0, "Nudge the numbers", "optimizer.step", "Limits how big the change can be, then moves every number slightly.", src(T, (306, 314)))
n("r_adam", "train", 2, 1.15, "How it nudges", "AdamW", "Sets up the method, and gently shrinks the large tables of numbers.", src(M, (263, 287)))
n("r_eval", "train", 3, 0, "Check it honestly", "estimate_loss", "Every so often, tests it on both the training text and the text that was kept back.", src(T, (214, 228)))
n("r_save", "train", 3, 1.15, "Save a copy", "ckpt.pt", "Keeps a checkpoint, so you can stop, resume or start writing.", src(T, (274, 286)))
e("r_batch", "r_step", "Text and answers"); e("r_step", "r_opt", "Who to blame"); e("r_opt", "r_batch", "Again and again", "thin"); e("r_opt", "r_eval", "Now and then", "broken"); e("r_eval", "r_save", "Worth keeping"); e("r_lr", "r_opt", "How fast"); e("r_adam", "r_opt", "Method", "thin"); e("r_step", "m_emb", "Tokens in"); e("m_loss", "r_step", "How wrong"); e("r_save", "w_load", "The trained model")

# ---- writing
n("w_load", "write", 0, 1.15, "Load the model", "init_from", "Opens your saved copy, or one of the GPT-2 models.", src(S, (34, 49)))
n("w_enc", "write", 0, 0, "Turn your words into numbers", "encode", "Uses the character list from training, or GPT-2's word splitter if there isn't one.", src(S, (56, 81)))
n("w_loop", "write", 1, 0, "Write one token at a time", "generate", "The heart of it: guess, choose, add, repeat.", src(M, (305, 330)))
n("w_dec", "write", 2, 0, "Turn numbers back into words", "decode", "Prints what it wrote. By default you get ten versions.", src(S, (83, 89)))
e("w_enc", "w_loop", "As numbers"); e("w_load", "w_loop", "The model"); e("w_loop", "w_dec", "All the numbers"); e("prompt", "w_enc", "Your words")
n("g_crop", "w_loop", 0, 0, "Keep the recent part", "block_size", "It can only read so far back, so older text is dropped once it runs long.", src(M, (313, 314)))
n("g_ask", "w_loop", 1, 0, "Ask the model", "forward", "Runs everything inside “The model” once.", src(M, (315, 316)))
n("g_temp", "w_loop", 2, 0, "Set how daring", "temperature", "Below 1 plays it safe. Above 1 takes more chances.", src(M, (317, 318)))
n("g_topk", "w_loop", 3, 0, "Drop the unlikely", "top_k", "Keeps only the best few options, 200 by default, and rules out the rest.", src(M, (319, 322)))
n("g_prob", "w_loop", 3, 1.15, "Turn scores into chances", "softmax", "Every remaining option gets a chance of being picked.", src(M, (323, 324)))
n("g_pick", "w_loop", 2, 1.15, "Pick one", "multinomial", "Draws at random by those chances. That's why you get a different answer each time.", src(M, (325, 326)))
n("g_app", "w_loop", 1, 1.15, "Add it to the text", "torch.cat", "The new token joins the text, and round it goes again.", src(M, (327, 328)))
e("g_crop", "g_ask", "Recent tokens"); e("g_ask", "g_temp", "Scores"); e("g_temp", "g_topk"); e("g_topk", "g_prob"); e("g_prob", "g_pick", "Chances"); e("g_pick", "g_app", "One token"); e("g_app", "g_crop", "Again", "glow"); e("g_ask", "m_emb", "Tokens in"); e("m_head", "g_ask", "Scores")

ids = set(N); assert all(x["from"] in ids and x["to"] in ids for x in E)
for x in N.values(): assert x["parent"] is None or x["parent"] in ids; assert len(x["note"]) < 200 and len(x["title"]) < 40, x["id"]
for x in N.values():
    if x["by"] == "agent": x["done"] = True
doc = dict(id="nanogpt", source="nanogpt", credit="Code by Andrej Karpathy, MIT licence", name="nanoGPT, taken apart", layers=["The whole thing", "Inside each part", "Steps", "Finer steps"], nodes=N, edges=E,
  time=dict(on=True, at=0, moments=[dict(id="new", name="Brand new"), dict(id="training", name="Training"), dict(id="writing", name="Writing")]))
card = dict(title="nanoGPT", about="A real AI model that writes text, from the big picture down to its code.", credit="Code by Andrej Karpathy, MIT licence.")
hello = "This is nanoGPT, a small open-source model that works like GPT-2. I read its code and laid it out for you. The code on the smallest parts is copied from the project itself.\n\nTry this path:\n1. Double-click “The model”\n2. Go into “Twelve blocks in a row”\n3. Go into “Look back at earlier tokens”\n4. Double-click “Hide the future” to land on the real code\n\nPress Code at the top from anywhere to see the project’s own files, opened at the part you were looking at. Images and notebooks are left out.\n\nThen slide the timeline at the bottom to see how the model changes from new, to training, to writing. You can ask me about any part."
files = {}
for base, dirs, names in os.walk(SRC):
    dirs[:] = [d for d in dirs if d not in (".git", "assets")]
    for f in names:
        if not f.endswith((".ipynb", ".png", ".jpg")): files[os.path.relpath(os.path.join(base, f), SRC).replace(os.sep, "/")] = open(os.path.join(base, f), encoding="utf-8").read()
lic = open(os.path.join(SRC, "LICENSE")).read().strip()
js = "/* Built by scripts/build_nanogpt_example.py from https://github.com/karpathy/nanoGPT at commit 3adf61e. Don't edit by hand.\nThe code excerpts are used under this licence:\n\n" + lic + "\n*/\n\"use strict\";\nconst EXAMPLES = [" + json.dumps(dict(id="nanogpt", group="AI models", card=card, hello=hello, main="model.py", doc=doc, files=dict(sorted(files.items()))), ensure_ascii=False, indent=1).replace("</", "<\\/") + "];\n"
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "app", "example-nanogpt.js"), "w", encoding="utf-8").write(js)
print(len(N), "parts", len(E), "links", sum(1 for x in N.values() if x.get("code")), "with code", len(js))
