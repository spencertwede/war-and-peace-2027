# people.py: changing an email, removing a dead row, and sending an invitation again, while the club is running
import subprocess,json,urllib.request
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8009'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8009/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
bad=[]
def ok(n,c,x=''):
    print('PASS' if c else 'FAIL',n,x if not c else '')
    if not c: bad.append(n)
P=[['Sam T','sam@example.com','Family, Friends, Third Family'],['Max T','max@example.com','Family, Friends, Third Family'],['Kit S','oldkit@example.com','Family '],['Ana S','ana@example.com','Family'],['Old Data','Test@example.com','Family'],['Kim R','kim@example.com','Family'],['Bo T','bo@example.com','Third Family']]
ppl=lambda: ctl("book.s.People.d.slice(1).filter(r=>r&&r[0]).map(r=>({n:r[0],e:r[1],l:r[3],inv:r[4]||'',seen:r[5]||'',id:r[6],prog:r[9]||''}))")
try:
    ctl("global.__today='2026-12-30'"); ctl("run('setup')"); ctl("book.s.People.getRange(2,1,%d,3).setValues(%s);book.s.Settings.getRange(2,2).setValue('%s');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks');run('sendInvites')"%(len(P),json.dumps(P),B))
    L={p['n']:p['l'] for p in ppl()}; ctl("mail.length=0;global.__today='2027-01-01'")
    with sync_playwright() as p:
        br=p.chromium.launch(); err=[]
        def dev(l,w=375):
            c=br.new_context(viewport={'width':w,'height':812},device_scale_factor=1.25,is_mobile=True,has_touch=True); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day=1"); g=c.new_page(); g.on('pageerror',lambda e:err.append(str(e))); g.goto(l); g.wait_for_selector('.wall h1'); g.wait_for_timeout(900); return g
        a=dev(L['Ana S']); m=dev(L['Max T']); k=dev(L['Kit S'])
        k.click('[data-a=read]'); k.wait_for_timeout(900); k.fill('#ans','Anna coughs at people.'); k.click('#postbtn'); k.wait_for_timeout(1200)
        before={x['n']:x for x in ppl()}
        a.evaluate("location.hash='you'"); a.wait_for_timeout(400); ok('the dead row shows up as a member until it’s gone','Old' in a.inner_text('body').split('Your groups')[1][:400],a.inner_text('body').split('Your groups')[1][:300])
        # 1. change Kit's address, 2. delete the dead row, with three phones open
        ctl("(()=>{const d=book.s.People.d,i=d.findIndex(r=>r&&r[0]==='Kit S');d[i][1]='newkit@example.com';d[i][4]='';const j=d.findIndex(r=>r&&r[0]==='Old Data');d.splice(j,1)})()")
        k.evaluate("location.hash='you'"); k.wait_for_timeout(300); k.click('[data-a=remind]'); k.wait_for_timeout(900); k.click('[data-a=remind]'); k.wait_for_timeout(1200)   # off and on again: saves his settings on the row that moved
        n=dev(L['Kim R']); n.click('[data-a=read]'); n.wait_for_timeout(1200)
        b=dev(L['Bo T']); b.wait_for_timeout(600)
        now={x['n']:x for x in ppl()}
        ok('same links and ids for everyone left',all(now[x]['l']==before[x]['l'] and now[x]['id']==before[x]['id'] for x in now) and len(now)==6,now.keys())
        ok('Kit still has his progress',json.loads(now['Kit S']['prog'])['read']==[1],now['Kit S']['prog']); ok('Kim’s reading went on Kim’s row, below the one that was removed',json.loads(now['Kim R']['prog'])['read']==[1],now['Kim R']['prog']); ok('and not on anyone else’s',not now['Bo T']['prog'] or json.loads(now['Bo T']['prog'])['read']==[],now['Bo T']['prog'])
        for g,x in ((a,'Ana'),(m,'Max')): g.evaluate("document.dispatchEvent(new Event('visibilitychange'))"); g.wait_for_timeout(1200)
        t=a.inner_text('body').split('Your groups')[1][:400]; ok('the dead row is gone from the list',"Old" not in t and 'Kit' in t and 'Kim' in t,t)
        a.evaluate("location.hash='today'"); a.wait_for_timeout(300); a.click('[data-a=read]'); a.wait_for_timeout(300); a.click('[data-a=skip]'); a.wait_for_timeout(1500); ok('Kit’s message is still there','Anna coughs at people.' in a.inner_text('body'))
        # the invitation again, to the new address only
        ctl("mail.length=0;run('sendInvites')"); M=ctl("mail.map(x=>[x.to,x.body])"); ok('a new invitation goes to Kit’s new address and nobody else',[x[0] for x in M]==['newkit@example.com'],[x[0] for x in M]); ok('with the same link',before['Kit S']['l'] in M[0][1])
        ctl("mail.length=0;global.__today='2027-01-02';run('morning')"); T=sorted(x for x in ctl("mail.map(x=>x.to)")); ok('the next morning email uses the new address','newkit@example.com' in T and 'oldkit@example.com' not in T and 'Test@example.com' not in T,T); print('   morning email:',T)
        ctl("(()=>{const d=book.s.People.d,i=d.findIndex(r=>r&&r[0]==='Kit S');d[i][1]=''})()"); ctl("mail.length=0;run('morning')"); ok('a blank address gets no email',not [x for x in ctl("mail.map(x=>x.to)") if 'kit' in x or not x]); z=dev(L['Kit S']); ok('and the link still works',z.evaluate("__app.S().read.includes(1)"))
        # three groups on a small phone
        m.evaluate("location.hash='today'"); m.wait_for_timeout(300); m.click('[data-a=read]'); m.wait_for_timeout(500); ok('the button names three groups properly',m.inner_text('#postbtn')=='Post to Family, Friends and Third Family',m.inner_text('#postbtn')); m.screenshot(path='/tmp/g1.png',full_page=True); w1=m.evaluate("document.documentElement.scrollWidth-innerWidth"); m.evaluate("location.hash='talk'"); m.wait_for_timeout(500); m.screenshot(path='/tmp/g2.png'); w2=m.evaluate("document.documentElement.scrollWidth-innerWidth"); m.evaluate("location.hash='you'"); m.wait_for_timeout(500); m.screenshot(path='/tmp/g3.png',full_page=True); m.evaluate("location.hash='today'"); m.wait_for_timeout(400); m.fill('#ans','Everybody here is acting.'); m.click('#postbtn'); m.wait_for_timeout(1300); ok('posted to all three',ctl("book.s.Posts.d.slice(1).filter(r=>r&&r[4]==='Everybody here is acting.').map(r=>r[3])")==['family,friends,third-family'],ctl('book.s.Posts.d.slice(1)')); m.screenshot(path='/tmp/g4.png'); q=m.inner_text('body'); sw=m.inner_text('.seg.told').split('\n'); ok('the switch says how many in words, not "Family 2"',sw==['Family','2 messages','Friends','1 message','Third Family','1 message'],sw); ok('and the note says so','Posted to Family, Friends and Third Family' in q,q[-400:]); w3=m.evaluate("document.documentElement.scrollWidth-innerWidth"); ok('three groups fit a small phone',max(w1,w2,w3)<=0,(w1,w2,w3))
        ok('no errors',not err,err); br.close()
finally: srv.kill()
print(len(bad),'problems',bad)
