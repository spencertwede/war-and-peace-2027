# lastday.py: December 31, as somebody sees it who's read everything, and somebody who's behind
import subprocess,json,urllib.request
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8006'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8006/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
bad=[]
def ok(n,c,x=''):
    print('PASS' if c else 'FAIL',n,x if not c else '')
    if not c: bad.append(n)
try:
    ctl("global.__today='2027-12-31'"); ctl("run('setup')"); ctl("book.s.People.getRange(2,1,2,3).setValues([['Spencer T','s@example.com','Family, Friends'],['Ana B','a@example.com','Family']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    R=ctl("book.s.People.getRange(2,1,2,4).getValues()"); L1,L2=R[0][3],R[1][3]
    with sync_playwright() as p:
        br=p.chromium.launch(); err=[]
        def dev(L,Z=365):
            c=br.new_context(viewport={'width':390,'height':844},device_scale_factor=1.25,is_mobile=True,has_touch=True); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day={Z}"); g=c.new_page(); g.on('pageerror',lambda e:err.append(str(e))); g.goto(L); g.wait_for_selector('.wall h1'); g.wait_for_timeout(700); return g
        a=dev(L1); b=dev(L2)
        a.evaluate("""(()=>{const S=__app.S();S.read=Array.from({length:364},(_,i)=>i+1);S.done=Object.fromEntries(S.read.map(d=>[d,'skip']));S.thread='body';S.checks={0:'Lips and shoulders, so far.',3:'It’s her thin arms.',8:'Hands. Everybody’s holding somebody’s hand.'};S.lines=[{id:'x1',d:52,x:'“That is all that is left.”'}];
          for(let i=0;i<22;i++)S.mine.push({id:S.me+'-old'+i,d:1+i*15,g:i%4?['family']:['me'],x:'Something I thought on Day '+(1+i*15),t:'8:00 am',ts:1e12+i,typed:1});S.letter={x:'Dear me,\\n\\nI expect that I’ll have given up by March.'};__app.go('today')})()""")
        a.wait_for_timeout(500); t=a.inner_text('body')
        ok('it says you read it','You read War and Peace' in t); ok('a question','Which of them would you like to have at dinner tonight?' in t); ok('letter still sealed','given up by March' not in t); ok('what comes next','What to read next' in t); ok('tomorrow','Tomorrow’s January 1' in t); ok('old check-ins','Lips and shoulders' in t); ok('months to open','December' in t and a.locator('details.clan').count()>=11,a.locator('details.clan').count())
        H=a.evaluate("document.documentElement.scrollHeight")
        for y in range(0,H,700): a.evaluate(f"scrollTo(0,{y})"); a.wait_for_timeout(60)
        a.evaluate("scrollTo(0,0)"); a.screenshot(path='/tmp/last1.png',full_page=True)
        a.click('[data-a=open]'); a.wait_for_timeout(900); ok('the letter opens','given up by March' in a.inner_text('body'))
        a.fill('#ans','Tushin, and I’d ask him about the pipe.'); a.click('#postbtn'); a.wait_for_timeout(2500); ok('posted','Tushin, and I’d ask him about the pipe.' in a.inner_text('#msgs'))
        a.screenshot(path='/tmp/last2.png',full_page=True)
        # the other one hasn't finished
        b.evaluate("(()=>{const S=__app.S();S.read=Array.from({length:340},(_,i)=>i+1);S.done=Object.fromEntries(S.read.map(d=>[d,'skip']));__app.go('today')})()"); b.wait_for_timeout(6500); t=b.inner_text('body')
        ok('behind: it doesn’t say you’ve finished','You read War and Peace' not in t and 'The last day of the year' in t); ok('behind: where to pick up','Pick up at Day 341' in t); ok('behind: hidden until you post','about the pipe' not in t); b.screenshot(path='/tmp/last3.png',full_page=True)
        b.click('[data-a=skip]'); b.wait_for_timeout(6500); ok('skip opens it','about the pipe' in b.inner_text('body'),b.inner_text('body')[:300])
        b.evaluate("location.hash='talk'"); b.wait_for_timeout(500); t=b.inner_text('body'); ok('and it’s in Talk','No chapter today' in t and 'about the pipe' in t,t[:300]); b.screenshot(path='/tmp/last4.png')
        a.evaluate("location.hash='explore'"); a.wait_for_timeout(400); ok('the last pages are in the look-up','What to read next' in a.inner_text('body'))
        a.evaluate("location.hash='thread'"); a.wait_for_timeout(400); t=a.inner_text('body'); ok('December check-in','Check-in, December 31' in t and 'What changed, them or you?' in t and 'Lips and shoulders' in t,t[:500])
        a.evaluate("location.hash='today'"); a.wait_for_timeout(300); a.evaluate("document.querySelector('[data-a=goday][data-d=\"1\"]').click()"); a.wait_for_timeout(500); ok('back to the first of January','A party in July' in a.inner_text('body'))
        for h in ('plan','you','thread','explore','lecture-52','page-afterward','page-whatnext','page-orbit','who-pierre','who-natasha','read-364','day-364','day-365','talk','today'):
            a.evaluate(f"location.hash='{h}'"); a.wait_for_timeout(250); t=a.inner_text('body')
            if len(t)<200 or 'undefined' in t or 'NaN' in t: ok('page '+h,False,t[:200])
        a.evaluate("location.hash='day-364'"); a.wait_for_timeout(300); ok('December 30, read late, points at the last day',"There’s one more page" in a.inner_text('body'))
        z=dev(L1,364); z.evaluate("(()=>{const S=__app.S();S.read=Array.from({length:364},(_,i)=>i+1);S.done=Object.fromEntries(S.read.map(d=>[d,'skip']));__app.go('today')})()"); z.wait_for_timeout(400); ok('December 30 points at tomorrow',"Come back tomorrow" in z.inner_text('body'))
        a.evaluate("location.hash='who-pierre'"); a.wait_for_timeout(300); t=a.inner_text('body'); ok('a long list is folded','Before that' in t and t.count('Day ')<14,t.count('Day '))
        ok('no errors',not err,err); br.close()
finally: srv.kill()
print(len(bad),'problems',bad)
