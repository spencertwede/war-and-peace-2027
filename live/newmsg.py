# new messages are marked until you've seen them, on every device; unfinished writing survives a reload
import subprocess,json,urllib.request,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8014'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8014/'
def ctl(js): return json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
R=[]
def ok(n,v,x=''): R.append(bool(v)); print(('PASS ' if v else 'FAIL ')+n+('' if v and not x else '  '+str(x)[:500]))
try:
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,3,3).setValues([['Spencer Tester','spencer@example.com','Family, Friends'],['Ana Tester','ana@example.com','Family'],['Ben Tester','ben@example.com','Friends']])")
    ctl("book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP123/exec';G.doGet().t"); ctl("run('makeLinks')")
    L=[r[3] for r in ctl("book.s.People.getRange(2,1,3,4).getValues()")]
    with sync_playwright() as p:
        br=p.chromium.launch(); errs=[]
        def user(link,day,name,w=390,dark=False):
            c=br.new_context(viewport={'width':w,'height':780},has_touch=True,is_mobile=True,device_scale_factor=1.5,color_scheme='dark' if dark else 'light'); c.route('**://fonts.g*/**',lambda r:r.fulfill(status=200,content_type='text/css',body='')); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day=window.__day||{day}"); g=c.new_page()
            g.on('pageerror',lambda e:errs.append(name+': '+str(e))); g.goto(link); g.wait_for_selector('.wall h1',timeout=9000); g.wait_for_timeout(900); return g
        wake=lambda g:(g.evaluate("document.dispatchEvent(new Event('visibilitychange'))"),g.wait_for_timeout(1000))
        go=lambda g,h:(g.evaluate(f"__app.go('{h}');__app.render()"),g.wait_for_timeout(250))
        dot=lambda g:g.evaluate("!!document.querySelector('#tabs .dot')")
        def finish(g,d,say=None):
            g.evaluate(f"(s=>{{for(let i=1;i<={d};i++)if(!s.read.includes(i))s.read.push(i)}})(__app.S())"); go(g,f'day-{d}')
            if say: g.fill('#ans',say); g.click('#postbtn')
            else: g.click('[data-a=skip]')
            g.wait_for_timeout(900)
        S=user(L[0],3,'S'); ok('nothing new to begin with',not dot(S))
        for d in (1,2,3): finish(S,d,f'Spencer on day {d}')
        A=user(L[1],3,'A'); ok('no dot for messages on days that aren’t open yet',not dot(A)); finish(A,1); A.locator('.msg:not(.mine)').first.scroll_into_view_if_needed(); A.wait_for_timeout(900)
        ok('opening a day doesn’t shout “New” at everything',A.locator('.nw').count()==0,A.inner_text('#conv')); ok('and no dot once they’ve been on screen',not dot(A))
        # a late reply on day 1, while Spencer is on day 3
        go(S,'today'); A.fill('.say input','A late answer from Ana'); A.press('.say input','Enter'); A.wait_for_timeout(900); wake(S)
        ok('a dot on Talk when somebody writes on an earlier day',dot(S)); ok('and it’s said aloud','1 new message' in S.inner_text('#tabs')); S.screenshot(path='/tmp/N_dot.png')
        go(S,'talk'); t=S.inner_text('#app'); ok('Talk says which day it’s on','New since you last looked' in t.replace('\n',' ') and 'Day 1' in S.inner_text('.newline'),t[:300]); ok('the message is marked new',S.locator('.nw').count()==1); ok('it isn’t seen until it’s on screen',dot(S))
        S.screenshot(path='/tmp/N_talk.png'); S.click('.newline button'); S.wait_for_timeout(1200); ok('the link goes to that day’s conversation',S.evaluate("location.hash")=='#day-1' and S.evaluate("(r=>r.top>0&&r.top<innerHeight*.5)(document.querySelector('#conv').getBoundingClientRect())")); ok('marked there too',S.locator('.nw').count()==1); S.screenshot(path='/tmp/N_day.png')
        ok('the dot goes once it’s been read',not dot(S)); S.wait_for_timeout(600); ok('the time is kept in the Sheet',ctl("JSON.parse(book.s.People.d[1].find(x=>typeof x==='string'&&x.includes('\"wpm\"'))).talk")>0)
        S2=user(L[0],3,'S2'); ok('another device agrees',not dot(S2)); go(S2,'talk'); ok('and marks nothing',S2.locator('.nw').count()==0 and S2.locator('.newline').count()==0)
        S.evaluate("history.back()"); S.wait_for_timeout(500); ok('Back returns to Talk, and nothing’s new',S.evaluate("location.hash")=='#talk' and S.locator('.newline').count()==0)
        # the other group
        Bn=user(L[2],3,'B'); finish(Bn,2,'Ben in Friends'); wake(S); ok('a dot on the other group’s button',S.evaluate("!!document.querySelector('.seg [data-g=friends] .dot')") and dot(S),S.inner_text('.seg')); S.screenshot(path='/tmp/N_seg.png')
        S.click('.seg [data-g=friends]'); S.wait_for_timeout(300); S.locator('.msg[data-n]').first.scroll_into_view_if_needed(); S.wait_for_timeout(1100); ok('seen there, and the dot goes',not dot(S)); ok('the label stays while you’re on the page',S.locator('.nw').count()==1,S.locator('.nw').count()); go(S,'today'); go(S,'talk'); ok('and is gone the next time',S.locator('.nw').count()==0)
        # asleep: a message that arrives on an open page
        A.fill('.say input','Another one'); A.press('.say input','Enter'); A.wait_for_timeout(900); go(S,'day-1'); wake(S); S.click('.seg [data-g=family]') if S.locator('.seg [data-g=family]').count() else None; S.wait_for_timeout(300); S.locator('.msg').last.scroll_into_view_if_needed(); S.wait_for_timeout(1100); ok('a message that comes in while you’re looking counts as seen',not dot(S) and 'Another one' in S.inner_text('#conv'))
        n=len(ctl("reqs.filter(x=>x[0].includes('\"a\":\"set\"')).map(x=>1)")); S.wait_for_timeout(200); wake(S); wake(S); ok('no needless saving',len(ctl("reqs.filter(x=>x[0].includes('\"a\":\"set\"')).map(x=>1)"))==n)
        # unfinished writing
        finish(A,2); A.evaluate("__app.S().done={1:'skip'}"); go(A,'letter'); A.fill('#letter','Dear me, half a'); A.reload(); A.wait_for_timeout(900); go(A,'letter'); ok('a half-written letter survives a reload',A.input_value('#letter')=='Dear me, half a' and not A.is_disabled('#sealbtn')); A.click('#sealbtn'); A.wait_for_timeout(800); ok('and is gone once it’s sealed',not (json.loads(A.evaluate("localStorage.getItem('wp27-draft')")) or {}).get('letter'))
        A.evaluate("(s=>{s.read.includes(3)||s.read.push(3)})(__app.S())"); go(A,'day-3'); A.fill('#ans','Half an answer'); A.reload(); A.wait_for_timeout(900); A.evaluate("(s=>{s.read.includes(3)||s.read.push(3)})(__app.S())"); go(A,'day-3'); ok('a half-written answer survives a reload',A.input_value('#ans')=='Half an answer'); A.click('#postbtn'); A.wait_for_timeout(900); ok('and is gone once it’s posted','3' not in json.loads(A.evaluate("localStorage.getItem('wp27-draft')")))
        go(A,'letter'); A.evaluate("localStorage.setItem('wp27-draft',JSON.stringify({letter:'private'}))"); A.goto('about:blank'); A.goto(L[2]); A.wait_for_timeout(1200); ok('somebody else’s link starts with a clean page','private' not in (A.evaluate("localStorage.getItem('wp27-draft')") or ''),A.evaluate("localStorage.getItem('wp27-draft')"))
        D=user(L[0],3,'D',320,True); go(D,'talk'); D.screenshot(path='/tmp/N_dark.png'); ok('nothing wider than the screen at 320',D.evaluate("document.documentElement.scrollWidth")<=320)
        ok('no script errors',not errs,errs[:4])
finally: srv.kill()
print(sum(R),'of',len(R)); sys.exit(0 if all(R) else 1)
