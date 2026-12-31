# figs.py <last day read> page=file,...: close-up of a page's drawings, as a reader sees them on that day
import subprocess,json,urllib.request,sys
from playwright.sync_api import sync_playwright
Z=int(sys.argv[1]); SH=[x.split('=') for x in sys.argv[2].split(',')]; SCH=sys.argv[3] if len(sys.argv)>3 else 'light'
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8005'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8005/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
try:
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,1,3).setValues([['Spencer T','s@example.com','Family']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    L=ctl("book.s.People.getRange(2,1,1,4).getValues()")[0][3]
    with sync_playwright() as p:
        br=p.chromium.launch(); c=br.new_context(viewport={'width':430,'height':900},device_scale_factor=2.4,color_scheme=SCH); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day={Z}"); g=c.new_page(); g.goto(L); g.wait_for_selector('.wall h1'); g.wait_for_timeout(400)
        g.evaluate("(()=>{const S=__app.S();S.read=Array.from({length:%d},(_,i)=>i+1);S.skip=S.read.slice();__app.go('today')})()"%Z)
        for h,n in SH:
            g.evaluate(f"location.hash='page-{h}'"); g.wait_for_timeout(350); g.add_style_tag(content='nav,.tabs,footer{display:none!important}')
            for i,f in enumerate(g.query_selector_all('figure svg')): f.screenshot(path=f'/tmp/{n}{i or ""}.png'); print(n,i)
        br.close()
finally: srv.kill()
