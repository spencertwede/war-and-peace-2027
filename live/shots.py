# shots.py <last day read> <name=file,name=file>: full-length phone screenshots
import subprocess,json,urllib.request,sys
from playwright.sync_api import sync_playwright
Z=int(sys.argv[1]); SH=[x.split('=') for x in sys.argv[2].split(',')]; W=int(sys.argv[3]) if len(sys.argv)>3 else 390; SCH=sys.argv[4] if len(sys.argv)>4 else 'light'
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8002'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8002/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
try:
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,1,3).setValues([['Spencer T','s@example.com','Family']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    L=ctl("book.s.People.getRange(2,1,1,4).getValues()")[0][3]
    with sync_playwright() as p:
        br=p.chromium.launch(); c=br.new_context(viewport={'width':W,'height':844},device_scale_factor=1.25,is_mobile=W<700,has_touch=W<700,color_scheme=SCH); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day={Z}"); g=c.new_page(); g.goto(L); g.wait_for_selector('.wall h1'); g.wait_for_timeout(500)
        g.evaluate("(()=>{const S=__app.S();S.read=Array.from({length:%d},(_,i)=>i+1);S.skip=S.read.slice();S.done=Object.fromEntries(S.read.map(d=>[d,1]));__app.go('today')})()"%Z)
        for h,n in SH:
            g.evaluate(f"location.hash='{h}'"); g.wait_for_timeout(400); H=g.evaluate("document.documentElement.scrollHeight")
            for y in range(0,H,700): g.evaluate(f"scrollTo(0,{y})"); g.wait_for_timeout(90)
            g.evaluate("scrollTo(0,0)"); g.wait_for_timeout(200); g.screenshot(path=f'/tmp/{n}.png',full_page=True)
        br.close()
finally: srv.kill()
