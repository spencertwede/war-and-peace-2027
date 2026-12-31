# gate.py "day|hash|must,must|mustnot,mustnot" ...: is a page showing only what the reader has reached?
import subprocess,json,urllib.request,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8003'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8003/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
bad=0
try:
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,1,3).setValues([['Spencer T','s@example.com','Family']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    L=ctl("book.s.People.getRange(2,1,1,4).getValues()")[0][3]
    with sync_playwright() as p:
        br=p.chromium.launch(); pages={}
        for spec in sys.argv[1:]:
            d,h,yes,no=(spec.split('|')+['',''])[:4]; d=int(d)
            if d not in pages:
                c=br.new_context(viewport={'width':390,'height':844}); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day={d}"); g=c.new_page(); g.goto(L); g.wait_for_selector('.wall h1'); g.wait_for_timeout(400)
                g.evaluate("(()=>{const S=__app.S();S.read=Array.from({length:%d},(_,i)=>i+1);S.skip=S.read.slice();__app.go('today')})()"%d); pages[d]=g
            g=pages[d]; g.evaluate(f"location.hash='{h}'"); g.wait_for_timeout(250)
            t=g.inner_text('body')+' '+' '.join(g.evaluate("[...document.querySelectorAll('details')].map(d=>d.textContent)"))+' '+' '.join(g.evaluate("[...document.querySelectorAll('svg text')].filter(t=>t.getClientRects().length).map(t=>t.textContent)"))
            for w in filter(None,yes.split(',')):
                if w not in t: print('MISSING',d,h,w); bad+=1
            for w in filter(None,no.split(',')):
                if w in t:
                    i=t.index(w); print('TOO EARLY',d,h,w,'::',t[max(0,i-120):i+80].replace('\n',' / ')); bad+=1
        br.close()
finally: srv.kill()
print('gate problems',bad)
