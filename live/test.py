import subprocess,time,json,urllib.request,re,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8001'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8001/'
def ctl(js): return json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
R=[]
def ok(n,v,x=''): R.append(bool(v)); print(('PASS ' if v else 'FAIL ')+n+('' if v and not x else '  '+str(x)[:400]))
try:
    if len(sys.argv)>1:
        import openpyxl
        for ws in openpyxl.load_workbook(sys.argv[1]):
            v=[[('' if c is None else c) for c in r] for r in ws.iter_rows(values_only=True)]; ctl('book.insertSheet('+json.dumps(ws.title)+').getRange(1,1,'+str(len(v))+','+str(len(v[0]))+').setValues('+json.dumps(v)+')')
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,3,3).setValues([['Spencer Tester','spencer@example.com','Family, Friends'],['Ana Tester','ana@example.com','Family'],['Ben Tester','ben@example.com','friends']])")
    ctl("book.s.Settings.getRange(2,2).setValue('"+B+"');book.s.Settings.getRange(3,2).setValue('Spencer')")
    ok('links need a deployed script','Deploy' in ctl("run('makeLinks')")); ctl("url='https://script.google.com/macros/s/DEP123/exec';G.doGet().t"); print(ctl("run('makeLinks')")); ctl("run('makeLinks')")
    L=[r[3] for r in ctl("book.s.People.getRange(2,1,3,4).getValues()")]; ok('three different links',len(set(L))==3 and all('#join-DEP123.' in l for l in L),L[0][:60])
    with sync_playwright() as p:
        br=p.chromium.launch(); errs=[]
        def user(link,day,name,store=None):
            c=br.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=1.3); c.route('**://fonts.g*/**',lambda r:r.fulfill(status=200,content_type='text/css',body='')); c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day={day}"); g=c.new_page()
            g.on('pageerror',lambda e:errs.append(name+': '+str(e))); g.on('console',lambda m:errs.append(name+' C: '+m.text) if m.type=='error' and 'fonts.g' not in m.text and 'ERR_NAME' not in m.text and 'ERR_EMPTY' not in m.text and '404' not in m.text else None)
            g.goto(link); g.wait_for_selector('.wall h1',timeout=9000); g.wait_for_timeout(700); return g
        txt=lambda g,s='#app':g.inner_text(s)
        go=lambda g,h:(g.evaluate(f"__app.go('{h}');__app.render()"),g.wait_for_timeout(150))
        S=user(L[0],-2,'S'); t=txt(S); ok('before opening day','The doors open in 3 days' in t and 'Friday, January 1' in t,t[:200]); S.screenshot(path='/tmp/L_pre.png',full_page=True)
        S.click('[data-a=editions]'); S.click('[data-k=briggs]'); S.wait_for_timeout(300); ok('edition ticked','Penguin Classics. Names' in txt(S)); go(S,'thread'); S.click('[data-t=body]'); S.wait_for_timeout(200)
        go(S,'letter'); S.fill('#letter','Dear me, finish it.'); S.click('#sealbtn'); S.wait_for_timeout(1200)
        pv=ctl("book.s.Private.d"); ok('letter is scrambled in the Sheet',len(pv)>1 and 'finish' not in json.dumps(pv),pv[1][:2] if len(pv)>1 else pv)
        go(S,'you'); ok('privacy note names the keeper','belongs to Spencer' in txt(S)); S.screenshot(path='/tmp/L_you.png',full_page=True)
        S.click('[data-a=home]'); S.wait_for_timeout(300); ok('home screen page keeps the link',S.evaluate("location.hash").startswith('#join-') and 'Home Screen' in txt(S)); S.click('[data-a=homedone]'); S.wait_for_timeout(300)
        # opening day
        S.evaluate("window.__day=1"); S.reload(); S.close(); S=user(L[0],1,'S'); ok('Day 1','A party in July' in txt(S) and 'Chapter 1' in txt(S)); ok('remembers everything after closing',S.evaluate("__app.S().ed")=='briggs' and S.evaluate("__app.S().thread")=='body' and S.evaluate("!!__app.S().letter"))
        S.click('.btns [data-a=read]'); S.wait_for_timeout(150); S.fill('#ans','=SUM(1,2) Annette was my favorite'); S.click('#postbtn'); S.wait_for_timeout(900)
        P1=ctl("book.s.Posts.d"); ok('post is in the Sheet as text, not a formula',P1[1][4]=='=SUM(1,2) Annette was my favorite' and P1[1][3]=='family,friends',P1[1:])
        A=user(L[1],1,'A'); t=txt(A); ok('Ana sees that a message is waiting','1 message waiting' in t,t[-500:]); ok('but not what it says','Annette was my' not in t)
        leak=[r for r in ctl("reqs.filter(x=>x[0].includes('"+L[1].split('.')[-1]+"')).map(x=>x[1])") if 'Annette was my' in r]; ok('and the text never left the Sheet',not leak)
        who=ctl("reqs[reqs.length-1][1]"); ok('no emails or keys are ever sent','@example' not in who and L[0].split('.')[-1] not in who)
        A.click('.btns [data-a=read]'); A.wait_for_timeout(150); A.click('[data-a=skip]'); A.wait_for_timeout(1200); ok('after skipping she can read it','Annette was my favorite' in txt(A),txt(A)[-500:])
        A.fill('.say input','Mine was the aunt'); A.press('.say input','Enter'); A.wait_for_timeout(800)
        Bn=user(L[2],1,'B'); Bn.click('.btns [data-a=read]'); Bn.wait_for_timeout(150); Bn.click('[data-a=skip]'); Bn.wait_for_timeout(1200); t=txt(Bn); ok('Ben in Friends sees Spencer','Annette was my favorite' in t); ok('Ben never sees Family','Mine was the aunt' not in t and not re.search(r'\bAna\b',t) and not [r for r in ctl("reqs.filter(x=>x[0].includes('"+L[2].split('.')[-1]+"')).map(x=>x[1])") if 'the aunt' in r or '"Ana"' in r])
        Bn.click('.msg:not(.mine) [data-a=rxopen]'); Bn.wait_for_timeout(80); Bn.click('.rx [data-e="❤️"]'); Bn.wait_for_timeout(900)
        S.evaluate("document.dispatchEvent(new Event('visibilitychange'))"); S.wait_for_timeout(1000); t=txt(S); ok('Spencer gets the reply without reloading','Mine was the aunt' in t)
        S.click('[data-a=group][data-g=friends]'); S.wait_for_timeout(200); ok('and the heart, in Friends','❤️ 1' in txt(S,'#msgs'),txt(S,'#msgs')); S.screenshot(path='/tmp/L_day1.png',full_page=True)
        S.click('.msg.mine [data-a=edit]'); S.fill('#ed','Annette, no contest'); S.click('[data-a=editsave]'); S.wait_for_timeout(800); Bn.evaluate("document.dispatchEvent(new Event('visibilitychange'))"); Bn.wait_for_timeout(900); ok('edits reach others','no contest' in txt(Bn))
        S.click('.msg.mine [data-a=del]'); S.wait_for_timeout(800); Bn.evaluate("document.dispatchEvent(new Event('visibilitychange'))"); Bn.wait_for_timeout(900); ok('deletes reach others','no contest' not in txt(Bn)); ok('and wipe the text from the Sheet','no contest' not in json.dumps(ctl("book.s.Posts.d")))
        S.click('.toast button') if S.query_selector('.toast button') else None; S.wait_for_timeout(900); ok('undo brings it back everywhere','no contest' in json.dumps(ctl("book.s.Posts.d")))
        # offline
        ctl("down=true"); A.fill('.say input','Written on a plane'); A.press('.say input','Enter'); A.wait_for_timeout(5200); ok('offline: it says so and keeps the message','Not saved yet' in (A.inner_text('.toast') if A.query_selector('.toast') else '') and 'Written on a plane' in txt(A)); A.reload(); A.wait_for_timeout(800); ok('offline: survives a reload','Written on a plane' in txt(A)); ctl("down=false"); A.evaluate("window.dispatchEvent(new Event('online'))"); A.wait_for_timeout(6500); ok('back online: it goes through','Written on a plane' in json.dumps(ctl("book.s.Posts.d")))
        ok('and only once',json.dumps(ctl("book.s.Posts.d")).count('Written on a plane')==1)
        # private note and second device
        S.evaluate("window.__day=2;document.dispatchEvent(new Event('visibilitychange'))"); S.wait_for_timeout(600); go(S,'today'); ok('the page turns to Day 2 by itself','The conversation machine' in txt(S)); S.click('.btns [data-a=read]'); S.wait_for_timeout(150); S.click('[data-a=share][data-g=me]'); S.fill('#ans','Secret thought'); S.click('#postbtn'); S.wait_for_timeout(1000); ok('private notes are scrambled','Secret thought' not in json.dumps(ctl("[book.s.Posts.d,book.s.Private.d]")))
        S2=user(L[0],2,'S2'); t=txt(S2); ok('second device has the private note','Secret thought' in t,t[-400:]); ok('second device has the letter, thread and edition',S2.evaluate("[!!__app.S().letter,__app.S().thread,__app.S().ed].join()")=='true,body,briggs')
        # chapter on demand, odd days
        go(S2,'read-2'); S2.wait_for_timeout(500); ok('chapter loads',len(txt(S2,'#book'))>5000); go(S2,'read-200'); S2.wait_for_timeout(500); ok('chapter 200 loads',len(txt(S2,'#book'))>2000); go(S2,'day-200'); ok('a day without notes yet','Volume Three' in txt(S2)); go(S2,'talk'); ok('talk',"Day 1. A party in July" in txt(S2)); S2.screenshot(path='/tmp/L_talk.png',full_page=True); go(S2,'explore'); go(S2,'plan'); go(S2,'lecture-1'); go(S2,'page-tanya')
        # January all the way through
        J=user(L[2],31,'J'); bad=[]
        for d in range(1,32):
            J.evaluate(f"(s=>{{for(let i=1;i<={d};i++){{s.read.includes(i)||s.read.push(i);s.done[i]='skip'}}}})(__app.S())"); go(J,f'day-{d}'); t=txt(J)
            if re.search(r'undefined|\bnull\b|\{\w+\}|NaN|isn’t written',t): bad.append((d,re.search(r'.{30}(undefined|\bnull\b|\{\w+\}|NaN|isn’t written).{20}',t.replace('\n',' '))))
            miss=J.evaluate("[...document.querySelectorAll('#app img')].map(i=>i.loading='eager')&&Promise.all([...document.querySelectorAll('#app img')].map(i=>i.decode().then(()=>0,()=>i.src)))"); bad+= [m for m in miss if m]
        ok('all 31 days complete, every picture loads',not bad,bad[:4])
        ids=J.evaluate("Object.keys(P)"); 
        for i in ids:
            go(J,'who-'+i); t=txt(J)
            if re.search(r'undefined|\bnull\b|\{\w+\}|NaN',t): bad.append((i,t[:200]))
        for k in J.evaluate("Object.keys(PG).map(k=>'page-'+k).concat(LEC.map(l=>l.id))"):
            go(J,k); t=txt(J)
            if re.search(r'undefined|\bnull\b|\{\w+\}|NaN',t): bad.append((k,t[:200]))
        ok('every person, deep dive and lecture page is clean',not bad,bad[:4])
        X=user(L[0][:-4]+'zzzz',1,'X'); X.wait_for_timeout(500); ok('a wrong link is refused kindly','doesn’t work any more' in txt(X)); N=br.new_context().new_page(); N.goto(B); N.wait_for_timeout(400); ok('no link: a locked door','private book club' in N.inner_text('#app'))
        ok('no errors on any page',not errs,errs[:5]); br.close()
    # mail
    ctl("run('testInvite')"); ctl("run('sendInvites')"); m=ctl("mail"); ok('invitations go to each person once',[x['to'] for x in m]==['spencer@example.com','spencer@example.com','ana@example.com','ben@example.com'],[x['to'] for x in m]); ctl("run('sendInvites')"); ok('and never twice',len(ctl("mail"))==4)
    ctl("global.__today='2027-01-02';run('morning')"); m=ctl("mail")[4:]; ok('morning email skips people who have read',sorted(x['to'] for x in m)==['ana@example.com'] or sorted(x['to'] for x in m)==['ana@example.com','ben@example.com'],[(x['to'],x['subject']) for x in m])
    open('/tmp/invite.html','w').write(ctl("mail")[2]['htmlBody']); open('/tmp/remind.html','w').write(m[0]['htmlBody'] if m else ''); print(ctl("run('checkAll')"))
finally: srv.kill()
print(sum(R),'of',len(R))
