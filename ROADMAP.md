# Roadmap

## v0.1: foundations (done)

- [x] Prototype: idea tree, broad to specific, with must-decide / question / suggestion
- [x] Prototype: idea graph studio, with Ideas and System lenses and labelled AI decisions
- [x] **Graph core** (`src/`): layered nodes, flow edges, conditional parts, pure operations, audit log
- [x] **Decision ledger**: every AI choice, default and AI-added part, with review state
- [x] **Level of detail**: fold any view to a chosen layer; code is opt-in
- [x] Needs derived from choices; broadest-first next question
- [x] File format v0.1 with JSON Schema and validation
- [x] `acore` CLI and Mermaid export
- [x] Architect-view web demo on the real engine; both prototypes' samples as example files
- [x] Test suite and CI

## v0.2: the workspace (prototype)

- [x] Start screen: blank or one of eight templates
- [x] Infinite canvas: add, rename, move, connect, delete, undo, whole-layer view
- [x] Live agent: talk, type or bring in a document or library; suggestions; gaps instead of guesses
- [x] Hand over: the agent fills in the layers beneath, marked as its own work
- [x] Timeline, with parts and connections that change over time
- [x] Code view: the same project as folders and files
- [ ] Judge the agent's answers against real projects and tune its instructions
- [ ] Run the workspace on the graph core, with one file format and the decision ledger

## Next

- [ ] **Decisions in the workspace**: a `why` plus alternatives for every choice the agent makes
- [ ] Publish the core to npm

## Later

- [ ] Code → graph: read an existing repository into layers, with implicit decisions in the ledger
- [ ] Change propagation: regenerate only the affected branch and show it as a ledger diff
- [ ] Multi-person review: who accepted which AI decision, and when
