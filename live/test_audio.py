import subprocess,json,urllib.request,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8001'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8001/'
ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
R=[]
def ok(n,v,x=''): R.append(bool(v)); print(('PASS ' if v else 'FAIL ')+n+('' if v else '  '+str(x)[:500]))
import os
def need(f,sec):
    if os.path.exists(f): return open(f,'rb').read()
    w=f[:-4]+'.wav'; subprocess.run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i',f'sine=frequency=330:duration={sec}','-ac','1','-ar','22050',w],check=True)
    subprocess.run(['fdkaac','-p','2','-m','0','-b','28000','-w','10000','--moov-before-mdat','-o',f,w] if f.endswith('.m4a') else ['ffmpeg','-loglevel','error','-y','-i',w,'-b:a','64k',f],check=True,capture_output=True); return open(f,'rb').read()
TONE=need('/tmp/tone.mp3',70); SHORT=need('/tmp/short.mp3',9); TONE4=need('/tmp/tone.m4a',70)
# near = the small copies (all 365, one site); older = the first half's bigger MP3s, while that site is still up; far = the Internet Archive
try:
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,2,3).setValues([['Spencer T','s@example.com','Family'],['Ana T','a@example.com','Family']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    L=[r[3] for r in ctl("book.s.People.getRange(2,1,2,4).getValues()")]
    with sync_playwright() as p:
        br=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); errs=[]
        def ctx(day=1,**mode):
            c=br.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=1.4); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day={day}"); c.mode=dict(near=False,older=False,far=True,cors=True,body=TONE); c.mode.update(mode); c.hits=[]
            def serve(route,which):
                m=c.mode; kind='audio/mp4' if which=='near' else 'audio/mpeg'; c.hits.append((which,route.request.url.split('/')[-1],route.request.resource_type))
                if m.get('dead'): return route.abort()
                if which=='far' and not m['cors'] and route.request.resource_type=='fetch': return route.abort()
                if route.request.method=='HEAD': return route.fulfill(status=200 if m[which] else 404,content_type=kind if m[which] else 'text/html',body='')
                if not m[which]: return route.fulfill(status=404,content_type='text/html',body='no') if which!='far' else route.abort()
                h={'Content-Type':kind,'Accept-Ranges':'bytes'}
                if which=='far' and m['cors']: h['Access-Control-Allow-Origin']='*'
                body=TONE4 if which=='near' else m['body']; rg=route.request.headers.get('range')
                if rg and rg.startswith('bytes='):
                    a=int(rg[6:].split('-')[0] or 0); h['Content-Range']=f'bytes {a}-{len(body)-1}/{len(body)}'; return route.fulfill(status=206,headers=h,body=body[a:])
                route.fulfill(status=200,headers=h,body=body)
            c.route('**/war-and-peace-2027-audio/**',lambda r:serve(r,'older')); c.route('**/war-and-peace-2027-audio-2/**',lambda r:serve(r,'near')); c.route('**://archive.org/**',lambda r:serve(r,'far')); return c
        def page(c,link,n=900):
            g=c.new_page(); g.on('pageerror',lambda e:errs.append(str(e))); g.goto(link); g.wait_for_selector('.wall h1'); g.wait_for_timeout(n); return g
        st=lambda g:g.evaluate("(()=>{const a=document.querySelector('audio');return{t:a.currentTime,p:a.paused,src:(a.getAttribute('src')||''),h:document.querySelector('.hear .hs')&&document.querySelector('.hear .hs').textContent,b:document.querySelector('.hear .ht')&&document.querySelector('.hear .ht').textContent}})()")
        cached=lambda g:g.evaluate("caches.open('wp27-audio').then(c=>c.keys()).then(k=>k.map(r=>r.url.split('/').pop()))")
        c=ctx(); g=page(c,L[0]); ok('nothing is downloaded until someone wants to listen',all(h[2]=='fetch' and h[0]=='near' for h in c.hits) and len(c.hits)<=1,c.hits); g.screenshot(path='/tmp/A1.png')
        g.click('.hear .pp'); g.wait_for_timeout(1600); s=st(g); ok('one press and it plays, in the page',not s['p'] and s['t']>.4,s); ok('fell back from the missing copy to the Archive','archive.org' in s['src'],s); ok('button turns to Pause',g.get_attribute('.hear .pp','aria-label')=='Pause Day 1'); g.evaluate("document.querySelector('.hear').scrollIntoView({block:'center'})"); g.screenshot(path='/tmp/A2.png')
        g.wait_for_timeout(4800); ok('then the next two are fetched ahead',sorted(cached(g))==['1-0','2-0'],cached(g))
        g.evaluate("__app.go('plan')"); g.wait_for_timeout(400); ok('keeps playing on other pages, with a mini player',g.is_visible('#mini') and not st(g)['p']); g.screenshot(path='/tmp/A3.png'); t=st(g)['t']; g.evaluate("__app.go('read-1')"); g.wait_for_timeout(700); ok('and while reading along',g.is_visible('#mini') and st(g)['t']>t); g.screenshot(path='/tmp/A4.png')
        g.click('#mini [data-n="-15"]'); g.wait_for_timeout(300); ok('back 15',st(g)['t']<t,st(g)); g.evaluate("document.querySelector('audio').currentTime=25"); g.wait_for_timeout(400); g.click('#mini .pp'); g.wait_for_timeout(700); ok('pauses',st(g)['p'])
        g.close(); c.mode.update(near=False,far=False); c.hits.clear(); g=page(c,L[0],1500); s=st(g); ok('reopened: ready before you press, and it knows your place',s['b']=='Keep listening to Day 1',s); g.click('.hear .pp'); g.wait_for_timeout(500); s=st(g); ok('plays with the internet audio switched off',not s['p'] and s['src'].startswith('blob:') and s['t']>=24,s); ok('and made no new audio request',not [h for h in c.hits if h[0]=='far'],c.hits)
        g.click('.hear [data-a=rate]'); g.wait_for_timeout(150); ok('speed',g.evaluate("document.querySelector('audio').playbackRate")==1.15 and '1.15×' in g.inner_text('.hear')); g.evaluate("(()=>{const i=document.querySelector('.hear input');i.value=10;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))})()"); g.wait_for_timeout(300); ok('slider',9<st(g)['t']<14,st(g))
        g.evaluate("document.querySelector('audio').currentTime=69.3"); g.wait_for_timeout(1500); ok('at the end it offers to mark the day read','I’ve read it' in g.inner_text('.toast')); g.click('.toast button'); g.wait_for_timeout(500); ok('and does',g.evaluate("__app.S().read.includes(1)"))
        c.mode.update(far=True); g.evaluate("window.__day=2;document.dispatchEvent(new Event('visibilitychange'))"); g.wait_for_timeout(1500); ok('yesterday’s file is cleared, the next two are kept',sorted(cached(g))==['2-0','3-0'],cached(g)); ok('today’s says it’s ready','Ready to play' in (st(g)['h'] or ''),st(g)); g.screenshot(path='/tmp/A5.png')
        # the small copies next door
        kinds=lambda g:g.evaluate("caches.open('wp27-audio').then(async c=>Promise.all((await c.keys()).map(async r=>(await c.match(r)).headers.get('content-type'))))")
        c=ctx(near=True,older=True); g=page(c,L[1]); g.click('.hear .pp'); g.wait_for_timeout(1200); s=st(g); ok('plays the small copy when it’s there',s['src'].endswith('/war-and-peace-2027-audio-2/v1/001.m4a') and not s['p'] and s['t']>.3,s); g.wait_for_timeout(4500); ok('and never asks anywhere else',c.hits and all(h[0]=='near' for h in c.hits),c.hits); ok('kept on the phone as what it is',kinds(g)==['audio/mp4','audio/mp4'],kinds(g))
        g.evaluate("document.querySelector('audio').currentTime=31"); g.wait_for_timeout(300); g.click('.hear .pp'); g.wait_for_timeout(500); g.close(); c.mode.update(dead=True); g=page(c,L[1],1500); g.click('.hear .pp'); g.wait_for_timeout(800); s=st(g); ok('and it plays with no connection to any of them, from where you stopped',s['src'].startswith('blob:') and not s['p'] and s['t']>30,s)
        c=ctx(near=True,day=200); g=page(c,L[1]); g.evaluate("location.hash='day-200'"); g.wait_for_timeout(400); g.click('.hear .pp'); g.wait_for_timeout(1200); s=st(g); ok('the second half of the year is on the same site','/war-and-peace-2027-audio-2/v3/' in s['src'] and s['src'].endswith('.m4a') and not s['p'],s)
        # that site isn't up yet, or is down
        c=ctx(older=True); g=page(c,L[1]); g.click('.hear .pp'); g.wait_for_timeout(1200); s=st(g); ok('if the small copies aren’t there, the older ones play',(s['src'].endswith('/war-and-peace-2027-audio/v1/001.mp3') or s['src'].startswith('blob:')) and any(h[0]=='older' for h in c.hits) and not s['p'] and s['t']>.3,(s,c.hits)); g.wait_for_timeout(4500); ok('the Archive isn’t needed',all(h[0]!='far' for h in c.hits),c.hits); ok('kept as MP3s',kinds(g)==['audio/mpeg','audio/mpeg'],kinds(g)); ok('a place that failed is asked once, not every time',len([h for h in c.hits if h[0]=='near'])==1,c.hits)
        g.close(); c.mode.update(near=True); c.hits.clear(); g=page(c,L[1],1500); g.click('.hear .pp'); g.wait_for_timeout(700); s=st(g); ok('a file kept before the change still plays',s['src'].startswith('blob:') and not s['p'] and s['t']>.3,s)
        c=ctx(older=True,day=200); g=page(c,L[1]); g.evaluate("location.hash='day-200'"); g.wait_for_timeout(400); g.click('.hear .pp'); g.wait_for_timeout(1500); s=st(g); ok('the second half has only the Archive behind it','archive.org' in s['src'] and not s['p'],(s,c.hits))
        c=ctx(near=True,dead=True); g=page(c,L[1]); g.click('.hear .pp'); g.wait_for_timeout(2500); ok('no connection: says so','didn’t load' in st(g)['b'],st(g)); c.mode.update(dead=False); g.click('.hear .pp'); g.wait_for_timeout(1500); s=st(g); ok('and when it’s back, the small copy comes first again',s['src'].endswith('.m4a') and not s['p'],s)
        # the Archive won't let the page read its files, only play them
        c=ctx(cors=False); g=page(c,L[1]); g.click('.hear .pp'); g.wait_for_timeout(1500); ok('no permission to fetch ahead: still plays',not st(g)['p'] and st(g)['t']>.3,st(g)); g.wait_for_timeout(4500); ok('…without breaking what’s playing',not st(g)['p']); g.reload(); g.wait_for_timeout(2500); s=st(g); ok('…and warms up the stream on opening','archive.org' in s['src'],s); g.click('.hear .pp'); g.wait_for_timeout(700); ok('…which then plays',not st(g)['p'],st(g))
        c=ctx(far=False); g=page(c,L[1]); g.evaluate("(()=>{window.EV=[];const a=document.querySelector('audio');['error','playing','pause','waiting','loadstart','emptied'].forEach(e=>a.addEventListener(e,()=>EV.push(Math.round(performance.now())+' '+e+' '+(a.getAttribute('src')||'').slice(-14))))})()"); g.click('.hear .pp'); g.wait_for_timeout(1500); print(g.evaluate('EV')); g.wait_for_timeout(1500); ok('nothing reachable: says so','didn’t load' in st(g)['b'],st(g)); c.mode.update(far=True); g.click('.hear .pp'); g.wait_for_timeout(1500); ok('and recovers on the next press',not st(g)['p'],st(g))
        # two-file day
        c=ctx(day=105,body=SHORT); g=page(c,L[1]); g.click('.hear .pp'); g.wait_for_timeout(9800); s=st(g); ok('Day 105 rolls into its second file','_38_' in s['src'] or s['src'].startswith('blob:') and not s['p'],s)
        g.evaluate("__app.go('you')"); g.wait_for_timeout(300); ok('there’s a switch for it','Have the next chapter ready' in g.inner_text('#app')); ok('no errors',not errs,errs[:4]); br.close()
finally: srv.kill()
print(sum(R),'of',len(R))
