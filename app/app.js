/* abstractCORE workspace: projects, canvas, layers, time, and applying what the agent proposes. */
"use strict";
{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clip = (s, n) => String(s ?? "").trim().slice(0, n);
const code20 = s => String(s ?? "").replace(/\s+$/, "").slice(0, 20000);
const base = s => clip(String(s ?? "").split(/[\\/]/).pop().replace(/[^\w.\- ]/g, ""), 60).replace(/^\.+/, "");
const uid = p => p + Math.random().toString(36).slice(2, 9);
const W = 224, SY = 13, MAX_DEPTH = 10, RUN_CAP = 40;

let doc = null, at = null, layer = 0, sel = null, selEdge = null, tech = false;   // at: node we are inside; layer>0: whole-layer view
let cam = { x: 0, y: 0, k: 1 }, cams = {}, undo = [], redo = [], busy = null, queue = [], glow = new Set(), fresh = new Set(), offs = {};
let tab = "graph", openFiles = [], cur = null, shut = new Set(), spot = null, jump = 0, lastPlace = "";   /* spot: the part of the graph the open code belongs to */
let tap = null, entered = -1e4, waiting = 0;
let voice = null, downloads = null, db = null, listening = false, heard = "", heardTimer = 0, running = false, stopRun = false;

/* ---------- storage: this browser always, plus the artifact's own store when there is one ---------- */
const Store = {
  all() { try { return JSON.parse(localStorage.getItem("abstractcore") || "{}"); } catch { return {}; } },
  put(d) {
    const a = this.all(); a[d.id] = d;
    try { localStorage.setItem("abstractcore", JSON.stringify(a)); } catch { if (!db) toast("This browser couldn't save. Use Take it away to keep a copy."); }
    if (db) { clearTimeout(this.t); this.t = setTimeout(() => db.doc("projects/" + d.id).set(JSON.parse(JSON.stringify(d))).catch(() => toast("Saved in this browser only")), 900); }
  },
  del(id) { const a = this.all(); delete a[id]; try { localStorage.setItem("abstractcore", JSON.stringify(a)); } catch { /* nothing kept */ } if (db) db.doc("projects/" + id).delete().catch(() => {}); },
  async pull() {
    if (!db) return;
    try {
      const a = this.all(), s = await db.collection("projects").get();
      s.docs.forEach(x => { const d = JSON.parse(JSON.stringify(x.data())); if (d.id && d.nodes && (!a[d.id] || a[d.id].updated < d.updated)) a[d.id] = d; });
      try { localStorage.setItem("abstractcore", JSON.stringify(a)); } catch { /* shown for this visit only */ }
      recents(a);
    } catch { /* the browser copy still works */ }
  },
};

/* ---------- the graph ---------- */
const kids = id => Object.values(doc.nodes).filter(n => (n.parent ?? null) === (id ?? null));
const depth = id => { let d = 0; for (let n = doc.nodes[id]; n && d < 40; n = doc.nodes[n.parent]) d++; return d; };
const maxDepth = () => Object.keys(doc.nodes).reduce((m, id) => Math.max(m, depth(id)), 1);
const under = id => { const out = [id]; for (let i = 0; i < out.length; i++) kids(out[i]).forEach(k => out.push(k.id)); return out; };
/* colour says who made a part, or whose it is */
const type = n => n.kind === "outside" ? "lib" : n.kind === "note" ? "doc" : n.by === "agent" ? "ai" : n.by === "template" ? "sys" : "you";
const TYPE = { you: "You", ai: "Agent", sys: "Starter", lib: "Someone else's", doc: "Note" };
const layerName = d => doc.layers[d - 1] || "Layer " + d;
const mi = id => doc.time.moments.findIndex(m => m.id === id);
const alive = o => { if (!doc.time.on || !doc.time.moments.length) return true; const t = doc.time.at, a = o.from ? mi(o.from) : -1, b = o.until ? mi(o.until) : -1; return !(a > t) && !(b >= 0 && t > b); };
const stateNow = n => { if (!doc.time.on || !n.states) return ""; for (let i = doc.time.at; i >= 0; i--) { const m = doc.time.moments[i]; if (m && n.states[m.id]) return n.states[m.id]; } return ""; };
const shown = () => layer ? Object.values(doc.nodes).filter(n => depth(n.id) === layer) : kids(at);
const gaps = () => Object.values(doc.nodes).filter(n => n.gap);

function build(t) {
  const now = Date.now(), d = { format: "abstractcore-app/0.1", id: uid("p"), name: t ? t.name : "Untitled", template: t ? t.id : "blank", layers: t ? [...t.layers] : [], nodes: {}, edges: [], time: { on: !!(t && t.time), at: 0, moments: (t && t.time || []).map(n => ({ id: uid("m"), name: n })) }, chat: [], created: now, updated: now };
  if (t) {
    t.nodes.forEach(([id, parent, title, tc, note, kind, x = {}]) => {
      const M = i => d.time.moments[i].id;
      const n = d.nodes[id] = { id, parent, title, tech: tc, note, kind, by: "template" };
      if (x.from != null) n.from = M(x.from); if (x.until != null) n.until = M(x.until);
      if (x.states) n.states = Object.fromEntries(x.states.map((s, i) => [M(i), s]));
    });
    d.edges = t.edges.map(([from, to, label, line]) => ({ id: uid("e"), from, to, label, line, by: "template" }));
  }
  const keep = doc; doc = d;
  [null, ...Object.keys(d.nodes)].forEach(p => arrange(p, true));
  doc = keep; return d;
}

/* left-to-right by connection; "all" re-lays everything, otherwise only nodes with no place yet */
function arrange(parent, all) {
  const ns = kids(parent), ids = new Set(ns.map(n => n.id)), es = doc.edges.filter(e => ids.has(e.from) && ids.has(e.to));
  const high = n => 116 + Math.min(5, Math.ceil((n.note || "").length / 30)) * 20 + (n.gap ? 80 : 0) + (kids(n.id).length ? 32 : 0);
  if (all || ns.every(n => n.x == null)) {
    const col = {}, walk = (id, seen) => { if (col[id] != null) return col[id]; if (seen.has(id)) return 0; seen.add(id); const c = es.filter(e => e.to === id && !seen.has(e.from)).reduce((m, e) => Math.max(m, walk(e.from, seen) + 1), 0); seen.delete(id); return col[id] = c; };
    ns.forEach(n => walk(n.id, new Set()));
    const cols = []; ns.forEach(n => (cols[Math.min(col[n.id], 5)] ||= []).push(n));
    const rows = []; cols.filter(Boolean).forEach(c => { for (let i = 0; i < c.length; i += 5) rows.push(c.slice(i, i + 5)); });
    rows.forEach((c, i) => { const H = c.reduce((s, n) => s + high(n) + 44, -44); let y = -H / 2 + (i % 2) * 26; c.forEach(n => { n.x = i * 370; n.y = Math.round(y); y += high(n) + 44; }); });
    return;
  }
  const placed = ns.filter(n => n.x != null), hit = (x, y, h) => placed.some(p => Math.abs(p.x - x) < W + 40 && y < p.y + high(p) + 30 && p.y < y + h + 30);
  ns.filter(n => n.x == null).forEach(n => {
    const e = es.find(e => (e.to === n.id && doc.nodes[e.from].x != null) || (e.from === n.id && doc.nodes[e.to].x != null));
    let x, y;
    if (e) { const into = e.to === n.id, o = doc.nodes[into ? e.from : e.to]; x = o.x + (into ? 370 : -370); y = o.y; }
    else { x = Math.min(...placed.map(p => p.x)); y = Math.max(...placed.map(p => p.y + high(p))) + 44; }
    for (let i = 0; hit(x, y, high(n)) && i < 60; i++) y += 40;
    n.x = x; n.y = y; placed.push(n);
  });
}

function mark() { undo.push(JSON.stringify(doc)); if (undo.length > 80) undo.shift(); redo = []; }
function save(draw = true) { doc.updated = Date.now(); Store.put(doc); if (draw) render(); }
function change(fn) { mark(); fn(); save(); }
function step(a, b) { if (!a.length || running) return; b.push(JSON.stringify(doc)); const chat = doc.chat; doc = JSON.parse(a.pop()); doc.chat = chat; if (at && !doc.nodes[at]) at = null; sel = selEdge = null; save(); talkLog(); }

/* Checks and applies operations. who: "you" | "agent". deep: the agent is filling in below your level. */
function apply(ops, who, home, deep) {
  const map = Object.create(null), touched = new Set(), parents = new Set(); let made = 0;
  const real = id => id == null ? null : map[id] || (Object.hasOwn(doc.nodes, id) ? id : null);
  const moment = v => { const m = doc.time.moments.find(m => m.id === v || m.name === v); return m ? m.id : undefined; };
  const LINES = ["solid", "thin", "broken", "glow"], KINDS = ["part", "note", "outside"];
  if (!Array.isArray(ops)) return touched;
  ops = ops.filter(o => o && typeof o === "object").slice(0, 160);
  ops.filter(o => o.op === "moments" && Array.isArray(o.names)).forEach(o => { o.names.slice(0, 24).forEach(n => { n = clip(n, 40); if (n && !moment(n)) doc.time.moments.push({ id: uid("m"), name: n }); }); if (doc.time.moments.length) doc.time.on = true; });
  ops.filter(o => o.op === "add" && clip(o.title, 80)).forEach(o => { if (made++ < 90) map[o.id ?? uid("t")] = o._id = uid("n"); });
  ops.filter(o => o._id).forEach(o => {
    doc.nodes[o._id] = { id: o._id, parent: null, title: clip(o.title, 80), tech: clip(o.tech, 80), note: clip(o.note, 600), kind: KINDS.includes(o.kind) ? o.kind : "part", by: who };
    const n = doc.nodes[o._id]; if (o.code) { n.code = code20(o.code); n.lang = clip(o.lang, 20); if (base(o.file)) n.file = base(o.file); }
    if (moment(o.from)) n.from = moment(o.from); if (moment(o.until)) n.until = moment(o.until); touched.add(o._id);
  });
  ops.filter(o => o._id).forEach(o => { const n = doc.nodes[o._id], p = "parent" in o && (o.parent === null || real(o.parent)) ? real(o.parent) : home ?? null; n.parent = p !== n.id && !(p && under(n.id).includes(p)) && depth(p) < MAX_DEPTH ? p : home ?? null; parents.add(n.parent); });
  for (const o of ops) {
    const n = doc.nodes[real(o.id)];
    if (o.op === "update" && n) {
      const mine = deep && n.by !== "agent";
      if (!mine) { if (clip(o.title, 80)) n.title = clip(o.title, 80); if ("note" in o) n.note = clip(o.note, 600); }
      if (o.tech) n.tech = clip(o.tech, 80);
      if (o.code && !n.src) { n.code = code20(o.code); n.lang = clip(o.lang, 20); if (base(o.file)) n.file = base(o.file); }
      if (moment(o.from)) n.from = moment(o.from); if (moment(o.until)) n.until = moment(o.until);
      if ("parent" in o && !deep) { const p = real(o.parent); if ((o.parent === null || p) && p !== n.parent && !under(n.id).includes(p)) { n.parent = p; delete n.x; delete n.y; parents.add(p); } }
      touched.add(n.id);
    } else if (o.op === "remove" && n && !deep) remove(n.id);
    else if (o.op === "gap" && n && clip(o.question, 240)) { n.gap = { question: clip(o.question, 240), options: (Array.isArray(o.options) ? o.options : []).map(x => clip(x, 80)).filter(Boolean).slice(0, 5) }; touched.add(n.id); }
    else if (o.op === "state" && n && moment(o.moment)) { (n.states ||= {})[moment(o.moment)] = clip(o.text, 240); touched.add(n.id); }
    else if (o.op === "connect") { const a = real(o.from), b = real(o.to); if (a && b && a !== b) { const e = doc.edges.find(e => e.from === a && e.to === b), v = { label: clip(o.label, 60), line: LINES.includes(o.line) ? o.line : "solid" }; e ? (!deep || e.by === "agent") && Object.assign(e, v) : doc.edges.push({ id: uid("e"), from: a, to: b, by: who, ...v }); } }
    else if (o.op === "disconnect" && !deep) doc.edges = doc.edges.filter(e => !(e.from === real(o.from) && e.to === real(o.to)));
    else if (o.op === "layers" && Array.isArray(o.names)) o.names.slice(0, MAX_DEPTH).forEach((x, i) => { if (clip(x, 40)) doc.layers[i] = clip(x, 40); });
    else if (o.op === "name" && clip(o.text, 80) && (doc.name === "Untitled" || doc.template === "library")) doc.name = clip(o.text, 80);
  }
  parents.forEach(p => { if (p === null || doc.nodes[p]) arrange(p); });
  fresh = new Set(touched); return touched;
}
function remove(id) { const gone = new Set(under(id)); gone.forEach(x => delete doc.nodes[x]); doc.edges = doc.edges.filter(e => !gone.has(e.from) && !gone.has(e.to)); if (gone.has(sel)) sel = null; if (gone.has(at)) at = null; }

/* ---------- drawing ---------- */
function groupOffsets() {
  offs = {}; if (!layer) return [];
  const gs = [...new Set(shown().map(n => n.parent ?? ""))], cols = Math.ceil(Math.sqrt(gs.length)), out = []; let x = 0, y = 0, rowH = 0;
  gs.forEach((g, i) => {
    const ns = shown().filter(n => (n.parent ?? "") === g), x0 = Math.min(...ns.map(n => n.x)), y0 = Math.min(...ns.map(n => n.y)), w = Math.max(...ns.map(n => n.x)) - x0 + W + 48, h = Math.max(...ns.map(n => n.y)) - y0 + 270;
    if (i && i % cols === 0) { x = 0; y += rowH + 50; rowH = 0; }
    offs[g] = { x: x - x0 + 24, y: y - y0 + 46 }; if (g) out.push({ g, x, y, w, h }); x += w + 60; rowH = Math.max(rowH, h);
  });
  return out;
}
const pos = n => { const o = layer ? offs[n.parent ?? ""] : null; return o ? { x: n.x + o.x, y: n.y + o.y } : n; };
const label = n => tech && n.tech ? n.tech : n.title;

function nodeHTML(n) {
  const c = kids(n.id).length, s = stateNow(n), p = pos(n), t = type(n), also = tech && n.tech && n.tech !== n.title ? n.title + ". " : "";
  return `<div class="node t-${t} ${c ? "stack" : ""} ${sel === n.id ? "sel" : ""} ${alive(n) ? "" : "off"} ${glow.has(n.id) ? "busy" : ""} ${fresh.has(n.id) ? "fresh" : ""}" data-id="${esc(n.id)}" tabindex="0" role="group" aria-label="${esc(label(n) + ", " + TYPE[t] + (n.gap ? ", needs you" : ""))}" style="left:${p.x}px;top:${p.y}px"><header>${TYPE[t]}${n.by === "agent" && t !== "ai" ? "<i>Agent</i>" : ""}</header>${n.gap ? `<span class="badge" aria-hidden="true">!</span>` : ""}<div class="tt">${esc(label(n))}</div>${n.note || also ? `<p>${esc(also + (n.note || ""))}</p>` : ""}${s ? `<p class="now">${esc(s)}</p>` : ""}${n.gap ? `<div class="ask">${esc(n.gap.question)}</div>` : ""}${c || n.code ? `<button class="in"><svg><use href="#i-in"/></svg>${c ? c + (c === 1 ? " part" : " parts") + " inside" : "Code inside"}</button>` : `<div class="end"></div>`}<i class="sock l"></i><i class="sock r"></i></div>`;
}
function render() {
  if (!doc) return;
  if (at && !doc.nodes[at]) at = null;
  $("frames").innerHTML = groupOffsets().map(f => `<div class="frame" style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px"><b>${esc(label(doc.nodes[f.g]))}</b></div>`).join("");
  const had = document.activeElement?.closest?.(".node")?.dataset.id;
  $("nodes").innerHTML = shown().map(nodeHTML).join("");
  if (had) $("nodes").querySelector(`[data-id="${CSS.escape(had)}"]`)?.focus({ preventScroll: true });
  fresh = new Set(); wires(); chrome(); inspect(); place(); if (tab === "code") ide();
}
function visible() { const v = new Set(shown().map(n => n.id)); return id => { for (let n = doc.nodes[id], i = 0; n && i < 40; n = doc.nodes[n.parent], i++) if (v.has(n.id)) return n.id; return null; }; }
function path(a, b) { const k = Math.max(50, Math.abs(b.x - a.x) * .45); return `M${a.x} ${a.y}C${a.x + k} ${a.y} ${b.x - k} ${b.y} ${b.x} ${b.y}`; }
/* side to side when the target is to the right; top to bottom when it sits above or below; under the row when it goes back */
function route(a, b) {
  const A = pos(a), B = pos(b), high = n => $("nodes").querySelector(`[data-id="${CSS.escape(n.id)}"]`)?.offsetHeight || 130, ha = high(a), hb = high(b);
  if (B.x >= A.x + W + 10) { const p = { x: A.x + W, y: A.y + SY }, q = { x: B.x, y: B.y + SY }; return { d: path(p, q), x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 + 4 }; }
  const down = B.y > A.y + ha + 8, up = A.y > B.y + hb + 8, x1 = A.x + W * .5, x2 = B.x + W * .5;
  if (down || up) { const s = down ? 1 : -1, y1 = down ? A.y + ha : A.y, y2 = down ? B.y : B.y + hb, k = Math.max(26, Math.abs(y2 - y1) * .5) * s; return { d: `M${x1} ${y1}C${x1} ${y1 + k} ${x2} ${y2 - k} ${x2} ${y2}`, x: (x1 + x2) / 2, y: (y1 + y2) / 2 + 4 }; }
  const y1 = A.y + ha, y2 = B.y + hb, dip = Math.max(y1, y2) + 58; return { d: `M${x1} ${y1}C${x1} ${dip} ${x2} ${dip} ${x2} ${y2}`, x: (x1 + x2) / 2, y: (y1 + y2) / 8 + dip * .75 + 4 };
}
function wires(ghost) {
  const lift = visible(), seen = {}, out = [], direct = new Set(doc.edges.map(e => e.from + ">" + e.to));
  doc.edges.forEach(e => {
    const a = lift(e.from), b = lift(e.to); if (!a || !b || a === b) return;
    const k = a + ">" + b, own = a === e.from && b === e.to; if (!own && (seen[k] || direct.has(k) || direct.has(b + ">" + a))) return; if (seen[k]) out.splice(out.indexOf(seen[k]), 1); out.push(seen[k] = { e, a, b, own });
  });
  $("wires").innerHTML = `<defs><marker id="tip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M1 1 7 4 1 7" class="tip"/></marker></defs>` + out.map(({ e, a, b, own }) => {
    const { d, x, y } = route(doc.nodes[a], doc.nodes[b]);
    const on = alive(e) && alive(doc.nodes[a]) && alive(doc.nodes[b]), hot = sel === a || sel === b || selEdge === e.id, g = e.line === "glow" || glow.has(a) || glow.has(b);
    return `<path class="w ${esc(e.line)} ${g ? "glow" : ""} ${hot ? "hot" : ""} ${on ? "" : "off"} ${e.by === "agent" ? "agent" : ""}" d="${d}" marker-end="url(#tip)"/>${own ? `<path class="hit" data-e="${esc(e.id)}" d="${d}"/>` : ""}${e.label && on ? `<text x="${x}" y="${y}">${esc(e.label)}</text>` : ""}`;
  }).join("") + (ghost ? `<path class="w glow" d="${ghost}"/>` : "");
}
function chrome() {
  if (document.activeElement !== $("pname")) $("pname").value = doc.name;
  const trail = []; for (let n = doc.nodes[at]; n; n = doc.nodes[n.parent]) trail.unshift(n);
  $("crumbs").innerHTML = layer ? `<button data-go="">Every part at “${esc(layerName(layer))}”</button>` : `<button data-go="">Whole idea</button>` + trail.map(n => `<span>›</span><button data-go="${esc(n.id)}">${esc(label(n))}</button>`).join("");
  $("up").disabled = !at && !layer;
  const here = layer || depth(at) + 1, m = Math.max(maxDepth(), here);
  $("rail").innerHTML = Array.from({ length: m }, (_, i) => i + 1).map(i => `<button data-l="${i}" class="${i === here ? "here" : ""}" aria-pressed="${layer === i}" title="See everything at this layer"><span>${esc(layerName(i))}</span></button>`).join("");
  $("rail").hidden = tab === "code";
  const g = gaps().length; $("gapsBtn").hidden = !g; $("gapsBtn").textContent = g === 1 ? "1 gap needs you" : g + " gaps need you";
  $("undo").disabled = !undo.length || running; $("redo").disabled = !redo.length || running;
  $("plain").setAttribute("aria-pressed", tab !== "code" && !tech); $("tech").setAttribute("aria-pressed", tab !== "code" && tech);
  $("empty").hidden = shown().length > 0; $("empty").textContent = at && !layer ? "Nothing in here yet. Double-click to add a part, or ask the agent to go deeper." : "Say something to the agent, or double-click to place the first node.";
  const t = doc.time, on = t.on && t.moments.length; $("work").classList.toggle("timed", !!on); $("time").hidden = !on || tab === "code";
  if (on) {
    t.at = Math.min(t.at, t.moments.length - 1);
    if ($("time").dataset.k !== JSON.stringify(t.moments)) { $("time").dataset.k = JSON.stringify(t.moments); $("time").innerHTML = `<div class="names">${t.moments.map((m, i) => `<button data-m="${i}">${esc(m.name)}</button>`).join("")}</div><input type="range" id="tr" min="0" max="${Math.max(1, t.moments.length - 1)}" step="1" aria-label="Moment">`; }
    $("tr").value = t.at; $("tr").setAttribute("aria-valuetext", t.moments[t.at].name); $("time").querySelectorAll("[data-m]").forEach((b, i) => b.classList.toggle("on", i === t.at));
  }
}
function place() {
  $("world").style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.k})`; const g = 26 * cam.k * (cam.k < .5 ? 2 : 1);
  $("canvas").style.backgroundSize = `${g}px ${g}px`; $("canvas").style.backgroundPosition = `${cam.x}px ${cam.y}px`; $("zoomv").textContent = Math.round(cam.k * 100) + "%";
}
function fit() {
  const ns = [...$("nodes").children], r = $("canvas").getBoundingClientRect(); if (!r.width) return;
  if (!ns.length) { cam = { x: r.width / 2 - W / 2, y: r.height / 2 - 60, k: 1 }; return place(); }
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9; ns.forEach(e => { a = Math.min(a, e.offsetLeft); b = Math.min(b, e.offsetTop); c = Math.max(c, e.offsetLeft + W); d = Math.max(d, e.offsetTop + e.offsetHeight); });
  const wide = r.width > 760, L = wide ? 176 : 28, T = wide ? 44 : 96, B = $("time").hidden ? 74 : 150, k = Math.max(.2, Math.min(1.100, (r.width - L - 40) / (c - a), (r.height - T - B) / (d - b)));
  cam = { k, x: L + (r.width - L - 40 - (c - a) * k) / 2 - a * k, y: T + (r.height - T - B - (d - b) * k) / 2 - b * k }; place();
}
const viewKey = () => layer ? "L" + layer : at || "";
function go(id, l = 0) { cams[viewKey()] = { ...cam }; at = id || null; layer = l; sel = selEdge = null; render(); if (cams[viewKey()]) { cam = { ...cams[viewKey()] }; place(); } else fit(); }

/* ---------- the selected part ---------- */
const opt = (v, t, cur) => `<option value="${esc(v)}" ${v === (cur || "") ? "selected" : ""}>${esc(t)}</option>`;
function inspect() {
  const box = $("inspect"), n = doc.nodes[sel], e = doc.edges.find(e => e.id === selEdge), f = document.activeElement;
  if (box.contains(f) && f.id && box.dataset.k === String(sel || selEdge) && /INPUT|TEXTAREA/.test(f.tagName)) return;
  box.hidden = tab === "code" || !!waiting || (!n && !e); box.dataset.k = String(sel || selEdge); $("work").classList.toggle("sheet", !box.hidden); if (box.hidden) return;
  if (e) {
    box.innerHTML = `<div class="top"><span>${esc(label(doc.nodes[e.from]))} to ${esc(label(doc.nodes[e.to]))}</span><button class="ico" data-a="close" aria-label="Close"><svg><use href="#i-x"/></svg></button></div><label for="el">What passes between them</label><input id="el" value="${esc(e.label)}"><label for="es">Line</label><select id="es">${[["solid", "Solid: something passes along"], ["thin", "Thin: a looser relation"], ["glow", "Glowing: the path to follow"], ["broken", "Broken: unsettled, or leads outside"]].map(([v, t]) => opt(v, t, e.line)).join("")}</select><div class="row"><button data-a="flip">Turn around</button><button class="danger" data-a="cut">Disconnect</button></div>`;
    return;
  }
  const by = { you: "Yours", template: "Starter, yours to change", agent: "Filled in by the agent" }[n.by], ms = doc.time.moments, m = ms[doc.time.at];
  const links = doc.edges.filter(e => e.from === n.id || e.to === n.id);
  box.innerHTML = `<div class="top"><span class="pill t-${n.by === "agent" ? "ai" : n.by === "template" ? "sys" : "you"}">${by}</span><button class="ico" data-a="close" aria-label="Close"><svg><use href="#i-x"/></svg></button></div>
  ${n.gap ? `<div class="gapbox"><span class="pill must">You must decide</span><b>${esc(n.gap.question)}</b>${n.gap.options.map((o, i) => `<button data-o="${i}">${esc(o)}</button>`).join("")}<form id="gf"><input id="ga" placeholder="Answer in your words" aria-label="Your answer"></form></div>` : ""}
  <label for="nt">Name</label><input id="nt" value="${esc(n.title)}"><label for="nn">In plain words</label><textarea id="nn">${esc(n.note)}</textarea><label for="nc">Technical name</label><input id="nc" value="${esc(n.tech)}">
  <label for="nk">Kind</label><select id="nk">${opt("part", "A part of it", n.kind)}${opt("note", "A loose note", n.kind)}${opt("outside", "Someone else's (service, library)", n.kind)}</select>
  ${doc.time.on && m ? `<label for="ns">What is true at “${esc(m.name)}”</label><textarea id="ns">${esc(n.states?.[m.id] || "")}</textarea><label for="nf">Appears</label><select id="nf">${opt("", "From the start", n.from)}${ms.map(m => opt(m.id, m.name, n.from)).join("")}</select><label for="nu">Last seen</label><select id="nu">${opt("", "Stays to the end", n.until)}${ms.map(m => opt(m.id, m.name, n.until)).join("")}</select>` : ""}
  ${n.code != null && !n.src ? `<label for="ncode">Code${n.lang ? " (" + esc(n.lang) + ")" : ""}</label><textarea id="ncode" class="code" spellcheck="false">${esc(n.code)}</textarea>` : ""}
  ${links.length ? `<label>Connected to</label><ul>${links.map(e => { const o = doc.nodes[e.from === n.id ? e.to : e.from]; return `<li><button data-j="${esc(o.id)}">${esc(label(o))}${e.label ? ", “" + esc(e.label) + "”" : ""}</button></li>`; }).join("")}</ul>` : ""}
  <div class="row"><button class="go" data-a="in">Go inside</button><button data-a="code">${n.code ? "Open its code" : "See in code"}</button><button data-a="deep">Go one deeper</button><button data-a="help">Suggest</button>${n.by === "agent" ? `<button data-a="keep">Make it mine</button>` : ""}<button class="danger" data-a="del">Delete</button></div>`;
}
$("inspect").addEventListener("change", ev => {
  const v = ev.target.value, n = doc.nodes[sel], e = doc.edges.find(e => e.id === selEdge), k = ev.target.id; if (k === "ga") return;
  mark();
  if (e) { if (k === "el") e.label = clip(v, 60); if (k === "es") e.line = v; e.by = "you"; }
  else if (n) {
    const m = doc.time.moments[doc.time.at];
    if (k === "nt" && v.trim()) n.title = clip(v, 80); if (k === "nn") n.note = clip(v, 600); if (k === "nc") n.tech = clip(v, 80); if (k === "nk") n.kind = v;
    if (k === "ns") { n.states ||= {}; v.trim() ? n.states[m.id] = clip(v, 240) : delete n.states[m.id]; } if (k === "nf") n.from = v || null; if (k === "nu") n.until = v || null; if (k === "ncode") n.code = v;
    n.by = "you";
  }
  save();
});
$("inspect").addEventListener("submit", ev => { ev.preventDefault(); answer($("ga").value); });
$("inspect").addEventListener("click", ev => {
  const b = ev.target.closest("button"); if (!b) return; const n = doc.nodes[sel], a = b.dataset.a;
  if (b.dataset.o) return answer(n.gap.options[+b.dataset.o]);
  if (b.dataset.j) return reveal(b.dataset.j);
  if (a === "close") { sel = selEdge = null; document.activeElement.blur(); return render(); }
  if (a === "cut") return change(() => { doc.edges = doc.edges.filter(e => e.id !== selEdge); selEdge = null; });
  if (a === "flip") return change(() => { const e = doc.edges.find(e => e.id === selEdge); [e.from, e.to] = [e.to, e.from]; });
  if (a === "del") return change(() => remove(sel));
  if (a === "keep") return change(() => { under(sel).forEach(id => doc.nodes[id].by = "you"); });
  if (a === "in") return go(sel); if (a === "code") { openFile(sel); return setTab("code"); } if (a === "deep") return deepen([sel], 1); if (a === "help") return stuck(n);
});
function answer(v) {
  v = clip(v, 400); const n = doc.nodes[sel]; if (!v || !n?.gap) return; const q = n.gap.question;
  document.activeElement.blur(); change(() => { delete n.gap; n.note = clip((n.note ? n.note.replace(/([^.!?])$/, "$1.") + " " : "") + v, 600); n.by = "you"; });
  if (Agent.ready) talk(`About “${n.title}”. ${q} ${v}`);
}
function reveal(id) { if (tab === "code") setTab("graph"); const n = doc.nodes[id]; if (!n) return; if (layer || at !== (n.parent ?? null)) go(n.parent); sel = id; selEdge = null; render(); uncover($("nodes").querySelector(`[data-id="${CSS.escape(id)}"]`)); }

/* ---------- canvas input ---------- */
const canvas = $("canvas"), pts = new Map(); let drag = null, pinch = 0, over = 0;
const toWorld = (x, y) => { const r = canvas.getBoundingClientRect(); return { x: (x - r.left - cam.x) / cam.k, y: (y - r.top - cam.y) / cam.k }; };
function zoom(f, cx, cy) { const r = canvas.getBoundingClientRect(), k = Math.max(.15, Math.min(2.400, cam.k * f)), x = cx - r.left, y = cy - r.top; cam = { k, x: x - (x - cam.x) * k / cam.k, y: y - (y - cam.y) * k / cam.k }; place(); }
canvas.addEventListener("wheel", ev => {
  ev.preventDefault();
  const pad = !ev.ctrlKey && !ev.metaKey && ev.deltaMode === 0 && (ev.deltaX !== 0 || Math.abs(ev.deltaY) < 40);
  if (ev.shiftKey || pad) { cam.x -= ev.deltaX || (ev.shiftKey ? ev.deltaY : 0); if (!ev.shiftKey) cam.y -= ev.deltaY; return place(); }
  const inn = ev.deltaY < 0;
  /* keep zooming at the limit and you pass through into the next layer */
  if ((inn && cam.k >= 2.390) || (!inn && cam.k <= .16)) {
    over += inn ? 1 : -1; const n = ev.target.closest(".node");
    if (over > 3 && n && kids(n.dataset.id).length) { over = 0; return go(n.dataset.id); }
    if (over < -3 && at && !layer) { over = 0; return go(doc.nodes[at].parent); }
  } else over = 0;
  zoom(Math.exp(-Math.max(-120, Math.min(120, ev.deltaY)) * (ev.ctrlKey ? .01 : .0018)), ev.clientX, ev.clientY);
}, { passive: false });
canvas.addEventListener("pointerdown", ev => {
  const mid = ev.button === 1; if (ev.button === 2 || (!mid && ev.target.closest(".in"))) return;
  closePop(); pts.set(ev.pointerId, ev); canvas.setPointerCapture(ev.pointerId);
  if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); drag = null; return; }
  /* the middle button always moves the canvas, whatever is under the cursor */
  if (mid) { drag = { mid, x: ev.clientX, y: ev.clientY, moved: false, cx: cam.x, cy: cam.y }; return; }
  const n = ev.target.closest(".node"), hit = ev.target.closest(".hit"), s = ev.target.closest(".sock");
  drag = { x: ev.clientX, y: ev.clientY, moved: false, id: n?.dataset.id, edge: hit?.dataset.e, sock: s && (s.classList.contains("r") ? "r" : "l"), cx: cam.x, cy: cam.y };
  if (n && !s) { const m = doc.nodes[n.dataset.id]; drag.nx = m.x; drag.ny = m.y; drag.el = n; drag.before = JSON.stringify(doc); }
});
canvas.addEventListener("mousedown", ev => { if (ev.button === 1) ev.preventDefault(); });   /* no browser autoscroll */
canvas.addEventListener("pointermove", ev => {
  if (!pts.has(ev.pointerId)) return; pts.set(ev.pointerId, ev);
  if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) zoom(d / pinch, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2); pinch = d; return; }
  if (!drag) return; const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) < 4) return; drag.moved = true;
  if (drag.sock) { const n = doc.nodes[drag.id], p = pos(n), s = { x: p.x + (drag.sock === "r" ? W : 0), y: p.y + SY }, m = toWorld(ev.clientX, ev.clientY); wires(drag.sock === "r" ? path(s, m) : path(m, s)); }
  else if (drag.id) { const n = doc.nodes[drag.id]; if (!n) return; n.x = Math.round(drag.nx + dx / cam.k); n.y = Math.round(drag.ny + dy / cam.k); const p = pos(n), el = $("nodes").querySelector(`[data-id="${CSS.escape(n.id)}"]`); if (el) { el.style.left = p.x + "px"; el.style.top = p.y + "px"; } wires(); }
  else { canvas.classList.add("pan"); cam.x = drag.cx + dx; cam.y = drag.cy + dy; place(); }
});
/* the details panel must not sit on top of the node it describes */
function uncover(el) { if (!el || canvas.clientWidth < 620) return; const r = el.getBoundingClientRect(), edge = canvas.getBoundingClientRect().right - 340; if (r.right > edge) { cam.x -= r.right - edge; place(); } }
function up(ev) {
  pts.delete(ev.pointerId); canvas.classList.remove("pan"); pinch = 0; const d = drag; drag = null; if (!d || d.mid) return;
  if (ev.type === "pointercancel") return render();
  if (d.sock && d.moved) {
    const t = document.elementFromPoint(ev.clientX, ev.clientY)?.closest?.(".node")?.dataset.id, link = id => d.sock === "r" ? [d.id, id] : [id, d.id];
    if (t && t !== d.id) return change(() => { const [from, to] = link(t); if (!doc.edges.some(e => e.from === from && e.to === to)) { const e = { id: uid("e"), from, to, label: "", line: "solid", by: "you" }; doc.edges.push(e); sel = null; selEdge = e.id; } });
    wires(); if (!t) addMenu(ev.clientX, ev.clientY, id => { const [from, to] = link(id); doc.edges.push({ id: uid("e"), from, to, label: "", line: "solid", by: "you" }); }, doc.nodes[d.id].parent); return;
  }
  if (d.id && d.moved && !d.sock) { undo.push(d.before); redo = []; return save(); }
  if (!d.moved) { if (document.activeElement !== document.body) document.activeElement.blur(); sel = d.id || null; selEdge = d.edge || null;
    /* hold the details panel back a moment, so nothing moves under a second click */
    clearTimeout(waiting); waiting = 0;
    if (d.id) { const id = d.id, find = () => $("nodes").querySelector(`[data-id="${CSS.escape(id)}"]`); tap = { id, t: ev.timeStamp, x: ev.clientX, y: ev.clientY }; waiting = setTimeout(() => { waiting = 0; if (doc && sel === id) { inspect(); uncover(find()); } }, 320); render(); find()?.focus({ preventScroll: true }); } else render(); }
}
/* a second click in the same place goes inside, even if the panel has opened over the node by then */
addEventListener("pointerdown", ev => {
  const t = tap; tap = null; if (!doc || !t || ev.button !== 0 || tab === "code" || ev.timeStamp - t.t > 520 || Math.hypot(ev.clientX - t.x, ev.clientY - t.y) > 9 || ev.target.closest("#agent,#bar,.pop,dialog")) return;
  ev.preventDefault(); ev.stopPropagation(); clearTimeout(waiting); waiting = 0; entered = ev.timeStamp; enter(t.id);
}, true);
canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
/* pointer capture retargets click and dblclick to the canvas, so look up what is under the pointer */
canvas.addEventListener("click", ev => { if (ev.timeStamp - entered < 600) return; const b = ev.target.closest(".in"); if (b) enter(b.closest(".node").dataset.id); });
canvas.addEventListener("dblclick", ev => { if (ev.timeStamp - entered < 600) return; const n = document.elementFromPoint(ev.clientX, ev.clientY)?.closest?.(".node"); n ? enter(n.dataset.id) : addMenu(ev.clientX, ev.clientY); });
canvas.addEventListener("contextmenu", ev => { ev.preventDefault(); addMenu(ev.clientX, ev.clientY); });
/* Parts inside: go down a layer. Nothing beneath: open it in the code view, when this is a project with code. */
const hasCode = () => ["software", "library"].includes(doc.template) || Object.values(doc.nodes).some(n => n.code);
function enter(id) {
  const n = doc.nodes[id]; if (!n) return;
  if (kids(id).length || n.kind === "note" || !(n.code || hasCode())) return go(id);
  if (repo() && !n.src) { sel = id; selEdge = null; render(); return toast(`“${n.title}” is someone else's, so its code isn't in this project`); }
  sel = id; openFile(id); setTab("code");
}

function pop(html, x, y, right) { const m = $("menu"); m.innerHTML = html; m.hidden = false; const w = m.offsetWidth, h = m.offsetHeight; m.style.left = Math.max(8, Math.min(innerWidth - w - 8, right ? x - w : x)) + "px"; m.style.top = Math.max(8, Math.min(innerHeight - h - 8, y)) + "px"; m.querySelector("button,input")?.focus(); }
function closePop() { $("menu").hidden = true; $("menu").onclick = $("menu").onchange = null; $("gear").setAttribute("aria-expanded", false); $("out").setAttribute("aria-expanded", false); }
function addMenu(x, y, then, parent) {
  if (layer && parent === undefined) return toast("Open one part first, then add inside it");
  const p = toWorld(x, y);
  pop(`<button data-k="part"><span class="dotk t-you"></span>Part<i>A piece of what you're making</i></button><button data-k="note"><span class="dotk t-doc"></span>Loose note<i>A thought, in your own words</i></button><button data-k="outside"><span class="dotk t-lib"></span>Someone else's<i>A service, library or source</i></button>`, x, y);
  $("menu").onclick = ev => {
    const b = ev.target.closest("[data-k]"); if (!b) return; const id = uid("n"), home = parent === undefined ? at : parent, o = layer ? offs[home ?? ""] || { x: 0, y: 0 } : { x: 0, y: 0 };
    closePop(); change(() => { doc.nodes[id] = { id, parent: home ?? null, title: b.dataset.k === "note" ? "Note" : "New part", tech: "", note: "", kind: b.dataset.k, by: "you", x: Math.round(p.x - o.x), y: Math.round(p.y - o.y - SY) }; then && then(id); sel = id; selEdge = null; });
    $("nt")?.focus(); $("nt")?.select();
  };
}
addEventListener("pointerdown", ev => { if (!ev.target.closest("#menu,#gear,#out,#addBtn")) closePop(); }, true);
addEventListener("keydown", ev => {
  if (!doc || $("dlg").open) return; const typing = /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName), mod = ev.ctrlKey || ev.metaKey, k = ev.key.toLowerCase();
  if (ev.key === "Escape") { if (!$("menu").hidden) return closePop(); if (typing) return ev.target.blur(); if (sel || selEdge) { sel = selEdge = null; return render(); } if (layer) return go(null); if (at) return go(doc.nodes[at].parent); }
  if (typing || tab === "code") return;
  if (mod && k === "z") { ev.preventDefault(); return ev.shiftKey ? step(redo, undo) : step(undo, redo); } if (mod && k === "y") { ev.preventDefault(); return step(redo, undo); } if (mod) return;
  if (ev.key === "Delete" || ev.key === "Backspace") { if (sel) change(() => remove(sel)); else if (selEdge) change(() => { doc.edges = doc.edges.filter(e => e.id !== selEdge); selEdge = null; }); }
  else if (ev.shiftKey && k === "a") { const r = canvas.getBoundingClientRect(); ev.preventDefault(); addMenu(r.left + r.width / 2, r.top + r.height / 3); }
  else if (k === "f") fit();
  else if (ev.key === "Enter" && ev.target.classList.contains("node")) enter(ev.target.dataset.id);
  else if (ev.key === " " && ev.target.classList.contains("node")) { ev.preventDefault(); sel = ev.target.dataset.id; selEdge = null; render(); }
  else if (sel && ev.key.startsWith("Arrow")) { ev.preventDefault(); const s = ev.shiftKey ? 60 : 12; if (!ev.repeat) mark(); const n = doc.nodes[sel]; n.x += { ArrowLeft: -s, ArrowRight: s }[ev.key] || 0; n.y += { ArrowUp: -s, ArrowDown: s }[ev.key] || 0; save(); }
});

/* ---------- the agent panel ---------- */
const HELLO = { library: ["Which library or API?", "Name it, or paste its docs or code. You'll see what it offers first and go down from there."], story: ["Tell me the story so far", "Talk through who's in it and what happens, or bring in your draft."] };
function talkLog() {
  const h = HELLO[doc.template] || ["Tell me about your idea", "Start anywhere. Half-finished sentences are fine, and you can change your mind as you go."];
  $("log").innerHTML = (doc.chat.length ? "" : `<div class="msg hello"><b>${h[0]}</b>${h[1]}</div>`) + doc.chat.slice(-60).map(m => `<div class="msg ${m.who === "you" ? "you" : m.err ? "err" : ""}">${esc(m.text)}</div>` + (m.sug || []).map((s, j) => `<div class="sug ${s.state ? "taken" : ""}"><span class="pill">Suggestion</span><b>${esc(s.text)}</b><p>${esc(s.state === "yes" ? "Added" : s.state === "no" ? "Left out" : s.why)}</p>${s.state ? "" : `<button class="yes" data-s="${esc(m.id)}:${j}:yes">Add it</button><button data-s="${esc(m.id)}:${j}:no">Not this</button>`}</div>`).join("")).join("") + (busy ? `<div class="think">${esc(busy)}</div>` : "");
  $("log").scrollTop = 1e9; $("stuck").disabled = $("deeper").disabled = !!busy || running; $("handover").hidden = !Object.keys(doc.nodes).length;
  $("run").hidden = !running;
}
const post = (who, text, more = {}) => { doc.chat.push({ id: uid("c"), who, text, ...more }); if (doc.chat.length > 200) doc.chat.shift(); talkLog(); };
const cleanSug = s => (Array.isArray(s) ? s : []).filter(x => x && x.text && Array.isArray(x.ops)).slice(0, 4).map(x => ({ text: clip(x.text, 240), why: clip(x.why, 300), ops: x.ops.slice(0, 30) }));
const WHY = { no_agent: "No agent is connected yet. Everything on the canvas still works by hand.", not_granted: "The agent needs your permission to run. Send that again and allow it when asked.", rate_limited: "You've reached your usage limit for now. Your graph is safe; try again in a while.", bad_key: "That API key was refused. Check it and connect again.", network: "Couldn't reach the agent. Check your connection and send it again.", bad_answer: "The agent's answer came back garbled, so nothing was changed. Send it again.", session_expired: "You've been signed out. Sign in again, then send that once more.", sampling_disabled: "Claude isn't available for this account, so the agent can't run here.", refused: "The agent declined that one. Nothing was changed; try putting it another way.", prompt_too_large: "That was too much for one go. Try a shorter piece.", too_long: "That was too much for one go. Try a shorter piece." };
WHY.invalid_json = WHY.empty_completion = WHY.bad_answer;
const why = e => WHY[e && e.code] || "The agent stopped before finishing. Nothing was changed; try again.";
async function work(text, job, done) {
  if (!Agent.ready) { connect(); return false; }
  const mine = doc; busy = text; talkLog();
  try { const r = await job(); if (doc !== mine) return false; busy = null; done(r || {}); save(); talkLog(); return true; }
  catch (e) { if (doc !== mine) return false; busy = null; if (e?.name !== "AbortError" && e?.code !== "cancelled") post("agent", why(e), { err: true }); else talkLog(); save(false); return false; }
  finally { if (doc !== mine) busy = null; else if (!busy && queue.length && !running) talk(queue.splice(0).join(" "), true); }
}
function settle(r) {
  const was = Object.keys(doc.nodes).length; mark(); apply(r.ops, "you", focusNow());
  post("agent", clip(r.say, 700) || "Done.", { sug: cleanSug(r.suggestions) }); render(); if (Object.keys(doc.nodes).length !== was) fit();
}
/* what you said becomes yours, so those nodes are marked as yours; only what the agent fills in below is marked as its own */
function talk(text, quiet) {
  text = clip(text, 12000); if (!text) return; if (!Agent.ready) { $("box").value = text; return connect(); }
  if (!quiet) post("you", text); if (busy || running) { queue.push(text); return; }
  work("Placing it on the canvas", () => Agent.talk(doc, focusNow(), text, lookingAt()), settle);
}
const lookingAt = () => { if (tab !== "code" || !cur) return null; if (!repo()) return doc.nodes[cur]; const n = doc.nodes[spot], t = textAt(cur.slice(1)); return { real: cur.slice(1), title: n ? n.title : "the whole file", code: n?.code || t.slice(0, 16000) }; };
const focusNow = () => tab === "code" && doc.nodes[cur] ? doc.nodes[cur].parent : layer ? null : at;
function stuck(n) { if (busy || running) return; work("Looking for ways forward", () => Agent.stuck(doc, layer ? null : at, n && n.title), r => post("agent", clip(r.say, 400) || "Here are some ways it could go.", { sug: cleanSug(r.suggestions) })); }
$("log").addEventListener("click", ev => {
  const b = ev.target.closest("[data-s]"); if (!b) return; const [id, j, v] = b.dataset.s.split(":"), s = doc.chat.find(m => m.id === id)?.sug?.[+j]; if (!s) return;
  if (v === "yes") { mark(); const t = apply(s.ops, "you", layer ? null : at); if (!t.size && !s.ops.length) toast("That one had nothing to add"); }
  s.state = v; save(); if (v === "yes") fit(); talkLog();
});

/* Hand over: the agent goes down layer by layer until nothing needs more depth. Gaps stay open and are skipped. */
async function deepen(start, levels) {
  if (busy || running) return; if (!Agent.ready) return connect();
  const mine = doc, was = Object.keys(doc.nodes).length; let calls = 0, failed = null, left = levels || MAX_DEPTH, front = start;
  running = true; stopRun = false; mark(); talkLog();
  const ready = ids => ids.filter(id => { const n = doc.nodes[id]; return n && !n.gap && !n.done && n.kind !== "note" && depth(id) < MAX_DEPTH; });
  const leaves = () => ready(Object.keys(doc.nodes).filter(id => !kids(id).length)).sort((a, b) => depth(a) - depth(b));
  if (!front) front = leaves();
  if (levels) front = front.filter(id => doc.nodes[id] && !doc.nodes[id].gap);
  outer: while (front.length && left-- > 0) {
    const next = [];
    while (front.length) {
      if (stopRun || calls >= RUN_CAP) break outer;
      const par = doc.nodes[front[0]]?.parent ?? null, batch = front.filter(id => (doc.nodes[id]?.parent ?? null) === par).slice(0, 4); front = front.filter(id => !batch.includes(id));
      glow = new Set(batch); $("runText").textContent = `Going deeper into ${batch.map(id => doc.nodes[id].title).join(", ")}`; $("run").hidden = false; render();
      let r; try { calls++; r = await Agent.deepen(doc, par, batch); } catch (e) { if (doc !== mine) return end(); if (e?.name !== "AbortError" && e?.code !== "cancelled") failed = e; break outer; }
      if (doc !== mine) return end();
      const before = new Set(Object.keys(doc.nodes)), ids = {}; (r.ops || []).forEach(o => { if (o && o.op === "add") ids[o.id] = o; });
      apply(r.ops, "agent", batch[0], true);
      const done = new Set([].concat(r.done || []).map(d => ids[d]?._id || d)); done.forEach(d => { if (Object.hasOwn(doc.nodes, d)) doc.nodes[d].done = true; });
      batch.forEach(id => { if (doc.nodes[id] && !kids(id).length && !doc.nodes[id].gap) doc.nodes[id].done = true; });
      next.push(...ready(Object.keys(doc.nodes).filter(id => !before.has(id) && !kids(id).length))); save();
    }
    front = levels ? [] : next;
  }
  end();
  function end() {
    running = false; glow = new Set(); if (doc !== mine) return;
    const g = gaps().length, more = leaves().length, add = Object.keys(doc.nodes).length - was;
    post("agent", failed ? why(failed).replace("Nothing was changed", "What was finished is kept") : `${add ? `Added ${add} part${add > 1 ? "s" : ""}. ` : "Nothing needed more depth. "}${!levels ? `It now goes ${maxDepth()} layer${maxDepth() > 1 ? "s" : ""} deep. ` : ""}${g ? `${g} gap${g > 1 ? "s" : ""} only you can fill. ` : ""}${!levels && calls >= RUN_CAP && more ? "I paused so this doesn't use up your limit. Hand over again to continue." : ""}`.trim(), failed ? { err: true } : {});
    save(); talkLog(); if (queue.length) talk(queue.splice(0).join(" "), true);
  }
}
$("stuck").onclick = () => stuck(); $("deeper").onclick = () => deepen(); $("runStop").onclick = () => { stopRun = true; Agent.stop(); };
$("form").addEventListener("submit", ev => { ev.preventDefault(); const v = $("box").value; $("box").value = ""; $("box").style.height = ""; talk(v); });
$("box").addEventListener("keydown", ev => { if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); $("form").requestSubmit(); } });
$("box").addEventListener("input", () => { $("box").style.height = ""; $("box").style.height = Math.min(150, $("box").scrollHeight + 2) + "px"; });

/* ---------- voice: the graph forms at each pause while you keep talking ---------- */
const showLive = t => { $("live").hidden = !listening && !t; $("live").textContent = t || (listening ? "Listening" : ""); $("live").scrollTop = 1e9; };
function flush() { clearTimeout(heardTimer); const t = heard.trim(); heard = ""; if (t) { showLive(""); talk(t); } }
const onFinal = t => { heard += " " + t; showLive(heard); clearTimeout(heardTimer); heardTimer = setTimeout(() => { if (heard.trim().split(/\s+/).length > 3) flush(); }, 2200); };
function micState(on) { listening = on; $("mic").setAttribute("aria-pressed", on); $("mic").querySelector("span").textContent = on ? "Listening. Tap to stop" : "Talk it through"; if (!on) { flush(); showLive(""); } else showLive(""); }
function browserVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return null; let r, want = false;
  return { start() { r = new SR(); r.continuous = true; r.interimResults = true; r.lang = navigator.language || "en"; want = true;
    r.onresult = e => { let part = ""; for (let i = e.resultIndex; i < e.results.length; i++) e.results[i].isFinal ? onFinal(e.results[i][0].transcript) : part += e.results[i][0].transcript; if (part) showLive(heard + " " + part); };
    r.onend = () => { if (want) try { r.start(); } catch { want = false; micState(false); } else micState(false); };
    r.onerror = e => { if (e.error === "not-allowed" || e.error === "service-not-allowed") { want = false; toast("The microphone is blocked for this page. You can type instead."); } };
    r.start(); micState(true); return Promise.resolve(); }, stop() { want = false; r && r.stop(); return Promise.resolve(); } };
}
$("mic").onclick = () => {
  if (listening) { Promise.resolve(voice.stop()).catch(() => {}).then(() => micState(false)); return; }
  if (!voice) { toast("Voice isn't available here. Type it instead, or use your keyboard's dictation."); return $("box").focus(); }
  if (!Agent.ready) return connect();
  try { voice.start().then(() => { if (!listening) micState(true); }).catch(() => { micState(false); toast("The microphone didn't start. You can type instead."); $("box").focus(); }); } catch { toast("The microphone didn't start. You can type instead."); }
};

/* ---------- bringing things in ---------- */
const lib = (src, g) => window[g] ? Promise.resolve(window[g]) : new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = () => window[g] ? ok(window[g]) : no(); s.onerror = no; document.head.append(s); });
async function textOf(f) {
  if (/\.docx$/i.test(f.name)) return (await (await lib("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js", "mammoth")).extractRawText({ arrayBuffer: await f.arrayBuffer() })).value;
  if (/\.pdf$/i.test(f.name)) {
    const P = await lib("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", "pdfjsLib"); P.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const d = await P.getDocument({ data: await f.arrayBuffer() }).promise; let t = ""; for (let i = 1; i <= d.numPages && t.length < 90000; i++) t += (await (await d.getPage(i)).getTextContent()).items.map(x => x.str).join(" ") + "\n"; return t;
  }
  return f.text();
}
function bring(name, text, what) {
  if (busy || running) return toast("Let the agent finish first"); text = text.trim(); const cut = text.length > 70000;
  post("you", `Brought in ${name}`);
  work("Reading " + name, () => Agent.read(doc, layer ? null : at, name, text.slice(0, 70000) || name, what), r => { settle(r); if (cut) post("agent", "That was long, so I read about the first 70,000 characters. Bring in the rest as a second piece."); });
}
$("addDoc").onclick = () => Agent.ready ? $("docFile").click() : connect();
$("docFile").onchange = async ev => {
  const f = ev.target.files[0]; ev.target.value = ""; if (!f) return; if (f.size > 25e6) return toast("That file is over 25 MB. Bring in a smaller piece.");
  try { const t = await textOf(f); if (!t.trim()) return toast("There is no readable text in that file"); bring(f.name, t, "document"); } catch { toast("That file couldn't be read. Try saving it as text or Word."); }
};
$("addLib").onclick = () => {
  if (!Agent.ready) return connect();
  dialog(`<form method="dialog"><h2>Bring in a library or API</h2><p>A name is enough for well-known ones. For anything new or private, paste its docs or code.</p><label for="ln">Name</label><input id="ln" placeholder="Three.js, Stripe API" required><label for="lt">Docs or code (optional)</label><textarea id="lt" rows="6"></textarea><div class="row"><button type="button" data-x>Cancel</button><button class="go" value="ok">Lay it out</button></div></form>`, () => bring(clip($("ln").value, 80), $("lt").value, "library"));
};
function dialog(html, ok) { const d = $("dlg"); d.innerHTML = html; d.querySelector("[data-x]")?.addEventListener("click", () => d.close("")); d.querySelector("form").onsubmit = ev => { if (ev.submitter?.value === "ok") { ev.preventDefault(); ok(); d.close("ok"); } }; d.showModal(); }
function connect() {
  if (window.claude?.use && !Agent.ready && !connect.late) return toast("The agent is still connecting. Try again in a moment.");
  dialog(`<form method="dialog"><h2>Connect the agent</h2><p>Outside Claude, the agent runs on your own Anthropic API key and is billed to it. The key stays in this tab, is sent only to Anthropic, and is forgotten when you close the tab.</p><label for="ak">API key</label><input id="ak" type="password" autocomplete="off" required><div class="row"><button type="button" data-x>Not now</button><button class="go" value="ok">Connect</button></div></form>`, () => { Agent.useKey($("ak").value); $("ak").value = ""; $("connect1").hidden = true; toast("Agent connected"); });
}

/* ---------- the code tab: the same graph, seen as folders and files ---------- */
const EXT = { javascript: "js", js: "js", jsx: "jsx", typescript: "ts", ts: "ts", tsx: "tsx", python: "py", py: "py", java: "java", csharp: "cs", "c#": "cs", cs: "cs", cpp: "cpp", "c++": "cpp", c: "c", go: "go", rust: "rs", rs: "rs", ruby: "rb", php: "php", lua: "lua", luau: "luau", verse: "verse", swift: "swift", kotlin: "kt", sql: "sql", html: "html", css: "css", json: "json", yaml: "yaml", bash: "sh", sh: "sh" };
const slug = n => (clip(n.tech || n.title, 50).replace(/\.[a-z]{1,5}$/i, "").replace(/[^\p{L}\p{N}_]+/gu, "-").replace(/^-+|-+$/g, "") || "part");
/* Real files. When a project comes from an existing codebase, the code side shows its own tree, and each node points at the lines it stands for. */
const repo = () => (doc.source && EXAMPLES.find(x => x.id === doc.source)?.files) || null;
const textAt = p => doc.edits?.[p] ?? repo()[p];
const LANG = { py: "python", md: "markdown", js: "javascript", ts: "typescript" };
function realFiles(all) {
  const out = [], paths = Object.keys(repo()), walk = (dir, d) => {
    const here = paths.filter(p => p.startsWith(dir)).map(p => p.slice(dir.length)), dirs = [...new Set(here.filter(p => p.includes("/")).map(p => p.split("/")[0]))].sort();
    dirs.forEach(n => { const id = "/" + dir + n; out.push({ id, folder: true, name: n, path: dir + n + "/", d }); if (all || !shut.has(id)) walk(dir + n + "/", d + 1); });
    here.filter(p => !p.includes("/")).sort((a, b) => a.localeCompare(b)).forEach(n => { const path = dir + n, e = /\.(\w+)$/.exec(n)?.[1]; out.push({ id: "/" + path, name: n, path, d, n: { id: "/" + path, title: path, note: "", code: textAt(path), lang: LANG[e] || "text", by: doc.edits?.[path] != null ? "you" : "agent", real: true } }); });
  };
  walk("", 0); return out;
}
/* the lines a node stands for, found again by their text if the file has been edited */
function linesOf(n) {
  if (!n?.src || !repo()) return []; const [p, rs] = n.src, was = repo()[p], now = textAt(p); if (was === now) return rs;
  const L = was.split("\n"); return rs.map(([a, b]) => { const t = L.slice(a - 1, b).join("\n"), i = now.indexOf(t); if (i < 0) return null; const x = now.slice(0, i).split("\n").length; return [x, x + b - a]; }).filter(Boolean);
}
function symbols(code, lang) {
  const md = lang === "markdown", re = md ? /^(#{1,4})\s+(.+)/ : /^(\s*)(?:(?:export|default|public|private|protected|static|abstract|async|local|pub)\s+)*(class|interface|struct|enum|def|function|func|fn)\s+([\w.:$]+)/;
  let fence = false; return code.split("\n").map((l, i) => { if (md && l.startsWith("```")) fence = !fence; const m = !fence && re.exec(l); return m && (md ? { line: i + 1, d: m[1].length - 1, kind: "", name: m[2] } : { line: i + 1, d: Math.min(4, Math.round(m[1].replace(/\t/g, "    ").length / (/^(python|py|java|csharp|cs)$/.test(lang) ? 4 : 2))), kind: /class|interface|struct|enum/.test(m[2]) ? m[2] : "ƒ", name: m[3] }); }).filter(Boolean);
}
/* A node with nodes inside is a folder; a node without is a file. A folder that has code of its own keeps it in an index file. */
function project() {
  if (repo()) return realFiles(project.all);
  const out = [], walk = (p, dir, d) => {
    const used = new Set(), name = (s, e) => { let t = s + e, i = 2; while (used.has(t.toLowerCase())) t = `${s}-${i++}${e}`; used.add(t.toLowerCase()); return t; };
    kids(p).filter(n => n.kind !== "note").sort((a, b) => (kids(b.id).length > 0) - (kids(a.id).length > 0) || slug(a).localeCompare(slug(b))).forEach(n => {
      const f = kids(n.id).length > 0, ext = n.code ? "." + (EXT[(n.lang || "").toLowerCase()] || "txt") : "";
      const own = b => { const m = /^(.*?)(\.[^.]*)?$/.exec(n.file || ""); return n.file && !f ? [m[1], m[2] || ext] : [b, ext]; };
      if (f) { const nm = name(slug(n).toLowerCase(), ""), path = dir + nm + "/"; out.push({ id: n.id, folder: true, name: nm, path, d }); if (!shut.has(n.id) || walk.all) { if (n.code) out.push({ id: n.id, name: n.file || "index" + ext, path: path + (n.file || "index" + ext), d: d + 1, n }); walk(n.id, path, d + 1); } }
      else { const nm = name(...own(slug(n))); out.push({ id: n.id, name: nm, path: dir + nm, d, n }); }
    });
  };
  project.walk = walk; walk.all = project.all; walk(null, "", 0); return out;
}
const everyFile = () => { project.all = true; const l = project().filter(f => !f.folder); project.all = false; return l; };
const KEY = /^(abstract|and|as|async|await|break|case|catch|class|const|continue|def|default|do|elif|else|end|enum|export|extends|False|false|finally|fn|for|from|func|function|if|implements|import|in|interface|is|lambda|let|local|match|new|nil|None|not|null|or|package|private|public|raise|return|self|static|struct|super|switch|then|this|throw|True|true|try|type|undefined|using|var|void|while|with|yield|SELECT|FROM|WHERE|INSERT|UPDATE|CREATE|TABLE)$/;
function paint(code, lang) {
  if (/^(markdown|md|text)$/.test(lang || "")) return esc(code) + "\n";
  const hash = /^(py|python|rb|ruby|sh|bash|yaml|php)$/i.test(lang || ""), dash = /^(lua|luau|sql)$/i.test(lang || "");
  const re = new RegExp(`(${hash ? "#.*" : dash ? "--.*" : "//.*|/\\*[\\s\\S]*?\\*/"})|(${hash ? `"""[\\s\\S]*?"""|'''[\\s\\S]*?'''|` : ""}"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'|\`(?:\\\\.|[^\`\\\\])*\`)|\\b(\\d[\\d.]*)\\b|([A-Za-z_$][\\w$]*)`, "g");
  let o = "", i = 0; for (const m of code.matchAll(re)) { o += esc(code.slice(i, m.index)); const c = m[1] ? "c" : m[2] ? "s" : m[3] ? "n" : KEY.test(m[4]) ? "k" : /^\s*\(/.test(code.slice(m.index + m[0].length, m.index + m[0].length + 4)) ? "f" : ""; o += c ? `<i class="${c}">${esc(m[0])}</i>` : esc(m[0]); i = m.index + m[0].length; } return o + esc(code.slice(i)) + "\n";
}
function setTab(t) {
  tab = t; $("tabGraph").setAttribute("aria-selected", t === "graph"); $("tabCode").setAttribute("aria-selected", t === "code"); $("ide").hidden = t !== "code"; ["canvas", "tools"].forEach(x => $(x).hidden = t === "code"); $("work").classList.toggle("coding", t === "code");
  if (t === "code") {
    const place = sel || at || ""; if (place && (place !== lastPlace || !cur)) openFile(place);
    if (!cur) { const f = everyFile(), a = repo() ? f.find(x => x.id === "/" + EXAMPLES.find(x => x.id === doc.source).main) : f.find(x => x.n.code); if (a) openFile(a.id); }
  }
  render();
}
function openFile(id) {
  lastPlace = sel || at || "";
  if (repo()) {
    const n = doc.nodes[id];
    if (n) { const t = n.src ? n : under(id).map(x => doc.nodes[x]).find(x => x.src); if (!t) { if (cur || tab === "code") toast(`“${n.title}” isn't part of these files`); return; } spot = id; id = "/" + t.src[0]; jump = linesOf(n).at(-1)?.[0] || 1;   /* the last stretch is where it does its work; earlier ones set it up */ } else { spot = null; if (id !== cur) jump = 1; }
    for (let p = id.lastIndexOf("/"); p > 0; p = id.lastIndexOf("/", p - 1)) shut.delete(id.slice(0, p));
  } else {
    if (!everyFile().some(f => f.id === id)) { const f = everyFile().find(f => under(id).includes(f.id)); if (!f) return; id = f.id; }
    for (let n = doc.nodes[doc.nodes[id].parent]; n; n = doc.nodes[n.parent]) shut.delete(n.id);
  }
  if (!openFiles.includes(id)) openFiles.push(id); cur = id; if (tab === "code") render();
}
/* line maths shared by the highlight, the outline and the caret */
const lineH = () => parseFloat(getComputedStyle($("src")).lineHeight) || 22;
function toLine(l) { $("src").scrollTop = Math.max(0, (l - 4) * lineH()); $("src").scrollLeft = 0; roll(); }
function where(n) {
  const p = doc.nodes[spot], real = n.real;
  $("where").innerHTML = real ? (p ? `<div><b>${esc(label(p))}</b><p>${esc(p.note)}</p></div><button data-show="${esc(p.id)}">Show in graph</button>` : `<div><b>${esc(n.title)}</b><p>Click a line to see which part of the graph it belongs to.</p></div>`) : `<div><b>${esc(n.title)}</b><p>${esc(n.note)}</p></div><button data-show="${esc(n.id)}">Show in graph</button>`;
  const h = lineH(); $("band").innerHTML = real && p?.src && "/" + p.src[0] === cur ? linesOf(p).map(([a, b]) => `<div style="top:${12 + (a - 1) * h}px;height:${(b - a + 1) * h}px"></div>`).join("") : "";
}
function caret() {
  if (!repo() || !cur) return; const l = $("src").value.slice(0, $("src").selectionStart).split("\n").length;
  const size = n => linesOf(n).reduce((t, [a, b]) => t + b - a + 1, 0), hit = Object.values(doc.nodes).filter(n => n.src && "/" + n.src[0] === cur && linesOf(n).some(([a, b]) => l >= a && l <= b)).sort((a, b) => size(a) - size(b))[0];
  spot = hit ? hit.id : null; where(everyFile().find(f => f.id === cur).n); outlineAt(l);
}
function outlineAt(l) { let on = null; $("symbols").querySelectorAll("button").forEach(b => { b.classList.remove("on"); if (+b.dataset.line <= l) on = b; }); on?.classList.add("on"); }
function shutFile(id) { const i = openFiles.indexOf(id); openFiles = openFiles.filter(x => x !== id); if (cur === id) cur = openFiles[Math.min(i, openFiles.length - 1)] || null; render(); }
const tint = id => doc.nodes[id] ? type(doc.nodes[id]) : doc.edits?.[id.slice(1)] != null ? "you" : "sys";
function ide() {
  const every = everyFile(), q = $("find").value.trim().toLowerCase(), ids = new Set(every.map(f => f.id)); openFiles = openFiles.filter(id => ids.has(id)); if (!ids.has(cur)) cur = openFiles[0] || null;
  const list = q ? every.filter(f => f.path.toLowerCase().includes(q) || (f.n.code || "").toLowerCase().includes(q) || f.n.title.toLowerCase().includes(q)).map(f => ({ ...f, name: f.path, d: 0 })) : project();
  const cls = f => f.folder ? "dir" : f.n.gap ? "gap" : f.n.kind === "outside" && !f.n.code ? "ext" : f.n.code ? "" : "none";
  const top = $("tree").scrollTop; $("tree").innerHTML = list.map(f => `<button class="t-${tint(f.id)} ${cls(f)} ${!f.folder && f.id === cur ? "on" : ""}" data-${f.folder ? "dir" : "file"}="${esc(f.id)}" style="padding-left:${12 + f.d * 15}px" ${f.folder ? `aria-expanded="${!shut.has(f.id)}"` : ""} title="${esc(doc.nodes[f.id]?.title || f.path)}">${esc(f.name)}</button>`).join("") || `<p>${q ? "Nothing matches." : "No parts yet. Describe the project and its folders appear here."}</p>`; $("tree").scrollTop = top;
  $("files").innerHTML = openFiles.map(id => { const f = every.find(f => f.id === id); return `<span class="t-${tint(id)} ${id === cur ? "on" : ""}"><button role="tab" aria-selected="${id === cur}" data-file="${esc(id)}">${esc(f.name)}</button><button class="ico" data-shut="${esc(id)}" aria-label="Close ${esc(f.name)}"><svg><use href="#i-x"/></svg></button></span>`; }).join("");
  const f = every.find(f => f.id === cur), n = f && f.n, has = !!(n && n.code != null); $("pad").hidden = !has; $("nofile").hidden = has;
  $("where").hidden = !f;
  if (has && ($("src").dataset.id !== cur || $("src").value !== n.code)) { $("src").dataset.id = cur; $("src").value = n.code; repaint(n); if (!jump) jump = 1; }
  if (!has) $("src").dataset.id = "";
  if (f) where(n);
  const sy = has ? symbols(n.code, (n.lang || "").toLowerCase()) : []; $("symbols").hidden = !sy.length; $("symbols").innerHTML = `<b>In this file</b>` + sy.map(x => `<button data-line="${x.line}" style="padding-left:${14 + x.d * 14}px" title="${esc(x.name)}">${x.kind ? `<i>${x.kind}</i>` : ""}${esc(x.name)}</button>`).join("");
  if (has && jump) { toLine(jump); outlineAt(jump); jump = 0; }
  if (!has) $("nofile").innerHTML = !f ? `<b>${every.length ? "Pick a file on the left" : "Nothing to show yet"}</b><p>Every part of your graph has a place here: parts that hold others are folders, and the smallest parts are files.</p>` : n.kind === "outside" ? `<b>This belongs to someone else</b><p>It's a service or library your project uses, so its code isn't kept here.</p>` : n.gap ? `<b>${esc(n.gap.question)}</b><p>This is waiting for your answer before any code is written.</p><button data-show="${esc(n.id)}">Answer it</button>` : `<b>No code yet</b><p>The part exists in your graph, but nothing has been written for it.</p><button class="go" data-write="${esc(n.id)}">Have the agent write it</button> <button data-own="${esc(n.id)}">Write it myself</button> <button data-inside="${esc(n.id)}">Add parts inside it</button>`;
  const w = every.filter(f => f.n.code).length; $("status").textContent = repo() ? `${every.length} files. ${doc.credit || ""}${has && n.by === "you" ? ". You have changed this file" : ""}` : `${w} of ${every.length} files written` + (has ? (doc.credit && n.by === "agent" ? `. ${doc.credit}` : `, this one ${n.by === "agent" ? "by the agent" : "yours"}`) + (n.lang ? ", " + n.lang : "") : "");
}
function repaint(n) { $("ink").innerHTML = paint($("src").value, n.lang); $("nums").textContent = $("src").value.split("\n").map((_, i) => i + 1).join("\n") + "\n"; roll(); }
function roll() { $("ink").style.transform = `translate(${-$("src").scrollLeft}px,${-$("src").scrollTop}px)`; $("nums").style.transform = $("band").style.transform = `translateY(${-$("src").scrollTop}px)`; }
let srcT = 0, srcOpen = null;
$("src").addEventListener("scroll", roll); $("src").addEventListener("blur", () => { srcOpen = null; if (doc && tab === "code") ide(); });
["click", "keyup"].forEach(e => $("src").addEventListener(e, caret));
$("src").addEventListener("input", () => {
  if (!repo() || !cur) return; const p = cur.slice(1), v = $("src").value; if (srcOpen !== cur) { mark(); srcOpen = cur; }
  doc.edits = { ...doc.edits, [p]: v }; if (v === repo()[p]) delete doc.edits[p]; const n = everyFile().find(f => f.id === cur).n; repaint(n); where(n); clearTimeout(srcT); srcT = setTimeout(() => doc && save(false), 500);
});
$("src").addEventListener("input", () => { const n = doc.nodes[cur]; if (!n) return; if (srcOpen !== cur) { mark(); srcOpen = cur; } n.code = $("src").value.slice(0, 20000); if (n.code !== $("src").value) { toast("Files stop at 20,000 characters here"); $("src").value = n.code; } n.by = "you"; repaint(n); clearTimeout(srcT); srcT = setTimeout(() => doc && save(false), 500); });
$("src").addEventListener("keydown", ev => { if (ev.key === "Tab" && !ev.shiftKey) { ev.preventDefault(); const t = ev.target; t.setRangeText("  ", t.selectionStart, t.selectionEnd, "end"); t.dispatchEvent(new Event("input")); } });
$("find").addEventListener("input", ide);
$("ide").addEventListener("click", ev => {
  const b = ev.target.closest("button"); if (!b) return; const s = b.dataset;
  if (s.line) { const l = +s.line, i = $("src").value.split("\n").slice(0, l - 1).join("\n").length + (l > 1 ? 1 : 0); $("src").focus({ preventScroll: true }); $("src").setSelectionRange(i, i); toLine(l); return caret(); }
  if (s.dir) { shut.has(s.dir) ? shut.delete(s.dir) : shut.add(s.dir); return ide(); } if (s.file) return openFile(s.file); if (s.shut) return shutFile(s.shut); if (s.show) return reveal(s.show);
  if (s.inside) { setTab("graph"); return go(s.inside); }
  if (s.own) { change(() => { const n = doc.nodes[s.own]; n.code = ""; n.lang ||= "javascript"; n.by = "you"; }); return $("src").focus(); }
  if (s.write) {
    if (busy || running) return toast("Let the agent finish first"); const n = doc.nodes[s.write];
    const near = everyFile().filter(f => f.n.code && (f.n.parent === n.parent || doc.edges.some(e => (e.from === n.id && e.to === f.id) || (e.to === n.id && e.from === f.id)))).slice(0, 5).map(f => `// ${f.path}\n${f.n.code.slice(0, 3000)}`).join("\n\n");
    work(`Writing ${n.title}`, () => Agent.write(doc, n, near), r => { mark(); const by = n.by; apply((r.ops || []).filter(o => o && (o.op === "gap" || (o.op === "update" && o.id === n.id))), "agent", n.parent, true); if (by === "template" && n.code) n.by = "agent"; post("agent", clip(r.say, 500) || `Wrote ${n.title}.`); });
  }
});
const toGraph = () => { const first = tab !== "graph"; setTab("graph"); if (first) fit(); };
$("tabGraph").onclick = toGraph; $("tabCode").onclick = () => setTab("code");
async function zip(name) { try { const Z = await lib("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js", "JSZip"), z = new Z(); everyFile().filter(f => f.n.code).forEach(f => z.file(f.path, f.n.code)); z.file("OUTLINE.md", outline()); await file(name + ".zip", await z.generateAsync({ type: "uint8array" }), "application/zip"); } catch { toast("The zip couldn't be made. Try again when you're online."); } }

/* ---------- top bar ---------- */
$("pname").onchange = () => change(() => { doc.name = clip($("pname").value, 80) || "Untitled"; });
$("pname").onkeydown = ev => { if (ev.key === "Enter") ev.target.blur(); };
$("crumbs").onclick = ev => { const b = ev.target.closest("[data-go]"); if (b) go(b.dataset.go || null); };
$("rail").onclick = ev => { const b = ev.target.closest("[data-l]"); if (!b) return; const l = +b.dataset.l; layer === l || l === 1 ? go(null) : go(null, l); };
$("plain").onclick = () => { tech = false; toGraph(); }; $("tech").onclick = () => { tech = true; toGraph(); };
$("up").onclick = () => go(layer ? null : doc.nodes[at]?.parent);
$("undo").onclick = () => step(undo, redo); $("redo").onclick = () => step(redo, undo);
$("fit").onclick = fit; $("tidy").onclick = () => { change(() => layer ? new Set(shown().map(n => n.parent)).forEach(p => arrange(p, true)) : arrange(at, true)); fit(); };
$("addBtn").onclick = () => { const r = canvas.getBoundingClientRect(); addMenu(r.left + r.width / 2, r.top + r.height / 3); };
$("chatBtn").onclick = () => { const on = $("work").classList.toggle("chat"); $("chatBtn").setAttribute("aria-pressed", on); tab === "graph" && fit(); };
let gi = 0; $("gapsBtn").onclick = () => { const g = gaps(); reveal(g[gi++ % g.length].id); fit(); };
$("time").addEventListener("input", ev => { doc.time.at = +ev.target.value; save(); }); $("time").addEventListener("click", ev => { const b = ev.target.closest("[data-m]"); if (b) { doc.time.at = +b.dataset.m; save(); } });
$("gear").onclick = () => {
  if (!$("menu").hidden) return closePop(); const r = $("gear").getBoundingClientRect(); $("gear").setAttribute("aria-expanded", true);
  pop(`<label><input type="checkbox" id="ton" ${doc.time.on ? "checked" : ""}><span>Timeline<i>Move through time and watch the graph change</i></span></label><label><input type="checkbox" id="lon" ${look() === "light" ? "checked" : ""}><span>Light look<i>Dark is the default</i></span></label><button data-g="moments">Name the moments<i>Chapters, stages, versions</i></button><button data-g="layers">Name the layers<i>What each depth means here</i></button>`, r.right, r.bottom + 4, true);
  $("menu").onchange = ev => { const on = ev.target.checked; closePop(); if (ev.target.id === "lon") return setLook(on ? "light" : "dark"); if (on && !doc.time.moments.length) return listDialog("Name the moments", "One per line, in order.", ["Beginning", "Middle", "End"], v => change(() => { setMoments(v); doc.time.on = true; })); change(() => { doc.time.on = on; }); };
  $("menu").onclick = ev => { const g = ev.target.closest("[data-g]")?.dataset.g; if (!g) return; closePop(); g === "layers" ? listDialog("Name the layers", "One per line, from the broadest to the most detailed.", doc.layers.length ? doc.layers : ["Main parts", "Pieces", "Detail"], v => change(() => { doc.layers = v; })) : listDialog("Name the moments", "One per line, in order. Renaming a line keeps what happens in it.", doc.time.moments.length ? doc.time.moments.map(m => m.name) : ["Beginning", "Middle", "End"], v => change(() => { setMoments(v); doc.time.on = true; })); };
};
function setMoments(v) {   /* same name keeps its id; otherwise a renamed line keeps the id at that place */
  const old = doc.time.moments, used = new Set(), out = v.map(name => { const m = old.find(m => m.name === name && !used.has(m.id)); if (m) used.add(m.id); return { name, id: m?.id }; });
  out.forEach((m, i) => { if (!m.id) { const o = old[i]; m.id = o && !used.has(o.id) ? o.id : uid("m"); used.add(m.id); } }); doc.time.moments = out;
  const ok = new Set(out.map(m => m.id)); Object.values(doc.nodes).forEach(n => { if (n.from && !ok.has(n.from)) n.from = null; if (n.until && !ok.has(n.until)) n.until = null; });
}
function listDialog(h, p, v, ok) { dialog(`<form method="dialog"><h2>${h}</h2><p>${p}</p><textarea id="ll" rows="7" aria-label="${h}">${esc(v.join("\n"))}</textarea><div class="row"><button type="button" data-x>Cancel</button><button class="go" value="ok">Save</button></div></form>`, () => { const l = $("ll").value.split("\n").map(x => clip(x, 40)).filter(Boolean).slice(0, 24); if (l.length) ok(l); }); }
$("out").onclick = () => {
  if (!$("menu").hidden) return closePop(); const r = $("out").getBoundingClientRect(); $("out").setAttribute("aria-expanded", true);
  pop(`<button data-w="json">Project file<i>Open it again here, or hand it to an agent</i></button><button data-w="md">Written outline<i>Every layer, gap and piece of code, readable anywhere</i></button>${Object.values(doc.nodes).some(n => n.code) ? `<button data-w="zip">Code as a zip<i>The folders and files from the Code tab</i></button>` : ""}<button data-w="copy">Copy the outline</button><hr><button data-w="brief">Copy a brief for another agent<i>What you decided, what is still open, and what it must not guess</i></button>`, r.right, r.bottom + 4, true);
  $("menu").onclick = ev => { const w = ev.target.closest("[data-w]")?.dataset.w; if (!w) return; closePop(); const name = (doc.name.replace(/[^\p{L}\p{N} _-]/gu, "").trim() || "project"); if (w === "zip") return zip(name); if (w === "brief") return navigator.clipboard.writeText(brief()).then(() => toast("Brief copied. Paste it to any agent."), () => toast("Copying is blocked here")); if (w === "copy") navigator.clipboard.writeText(outline()).then(() => toast("Outline copied"), () => toast("Copying is blocked here")); else w === "json" ? file(name + ".json", JSON.stringify(doc, null, 2), "application/json") : file(name + ".md", outline(), "text/markdown"); };
};
function outline() {
  const by = { you: "", template: "", agent: " *(filled in by the agent)*" };
  const walk = (p, d) => kids(p).map(n => `${"  ".repeat(d)}- **${n.title}**${n.tech ? ` (${n.tech})` : ""}${by[n.by]}${n.note ? ": " + n.note : ""}\n${n.gap ? `${"  ".repeat(d + 1)}- Open gap: ${n.gap.question}\n` : ""}${doc.time.moments.filter(m => n.states?.[m.id]).map(m => `${"  ".repeat(d + 1)}- ${m.name}: ${n.states[m.id]}\n`).join("")}${n.code ? "\n" + ("```" + (n.lang || "") + "\n" + n.code + "\n```").split("\n").map(l => "  ".repeat(d + 1) + l).join("\n") + "\n\n" : ""}${walk(n.id, d + 1)}`).join("");
  return `# ${doc.name}\n\n${doc.credit ? doc.credit + "\n\n" : ""}${doc.layers.length ? "Layers: " + doc.layers.join(", ") + "\n\n" : ""}## Parts\n\n${walk(null, 0)}\n## Connections\n\n${doc.edges.map(e => `- ${doc.nodes[e.from].title} → ${doc.nodes[e.to].title}${e.label ? ": " + e.label : ""}${e.line === "broken" ? " (unsettled or outside)" : ""}`).join("\n")}\n`;
}
/* the graph as shared ground: who decided what, and where the next agent has to ask */
function brief() {
  const all = Object.values(doc.nodes), way = n => { const t = []; for (; n; n = doc.nodes[n.parent]) t.unshift(n.title); return t.join(" > "); }, list = (h, l, none) => `## ${h}\n\n${l.length ? l.join("\n") : none}\n\n`;
  return `# Brief: ${doc.name}\n\nThis was worked out by a person together with an agent, as a graph of parts in layers. Read all of it before you start.\n\n## How to use it\n\n- The person is the architect. Keep to what they decided, and don't change it without asking them.\n- Parts listed as filled in by an agent are a starting point. You may improve them if they still fit what the person decided.\n- Parts from a template are starting points the person has not confirmed.\n- Never guess at an open question. Ask, and carry on with whatever doesn't depend on it.\n- If something here conflicts or is unclear, say which part you mean, by name.\n- When you report back, use the same part names.\n\n`
    + list("Decided by the person", all.filter(n => n.by === "you").map(n => `- **${way(n)}**${n.note ? ": " + n.note : ""}`), "Nothing yet.")
    + list("Open questions. Do not guess", all.filter(n => n.gap).map(n => `- **${way(n)}**: ${n.gap.question}${n.gap.options.length ? ` (${n.gap.options.join(" / ")})` : ""}`), "None.")
    + list("Filled in by an agent", all.filter(n => n.by === "agent").map(n => "- " + way(n)), "Nothing.")
    + list("From a template, not confirmed", all.filter(n => n.by === "template").map(n => "- " + way(n)), "Nothing.")
    + "---\n\n" + outline();
}
async function file(filename, data, type) {
  const blob = new Blob([data], { type });
  if (downloads) { try { await downloads.save({ filename, data: blob }); toast("Saved " + filename); } catch { toast("Not saved"); } return; }
  if (window.claude?.use) return toast("Saving files isn't available in this view. Use Copy the outline.");
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const look = () => document.documentElement.dataset.look;
function setLook(l) { document.documentElement.dataset.look = l; $("look1").textContent = l === "light" ? "Dark look" : "Light look"; try { localStorage.setItem("abstractcore-look", l); } catch { /* this visit only */ } }
let tt; function toast(t) { $("toast").textContent = t; $("toast").classList.add("on"); clearTimeout(tt); tt = setTimeout(() => $("toast").classList.remove("on"), 3600); }

/* ---------- start screen ---------- */
function thumb(d) {
  const ns = Object.values(d.nodes).filter(n => !n.parent), x0 = Math.min(...ns.map(n => n.x)), y0 = Math.min(...ns.map(n => n.y)), w = Math.max(...ns.map(n => n.x)) - x0 + W, h = Math.max(...ns.map(n => n.y)) - y0 + 130, vw = Math.max(w + 160, (h + 160) * 16 / 9), vh = vw * 9 / 16;
  const at = n => `var(--${type(n)})`;
  return `<svg class="dots" viewBox="${x0 - (vw - w) / 2} ${y0 - (vh - h) / 2} ${vw} ${vh}" aria-hidden="true">${d.edges.filter(e => !d.nodes[e.from].parent && !d.nodes[e.to].parent).map(e => { const a = d.nodes[e.from], b = d.nodes[e.to]; return `<path d="${path({ x: a.x + W, y: a.y + 30 }, { x: b.x, y: b.y + 30 })}" fill="none" stroke="var(--edge)" stroke-width="${e.line === "thin" ? 4 : 7}" ${e.line === "broken" ? 'stroke-dasharray="20 18"' : ""}/>`; }).join("")}${ns.map(n => { const c = at(n), more = Object.values(d.nodes).some(k => k.parent === n.id), box = (o, f, extra = "") => `<rect x="${n.x + o}" y="${n.y + o}" width="${W}" height="126" rx="20" fill="${f}" stroke="${c}" stroke-width="7" ${extra}/>`; return `${more ? box(16, "var(--surface-2)", 'stroke-opacity=".5"') : ""}${box(0, "var(--surface)", type(n) === "doc" ? 'stroke-dasharray="20 14"' : "")}<path d="M${n.x + 4} ${n.y + 38}V${n.y + 20}q0-16 16-16H${n.x + W - 20}q16 0 16 16v18z" fill="${c}" fill-opacity=".3"/><rect x="${n.x + 24}" y="${n.y + 60}" width="${100 + n.title.length * 3}" height="14" rx="7" fill="var(--ink)" fill-opacity=".85"/><rect x="${n.x + 24}" y="${n.y + 88}" width="${90 + (n.note.length % 60)}" height="10" rx="5" fill="var(--ink-2)" fill-opacity=".6"/>`; }).join("")}</svg>`;
}
$("tpls").innerHTML = TEMPLATES.map(t => `<button class="tpl" data-t="${t.id}" id="t-${t.id}">${thumb(build(t))}<span><b>${esc(t.name)}</b><i>${esc(t.for)}</i></span></button>`).join("");
function recents(all = Store.all()) {
  const l = Object.values(all).filter(d => d && d.id && d.nodes).sort((a, b) => b.updated - a.updated).slice(0, 12); $("recents").hidden = !l.length;
  $("recentList").innerHTML = l.map(d => `<div class="rec"><button data-r="${esc(d.id)}">${esc(d.name)}<i>${Object.keys(d.nodes).length} parts, ${esc(new Date(d.updated).toLocaleDateString(undefined, { day: "numeric", month: "short" }))}</i></button><button data-del="${esc(d.id)}" class="ico" aria-label="Delete ${esc(d.name)}"><svg><use href="#i-x"/></svg></button></div>`).join("");
}
function open(d) {
  doc = d; at = null; layer = 0; sel = selEdge = null; cams = {}; undo = []; redo = []; queue = []; openFiles = []; cur = null; shut = new Set(); spot = null; lastPlace = ""; tap = null; clearTimeout(waiting); waiting = 0; busy = null; running = false; glow = new Set();
  try { sessionStorage.setItem("abstractcore-open", d.id); } catch { /* reopens at the start screen instead */ }
  $("start").hidden = true; $("work").hidden = false; $("work").classList.add("chat"); $("chatBtn").setAttribute("aria-pressed", true); setTab("graph"); render(); talkLog(); fit();
}
function home() { if (listening) voice.stop(); heard = ""; clearTimeout(heardTimer); if (running || busy) { stopRun = true; Agent.stop(); } if (doc) Store.put(doc); doc = null; closePop(); try { sessionStorage.removeItem("abstractcore-open"); } catch { /* fine */ } $("work").hidden = true; $("start").hidden = false; recents(); }
$("home").onclick = home;
$("start").addEventListener("click", ev => {
  const t = ev.target.closest("[data-t]"), r = ev.target.closest("[data-r]"), x = ev.target.closest("[data-del]");
  if (t) { const d = build(TEMPLATES.find(x => x.id === t.dataset.t)); if (t.dataset.t !== "blank") d.nodes && Object.values(d.nodes); open(d); }
  if (r) { const d = Store.all()[r.dataset.r]; if (d) open(d); }
  if (x) { if (x.dataset.sure) { Store.del(x.dataset.del); recents(); } else { x.dataset.sure = 1; x.classList.remove("ico"); x.classList.add("danger"); x.textContent = "Delete"; setTimeout(recents, 3500); } }
});
$("look1").onclick = () => setLook(look() === "light" ? "dark" : "light");
$("openFile").onclick = () => $("projFile").click(); $("connect1").onclick = connect;
$("projFile").onchange = async ev => {
  const f = ev.target.files[0]; ev.target.value = ""; if (!f) return;
  try { open(load(JSON.parse(await f.text()))); save(); } catch { toast("That isn't an abstractCORE project file"); }
};
/* never trust a file: rebuild it field by field */
function load(j) {
  if (!j || typeof j.nodes !== "object" || !j.nodes) throw 0; const d = build(null), ids = new Set(Object.keys(j.nodes).filter(k => /^[\w-]{1,40}$/.test(k))), str = (v, n) => typeof v === "string" ? v.slice(0, n) : "";
  d.name = str(j.name, 80) || "Untitled"; if (j.credit) d.credit = str(j.credit, 200);
  const files = EXAMPLES.find(x => x.id === j.source)?.files, real = p => files && typeof p === "string" && Object.hasOwn(files, p);
  if (files) { d.source = j.source; if (j.edits && typeof j.edits === "object") d.edits = Object.fromEntries(Object.entries(j.edits).filter(([p, v]) => real(p) && typeof v === "string").map(([p, v]) => [p, v.slice(0, 200000)])); } d.layers = (Array.isArray(j.layers) ? j.layers : []).map(x => str(x, 40)).filter(Boolean).slice(0, 10);
  d.time.moments = (j.time?.moments || []).map(m => ({ id: str(m.id, 40), name: str(m.name, 40) })).filter(m => m.id && m.name).slice(0, 24); d.time.on = !!j.time?.on;
  ids.forEach(id => { const n = j.nodes[id], o = d.nodes[id] = { id, parent: ids.has(n.parent) && n.parent !== id ? n.parent : null, title: str(n.title, 80) || "Untitled", tech: str(n.tech, 80), note: str(n.note || n.description, 600), kind: ["part", "note", "outside"].includes(n.kind) ? n.kind : n.kind === "external" ? "outside" : "part", by: n.by === "agent" || n.author === "ai" ? "agent" : "you" };
    if (Number.isFinite(n.x) && Number.isFinite(n.y)) { o.x = n.x; o.y = n.y; } const c = typeof n.code === "object" && n.code ? n.code.source : n.code; if (c) { o.code = str(c, 20000); o.lang = str(n.lang || n.code.lang, 20); }
    if (n.gap?.question) o.gap = { question: str(n.gap.question, 240), options: (Array.isArray(n.gap.options) ? n.gap.options : []).map(x => str(x, 80)).filter(Boolean) }; if (n.from) o.from = str(n.from, 40); if (n.until) o.until = str(n.until, 40); if (Array.isArray(n.src) && real(n.src[0]) && Array.isArray(n.src[1])) { const rs = n.src[1].filter(x => Array.isArray(x) && x.length === 2 && x.every(Number.isInteger)); if (rs.length) o.src = [n.src[0], rs]; }
    if (n.done) o.done = true; if (base(n.file)) o.file = base(n.file);
    if (n.states && typeof n.states === "object") o.states = Object.fromEntries(Object.entries(n.states).map(([k, v]) => [str(k, 40), str(v, 240)])); });
  ids.forEach(id => { const seen = new Set([id]); for (let n = d.nodes[id]; n.parent; n = d.nodes[n.parent]) { if (seen.has(n.parent)) { d.nodes[id].parent = null; break; } seen.add(n.parent); } });
  d.edges = (Array.isArray(j.edges) ? j.edges : []).filter(e => e && ids.has(e.from) && ids.has(e.to) && e.from !== e.to).map(e => ({ id: uid("e"), from: e.from, to: e.to, label: str(e.label, 60), line: ["solid", "thin", "broken", "glow"].includes(e.line) ? e.line : "solid", by: e.by === "agent" ? "agent" : "you" }));
  const keep = doc; doc = d; [null, ...ids].forEach(p => arrange(p)); doc = keep; return d;
}

/* ---------- worked examples ---------- */
const example = x => { const d = load(x.doc); d.chat = [{ id: uid("c"), who: "agent", text: x.hello }]; return d; };
const openExample = id => { const x = EXAMPLES.find(x => x.id === id); if (x) open(example(x)); return !!x; };
const GROUPS = ["APIs and libraries", "AI models", "Software"], groups = [...new Set([...GROUPS, ...EXAMPLES.map(x => x.group)])];
$("exampleList").innerHTML = groups.map(g => [g, EXAMPLES.filter(x => x.group === g)]).filter(([, xs]) => xs.length).map(([g, xs]) => `<h3>${esc(g)}</h3><div class="tpls">${xs.map(x => `<button class="tpl${xs.length === 1 ? " ex" : ""}" data-x="${x.id}" id="x-${x.id}">${thumb(load(x.doc))}<span><b>${esc(x.card.title)}</b><i>${esc(x.card.about)}</i><i class="by">${esc(x.card.credit)}</i></span></button>`).join("")}</div>`).join("");
$("exampleList").onclick = ev => { const b = ev.target.closest("[data-x]"); if (b) openExample(b.dataset.x); };
addEventListener("hashchange", () => openExample(location.hash.slice(1)));

/* ---------- begin ---------- */
try { if (localStorage.getItem("abstractcore-look") === "light") setLook("light"); } catch { /* dark */ }
recents();
if (!openExample(location.hash.slice(1))) try { const id = sessionStorage.getItem("abstractcore-open"), d = id && Store.all()[id]; if (d) open(d); } catch { /* start screen */ }
addEventListener("resize", () => doc && place());
if (window.claude?.use) {
  const use = n => claude.use(n).catch(() => null);
  use("sample").then(s => { if (s) Agent.useSample(s); else { connect.late = true; if (doc) toast("The agent isn't available in this view"); } });
  use("dictation").then(d => { if (!d) return; voice = d; d.onPartial(({ text }) => showLive(heard + " " + text)); d.onFinal(({ text }) => onFinal(text)); d.onState(({ state, reason }) => { if (state === "listening") micState(true); else if (state === "idle" && listening) { micState(false); if (!["stopped", "viewer_stopped"].includes(reason)) toast("Listening stopped. What you said is kept; tap to carry on."); } }); });
  use("downloads").then(d => { downloads = d; }); use("db").then(d => { db = d; Store.pull(); });
} else { connect.late = true; voice = browserVoice(); $("connect1").hidden = false; }
}
