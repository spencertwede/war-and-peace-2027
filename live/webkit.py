# the real recordings in WebKit, the engine Safari uses: xvfb-run /usr/bin/python3.12 live/webkit.py   (needs gir1.2-webkit2-4.1 and gstreamer1.0-libav)
import subprocess,json,urllib.request,os,threading,sys,http.server,socketserver
import gi; gi.require_version('Gtk','3.0'); gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2,GLib
DIR='/home/claude/ext/rec/m4a/'; H='http://localhost:8034/'; B='http://localhost:8035/'
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8034'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline(); ASKED=[]
class P(http.server.BaseHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(s,*a): pass
    def out(s,code,h,b):
        s.send_response(code); [s.send_header(k,v) for k,v in h.items()]; s.send_header('Content-Length',str(len(b))) if 'Content-Length' not in h else None; s.end_headers()
        if s.command!='HEAD':
            try: s.wfile.write(b)
            except Exception: pass
    def do_GET(s):
        u=s.path.split('?')[0]
        if '/war-and-peace-2027-audio' in u:
            ASKED.append((s.command,u,s.headers.get('Range'))); f=DIR+u.split('/',2)[2]
            if 'audio-2/' not in u or not os.path.exists(f): return s.out(404,{'Content-Type':'text/html'},b'no')
            d=open(f,'rb').read(); z=len(d); r=s.headers.get('Range')
            if s.command=='HEAD': return s.out(200,{'Content-Type':'audio/mp4','Accept-Ranges':'bytes','Content-Length':str(z)},b'')
            if r: a,e=(r[6:].split('-')+[''])[:2]; a=int(a or 0); e=int(e) if e else z-1; return s.out(206,{'Content-Type':'audio/mp4','Accept-Ranges':'bytes','Content-Range':f'bytes {a}-{e}/{z}'},d[a:e+1])
            return s.out(200,{'Content-Type':'audio/mp4','Accept-Ranges':'bytes'},d)
        n=int(s.headers.get('Content-Length') or 0); body=s.rfile.read(n) if n else None
        try:
            q=urllib.request.Request(H+s.path.lstrip('/'),data=body,method=s.command,headers={k:v for k,v in s.headers.items() if k.lower() in('content-type',)}); a=urllib.request.urlopen(q); s.out(a.status,{'Content-Type':a.headers.get('Content-Type','text/plain')},a.read())
        except urllib.error.HTTPError as e: s.out(e.code,{'Content-Type':'text/plain'},e.read())
    do_POST=do_HEAD=do_GET
class T(socketserver.ThreadingMixIn,http.server.HTTPServer): daemon_threads=True
threading.Thread(target=T(('127.0.0.1',8035),P).serve_forever,daemon=True).start()
ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(H+'_ctl',data=js.encode())).read())
ctl("run('setup')"); ctl("book.s.People.getRange(2,1,1,3).setValues([['Spencer T','s@example.com','Family']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
L=ctl("book.s.People.getRange(2,1,1,4).getValues()")[0][3]
m=WebKit2.UserContentManager(); m.add_script(WebKit2.UserScript.new(f"window.WP={{base:'{B}api/'}};window.__day=1",WebKit2.UserContentInjectedFrames.ALL_FRAMES,WebKit2.UserScriptInjectionTime.START,None,None))
v=WebKit2.WebView.new_with_user_content_manager(m); s=v.get_settings(); s.set_property('media-playback-requires-user-gesture',False); w=Gtk.Window(); w.set_default_size(390,844); w.add(v); w.show_all(); R=[]
def js(code,then):
    def done(o,res):
        try: x=json.loads(v.evaluate_javascript_finish(res).to_string())
        except Exception as e: x='ERROR '+str(e)
        then(x)
    v.evaluate_javascript(code,-1,None,None,None,done)
wait=lambda ms,f:GLib.timeout_add(ms,lambda:(f(),False)[1])
ST="JSON.stringify((a=>({t:a.currentTime,p:a.paused,d:a.duration,src:a.getAttribute('src'),err:a.error&&a.error.code,h:(document.querySelector('.hear .hs')||{}).textContent}))(document.querySelector('audio')))"
def ok(n,c,x=''): R.append(bool(c)); print(('PASS ' if c else 'FAIL ')+n+('' if c else '  '+str(x)[:400]),flush=True)
def run(steps):
    if not steps: Gtk.main_quit(); return
    ms,code,f=steps[0]
    def go():
        if code is None: f(None); run(steps[1:]); return
        js(code,lambda x:(f(x),run(steps[1:])))
    wait(ms,go)
CACHE="caches.open('wp27-audio').then(async c=>{window.__c=JSON.stringify(await Promise.all((await c.keys()).map(async r=>{const m=await c.match(r),b=await m.blob();return [r.url.split('/').pop(),m.headers.get('content-type'),b.type,b.size]})))});'1'"
v.load_uri(L)
run([(5000,"JSON.stringify([navigator.userAgent.replace(/.*AppleWebKit/,'AppleWebKit'),document.createElement('audio').canPlayType('audio/mp4; codecs=\"mp4a.40.2\"'),!!document.querySelector('.hear .pp')])",lambda x:(print(x),ok('the page is up, with its play button',x[2],x))),
 (100,"document.querySelector('.hear .pp').click();'1'",lambda x:None),
 (3000,ST,lambda x:ok('one press plays the small copy',x['src'].endswith('/war-and-peace-2027-audio-2/v1/001.m4a') and not x['p'] and x['t']>.5,x)),
 (10,ST,lambda x:ok('at its full length',abs((x['d'] or 0)-871.9)<1,x)),
 (10,"document.querySelector('audio').currentTime=500;'1'",lambda x:None),(2500,ST,lambda x:ok('and from the middle',not x['p'] and x['t']>500.4,x)),
 (4000,CACHE,lambda x:None),(1500,"window.__c||'null'",lambda x:(print(x),ok('today’s and tomorrow’s are kept on the device',x and sorted(y[0] for y in x)==['1-0','2-0'] and all(y[1]=='audio/mp4' and y[2]=='audio/mp4' for y in x),x))),
 (100,"document.querySelector('.hear .pp').click();'1'",lambda x:None),(700,"location.reload();'1'",lambda x:ASKED.clear()),
 (5000,"document.querySelector('.hear .pp').click();'1'",lambda x:None),(3000,ST,lambda x:ok('the kept copy plays, from where it stopped',x['src'].startswith('blob:') and not x['p'] and x['t']>500 and not x['err'],x)),
 (10,"document.querySelector('audio').currentTime=860;'1'",lambda x:None),(2500,ST,lambda x:ok('and near its end',x['t']>860.3 and not x['p'],x)),
 (10,None,lambda x:ok('without asking the site for it again',not [a for a in ASKED if a[0]=='GET'],ASKED))])
wait(60000,lambda:(print('timed out'),Gtk.main_quit())); 
try: Gtk.main()
finally: srv.kill()
print(sum(R),'of',len(R)); os._exit(0 if R and all(R) else 1)
