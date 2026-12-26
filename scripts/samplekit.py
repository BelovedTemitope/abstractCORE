"""Shared by the scripts that build sample projects. Code is always copied from real files and found by name, never retyped."""
import ast, json, os, re
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "app")
LANG = dict(py="python", js="javascript", html="html", json="json", md="markdown")

class Sample:
    def __init__(s, id, group, title, about, credit, name, layers, hello, root=None, main=None, moments=None, keep=None):
        s.id, s.group, s.root, s.main, s.hello = id, group, root, main, hello
        s.card = dict(title=title, about=about, credit=credit); s.N, s.E, s.files = {}, [], {}
        s.doc = dict(id=id, name=name, layers=layers, nodes=s.N, edges=s.E, credit=credit)
        if moments: s.moments = [m[0] for m in moments]; s.doc["time"] = dict(on=True, at=0, moments=[dict(id=a, name=b) for a, b in moments])
        if root:
            s.doc["source"] = id
            for base, dirs, names in os.walk(root):
                dirs[:] = sorted(d for d in dirs if d not in (".git", "node_modules", "__pycache__"))
                for f in sorted(names):
                    p = os.path.relpath(os.path.join(base, f), root).replace(os.sep, "/")
                    if keep is None or keep(p): s.files[p] = open(os.path.join(base, f), encoding="utf-8").read()
    def _range(s, f, what):
        """what: a function or class name, 'first text ... last text', or some text on one line"""
        L = s.files[f].split("\n")
        if " ... " in what:
            a, b = what.split(" ... "); i = next(i for i, l in enumerate(L) if a in l); j = next(j for j in range(i, len(L)) if b in L[j]); return [i + 1, j + 1]
        if f.endswith(".py") and re.fullmatch(r"[\w.]+", what):
            body = ast.parse(s.files[f]).body
            for part in what.split("."): node = [n for n in body if isinstance(n, (ast.FunctionDef, ast.ClassDef)) and n.name == part][-1]; body = node.body
            return [min([node.lineno] + [d.lineno for d in node.decorator_list]), node.end_lineno]
        i = next((i for i, l in enumerate(L) if re.fullmatch(r"\w+", what) and re.match(rf"(export )?(async )?function {what}\b", l)), None)
        if i is not None:
            j = i if L[i].endswith("}") else next(j for j in range(i, len(L)) if L[j].startswith("}"))
            while i and L[i - 1].startswith(("/*", " *")): i -= 1
            return [i + 1, j + 1]
        hits = [i for i, l in enumerate(L) if what in l]; assert len(hits) == 1, (f, what, hits); return [hits[0] + 1] * 2
    def n(s, id, parent, title, tech, note, src=None, kind="part", by="agent", states=None, gap=None, code=None, lang=None, at=None, since=None, until=None):
        assert id not in s.N and (parent is None or parent in s.N), id; assert len(note) < 200 and len(title) < 40, (id, len(note), len(title))
        x = s.N[id] = dict(id=id, parent=parent, title=title, tech=tech, note=note, kind=kind, by=by)
        if at: x.update(x=at[0] * 370, y=round(at[1] * 215))
        if src:
            f, whats = src[0], src[1:]; rs = [s._range(f, w) for w in whats]; L = s.files[f].split("\n"); out = []
            for a, b in rs: seg = L[a - 1:b]; pad = min(len(l) - len(l.lstrip()) for l in seg if l.strip()); out.append("\n".join(l[pad:] for l in seg))
            x.update(code="\n\n".join(out), lang=LANG[f.rsplit(".", 1)[1]], src=[f, rs])
        if code: x.update(code=code, lang=lang)
        if states: assert len(states) == len(s.moments), id; x["states"] = {m: t for m, t in zip(s.moments, states) if t}
        if gap: x["gap"] = dict(question=gap[0], options=list(gap[1:]))
        elif by == "agent": x["done"] = True
        if since: x["from"] = since
        if until: x["until"] = until
    def e(s, *links):
        for a, b, *r in links: s.E.append({"from": a, "to": b, "label": r[0] if r else "", "line": r[1] if len(r) > 1 else "solid", "by": "agent"})
    def out(s):
        for l in s.E: assert l["from"] in s.N and l["to"] in s.N and len(l["label"]) < 40, l
        d = dict(id=s.id, group=s.group, card=s.card, hello=s.hello, main=s.main, doc=s.doc)
        if s.files: d["files"] = s.files
        print(f"{s.id}: {len(s.N)} parts, {len(s.E)} links, {sum('code' in x for x in s.N.values())} with code, {len(s.files)} files"); return d

def write(name, head, samples):
    js = "/* " + head + " */\n\"use strict\";\nEXAMPLES.push(" + ",\n".join(json.dumps(x.out(), ensure_ascii=False, indent=1) for x in samples).replace("</", "<\\/") + ");\n"
    open(os.path.join(APP, name), "w", encoding="utf-8").write(js); print(name, len(js) // 1000, "KB")
