# look.py <day> <width> <light|dark> name=steps ... : what's on the screen right now, not the full length. Steps: a hash, then ;css to click, ;@N to scroll to N, separated by ;
import subprocess,json,urllib.request,sys
from playwright.sync_api import sync_playwright
D,W,SCH=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8012'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8012/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
try:
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,3,3).setValues([['Spencer T','s@example.com','Family, Friends'],['Ana B','a@example.com','Family'],['Lou C','l@example.com','Friends']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    L=ctl("book.s.People.getRange(2,1,1,4).getValues()")[0][3]
    with sync_playwright() as p:
        br=p.chromium.launch(); c=br.new_context(viewport={'width':W,'height':844 if W<700 else 900},device_scale_factor=1.5,is_mobile=W<700,has_touch=W<700,color_scheme=SCH); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day={D}"); g=c.new_page(); g.goto(L); g.wait_for_selector('.wall h1'); g.wait_for_timeout(500)
        g.evaluate("(n=>{const S=__app.S();S.read=Array.from({length:n},(_,i)=>i+1);S.done=Object.fromEntries(S.read.map(d=>[d,'skip']));__app.go('today')})(%d)"%(D-1)); g.wait_for_timeout(300)
        for a in sys.argv[4:]:
            n,st=a.split('=',1); st=st.split(';'); g.evaluate("(()=>{const v=document.querySelector('.veil .x');v&&v.click()})()"); g.wait_for_timeout(150); g.evaluate(f"location.hash='{st[0]}'"); g.wait_for_timeout(500)
            for s in st[1:]:
                if s[0]=='@': g.evaluate(f"scrollTo(0,{s[1:]})")
                else: g.evaluate("s=>{const b=document.querySelector(s);if(!b)throw new Error('nothing matches '+s);b.click()}",s)
                g.wait_for_timeout(450)
            g.screenshot(path=f'/tmp/{n}.png')
        br.close()
finally: srv.kill()
