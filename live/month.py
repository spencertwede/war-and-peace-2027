import subprocess,json,urllib.request,sys
A,Z=int(sys.argv[1]),int(sys.argv[2]); SHOTS=[x.split('=') for x in sys.argv[3].split(',') if x] if len(sys.argv)>3 else []; EARLY=sys.argv[4].split(',') if len(sys.argv)>4 else []
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8001'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8001/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
try:
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,1,3).setValues([['Spencer T','s@example.com','Family']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    L=ctl("book.s.People.getRange(2,1,1,4).getValues()")[0][3]
    with sync_playwright() as p:
        br=p.chromium.launch(); errs=[]; bad=[]
        def page(day,w=390,h=844,scheme='light',ed=None):
            c=br.new_context(viewport={'width':w,'height':h},device_scale_factor=1.25,is_mobile=w<700,has_touch=w<700,color_scheme=scheme); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day={day}"); g=c.new_page(); g.on('pageerror',lambda e:errs.append(str(e))); g.on('response',lambda r:errs.append(f'{r.status} {r.url}') if r.status>=400 and 'audio' not in r.url else None); g.goto(L); g.wait_for_selector('.wall h1'); g.wait_for_timeout(500); return g
        def chk(g,where):
            t=g.inner_text('body')
            if '{' in t or 'undefined' in t or 'null' in t.lower().split() or 'NaN' in t: bad.append((where,'odd text',[x for x in t.split('\n') if '{' in x or 'undefined' in x][:2]))
            o=g.evaluate("document.documentElement.scrollWidth-innerWidth"); 
            if o>1: bad.append((where,'overflow',o))
            b=g.evaluate("[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)"); 
            if b: bad.append((where,'images',b[:2]))
        g=page(Z); S=g.evaluate("Object.keys(__app.S()).length")
        g.evaluate("(()=>{const S=__app.S();S.read=Array.from({length:ZZ},(_,i)=>i+1);S.skip=S.read.slice();__app.go('today')})()".replace("ZZ",str(Z)).replace("AA",str(A)))
        for d in range(A,Z+1): g.evaluate(f"location.hash='day-{d}'"); g.wait_for_timeout(110); chk(g,f'day {d}')
        for k in g.evaluate("Object.keys(PG)"): g.evaluate(f"location.hash='page-{k}'"); g.wait_for_timeout(60); chk(g,'page '+k)
        for k in g.evaluate("Object.keys(P)"): g.evaluate(f"location.hash='who-{k}'"); g.wait_for_timeout(40); chk(g,'who '+k)
        for k in g.evaluate("LEC.map(l=>l.id)"): g.evaluate(f"location.hash='{k}'"); g.wait_for_timeout(60); chk(g,k)
        for h in ('explore','plan','talk','thread','you'): g.evaluate(f"location.hash='{h}'"); g.wait_for_timeout(150); chk(g,h)
        # nothing from later than the reader has reached
        early=page(A); early.evaluate("(()=>{const S=__app.S();S.read=Array.from({length:AA},(_,i)=>i+1);__app.go('today')})()".replace("ZZ",str(Z)).replace("AA",str(A)))
        leaks=early.evaluate("""(()=>{const out=[];for(const k in PG)if(PG[k].d>33&&__app.view&&0)out.push(k);return out})()"""); early.evaluate("location.hash='explore'"); early.wait_for_timeout(200); t=early.inner_text('body')
        for w in EARLY: 
            if w in t: bad.append((f'explore on day {A}','too early',w))
        early.evaluate("location.hash='page-retreat'"); early.wait_for_timeout(150); r=early.inner_text('body')
        print('map on the first day shows:',early.evaluate("[...document.querySelectorAll('.map5 text')].map(t=>t.textContent)")); g.evaluate("location.hash='page-retreat'"); g.wait_for_timeout(200); print('map on the last day shows:',g.evaluate("[...document.querySelectorAll('.map5 text')].map(t=>t.textContent)"))
        for h,n in SHOTS: g.evaluate(f"location.hash='{h}'"); g.wait_for_timeout(500); g.evaluate("scrollTo(0,0)"); g.wait_for_timeout(200); g.screenshot(path=f'/tmp/{n}.png')
        w=page(Z,1200,860,'dark'); w.evaluate("(()=>{const S=__app.S();S.read=Array.from({length:ZZ},(_,i)=>i+1);__app.go('today')})()".replace("ZZ",str(Z)).replace("AA",str(A))); 
        for h,n in ((f'day-{A+5}','G1'),(f'day-{Z-3}','G2')): w.evaluate(f"location.hash='{h}'"); w.wait_for_timeout(600); w.evaluate("scrollTo(0,0)"); w.wait_for_timeout(200); w.screenshot(path=f'/tmp/{n}.png')
        print('errors',errs[:5]); print('problems',len(bad)); [print(b) for b in bad[:20]]; br.close()
finally: srv.kill()
