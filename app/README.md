# Workspace

The node canvas, code view and agent. Plain files, no build step.

Run it from the repo root with `npx serve .` or `python3 -m http.server`, then open `/app/`.

| File | What it holds |
|---|---|
| `index.html` | The page and its icons |
| `style.css` | The look, taken from the demos in `prototype/`. Colour says who made a part or whose it is |
| `templates.js` | The eight starting graphs |
| `example-nanogpt.js` | Worked example. Built by `scripts/build_nanogpt_example.py`; opens at `#nanogpt` |
| `example-requests.js` | Sample: Requests, with its real source (Apache 2.0). Built by `scripts/build_requests_example.py` |
| `samples-code.js` | Samples with small projects behind them: Stripe, weather, Three.js, Threadline. Built by `scripts/build_code_samples.py` from `examples/projects` |
| `samples-ideas.js` | Samples of ideas, stories and systems. Built by `scripts/build_idea_samples.py` |
| `agent.js` | The agent's instructions and the two ways to reach a model |
| `app.js` | Projects, canvas, layers, time, code view, and checking what the agent proposes |

**The agent.** Inside a Claude artifact it uses the viewer's own Claude account. Anywhere else it asks for an Anthropic API key, keeps it in memory for that tab, and sends it only to Anthropic. It returns a list of operations; `apply()` in `app.js` checks each one, so the agent never edits the graph directly.

**Projects** are saved in the browser. Use "Take it away" for a file.
