"""Browser checks for app/, with a stand-in agent.
From the repo root: pip install playwright && playwright install chromium
Then: python3 -m http.server 8123 &  python3 test/app/check_workspace.py
"""
import json,re,sys
from playwright.sync_api import sync_playwright
MOCK="""window.claude={use:async n=>{ if(n!=='sample')return null;
 const s=()=>{}; s.limits=async()=>({}); window.__p=[];
 s.json=async p=>{window.__p.push(p); await new Promise(r=>setTimeout(r,60));
  if(p.includes('has handed over')||p.includes('one layer deeper')){ const ids=JSON.parse(p.match(/each of these nodes: (\\[.*?\\])\\./)[1]); window.__n=(window.__n||0)+1;
    const G=JSON.parse(p.split('THE GRAPH NOW\\n')[1].split('\\n\\n')[0]); const byid=Object.fromEntries(G.nodes.map(n=>[n.id,n])); const dep=i=>{let d=1;while(byid[i].parent){i=byid[i].parent;d++}return d};
    const ops=[],done=[]; ids.forEach((i,k)=>{ if(dep(i)>=3){ops.push({op:'update',id:i,title:'HIJACK',code:'function f(){}',lang:'js'});done.push(i);return}
      ops.push({op:'add',id:'a'+k,parent:i,title:'Step one',note:'x',kind:'part'},{op:'add',id:'b'+k,parent:i,title:'Step two',note:'<img src=x onerror=window.__xss=1>',kind:'part'},{op:'connect',from:'a'+k,to:'b'+k,label:'then',line:'solid'})});
    return {say:'',ops,done}; }
  if(p.includes('person is stuck')) return {say:'Some ways.',ops:[],suggestions:[{text:'Add a wishlist',why:'People save things',ops:[{op:'add',id:'w',parent:null,title:'Wishlist',note:'Saved items',kind:'part'}]}]};
  return {say:'Placed your store.',ops:[{op:'name',text:'Ankara shop'},{op:'layers',names:['Main parts','Pieces']},{op:'add',id:'s',parent:null,title:'Shop front',tech:'Front end',note:'What visitors see.',kind:'part'},{op:'add',id:'p',parent:null,title:'Take payment',tech:'Checkout',note:'People pay for what they picked.',kind:'part'},{op:'add',id:'l',parent:'s',title:'Log in',note:'Get into an account.',kind:'part'},{op:'connect',from:'s',to:'p',label:'Order',line:'solid'},{op:'gap',id:'p',question:'Can people pay without an account?',options:['Yes','No']}],suggestions:[{text:'Show sizes',why:'Clothes need them',ops:[]}]};
 }; return s; }}"""
errs=[]
def ok(n,c):
    print(('PASS ' if c else 'FAIL ')+n)
    if not c: errs.append(n)
