# names.py "day:name,name" ...: whose name is whose in the chapter text
import subprocess,json,urllib.request,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8007'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8007/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
try:
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,1,3).setValues([['Spencer T','s@example.com','Family']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    L=ctl("book.s.People.getRange(2,1,1,4).getValues()")[0][3]
    with sync_playwright() as p:
        br=p.chromium.launch(); c=br.new_context(viewport={'width':390,'height':844}); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day=365"); g=c.new_page(); g.goto(L); g.wait_for_selector('.wall h1'); g.wait_for_timeout(400)
        for a in sys.argv[1:]:
            d,ns=a.split(':'); g.evaluate(f"location.hash='read-{d}'"); g.wait_for_selector('#book'); g.wait_for_timeout(400)
            r=g.evaluate("""ns=>[...document.querySelectorAll('#book button.nm')].filter(b=>ns.some(n=>b.textContent.includes(n))).map(b=>{const p=b.previousSibling,q=b.nextSibling;return [b.textContent,b.dataset.id,((p&&p.textContent||'').slice(-28)+'['+b.textContent+']'+(q&&q.textContent||'').slice(0,18)).replace(/\\s+/g,' ')]})""",ns.split(','))
            for x in r: print(d,x[1].ljust(10),x[2])
        br.close()
finally: srv.kill()
