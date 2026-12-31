# wrap.py: does any line start with the comma (or the ’s) that belongs to a name on the line before? And is anything wider than the phone?
import subprocess,json,urllib.request,sys
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]) if len(sys.argv)>1 else 390
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8009'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8009/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
JS="""()=>{let bad=[],n=0;for(const b of document.querySelectorAll('button.nm')){const r=b.getClientRects();if(!r.length)continue;n++;let t=b.nextSibling;if(!t&&b.parentElement.className==='nb')t=b.parentElement.nextSibling;if(!t||t.nodeType!==3||!t.length)continue;if(!/^[.,;:!?”’)…]/.test(t.data))continue;const g=document.createRange();g.setStart(t,0);g.setEnd(t,1);const q=g.getBoundingClientRect(),e=r[r.length-1];if(q.top>e.bottom-4)bad.push(b.textContent+t.data.slice(0,6))}
 return [n,bad,document.documentElement.scrollWidth-innerWidth]}"""
try:
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,1,3).setValues([['Spencer T','s@example.com','Family']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    L=ctl("book.s.People.getRange(2,1,1,4).getValues()")[0][3]
    with sync_playwright() as p:
        br=p.chromium.launch(); c=br.new_context(viewport={'width':W,'height':844},is_mobile=True,has_touch=True); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day=365"); g=c.new_page(); g.goto(L); g.wait_for_selector('.wall h1'); g.wait_for_timeout(400)
        g.evaluate("(()=>{const S=__app.S();S.read=Array.from({length:364},(_,i)=>i+1);S.done=Object.fromEntries(S.read.map(d=>[d,'skip']));__app.go('today')})()")
        tot=nb=0; wide=[]
        for h in [f'day-{d}' for d in range(1,365,7)]+['who-pierre','who-natasha','who-kutuzov','page-whoswho','page-nineparties','lecture-26','lecture-52']+[f'read-{d}' for d in (1,8,19,65,87,120,166,200,239,274,308,345,352)]:
            g.evaluate(f"location.hash='{h}'"); g.wait_for_timeout(260 if h[0]!='r' else 700); n,bad,w=g.evaluate(JS); tot+=n; nb+=len(bad)
            if w>0: wide.append((h,w))
            if bad: print(h,bad[:6])
        print('names',tot,'lines starting with somebody else’s comma',nb,'too wide',wide); br.close()
finally: srv.kill()