with sync_playwright() as pw:
    b=pw.chromium.launch(); 
    pg=b.new_page(viewport={'width':1440,'height':860}); pg.on('pageerror',lambda e:(print('ERR',e),errs.append(str(e))))
    pg.add_init_script(MOCK); pg.goto('http://localhost:8123/app/'); pg.wait_for_timeout(500)
    pg.screenshot(path='/tmp/s1.png')
    ok('9 starting points',pg.locator('[data-t]').count()==9)
    pg.click('#t-blank'); pg.fill('#box','an online store for ankara clothes'); pg.click('#send'); pg.wait_for_timeout(500)
    ok('talk builds 2 top nodes',pg.locator('.node').count()==2); ok('named',pg.input_value('#pname')=='Ankara shop'); ok('gap flagged',pg.inner_text('#gapsBtn')=='1 gap needs you')
    pg.click('#stuck'); pg.wait_for_timeout(300); pg.locator('.sug .yes').last.click(); pg.wait_for_timeout(200); ok('suggestion added',pg.locator('.node').count()==3)
    pg.click('#undo'); ok('undo',pg.locator('.node').count()==2); pg.click('#redo'); ok('redo',pg.locator('.node').count()==3)
    pg.click('#deeper'); pg.wait_for_function("document.getElementById('run').hidden"); pg.wait_for_timeout(200)
    print(pg.locator('.msg').last.inner_text()); pg.screenshot(path='/tmp/s2.png')
    d=pg.evaluate("Object.values(JSON.parse(localStorage.abstractcore))[0]"); N=d['nodes'].values()
    pay=[n for n in N if n['title']=='Take payment'][0]; 
    pg.click('#tabCode'); pg.wait_for_timeout(200); ok('code tab tree',pg.locator('#tree .dir').count()>=2); pg.screenshot(path='/tmp/c1.png')
    w=pg.locator('#tree button:not(.dir):not(.none):not(.gap)').first; w.click(); pg.fill('#src','// total\nfunction total(items) {\n  return items.reduce((s, i) => s + i.price, 0); // "sum"\n}'); pg.wait_for_timeout(700); pg.screenshot(path='/tmp/c2.png'); ok('edit saved',pg.evaluate("localStorage.abstractcore.includes('items.reduce')")); ok('highlighted',pg.locator('#ink .k').count()>=2)
    pg.locator('#find').fill('reduce'); ok('find in code',pg.locator('#tree button').count()==1); pg.locator('#find').fill(''); pg.click('#where [data-show]'); ok('back to graph on the node',pg.locator('.node.sel').count()==1 and pg.locator('#canvas').is_visible()); pg.keyboard.press('Escape'); pg.click('#rail [data-l="1"]')
    ok('gap branch left open',not any(n['parent']==pay['id'] for n in N)); ok('user titles protected',any(n['title']=='Log in' for n in N) and any(n['title']=='Shop front' for n in N)); ok('agent work marked',any(n['by']=='agent' for n in N)); ok('no injected html',pg.evaluate('!window.__xss'))
    pg.click('#gapsBtn'); pg.click('.gapbox button'); pg.wait_for_timeout(400); d=pg.evaluate("Object.values(JSON.parse(localStorage.abstractcore))[0]"); ok('gap answered', 'Yes' in d['nodes'][pay['id']]['note'])
    pg.context.grant_permissions(['clipboard-read','clipboard-write']); pg.keyboard.press('Escape'); pg.click('#out'); pg.click('[data-w=brief]'); pg.wait_for_timeout(150); br=pg.evaluate('navigator.clipboard.readText()'); ok('brief separates who decided',br.index('**Shop front**')<br.index('## Open questions')<br.index('Step one')); open('/tmp/brief.md','w').write(br)
    pg.click('#home'); ok('recent listed',pg.locator('.rec').count()==1)
    pg.click('#t-software'); pg.wait_for_timeout(300); pg.screenshot(path='/tmp/s3.png')
    n0=pg.locator('.node').count(); box=pg.locator('.node').first.bounding_box(); pg.mouse.move(box['x']+60,box['y']+10); pg.mouse.down(); pg.mouse.move(box['x']+110,box['y']+50,steps=4); pg.mouse.up(); b2=pg.locator('.node').first.bounding_box(); ok('drag node',abs(b2['x']-box['x']-50)<3)
    w0=pg.evaluate("document.getElementById('nodes').innerHTML"); b3=pg.locator('.node').first.bounding_box(); o3=pg.locator('.node').nth(1).bounding_box(); pg.mouse.move(b3['x']+60,b3['y']+40); pg.mouse.down(button='middle'); pg.mouse.move(b3['x']+100,b3['y']+70,steps=4); pg.mouse.up(button='middle'); b4=pg.locator('.node').first.bounding_box(); o4=pg.locator('.node').nth(1).bounding_box(); ok('middle button moves the canvas, not the node',abs(b4['x']-b3['x']-40)<2 and abs(o4['x']-o3['x']-40)<2 and w0==pg.evaluate("document.getElementById('nodes').innerHTML"))
    s=pg.locator('.node').first.locator('.sock.r').bounding_box(); pg.mouse.move(s['x']+4,s['y']+4); pg.mouse.down(); pg.mouse.move(700,760,steps=5); pg.mouse.up(); ok('drop wire opens add menu',pg.locator('#menu [data-k]').count()==3); pg.click('#menu [data-k=part]'); ok('node added',pg.locator('.node').count()==n0+1); pg.keyboard.type('Search'); pg.keyboard.press('Tab'); ok('rename',pg.locator('.node .tt',has_text='Search').count()==1)
    pg.keyboard.press('Escape'); pg.keyboard.press('Escape'); bb=pg.locator('.node .in').first; bb.click(); pg.wait_for_timeout(250); ok('go inside',pg.locator('#crumbs button').count()==2); pg.screenshot(path='/tmp/s4.png')
    pg.click('#rail [data-l="2"]'); pg.wait_for_timeout(300); ok('whole layer frames',pg.locator('.frame').count()==3); pg.screenshot(path='/tmp/s5.png'); pg.click('#tech'); ok('technical names',pg.locator('.node .tt',has_text='Auth service').count()==1); pg.click('#plain')
    pg.click('#home'); pg.click('#t-story'); pg.wait_for_timeout(300); off=pg.locator('.node.off').count(); pg.screenshot(path='/tmp/s6.png'); pg.locator('[data-m="2"]').click(); ok('time changes graph',off==1 and pg.locator('.node.off').count()==1 and 'Chooses' in pg.inner_text('#nodes')); pg.locator('.node').first.locator('header').click(); pg.wait_for_timeout(450); ok('inspector',pg.locator('#ns').count()==1); pg.screenshot(path='/tmp/s7.png')
    p2=pg.evaluate("JSON.stringify(Object.values(JSON.parse(localStorage.abstractcore)).find(d=>d.name=='Story world'))"); open('/tmp/story.json','w').write(p2); pg.click('#home'); pg.set_input_files('#projFile','/tmp/story.json'); pg.wait_for_timeout(200); ok('file reopens',pg.locator('.node').count()==6)
    pg.click('#home'); pg.set_input_files('#projFile','examples/stem-splitter.acore.json'); pg.wait_for_timeout(300); ok('v0.1 example opens',pg.locator('.node').count()>=1)
    pg.click('#home'); pg.click('#x-nanogpt'); pg.wait_for_timeout(300); ok('example opens',pg.locator('.node').count()==8)
    for name in ('The model','Twelve blocks in a row','Look back at earlier tokens'): pg.locator('.node',has=pg.get_by_text(name,exact=True)).locator('.in').click(); pg.wait_for_timeout(250)
    ok('example goes 4 deep',pg.locator('#crumbs button').count()==4); pg.locator('.node',has=pg.get_by_text('Hide the future',exact=True)).locator('.in').click(); pg.wait_for_timeout(300); ok('ends at real code','masked_fill' in pg.input_value('#src') and pg.inner_text('#files').strip()=='model.py' and pg.locator('#band div').count()==2 and pg.evaluate("document.getElementById('src').scrollTop")>300)
    ok('real tree and outline','train.py' in pg.inner_text('#tree') and 'config' in pg.inner_text('#tree') and 'CausalSelfAttention' in pg.inner_text('#symbols'))
    pg.locator('#symbols button',has_text='generate').click(); ok('caret finds the graph part','Write one token' in pg.inner_text('#where')); pg.click('#tabGraph'); ok('graph tab returns to graph',pg.locator('#canvas').is_visible())
    for d in (60,420):
        pg.locator('#crumbs button').first.click(); pg.wait_for_timeout(700)
        for name in ('The model','Twelve blocks in a row','Look back at earlier tokens'):
            bx=pg.locator('.node',has=pg.get_by_text(name,exact=True)).bounding_box(); x,y=bx['x']+bx['width']*.8,bx['y']+bx['height']*.4; pg.mouse.click(x,y); pg.wait_for_timeout(d); pg.mouse.click(x,y); pg.wait_for_timeout(750)
        ok(f'double-click goes inside ({d} ms apart)',pg.locator('#crumbs button').count()==4)
    pg.locator('#crumbs button').first.click(); pg.wait_for_timeout(700); bx=pg.locator('.node',has=pg.get_by_text('Writing',exact=True)).first.bounding_box(); pg.mouse.dblclick(bx['x']+bx['width']*.8,bx['y']+30); pg.wait_for_timeout(700); ok('double-click by the panel side',pg.inner_text('#crumbs button:last-child')=='Writing')
    pg.click('#tabCode'); ok('code opens the file for where you are',pg.inner_text('#files span.on').strip()=='sample.py'); pg.click('#tabGraph')
    pg.click('#home'); pg.click('#t-software'); pg.wait_for_timeout(300); pg.locator('.node',has=pg.get_by_text('What people see',exact=True)).locator('.tt').dblclick(); pg.wait_for_timeout(700); pg.locator('.node',has=pg.get_by_text('Log in',exact=True)).locator('.tt').dblclick(); pg.wait_for_timeout(500); ok('a part with nothing beneath opens in code',pg.locator('#ide').is_visible() and 'Log in' in pg.inner_text('#where'))
    pg.locator('#nofile [data-inside]').click(); ok('can still add parts inside',pg.inner_text('#crumbs button:last-child')=='Log in')
    pg.click('#home'); pg.click('#t-ideas'); pg.wait_for_timeout(300); pg.locator('.node',has=pg.get_by_text('Who it touches',exact=True)).locator('.tt').dblclick(); pg.wait_for_timeout(500); ok('ideas without code go inside instead',pg.locator('#canvas').is_visible() and pg.locator('#crumbs button').count()==2)
    # every sample: opens, goes down its own suggested path, and each part with code lands on its own lines
    ex=pg.evaluate("EXAMPLES.map(x=>({id:x.id,hello:x.hello,files:x.files||null,nodes:Object.values(x.doc.nodes)}))"); ok('samples are listed',pg.evaluate("document.querySelectorAll('#exampleList [data-x]').length")==len(ex)>=13)
    for x in ex:
        pg.click('#home'); pg.click('#x-'+x['id']); pg.wait_for_timeout(450); by={n['id']:n for n in x['nodes']}; top=sum(n['parent'] is None for n in x['nodes']); good=pg.locator('.node').count()==top; bad=[]
        deep=lambda n: [] if n is None else deep(by.get(n['parent']))+[n]
        for n in [n for n in x['nodes'] if n.get('src') or n.get('code')]:
            if any(m['parent']==n['id'] for m in x['nodes']): continue
            pg.click('#tabGraph'); pg.locator('#crumbs button').first.click()
            for m in deep(n): pg.locator(f".node[data-id='{m['id']}'] .in").click(); pg.wait_for_timeout(60)
            pg.wait_for_timeout(120); shown=pg.input_value('#src') if pg.locator('#ide').is_visible() else ''
            if x['files']:
                f,rs=n['src']
                if shown!=x['files'][f] or pg.locator('#band div').count()!=len(rs) or n['title'] not in pg.inner_text('#where'): bad.append(n['id'])
            elif shown!=n['code']: bad.append(n['id'])
        ok('sample '+x['id'],good and not bad); bad and print('   wrong code:',bad)
        for q in re.findall('“(.+?)”',x['hello']):
            if q not in [n['title'] for n in x['nodes']]+[c for e2 in pg.evaluate("EXAMPLES.map(x=>x.card.title)") for c in [e2]]+['Technical','Threadline']: ok(f"{x['id']} mentions a part that exists: {q}",False)
    for w,h,nm in((390,800,'m'),(720,800,'t')):
        q=b.new_page(viewport={'width':w,'height':h}); q.add_init_script(MOCK); q.goto('http://localhost:8123/app/'); q.wait_for_timeout(300); q.screenshot(path=f'/tmp/{nm}1.png'); ok(nm+' no overflow',q.evaluate('document.documentElement.scrollWidth<=innerWidth')); q.click('#t-product'); q.wait_for_timeout(300); q.click('#tabCode'); q.wait_for_timeout(200); q.screenshot(path=f'/tmp/{nm}2.png'); ok(nm+' code no overflow',q.evaluate('document.documentElement.scrollWidth<=innerWidth'))
    q=b.new_page(); q.goto('http://localhost:8123/app/'); q.click('#t-blank'); q.fill('#box','x'); q.click('#send'); ok('outside Claude asks for key',q.locator('#ak').count()==1)
    b.close()
print('FAILED',errs) if errs else print('ALL PASS')
