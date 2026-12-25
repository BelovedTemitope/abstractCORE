/* Built by scripts/build_nanogpt_example.py from https://github.com/karpathy/nanoGPT at commit 3adf61e. Don't edit by hand.
The code excerpts are used under this licence:

MIT License

Copyright (c) 2022 Andrej Karpathy

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
"use strict";
const EXAMPLES = [{
 "id": "nanogpt",
 "card": {
  "title": "nanoGPT",
  "about": "A real AI model that writes text, from the big picture down to its code.",
  "credit": "Code by Andrej Karpathy, MIT licence."
 },
 "hello": "This is nanoGPT, a small open-source model that works like GPT-2. I read its code and laid it out for you. The code on the smallest parts is copied from the project itself.\n\nTry this path:\n1. Double-click “The model”\n2. Go into “Twelve blocks in a row”\n3. Go into “Look back at earlier tokens”\n4. Double-click “Hide the future” to land on the real code\n\nThen slide the timeline at the bottom to see how the model changes from new, to training, to writing. You can ask me about any part.",
 "doc": {
  "id": "nanogpt",
  "credit": "Code by Andrej Karpathy, MIT licence",
  "name": "nanoGPT, taken apart",
  "layers": [
   "The whole thing",
   "Inside each part",
   "Steps",
   "Finer steps"
  ],
  "nodes": {
   "text": {
    "id": "text",
    "parent": null,
    "title": "Text to learn from",
    "tech": "Dataset",
    "note": "A small file of Shakespeare, turned into numbers the model can read.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "done": true
   },
   "train": {
    "id": "train",
    "parent": null,
    "title": "Training",
    "tech": "train.py",
    "note": "Show it real text, see how wrong its guess was, nudge it, and repeat.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "states": {
     "new": "Nothing has happened yet",
     "training": "Running, over and over",
     "writing": "Finished"
    },
    "done": true
   },
   "model": {
    "id": "model",
    "parent": null,
    "title": "The model",
    "tech": "GPT",
    "note": "Reads some text and scores every token that could come next. This is the AI itself.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 108,
    "code": "# model.py, lines 170-193\ndef forward(self, idx, targets=None):\n    device = idx.device\n    b, t = idx.size()\n    assert t <= self.config.block_size, f\"Cannot forward sequence of length {t}, block size is only {self.config.block_size}\"\n    pos = torch.arange(0, t, dtype=torch.long, device=device) # shape (t)\n\n    # forward the GPT model itself\n    tok_emb = self.transformer.wte(idx) # token embeddings of shape (b, t, n_embd)\n    pos_emb = self.transformer.wpe(pos) # position embeddings of shape (t, n_embd)\n    x = self.transformer.drop(tok_emb + pos_emb)\n    for block in self.transformer.h:\n        x = block(x)\n    x = self.transformer.ln_f(x)\n\n    if targets is not None:\n        # if we are given some desired targets also calculate the loss\n        logits = self.lm_head(x)\n        loss = F.cross_entropy(logits.view(-1, logits.size(-1)), targets.view(-1), ignore_index=-1)\n    else:\n        # inference-time mini-optimization: only forward the lm_head on the very last position\n        logits = self.lm_head(x[:, [-1], :]) # note: using list [-1] to preserve the time dim\n        loss = None\n\n    return logits, loss",
    "lang": "python",
    "states": {
     "new": "Its numbers are random, so its guesses are noise",
     "training": "Its numbers shift a little after every batch",
     "writing": "Its numbers no longer change"
    },
    "done": true
   },
   "write": {
    "id": "write",
    "parent": null,
    "title": "Writing",
    "tech": "sample.py",
    "note": "Asks the model for the next token, adds it to the text, and asks again.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 108,
    "states": {
     "new": "Would only produce nonsense",
     "training": "Not used",
     "writing": "Running, one token at a time"
    },
    "done": true
   },
   "prompt": {
    "id": "prompt",
    "parent": null,
    "title": "Your prompt",
    "tech": "start",
    "note": "The words you give it to carry on from.",
    "kind": "part",
    "by": "you",
    "x": 740,
    "y": 376,
    "code": "# sample.py, line 14\nstart = \"\\n\" # or \"<|endoftext|>\" or etc. Can also specify a file, use as: \"FILE:prompt.txt\"",
    "lang": "python"
   },
   "torch": {
    "id": "torch",
    "parent": null,
    "title": "PyTorch",
    "tech": "torch",
    "note": "Does the maths and works out how to correct the model.",
    "kind": "outside",
    "by": "agent",
    "x": 370,
    "y": 290,
    "done": true
   },
   "tik": {
    "id": "tik",
    "parent": null,
    "title": "GPT-2's word splitter",
    "tech": "tiktoken",
    "note": "Cuts text into tokens when the model wasn't trained on single characters.",
    "kind": "outside",
    "by": "agent",
    "x": 1110,
    "y": 376,
    "done": true
   },
   "idea": {
    "id": "idea",
    "parent": null,
    "title": "The one idea",
    "tech": "",
    "note": "It only ever does one thing: guess the next token. Writing is that guess, repeated.",
    "kind": "note",
    "by": "agent",
    "x": 0,
    "y": 290,
    "done": true
   },
   "t_get": {
    "id": "t_get",
    "parent": "text",
    "title": "Get the text",
    "tech": "download",
    "note": "Downloads the file once and reads it in.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "code": "# data/shakespeare_char/prepare.py, lines 12-21\n# download the tiny shakespeare dataset\ninput_file_path = os.path.join(os.path.dirname(__file__), 'input.txt')\nif not os.path.exists(input_file_path):\n    data_url = 'https://raw.githubusercontent.com/karpathy/char-rnn/master/data/tinyshakespeare/input.txt'\n    with open(input_file_path, 'w') as f:\n        f.write(requests.get(data_url).text)\n\nwith open(input_file_path, 'r') as f:\n    data = f.read()\nprint(f\"length of dataset in characters: {len(data):,}\")",
    "lang": "python",
    "done": true
   },
   "t_vocab": {
    "id": "t_vocab",
    "parent": "text",
    "title": "Give every character a number",
    "tech": "stoi / itos",
    "note": "Lists each different character and numbers it. Here a token is one character, 65 in all.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "code": "# data/shakespeare_char/prepare.py, lines 23-35\n# get all the unique characters that occur in this text\nchars = sorted(list(set(data)))\nvocab_size = len(chars)\nprint(\"all the unique characters:\", ''.join(chars))\nprint(f\"vocab size: {vocab_size:,}\")\n\n# create a mapping from characters to integers\nstoi = { ch:i for i,ch in enumerate(chars) }\nitos = { i:ch for i,ch in enumerate(chars) }\ndef encode(s):\n    return [stoi[c] for c in s] # encoder: take a string, output a list of integers\ndef decode(l):\n    return ''.join([itos[i] for i in l]) # decoder: take a list of integers, output a string",
    "lang": "python",
    "done": true
   },
   "t_split": {
    "id": "t_split",
    "parent": "text",
    "title": "Keep some back",
    "tech": "train / val split",
    "note": "Learns from the first 90% and is tested on the last 10%, which it never trains on.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "code": "# data/shakespeare_char/prepare.py, lines 37-46\n# create the train and test splits\nn = len(data)\ntrain_data = data[:int(n*0.9)]\nval_data = data[int(n*0.9):]\n\n# encode both to integers\ntrain_ids = encode(train_data)\nval_ids = encode(val_data)\nprint(f\"train has {len(train_ids):,} tokens\")\nprint(f\"val has {len(val_ids):,} tokens\")",
    "lang": "python",
    "done": true
   },
   "t_save": {
    "id": "t_save",
    "parent": "text",
    "title": "Save as numbers",
    "tech": "train.bin / val.bin",
    "note": "Stores both parts, and the character list for turning numbers back into text.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 0,
    "code": "# data/shakespeare_char/prepare.py, lines 48-61\n# export to bin files\ntrain_ids = np.array(train_ids, dtype=np.uint16)\nval_ids = np.array(val_ids, dtype=np.uint16)\ntrain_ids.tofile(os.path.join(os.path.dirname(__file__), 'train.bin'))\nval_ids.tofile(os.path.join(os.path.dirname(__file__), 'val.bin'))\n\n# save the meta information as well, to help us encode/decode later\nmeta = {\n    'vocab_size': vocab_size,\n    'itos': itos,\n    'stoi': stoi,\n}\nwith open(os.path.join(os.path.dirname(__file__), 'meta.pkl'), 'wb') as f:\n    pickle.dump(meta, f)",
    "lang": "python",
    "done": true
   },
   "m_emb": {
    "id": "m_emb",
    "parent": "model",
    "title": "Turn tokens into vectors",
    "tech": "Embeddings",
    "note": "Each token becomes a list of 768 numbers holding what it is and where it sits.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "done": true
   },
   "m_block": {
    "id": "m_block",
    "parent": "model",
    "title": "Twelve blocks in a row",
    "tech": "Block",
    "note": "Each one looks back at earlier tokens, then thinks over what it found. The same design, repeated.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "code": "# model.py, lines 94-106\nclass Block(nn.Module):\n\n    def __init__(self, config):\n        super().__init__()\n        self.ln_1 = LayerNorm(config.n_embd, bias=config.bias)\n        self.attn = CausalSelfAttention(config)\n        self.ln_2 = LayerNorm(config.n_embd, bias=config.bias)\n        self.mlp = MLP(config)\n\n    def forward(self, x):\n        x = x + self.attn(self.ln_1(x))\n        x = x + self.mlp(self.ln_2(x))\n        return x",
    "lang": "python",
    "done": true
   },
   "m_norm": {
    "id": "m_norm",
    "parent": "model",
    "title": "Level out",
    "tech": "ln_f",
    "note": "Brings the numbers to a steady size before the last step.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "code": "# model.py, lines 131, 182\nln_f = LayerNorm(config.n_embd, bias=config.bias),\n\n# ...\n\nx = self.transformer.ln_f(x)",
    "lang": "python",
    "done": true
   },
   "m_head": {
    "id": "m_head",
    "parent": "model",
    "title": "Score every possible next token",
    "tech": "lm_head",
    "note": "Gives one score to each token it knows. Higher means more likely.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 0,
    "code": "# model.py, lines 133, 188-191\nself.lm_head = nn.Linear(config.n_embd, config.vocab_size, bias=False)\n\n# ...\n\nelse:\n    # inference-time mini-optimization: only forward the lm_head on the very last position\n    logits = self.lm_head(x[:, [-1], :]) # note: using list [-1] to preserve the time dim\n    loss = None",
    "lang": "python",
    "done": true
   },
   "m_loss": {
    "id": "m_loss",
    "parent": "model",
    "title": "Measure how wrong it was",
    "tech": "cross_entropy",
    "note": "Compares the scores with the real next token. Only used in training.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 247,
    "code": "# model.py, lines 184-187\nif targets is not None:\n    # if we are given some desired targets also calculate the loss\n    logits = self.lm_head(x)\n    loss = F.cross_entropy(logits.view(-1, logits.size(-1)), targets.view(-1), ignore_index=-1)",
    "lang": "python",
    "done": true
   },
   "m_cfg": {
    "id": "m_cfg",
    "parent": "model",
    "title": "Size settings",
    "tech": "GPTConfig",
    "note": "How many blocks, how wide, how far back it can read. These defaults match the smallest GPT-2.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 247,
    "code": "# model.py, lines 108-116\n@dataclass\nclass GPTConfig:\n    block_size: int = 1024\n    vocab_size: int = 50304 # GPT-2 vocab_size of 50257, padded up to nearest multiple of 64 for efficiency\n    n_layer: int = 12\n    n_head: int = 12\n    n_embd: int = 768\n    dropout: float = 0.0\n    bias: bool = True # True: bias in Linears and LayerNorms, like GPT-2. False: a bit better and faster",
    "lang": "python",
    "done": true
   },
   "m_init": {
    "id": "m_init",
    "parent": "model",
    "title": "Starting numbers",
    "tech": "_init_weights",
    "note": "Fills a new model with small random numbers.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 247,
    "code": "# model.py, lines 140-145, 162-168\n# init all weights\nself.apply(self._init_weights)\n# apply special scaled init to the residual projections, per GPT-2 paper\nfor pn, p in self.named_parameters():\n    if pn.endswith('c_proj.weight'):\n        torch.nn.init.normal_(p, mean=0.0, std=0.02/math.sqrt(2 * config.n_layer))\n\n# ...\n\ndef _init_weights(self, module):\n    if isinstance(module, nn.Linear):\n        torch.nn.init.normal_(module.weight, mean=0.0, std=0.02)\n        if module.bias is not None:\n            torch.nn.init.zeros_(module.bias)\n    elif isinstance(module, nn.Embedding):\n        torch.nn.init.normal_(module.weight, mean=0.0, std=0.02)",
    "lang": "python",
    "done": true
   },
   "m_load": {
    "id": "m_load",
    "parent": "model",
    "title": "Borrow GPT-2's numbers",
    "tech": "from_pretrained",
    "note": "Skips training by copying in the weights OpenAI released.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 247,
    "code": "# model.py, lines 206-261\n@classmethod\ndef from_pretrained(cls, model_type, override_args=None):\n    assert model_type in {'gpt2', 'gpt2-medium', 'gpt2-large', 'gpt2-xl'}\n    override_args = override_args or {} # default to empty dict\n    # only dropout can be overridden see more notes below\n    assert all(k == 'dropout' for k in override_args)\n    from transformers import GPT2LMHeadModel\n    print(\"loading weights from pretrained gpt: %s\" % model_type)\n\n    # n_layer, n_head and n_embd are determined from model_type\n    config_args = {\n        'gpt2':         dict(n_layer=12, n_head=12, n_embd=768),  # 124M params\n        'gpt2-medium':  dict(n_layer=24, n_head=16, n_embd=1024), # 350M params\n        'gpt2-large':   dict(n_layer=36, n_head=20, n_embd=1280), # 774M params\n        'gpt2-xl':      dict(n_layer=48, n_head=25, n_embd=1600), # 1558M params\n    }[model_type]\n    print(\"forcing vocab_size=50257, block_size=1024, bias=True\")\n    config_args['vocab_size'] = 50257 # always 50257 for GPT model checkpoints\n    config_args['block_size'] = 1024 # always 1024 for GPT model checkpoints\n    config_args['bias'] = True # always True for GPT model checkpoints\n    # we can override the dropout rate, if desired\n    if 'dropout' in override_args:\n        print(f\"overriding dropout rate to {override_args['dropout']}\")\n        config_args['dropout'] = override_args['dropout']\n    # create a from-scratch initialized minGPT model\n    config = GPTConfig(**config_args)\n    model = GPT(config)\n    sd = model.state_dict()\n    sd_keys = sd.keys()\n    sd_keys = [k for k in sd_keys if not k.endswith('.attn.bias')] # discard this mask / buffer, not a param\n\n    # init a huggingface/transformers model\n    model_hf = GPT2LMHeadModel.from_pretrained(model_type)\n    sd_hf = model_hf.state_dict()\n\n    # copy while ensuring all of the parameters are aligned and match in names and shapes\n    sd_keys_hf = sd_hf.keys()\n    sd_keys_hf = [k for k in sd_keys_hf if not k.endswith('.attn.masked_bias')] # ignore these, just a buffer\n    sd_keys_hf = [k for k in sd_keys_hf if not k.endswith('.attn.bias')] # same, just the mask (buffer)\n    transposed = ['attn.c_attn.weight', 'attn.c_proj.weight', 'mlp.c_fc.weight', 'mlp.c_proj.weight']\n    # basically the openai checkpoints use a \"Conv1D\" module, but we only want to use a vanilla Linear\n    # this means that we have to transpose these weights when we import them\n    assert len(sd_keys_hf) == len(sd_keys), f\"mismatched keys: {len(sd_keys_hf)} != {len(sd_keys)}\"\n    for k in sd_keys_hf:\n        if any(k.endswith(w) for w in transposed):\n            # special treatment for the Conv1D weights we need to transpose\n            assert sd_hf[k].shape[::-1] == sd[k].shape\n            with torch.no_grad():\n                sd[k].copy_(sd_hf[k].t())\n        else:\n            # vanilla copy over the other parameters\n            assert sd_hf[k].shape == sd[k].shape\n            with torch.no_grad():\n                sd[k].copy_(sd_hf[k])\n\n    return model",
    "lang": "python",
    "done": true
   },
   "em_tok": {
    "id": "em_tok",
    "parent": "m_emb",
    "title": "What the token is",
    "tech": "wte",
    "note": "Looks up the token's own list of numbers. Tokens used in similar ways end up with similar lists.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "code": "# model.py, lines 127, 177\nwte = nn.Embedding(config.vocab_size, config.n_embd),\n\n# ...\n\ntok_emb = self.transformer.wte(idx) # token embeddings of shape (b, t, n_embd)",
    "lang": "python",
    "done": true
   },
   "em_pos": {
    "id": "em_pos",
    "parent": "m_emb",
    "title": "Where it sits",
    "tech": "wpe",
    "note": "Looks up a list for its position: first, second, third and so on.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 215,
    "code": "# model.py, lines 128, 174, 178\nwpe = nn.Embedding(config.block_size, config.n_embd),\n\n# ...\n\npos = torch.arange(0, t, dtype=torch.long, device=device) # shape (t)\n\n# ...\n\npos_emb = self.transformer.wpe(pos) # position embeddings of shape (t, n_embd)",
    "lang": "python",
    "done": true
   },
   "em_add": {
    "id": "em_add",
    "parent": "m_emb",
    "title": "Add the two",
    "tech": "tok_emb + pos_emb",
    "note": "One list now carries both. In training, dropout can blank some of it so the model doesn't lean on any one number.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 108,
    "code": "# model.py, lines 129, 179\ndrop = nn.Dropout(config.dropout),\n\n# ...\n\nx = self.transformer.drop(tok_emb + pos_emb)",
    "lang": "python",
    "done": true
   },
   "b_ln1": {
    "id": "b_ln1",
    "parent": "m_block",
    "title": "Level out",
    "tech": "ln_1",
    "note": "Steadies the numbers before looking back.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "code": "# model.py, lines 18-27\nclass LayerNorm(nn.Module):\n    \"\"\" LayerNorm but with an optional bias. PyTorch doesn't support simply bias=False \"\"\"\n\n    def __init__(self, ndim, bias):\n        super().__init__()\n        self.weight = nn.Parameter(torch.ones(ndim))\n        self.bias = nn.Parameter(torch.zeros(ndim)) if bias else None\n\n    def forward(self, input):\n        return F.layer_norm(input, self.weight.shape, self.weight, self.bias, 1e-5)",
    "lang": "python",
    "done": true
   },
   "b_attn": {
    "id": "b_attn",
    "parent": "m_block",
    "title": "Look back at earlier tokens",
    "tech": "CausalSelfAttention",
    "note": "Each token decides which earlier ones matter to it, and takes something from them.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "code": "# model.py, lines 52-76\ndef forward(self, x):\n    B, T, C = x.size() # batch size, sequence length, embedding dimensionality (n_embd)\n\n    # calculate query, key, values for all heads in batch and move head forward to be the batch dim\n    q, k, v  = self.c_attn(x).split(self.n_embd, dim=2)\n    k = k.view(B, T, self.n_head, C // self.n_head).transpose(1, 2) # (B, nh, T, hs)\n    q = q.view(B, T, self.n_head, C // self.n_head).transpose(1, 2) # (B, nh, T, hs)\n    v = v.view(B, T, self.n_head, C // self.n_head).transpose(1, 2) # (B, nh, T, hs)\n\n    # causal self-attention; Self-attend: (B, nh, T, hs) x (B, nh, hs, T) -> (B, nh, T, T)\n    if self.flash:\n        # efficient attention using Flash Attention CUDA kernels\n        y = torch.nn.functional.scaled_dot_product_attention(q, k, v, attn_mask=None, dropout_p=self.dropout if self.training else 0, is_causal=True)\n    else:\n        # manual implementation of attention\n        att = (q @ k.transpose(-2, -1)) * (1.0 / math.sqrt(k.size(-1)))\n        att = att.masked_fill(self.bias[:,:,:T,:T] == 0, float('-inf'))\n        att = F.softmax(att, dim=-1)\n        att = self.attn_dropout(att)\n        y = att @ v # (B, nh, T, T) x (B, nh, T, hs) -> (B, nh, T, hs)\n    y = y.transpose(1, 2).contiguous().view(B, T, C) # re-assemble all head outputs side by side\n\n    # output projection\n    y = self.resid_dropout(self.c_proj(y))\n    return y",
    "lang": "python",
    "done": true
   },
   "b_add1": {
    "id": "b_add1",
    "parent": "m_block",
    "title": "Add it on",
    "tech": "Residual connection",
    "note": "Adds what it found to what it already had, so nothing is lost.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "code": "# model.py, line 104\nx = x + self.attn(self.ln_1(x))",
    "lang": "python",
    "done": true
   },
   "b_ln2": {
    "id": "b_ln2",
    "parent": "m_block",
    "title": "Level out again",
    "tech": "ln_2",
    "note": "The same steadying step, before thinking.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 258,
    "code": "# model.py, lines 100, 105\nself.ln_2 = LayerNorm(config.n_embd, bias=config.bias)\n\n# ...\n\nx = x + self.mlp(self.ln_2(x))",
    "lang": "python",
    "done": true
   },
   "b_mlp": {
    "id": "b_mlp",
    "parent": "m_block",
    "title": "Think it over",
    "tech": "MLP",
    "note": "Each token works on its own with what it has gathered.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 258,
    "code": "# model.py, lines 87-92\ndef forward(self, x):\n    x = self.c_fc(x)\n    x = self.gelu(x)\n    x = self.c_proj(x)\n    x = self.dropout(x)\n    return x",
    "lang": "python",
    "done": true
   },
   "b_add2": {
    "id": "b_add2",
    "parent": "m_block",
    "title": "Add it on",
    "tech": "Residual connection",
    "note": "Then on to the next block, which does all of this again.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 258,
    "code": "# model.py, lines 105-106\nx = x + self.mlp(self.ln_2(x))\nreturn x",
    "lang": "python",
    "done": true
   },
   "a_qkv": {
    "id": "a_qkv",
    "parent": "b_attn",
    "title": "Ask, offer, carry",
    "tech": "query, key, value",
    "note": "Every token makes three lists: what it's looking for, what it offers, and what it will pass on.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "code": "# model.py, lines 34-35, 55-56\n# key, query, value projections for all heads, but in a batch\nself.c_attn = nn.Linear(config.n_embd, 3 * config.n_embd, bias=config.bias)\n\n# ...\n\n# calculate query, key, values for all heads in batch and move head forward to be the batch dim\nq, k, v  = self.c_attn(x).split(self.n_embd, dim=2)",
    "lang": "python",
    "done": true
   },
   "a_heads": {
    "id": "a_heads",
    "parent": "b_attn",
    "title": "Split into 12 heads",
    "tech": "n_head",
    "note": "Twelve smaller searches side by side, 64 numbers each. Each can look for something different.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "code": "# model.py, lines 57-59\nk = k.view(B, T, self.n_head, C // self.n_head).transpose(1, 2) # (B, nh, T, hs)\nq = q.view(B, T, self.n_head, C // self.n_head).transpose(1, 2) # (B, nh, T, hs)\nv = v.view(B, T, self.n_head, C // self.n_head).transpose(1, 2) # (B, nh, T, hs)",
    "lang": "python",
    "done": true
   },
   "a_score": {
    "id": "a_score",
    "parent": "b_attn",
    "title": "Match questions to offers",
    "tech": "q @ k",
    "note": "Compares each token's question with every token's offer. A good match scores high.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "code": "# model.py, line 67\natt = (q @ k.transpose(-2, -1)) * (1.0 / math.sqrt(k.size(-1)))",
    "lang": "python",
    "done": true
   },
   "a_mask": {
    "id": "a_mask",
    "parent": "b_attn",
    "title": "Hide the future",
    "tech": "Causal mask",
    "note": "Blocks every token that comes later. Without this it could copy the answer.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 0,
    "code": "# model.py, lines 48-50, 68\n# causal mask to ensure that attention is only applied to the left in the input sequence\nself.register_buffer(\"bias\", torch.tril(torch.ones(config.block_size, config.block_size))\n                            .view(1, 1, config.block_size, config.block_size))\n\n# ...\n\natt = att.masked_fill(self.bias[:,:,:T,:T] == 0, float('-inf'))",
    "lang": "python",
    "done": true
   },
   "a_soft": {
    "id": "a_soft",
    "parent": "b_attn",
    "title": "Turn scores into shares",
    "tech": "softmax",
    "note": "The scores become shares that add up to 1.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 237,
    "code": "# model.py, lines 69-70\natt = F.softmax(att, dim=-1)\natt = self.attn_dropout(att)",
    "lang": "python",
    "done": true
   },
   "a_mix": {
    "id": "a_mix",
    "parent": "b_attn",
    "title": "Collect what matters",
    "tech": "att @ v",
    "note": "Takes from each earlier token in proportion to its share.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 237,
    "code": "# model.py, line 71\ny = att @ v # (B, nh, T, T) x (B, nh, T, hs) -> (B, nh, T, hs)",
    "lang": "python",
    "done": true
   },
   "a_join": {
    "id": "a_join",
    "parent": "b_attn",
    "title": "Join the heads",
    "tech": "c_proj",
    "note": "Puts the twelve results side by side and blends them into one.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 237,
    "code": "# model.py, lines 72-76\ny = y.transpose(1, 2).contiguous().view(B, T, C) # re-assemble all head outputs side by side\n\n# output projection\ny = self.resid_dropout(self.c_proj(y))\nreturn y",
    "lang": "python",
    "done": true
   },
   "a_fast": {
    "id": "a_fast",
    "parent": "b_attn",
    "title": "The same, in one call",
    "tech": "scaled_dot_product_attention",
    "note": "Newer versions of PyTorch do these four steps in one fast call.",
    "kind": "outside",
    "by": "agent",
    "x": 740,
    "y": 473,
    "code": "# model.py, lines 62-64\nif self.flash:\n    # efficient attention using Flash Attention CUDA kernels\n    y = torch.nn.functional.scaled_dot_product_attention(q, k, v, attn_mask=None, dropout_p=self.dropout if self.training else 0, is_causal=True)",
    "lang": "python",
    "done": true
   },
   "f_up": {
    "id": "f_up",
    "parent": "b_mlp",
    "title": "Spread out",
    "tech": "c_fc",
    "note": "Widens 768 numbers to 3,072, to give it room to work.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "code": "# model.py, lines 82, 88\nself.c_fc    = nn.Linear(config.n_embd, 4 * config.n_embd, bias=config.bias)\n\n# ...\n\nx = self.c_fc(x)",
    "lang": "python",
    "done": true
   },
   "f_gelu": {
    "id": "f_gelu",
    "parent": "b_mlp",
    "title": "Keep what's useful",
    "tech": "GELU",
    "note": "Lets strong signals through and quiets weak ones.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "code": "# model.py, lines 83, 89\nself.gelu    = nn.GELU()\n\n# ...\n\nx = self.gelu(x)",
    "lang": "python",
    "done": true
   },
   "f_down": {
    "id": "f_down",
    "parent": "b_mlp",
    "title": "Bring it back",
    "tech": "c_proj",
    "note": "Returns to 768 numbers so the next block can read it.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "code": "# model.py, lines 84, 90\nself.c_proj  = nn.Linear(4 * config.n_embd, config.n_embd, bias=config.bias)\n\n# ...\n\nx = self.c_proj(x)",
    "lang": "python",
    "done": true
   },
   "f_drop": {
    "id": "f_drop",
    "parent": "b_mlp",
    "title": "Forget a little",
    "tech": "dropout",
    "note": "In training it can blank some numbers at random. It's switched off when writing.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 0,
    "code": "# model.py, lines 85, 91\nself.dropout = nn.Dropout(config.dropout)\n\n# ...\n\nx = self.dropout(x)",
    "lang": "python",
    "done": true
   },
   "r_batch": {
    "id": "r_batch",
    "parent": "train",
    "title": "Pick some text",
    "tech": "get_batch",
    "note": "Grabs random stretches of text. The answer is the same stretch, moved along by one.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "code": "# train.py, lines 116-131\ndef get_batch(split):\n    # We recreate np.memmap every batch to avoid a memory leak, as per\n    # https://stackoverflow.com/questions/45132940/numpy-memmap-memory-usage-want-to-iterate-once/61472122#61472122\n    if split == 'train':\n        data = np.memmap(os.path.join(data_dir, 'train.bin'), dtype=np.uint16, mode='r')\n    else:\n        data = np.memmap(os.path.join(data_dir, 'val.bin'), dtype=np.uint16, mode='r')\n    ix = torch.randint(len(data) - block_size, (batch_size,))\n    x = torch.stack([torch.from_numpy((data[i:i+block_size]).astype(np.int64)) for i in ix])\n    y = torch.stack([torch.from_numpy((data[i+1:i+1+block_size]).astype(np.int64)) for i in ix])\n    if device_type == 'cuda':\n        # pin arrays x,y, which allows us to move them to GPU asynchronously (non_blocking=True)\n        x, y = x.pin_memory().to(device, non_blocking=True), y.pin_memory().to(device, non_blocking=True)\n    else:\n        x, y = x.to(device), y.to(device)\n    return x, y",
    "lang": "python",
    "done": true
   },
   "r_lr": {
    "id": "r_lr",
    "parent": "train",
    "title": "Set the pace",
    "tech": "get_lr",
    "note": "Starts gently, speeds up, then slows down as it nears the end.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 247,
    "code": "# train.py, lines 231-242\ndef get_lr(it):\n    # 1) linear warmup for warmup_iters steps\n    if it < warmup_iters:\n        return learning_rate * (it + 1) / (warmup_iters + 1)\n    # 2) if it > lr_decay_iters, return min learning rate\n    if it > lr_decay_iters:\n        return min_lr\n    # 3) in between, use cosine decay down to min learning rate\n    decay_ratio = (it - warmup_iters) / (lr_decay_iters - warmup_iters)\n    assert 0 <= decay_ratio <= 1\n    coeff = 0.5 * (1.0 + math.cos(math.pi * decay_ratio)) # coeff ranges 0..1\n    return min_lr + coeff * (learning_rate - min_lr)",
    "lang": "python",
    "done": true
   },
   "r_step": {
    "id": "r_step",
    "parent": "train",
    "title": "Guess and learn",
    "tech": "Forward and backward",
    "note": "The model guesses, sees how wrong it was, and works out which numbers to blame.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "code": "# train.py, lines 292-305\nfor micro_step in range(gradient_accumulation_steps):\n    if ddp:\n        # in DDP training we only need to sync gradients at the last micro step.\n        # the official way to do this is with model.no_sync() context manager, but\n        # I really dislike that this bloats the code and forces us to repeat code\n        # looking at the source of that context manager, it just toggles this variable\n        model.require_backward_grad_sync = (micro_step == gradient_accumulation_steps - 1)\n    with ctx:\n        logits, loss = model(X, Y)\n        loss = loss / gradient_accumulation_steps # scale the loss to account for gradient accumulation\n    # immediately async prefetch next batch while model is doing the forward pass on the GPU\n    X, Y = get_batch('train')\n    # backward pass, with gradient scaling if training in fp16\n    scaler.scale(loss).backward()",
    "lang": "python",
    "done": true
   },
   "r_opt": {
    "id": "r_opt",
    "parent": "train",
    "title": "Nudge the numbers",
    "tech": "optimizer.step",
    "note": "Limits how big the change can be, then moves every number slightly.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "code": "# train.py, lines 306-314\n# clip the gradient\nif grad_clip != 0.0:\n    scaler.unscale_(optimizer)\n    torch.nn.utils.clip_grad_norm_(model.parameters(), grad_clip)\n# step the optimizer and scaler if training in fp16\nscaler.step(optimizer)\nscaler.update()\n# flush the gradients as soon as we can, no need for this memory anymore\noptimizer.zero_grad(set_to_none=True)",
    "lang": "python",
    "done": true
   },
   "r_adam": {
    "id": "r_adam",
    "parent": "train",
    "title": "How it nudges",
    "tech": "AdamW",
    "note": "Sets up the method, and gently shrinks the large tables of numbers.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 247,
    "code": "# model.py, lines 263-287\ndef configure_optimizers(self, weight_decay, learning_rate, betas, device_type):\n    # start with all of the candidate parameters\n    param_dict = {pn: p for pn, p in self.named_parameters()}\n    # filter out those that do not require grad\n    param_dict = {pn: p for pn, p in param_dict.items() if p.requires_grad}\n    # create optim groups. Any parameters that is 2D will be weight decayed, otherwise no.\n    # i.e. all weight tensors in matmuls + embeddings decay, all biases and layernorms don't.\n    decay_params = [p for n, p in param_dict.items() if p.dim() >= 2]\n    nodecay_params = [p for n, p in param_dict.items() if p.dim() < 2]\n    optim_groups = [\n        {'params': decay_params, 'weight_decay': weight_decay},\n        {'params': nodecay_params, 'weight_decay': 0.0}\n    ]\n    num_decay_params = sum(p.numel() for p in decay_params)\n    num_nodecay_params = sum(p.numel() for p in nodecay_params)\n    print(f\"num decayed parameter tensors: {len(decay_params)}, with {num_decay_params:,} parameters\")\n    print(f\"num non-decayed parameter tensors: {len(nodecay_params)}, with {num_nodecay_params:,} parameters\")\n    # Create AdamW optimizer and use the fused version if it is available\n    fused_available = 'fused' in inspect.signature(torch.optim.AdamW).parameters\n    use_fused = fused_available and device_type == 'cuda'\n    extra_args = dict(fused=True) if use_fused else dict()\n    optimizer = torch.optim.AdamW(optim_groups, lr=learning_rate, betas=betas, **extra_args)\n    print(f\"using fused AdamW: {use_fused}\")\n\n    return optimizer",
    "lang": "python",
    "done": true
   },
   "r_eval": {
    "id": "r_eval",
    "parent": "train",
    "title": "Check it honestly",
    "tech": "estimate_loss",
    "note": "Every so often, tests it on both the training text and the text that was kept back.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 0,
    "code": "# train.py, lines 214-228\n# helps estimate an arbitrarily accurate loss over either split using many batches\n@torch.no_grad()\ndef estimate_loss():\n    out = {}\n    model.eval()\n    for split in ['train', 'val']:\n        losses = torch.zeros(eval_iters)\n        for k in range(eval_iters):\n            X, Y = get_batch(split)\n            with ctx:\n                logits, loss = model(X, Y)\n            losses[k] = loss.item()\n        out[split] = losses.mean()\n    model.train()\n    return out",
    "lang": "python",
    "done": true
   },
   "r_save": {
    "id": "r_save",
    "parent": "train",
    "title": "Save a copy",
    "tech": "ckpt.pt",
    "note": "Keeps a checkpoint, so you can stop, resume or start writing.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 247,
    "code": "# train.py, lines 274-286\nif losses['val'] < best_val_loss or always_save_checkpoint:\n    best_val_loss = losses['val']\n    if iter_num > 0:\n        checkpoint = {\n            'model': raw_model.state_dict(),\n            'optimizer': optimizer.state_dict(),\n            'model_args': model_args,\n            'iter_num': iter_num,\n            'best_val_loss': best_val_loss,\n            'config': config,\n        }\n        print(f\"saving checkpoint to {out_dir}\")\n        torch.save(checkpoint, os.path.join(out_dir, 'ckpt.pt'))",
    "lang": "python",
    "done": true
   },
   "w_load": {
    "id": "w_load",
    "parent": "write",
    "title": "Load the model",
    "tech": "init_from",
    "note": "Opens your saved copy, or one of the GPT-2 models.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 247,
    "code": "# sample.py, lines 34-49\n# model\nif init_from == 'resume':\n    # init from a model saved in a specific directory\n    ckpt_path = os.path.join(out_dir, 'ckpt.pt')\n    checkpoint = torch.load(ckpt_path, map_location=device)\n    gptconf = GPTConfig(**checkpoint['model_args'])\n    model = GPT(gptconf)\n    state_dict = checkpoint['model']\n    unwanted_prefix = '_orig_mod.'\n    for k,v in list(state_dict.items()):\n        if k.startswith(unwanted_prefix):\n            state_dict[k[len(unwanted_prefix):]] = state_dict.pop(k)\n    model.load_state_dict(state_dict)\nelif init_from.startswith('gpt2'):\n    # init from a given GPT-2 model\n    model = GPT.from_pretrained(init_from, dict(dropout=0.0))",
    "lang": "python",
    "done": true
   },
   "w_enc": {
    "id": "w_enc",
    "parent": "write",
    "title": "Turn your words into numbers",
    "tech": "encode",
    "note": "Uses the character list from training, or GPT-2's word splitter if there isn't one.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "code": "# sample.py, lines 56-81\n# look for the meta pickle in case it is available in the dataset folder\nload_meta = False\nif init_from == 'resume' and 'config' in checkpoint and 'dataset' in checkpoint['config']: # older checkpoints might not have these...\n    meta_path = os.path.join('data', checkpoint['config']['dataset'], 'meta.pkl')\n    load_meta = os.path.exists(meta_path)\nif load_meta:\n    print(f\"Loading meta from {meta_path}...\")\n    with open(meta_path, 'rb') as f:\n        meta = pickle.load(f)\n    # TODO want to make this more general to arbitrary encoder/decoder schemes\n    stoi, itos = meta['stoi'], meta['itos']\n    encode = lambda s: [stoi[c] for c in s]\n    decode = lambda l: ''.join([itos[i] for i in l])\nelse:\n    # ok let's assume gpt-2 encodings by default\n    print(\"No meta.pkl found, assuming GPT-2 encodings...\")\n    enc = tiktoken.get_encoding(\"gpt2\")\n    encode = lambda s: enc.encode(s, allowed_special={\"<|endoftext|>\"})\n    decode = lambda l: enc.decode(l)\n\n# encode the beginning of the prompt\nif start.startswith('FILE:'):\n    with open(start[5:], 'r', encoding='utf-8') as f:\n        start = f.read()\nstart_ids = encode(start)\nx = (torch.tensor(start_ids, dtype=torch.long, device=device)[None, ...])",
    "lang": "python",
    "done": true
   },
   "w_loop": {
    "id": "w_loop",
    "parent": "write",
    "title": "Write one token at a time",
    "tech": "generate",
    "note": "The heart of it: guess, choose, add, repeat.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "code": "# model.py, lines 305-330\n@torch.no_grad()\ndef generate(self, idx, max_new_tokens, temperature=1.0, top_k=None):\n    \"\"\"\n    Take a conditioning sequence of indices idx (LongTensor of shape (b,t)) and complete\n    the sequence max_new_tokens times, feeding the predictions back into the model each time.\n    Most likely you'll want to make sure to be in model.eval() mode of operation for this.\n    \"\"\"\n    for _ in range(max_new_tokens):\n        # if the sequence context is growing too long we must crop it at block_size\n        idx_cond = idx if idx.size(1) <= self.config.block_size else idx[:, -self.config.block_size:]\n        # forward the model to get the logits for the index in the sequence\n        logits, _ = self(idx_cond)\n        # pluck the logits at the final step and scale by desired temperature\n        logits = logits[:, -1, :] / temperature\n        # optionally crop the logits to only the top k options\n        if top_k is not None:\n            v, _ = torch.topk(logits, min(top_k, logits.size(-1)))\n            logits[logits < v[:, [-1]]] = -float('Inf')\n        # apply softmax to convert logits to (normalized) probabilities\n        probs = F.softmax(logits, dim=-1)\n        # sample from the distribution\n        idx_next = torch.multinomial(probs, num_samples=1)\n        # append sampled index to the running sequence and continue\n        idx = torch.cat((idx, idx_next), dim=1)\n\n    return idx",
    "lang": "python",
    "done": true
   },
   "w_dec": {
    "id": "w_dec",
    "parent": "write",
    "title": "Turn numbers back into words",
    "tech": "decode",
    "note": "Prints what it wrote. By default you get ten versions.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "code": "# sample.py, lines 83-89\n# run generation\nwith torch.no_grad():\n    with ctx:\n        for k in range(num_samples):\n            y = model.generate(x, max_new_tokens, temperature=temperature, top_k=top_k)\n            print(decode(y[0].tolist()))\n            print('---------------')",
    "lang": "python",
    "done": true
   },
   "g_crop": {
    "id": "g_crop",
    "parent": "w_loop",
    "title": "Keep the recent part",
    "tech": "block_size",
    "note": "It can only read so far back, so older text is dropped once it runs long.",
    "kind": "part",
    "by": "agent",
    "x": 0,
    "y": 0,
    "code": "# model.py, lines 313-314\n# if the sequence context is growing too long we must crop it at block_size\nidx_cond = idx if idx.size(1) <= self.config.block_size else idx[:, -self.config.block_size:]",
    "lang": "python",
    "done": true
   },
   "g_ask": {
    "id": "g_ask",
    "parent": "w_loop",
    "title": "Ask the model",
    "tech": "forward",
    "note": "Runs everything inside “The model” once.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 0,
    "code": "# model.py, lines 315-316\n# forward the model to get the logits for the index in the sequence\nlogits, _ = self(idx_cond)",
    "lang": "python",
    "done": true
   },
   "g_temp": {
    "id": "g_temp",
    "parent": "w_loop",
    "title": "Set how daring",
    "tech": "temperature",
    "note": "Below 1 plays it safe. Above 1 takes more chances.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 0,
    "code": "# model.py, lines 317-318\n# pluck the logits at the final step and scale by desired temperature\nlogits = logits[:, -1, :] / temperature",
    "lang": "python",
    "done": true
   },
   "g_topk": {
    "id": "g_topk",
    "parent": "w_loop",
    "title": "Drop the unlikely",
    "tech": "top_k",
    "note": "Keeps only the best few options, 200 by default, and rules out the rest.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 0,
    "code": "# model.py, lines 319-322\n# optionally crop the logits to only the top k options\nif top_k is not None:\n    v, _ = torch.topk(logits, min(top_k, logits.size(-1)))\n    logits[logits < v[:, [-1]]] = -float('Inf')",
    "lang": "python",
    "done": true
   },
   "g_prob": {
    "id": "g_prob",
    "parent": "w_loop",
    "title": "Turn scores into chances",
    "tech": "softmax",
    "note": "Every remaining option gets a chance of being picked.",
    "kind": "part",
    "by": "agent",
    "x": 1110,
    "y": 247,
    "code": "# model.py, lines 323-324\n# apply softmax to convert logits to (normalized) probabilities\nprobs = F.softmax(logits, dim=-1)",
    "lang": "python",
    "done": true
   },
   "g_pick": {
    "id": "g_pick",
    "parent": "w_loop",
    "title": "Pick one",
    "tech": "multinomial",
    "note": "Draws at random by those chances. That's why you get a different answer each time.",
    "kind": "part",
    "by": "agent",
    "x": 740,
    "y": 247,
    "code": "# model.py, lines 325-326\n# sample from the distribution\nidx_next = torch.multinomial(probs, num_samples=1)",
    "lang": "python",
    "done": true
   },
   "g_app": {
    "id": "g_app",
    "parent": "w_loop",
    "title": "Add it to the text",
    "tech": "torch.cat",
    "note": "The new token joins the text, and round it goes again.",
    "kind": "part",
    "by": "agent",
    "x": 370,
    "y": 247,
    "code": "# model.py, lines 327-328\n# append sampled index to the running sequence and continue\nidx = torch.cat((idx, idx_next), dim=1)",
    "lang": "python",
    "done": true
   }
  },
  "edges": [
   {
    "from": "text",
    "to": "train",
    "label": "Batches of tokens",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "train",
    "to": "model",
    "label": "Corrects",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "model",
    "to": "write",
    "label": "Next-token scores",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "prompt",
    "to": "write",
    "label": "Starts it off",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "torch",
    "to": "model",
    "label": "Runs the maths",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "torch",
    "to": "train",
    "label": "Finds the corrections",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "tik",
    "to": "write",
    "label": "Splits and joins text",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "t_get",
    "to": "t_vocab",
    "label": "Raw text",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "t_vocab",
    "to": "t_split",
    "label": "Text and numbering",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "t_split",
    "to": "t_save",
    "label": "Two parts",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "t_save",
    "to": "r_batch",
    "label": "Read from disk",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "m_emb",
    "to": "m_block",
    "label": "768 numbers each",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "m_block",
    "to": "m_norm",
    "label": "Now with context",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "m_norm",
    "to": "m_head",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "m_head",
    "to": "m_loss",
    "label": "In training",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "m_cfg",
    "to": "m_emb",
    "label": "Sets the size",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "m_cfg",
    "to": "m_init",
    "label": "Shape",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "m_init",
    "to": "m_load",
    "label": "Or instead",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "em_tok",
    "to": "em_add",
    "label": "Meaning",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "em_pos",
    "to": "em_add",
    "label": "Position",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "em_add",
    "to": "b_ln1",
    "label": "Into the first block",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_ln1",
    "to": "b_attn",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_attn",
    "to": "b_add1",
    "label": "What it found",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_add1",
    "to": "b_ln2",
    "label": "Carries on",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_ln2",
    "to": "b_mlp",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "b_mlp",
    "to": "b_add2",
    "label": "What it worked out",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "a_qkv",
    "to": "a_heads",
    "label": "Three lists",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "a_heads",
    "to": "a_score",
    "label": "Asks and offers",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "a_heads",
    "to": "a_mix",
    "label": "What they carry",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "a_score",
    "to": "a_mask",
    "label": "Scores",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "a_mask",
    "to": "a_soft",
    "label": "Past only",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "a_soft",
    "to": "a_mix",
    "label": "Shares",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "a_mix",
    "to": "a_join",
    "label": "Twelve results",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "a_heads",
    "to": "a_fast",
    "label": "Shortcut",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "a_fast",
    "to": "a_join",
    "label": "",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "a_join",
    "to": "b_add1",
    "label": "What it found",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "f_up",
    "to": "f_gelu",
    "label": "3,072 numbers",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "f_gelu",
    "to": "f_down",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "f_down",
    "to": "f_drop",
    "label": "768 numbers",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "r_batch",
    "to": "r_step",
    "label": "Text and answers",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "r_step",
    "to": "r_opt",
    "label": "Who to blame",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "r_opt",
    "to": "r_batch",
    "label": "Again and again",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "r_opt",
    "to": "r_eval",
    "label": "Now and then",
    "line": "broken",
    "by": "agent"
   },
   {
    "from": "r_eval",
    "to": "r_save",
    "label": "Worth keeping",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "r_lr",
    "to": "r_opt",
    "label": "How fast",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "r_adam",
    "to": "r_opt",
    "label": "Method",
    "line": "thin",
    "by": "agent"
   },
   {
    "from": "r_step",
    "to": "m_emb",
    "label": "Tokens in",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "m_loss",
    "to": "r_step",
    "label": "How wrong",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "r_save",
    "to": "w_load",
    "label": "The trained model",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "w_enc",
    "to": "w_loop",
    "label": "As numbers",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "w_load",
    "to": "w_loop",
    "label": "The model",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "w_loop",
    "to": "w_dec",
    "label": "All the numbers",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "prompt",
    "to": "w_enc",
    "label": "Your words",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "g_crop",
    "to": "g_ask",
    "label": "Recent tokens",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "g_ask",
    "to": "g_temp",
    "label": "Scores",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "g_temp",
    "to": "g_topk",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "g_topk",
    "to": "g_prob",
    "label": "",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "g_prob",
    "to": "g_pick",
    "label": "Chances",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "g_pick",
    "to": "g_app",
    "label": "One token",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "g_app",
    "to": "g_crop",
    "label": "Again",
    "line": "glow",
    "by": "agent"
   },
   {
    "from": "g_ask",
    "to": "m_emb",
    "label": "Tokens in",
    "line": "solid",
    "by": "agent"
   },
   {
    "from": "m_head",
    "to": "g_ask",
    "label": "Scores",
    "line": "solid",
    "by": "agent"
   }
  ],
  "time": {
   "on": true,
   "at": 0,
   "moments": [
    {
     "id": "new",
     "name": "Brand new"
    },
    {
     "id": "training",
     "name": "Training"
    },
    {
     "id": "writing",
     "name": "Writing"
    }
   ]
  }
 }
}];
