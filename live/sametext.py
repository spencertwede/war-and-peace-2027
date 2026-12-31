# sametext.py: linking the names mustn't lose or move a single character of Tolstoy
import subprocess,json,urllib.request
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8010'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8010/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
try:
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,1,3).setValues([['Spencer T','s@example.com','Family']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    L=ctl("book.s.People.getRange(2,1,1,4).getValues()")[0][3]
    with sync_playwright() as p:
        br=p.chromium.launch(); c=br.new_context(viewport={'width':390,'height':844}); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day=365"); g=c.new_page(); g.goto(L); g.wait_for_selector('.wall h1'); g.wait_for_timeout(400)
        bad=0
        for d in range(1,365):
            r=g.evaluate("""async d=>{const x=await (await fetch(`text/${d}.html`)).text();const t=document.createElement('template');t.innerHTML=x;t.content.querySelectorAll('fn').forEach(e=>e.replaceWith(...e.childNodes));const a=t.content.textContent;
              const b=document.createElement('article');b.innerHTML=x;b.querySelectorAll('fn').forEach(e=>e.replaceWith(...e.childNodes));__app.linkBook(b,d);const y=b.textContent;let i=0;while(i<a.length&&a[i]===y[i])i++;return [a===y,a.length,y.length,a.slice(i-20,i+30),y.slice(i-20,i+30)]}""",d) if d>0 else None
            if not r[0]: bad+=1; print(d,r)
        print('chapters changed by the linking:',bad); br.close()
finally: srv.kill()
