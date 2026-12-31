# the real recordings, in the real app: does each day play, at the length the app says, and from the middle? python3 live/realaudio.py [every Nth day, default 7]
import subprocess,json,urllib.request,sys,os
from playwright.sync_api import sync_playwright
STEP=int(sys.argv[1]) if len(sys.argv)>1 else 7; DIR='/home/claude/ext/rec/m4a/'
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8019'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8019/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read()); bad=[]; n=0
try:
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,1,3).setValues([['Spencer T','s@example.com','Family']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    L=ctl("book.s.People.getRange(2,1,1,4).getValues()")[0][3]
    with sync_playwright() as p:
        br=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); c=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day=364"); hits=[]
        def serve(r):
            u=r.request.url.split('war-and-peace-2027-audio-2/')[1]; f=DIR+u; hits.append(u)
            if not os.path.exists(f): return r.fulfill(status=404,content_type='text/html',body='')
            z=os.path.getsize(f)
            if r.request.method=='HEAD': return r.fulfill(status=200,content_type='audio/mp4',body='')
            a=int((r.request.headers.get('range') or 'bytes=0-')[6:].split('-')[0] or 0); b=open(f,'rb').read()[a:]
            r.fulfill(status=206 if r.request.headers.get('range') else 200,headers={'Content-Type':'audio/mp4','Accept-Ranges':'bytes','Content-Range':f'bytes {a}-{z-1}/{z}'},body=b)
        c.route('**/war-and-peace-2027-audio-2/**',serve); c.route('**/war-and-peace-2027-audio/**',lambda r:(hits.append('OLD'),r.abort())); c.route('**://archive.org/**',lambda r:(hits.append('ARCHIVE'),r.abort())); c.route('**://fonts.g*/**',lambda r:r.fulfill(status=200,content_type='text/css',body=''))
        g=c.new_page(); g.goto(L); g.wait_for_selector('.wall h1'); g.wait_for_timeout(600)
        g.evaluate("()=>{const S=__app.S();S.read=Array.from({length:364},(_,i)=>i+1)}")   # nothing left to fetch ahead
        days=sorted(set(list(range(1,365,STEP))+[1,68,69,105,167,168,182,183,264,265,364]))
        for d in days:
            g.evaluate(f"location.hash='day-{d}'"); g.wait_for_selector(f'.hear[data-au="{d}"]',timeout=5000)
            r=g.evaluate("""async d=>{const a=document.querySelector('audio'),w=(e,ms)=>new Promise(r=>{const t=setTimeout(()=>r('late'),ms);a.addEventListener(e,()=>{clearTimeout(t);r('ok')},{once:true})});
              const p=w('playing',6000);document.querySelector(`.hear[data-au="${d}"] .pp`).click();const x=await p,src=a.getAttribute('src'),len=a.duration;await new Promise(r=>setTimeout(r,350));const t1=a.currentTime;const s=w('seeked',5000);a.currentTime=len*.6;const y=await s;await new Promise(r=>setTimeout(r,350));const t2=a.currentTime;const o=a.paused,m=document.querySelector(`.hear[data-au="${d}"] input`).max;a.pause();document.querySelector('#mini .mx,#mini [data-a=hush]')&&0;return {x,y,src,len,t1,t2:t2-len*.6,o,m:+m}}""",d); n+=1
            two=r['m']-r['len']>2
            if r['x']!='ok' or r['y']!='ok' or r['o'] or not r['src'].endswith('.m4a') or r['t1']<=.05 or not .05<r['t2']<2 or (abs(r['len']-r['m'])>1.6 and not two): bad.append((d,r))
        print(n,'days played; asked elsewhere:',[h for h in hits if h in('OLD','ARCHIVE')][:4],'; trouble:',bad[:6]); br.close()
finally: srv.kill()
sys.exit(1 if bad else 0)
