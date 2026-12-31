# firstday.py: a page opened on December 31, left open overnight, and picked up on January 1; plus the first morning email
import subprocess,json,urllib.request,datetime
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8007'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8007/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
bad=[]
def ok(n,c,x=''):
    print('PASS' if c else 'FAIL',n,x if not c else '')
    if not c: bad.append(n)
try:
    ctl("global.__today='2026-12-31'"); ctl("run('setup')"); ctl("book.s.People.getRange(2,1,3,3).setValues([['Spencer T','s@example.com','Family, Friends'],['Ana B','a@example.com','Family'],['Cy D','c@example.com','Friends']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    R=ctl("book.s.People.getRange(2,1,3,4).getValues()"); L=[r[3] for r in R]
    with sync_playwright() as p:
        br=p.chromium.launch(); err=[]
        def dev(l,when):
            c=br.new_context(viewport={'width':390,'height':844},device_scale_factor=1.25,is_mobile=True,has_touch=True,timezone_id='America/Denver'); c.add_init_script(f"window.WP={{base:'{B}api/'}}"); c.clock.install(time=when); g=c.new_page(); g.on('pageerror',lambda e:err.append(str(e))); g.goto(l); g.wait_for_timeout(1500); return g
        g=dev(L[0],'2026-12-31T14:50:00-07:00'); t=g.inner_text('body'); g.screenshot(path='/tmp/first1.png',full_page=True); print('--- December 31:',' / '.join(t.split('\n'))[:900])
        b=dev(L[1],'2026-12-31T21:10:00-07:00'); b.wait_for_timeout(500)
        ok('Dec 31: nothing broken','undefined' not in t and 'NaN' not in t and len(t)>200)
        # the night goes by with the page open, and the phone asleep
        g.clock.fast_forward('15:40:00'); g.wait_for_timeout(300); g.evaluate("document.dispatchEvent(new Event('visibilitychange'));window.dispatchEvent(new Event('focus'));window.dispatchEvent(new Event('pageshow'))"); g.wait_for_timeout(1500)
        print('clock now',g.evaluate("new Date().toString()"),'day',g.evaluate("__app.S().day"),'pre',g.evaluate("__app.S().pre")); t=g.inner_text('body'); g.screenshot(path='/tmp/first2.png',full_page=True); print('--- January 1:',' / '.join(t.split('\n'))[:900])
        ok('Jan 1: a page left open turns to Day 1','doors open' not in t and 'you can do before then' not in t and 'A party in July' in t,t[:600])
        # the email
        ctl("mail.length=0"); ctl("global.__today='2026-12-31';run('morning')"); ok('no email on December 31',ctl('mail.length')==0,ctl('mail'))
        ctl("global.__today='2027-01-01';run('morning')"); m=ctl('mail'); print('emails',[(x['to'],x['subject']) for x in m]); ok('Day 1 email goes to the two who’ve opened their links, and not the one who hasn’t',sorted(x['to'] for x in m)==['a@example.com','s@example.com'],[x['to'] for x in m])
        # tapping the tab you're already on goes to the top and draws the page again
        b.click('#tabs a[href="#today"]'); b.wait_for_timeout(400); b.evaluate("window.__same=document.querySelector('#app').firstElementChild;scrollTo(0,900)"); b.wait_for_timeout(200); b.click('#tabs a[href="#today"]'); b.wait_for_timeout(400); ok('tapping Today while on Today goes back to the top',b.evaluate("scrollY")<5 and b.evaluate("window.__same!==document.querySelector('#app').firstElementChild"),b.evaluate("scrollY"))
        # a second night: Day 1 to Day 2, with half a message typed
        g.click('[data-a=read]'); g.wait_for_timeout(600); g.fill('#ans','Half a thought about Anna'); g.evaluate("document.activeElement.blur()"); g.clock.fast_forward('24:00:00'); g.wait_for_timeout(300); g.evaluate("document.dispatchEvent(new Event('visibilitychange'))"); g.wait_for_timeout(1200); t=g.inner_text('body')
        ok('Jan 2: it turns to Day 2',g.evaluate("__app.S().day")==2 and 'A party in July' not in t.split('Day / 2')[0][:900],t[:500]); g.evaluate("location.hash='day-1'"); g.wait_for_timeout(500); ok('and the half-written message is still on Day 1',g.input_value('#ans')=='Half a thought about Anna')
        ctl("mail.length=0"); ctl("global.__today='2027-01-01';run('morning')"); ok('nobody who’s read it gets the email',[x['to'] for x in ctl('mail')]==['a@example.com'],[x['to'] for x in ctl('mail')])
        # somebody new, first opening on the day
        n=dev(L[2],'2027-01-01T08:00:00-07:00'); t=n.inner_text('body'); n.screenshot(path='/tmp/first3.png',full_page=True); ok('first opened on Day 1','undefined' not in t and n.evaluate("__app.S().day")==1,t[:300])
        ok('no errors',not err,err); br.close()
finally: srv.kill()
print(len(bad),'problems',bad)
