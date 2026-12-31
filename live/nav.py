# nav.py: every full-screen page has a way back, and Back and ✕ put you exactly where you were
import subprocess,json,urllib.request
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','/home/claude/live/harness.js','8011'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT); srv.stdout.readline()
B='http://localhost:8011/'; ctl=lambda js: json.loads(urllib.request.urlopen(urllib.request.Request(B+'_ctl',data=js.encode())).read())
bad=[];n=0
def ok(t,c,x=''):
    global n; n+=1; print('PASS' if c else 'FAIL',t,'' if c else x)
    if not c: bad.append(t)
try:
    ctl("run('setup')"); ctl("book.s.People.getRange(2,1,1,3).setValues([['Spencer T','s@example.com','Family, Friends']]);book.s.Settings.getRange(2,2).setValue('"+B+"');url='https://script.google.com/macros/s/DEP/exec';G.doGet();run('makeLinks')")
    L=ctl("book.s.People.getRange(2,1,1,4).getValues()")[0][3]
    with sync_playwright() as p:
        br=p.chromium.launch(); err=[]
        def dev(day=45,link=L,ctx=None):
            c=ctx or br.new_context(viewport={'width':390,'height':844},device_scale_factor=1.5,is_mobile=True,has_touch=True)
            if not ctx: c.add_init_script(f"window.WP={{base:'{B}api/'}};window.__day={day}")
            g=c.new_page(); g.on('pageerror',lambda e:err.append(str(e))); g.goto(link); g.wait_for_selector('.wall h1'); g.wait_for_timeout(500); return c,g
        c,g=dev()
        w=lambda t=330:g.wait_for_timeout(t)
        y=lambda:g.evaluate('Math.round(scrollY)'); h=lambda:g.evaluate("(location.hash||'#today').slice(1)"); nav=lambda:g.evaluate("__app.nav()")
        near=lambda a,b:abs(a-b)<=3
        veil=lambda:g.locator('.veil').count()
        def to(x): g.evaluate(f"location.hash='{x}'"); w()
        def scroll(v): g.evaluate(f'scrollTo(0,{v})'); w(120); return y()
        def tapname(who=None):   # a name that's on the screen in the chapter
            return g.evaluate("""who=>{const b=[...document.querySelectorAll('#book button.nm[data-a=person]')].find(b=>{const r=b.getBoundingClientRect();return r.top>120&&r.top<760&&(!who||b.dataset.id===who)});if(!b)return null;b.click();return b.dataset.id}""",who)
        g.evaluate("(()=>{const S=__app.S();S.read=Array.from({length:44},(_,i)=>i+1);S.done=Object.fromEntries(S.read.map(d=>[d,'skip']));S.thread='body';__app.go('today')})()"); w()
        # 1 the chapter, a name, the full page, and out again
        d0=scroll(500); g.evaluate("document.querySelector('a[href=\"#read-45\"]').click()"); g.wait_for_selector('#book'); w()
        ok('a chapter opens at its beginning',y()==0,y())
        y1=scroll(2400); a=tapname(); w(); ok('the pop-up opens',veil()==1); ok('✕ on the pop-up',g.locator('.sheet .x').is_visible())
        g.click('.sheet a[data-a=closego]'); w(); ok('the full page',h()=='who-'+a,h()); ok('it starts at the top',y()==0,y()); ok('Back says where to','Back to the chapter' in g.inner_text('.lbar'),g.inner_text('.lbar'))
        scroll(900); r=g.evaluate("(()=>{const r=document.querySelector('.lbar').getBoundingClientRect(),x=document.querySelector('.lbar .xb').getBoundingClientRect();return [r.top,x.width,x.height,x.right]})()"); ok('the bar stays on screen, and the ✕ is big enough to tap',r[0]==0 and r[1]>=40 and r[3]<=390,r)
        g.click('.lbar .xb'); w(); ok('✕ goes back to the chapter',h()=='read-45',h()); ok('at the same line',near(y(),y1),(y(),y1))
        # 2 two people deep
        y1=scroll(3000); a=tapname(); w(); g.click('.sheet a[data-a=closego]'); w()
        ties=g.locator('.ties button').count(); g.evaluate("document.querySelector('.ties button').scrollIntoView({block:'center'})"); w(150); y2=y(); b=g.evaluate("(()=>{const b=document.querySelector('.ties button');b.click();return b.dataset.id})()"); w(); g.click('.sheet a[data-a=closego]'); w()
        ok('a second person',h()=='who-'+b,h()); g.click('.lbar .lb'); w(); ok('Back is one step',h()=='who-'+a and near(y(),y2),(h(),y(),y2))
        g.go_forward(); w(); ok('and Forward still works',h()=='who-'+b,h()); g.click('.lbar .xb'); w(); ok('✕ is all the way out, to the same line',h()=='read-45' and near(y(),y1),(h(),y(),y1))
        # 3 the phone's own Back
        a=tapname(); w(); g.go_back(); w(); ok('the phone’s Back shuts a pop-up and stays put',veil()==0 and h()=='read-45' and near(y(),y1),(veil(),h(),y()))
        L0=g.evaluate('history.length')
        for i in range(4): tapname(); w(200); g.click('.sheet .x'); w(200)
        g.go_back(); w(); ok('shutting pop-ups leaves nothing behind in the history',h()=='today',(h(),nav()))
        ok('and Today is where it was',near(y(),d0),(y(),d0))
        # 4 a picture inside a pop-up
        to('explore'); g.evaluate("document.querySelector('[data-a=person][data-id=pierre]').click()"); w(); has=g.locator('.sheet .strip button').count()
        if has: g.click('.sheet .strip button'); w(); ok('a portrait opens',g.locator('.veil.wide').count()==1); g.click('.sheet .x'); w(); ok('and shuts back to the pop-up',veil()==1 and g.locator('.pcard').count()==1); g.go_back(); w(); ok('Back shuts that too',veil()==0 and h()=='explore')
        else: g.click('.sheet .x'); w()
        g.evaluate("document.querySelector('.work button').click()") if g.locator('.work button').count() else None
        # 5 Explore keeps its folds
        to('today'); to('explore'); g.evaluate("(()=>{const d=[...document.querySelectorAll('#app details.clan')];d[1].open=true;d[1].scrollIntoView()})()"); w(150); y1=y(); who=g.evaluate("(()=>{const b=document.querySelectorAll('#app details.clan')[1].querySelector('button');b.click();return b.dataset.id})()"); w(); g.click('.sheet a[data-a=closego]'); w(); g.click('.lbar .lb'); w()
        ok('Explore is as you left it',h()=='explore' and near(y(),y1) and g.evaluate("document.querySelectorAll('#app details.clan')[1].open"),(y(),y1))
        # 6 Plan, a past day, a deep dive, another one
        to('plan'); y0=scroll(700); g.evaluate("document.querySelector('.cell[data-d=\"31\"]').click()"); w(); ok('a past day has a way back','Back to Plan' in g.inner_text('.lbar'),g.inner_text('#app')[:80])
        g.evaluate("(()=>{const r=document.querySelector('a.row[href^=\"#page-\"]');r.scrollIntoView({block:'center'})})()"); w(150); y1=y(); g.evaluate("document.querySelector('a.row[href^=\"#page-\"]').click()"); w(); k1=h(); ok('a deep dive from it','Back to Day 31' in g.inner_text('.lbar'),g.inner_text('.lbar'))
        g.evaluate("document.querySelector('a.row[href^=\"#page-\"]').click()"); w(); k2=h(); ok('and one from there',k1!=k2); g.click('.lbar .xb'); w(); ok('✕ comes back to the day',h()=='day-31' and near(y(),y1),(h(),y(),y1)); g.click('.lbar .xb'); w(); ok('and ✕ again to Plan',h()=='plan' and near(y(),y0),(h(),y(),y0))
        # 7 the reader's own Back, and finishing a chapter
        to('talk'); g.evaluate("document.querySelector('h2 a[href=\"#day-44\"]').click()"); w(); g.evaluate("document.querySelector('a[href=\"#read-44\"]').click()"); g.wait_for_selector('#book'); w(); g.click('.rbar [data-a=back]'); w(); ok('Back from a chapter is the day it belongs to',h()=='day-44',h()); ok('which still leads back to Talk','Back to Talk' in g.inner_text('.lbar'),g.inner_text('.lbar')); g.click('.lbar .lb'); w(); ok('and does',h()=='talk',h())
        to('today'); g.evaluate("document.querySelector('a[href=\"#read-45\"]').click()"); g.wait_for_selector('#book'); w(); scroll(99999); g.click('[data-a=readdone]'); w(500); ok('“I’ve read it” lands on what comes after',h()=='today' and g.evaluate("(()=>{const r=document.querySelector('#after').getBoundingClientRect();return r.top>=0&&r.top<140})()"),(h(),y())); ok('and the question’s on the screen',g.evaluate("document.querySelector('#ans')!==null"))
        # 8 every other page
        for x in ('you','thread','letter','page-names','lecture-5'):
            to('talk'); to(x); t=g.inner_text('.lbar') if g.locator('.lbar').count() else ''; ok(f'{x} has both','Back to Talk' in t and g.locator('.lbar .xb').count()==1,t); g.click('.lbar .xb'); w(); ok(f'{x} shuts',h()=='talk',h())
        # 9 a reload in the middle
        to('explore'); y0=scroll(400); to('who-pierre'); y1=scroll(600); g.reload(); g.wait_for_selector('.wall h1'); w(700); ok('a reload keeps your place',h()=='who-pierre' and near(y(),y1),(h(),y(),y1)); g.click('.lbar .xb'); w(500); ok('and ✕ still works after it',h()=='explore' and near(y(),y0),(h(),y(),y0))
        # 10 straight in, from outside
        g2=c.new_page(); g2.on('pageerror',lambda e:err.append(str(e))); g2.goto(B+'#who-pierre'); g2.wait_for_selector('.lbar'); g2.wait_for_timeout(500); ok('with nowhere to go back to, Back is Explore','Back to Explore' in g2.inner_text('.lbar'),g2.inner_text('.lbar')); g2.click('.lbar .lb'); g2.wait_for_timeout(400); ok('and goes there',g2.evaluate('location.hash')=='#explore'); g2.goto(B+'#page-names'); g2.wait_for_timeout(700); g2.click('.lbar .xb'); g2.wait_for_timeout(400); ok('✕ goes to Today, or back',g2.evaluate('location.hash') in ('#today','#explore'),g2.evaluate('location.hash')); g2.close()
        # 11 halfway through a chapter
        c3,g3=dev(46); g3.evaluate("(()=>{const S=__app.S();S.read=Array.from({length:45},(_,i)=>i+1);S.done=Object.fromEntries(S.read.map(d=>[d,'skip']));__app.go('read-46')})()"); g3.wait_for_selector('#book'); g3.wait_for_timeout(300); g3.evaluate('scrollTo(0,2600)'); g3.wait_for_timeout(700); g3.evaluate("document.querySelector('.rbar [data-a=back]').click()"); g3.wait_for_timeout(400); ok('Back, to today',g3.locator('#after').count()==1 and g3.locator('.lbar').count()==0,g3.evaluate('location.hash'))
        g3.close(); g3=c3.new_page(); g3.goto(B); g3.wait_for_selector('.wall h1'); g3.wait_for_timeout(600); g3.evaluate("document.querySelector('a[href=\"#read-46\"]').click()"); g3.wait_for_selector('#book'); g3.wait_for_timeout(400); ok('a chapter opens where you stopped',abs(g3.evaluate('scrollY')-2600)<12,g3.evaluate('scrollY')); ok('and offers the beginning','Start over' in g3.inner_text('.toast')); g3.click('.toast button'); g3.wait_for_timeout(300); ok('which works',g3.evaluate('scrollY')==0)
        # 12 pop-ups that lead to other pop-ups, or change the page
        to('you'); g.click('[data-a=editions]'); w(); g.click('[data-a=ed][data-k=briggs]') if g.locator('[data-a=ed][data-k=briggs]').count() else None; w(); ok('choosing an edition stays on You',h()=='you' and veil()<=1,(h(),veil()))
        if veil(): g.click('.sheet .x'); w()
        g.evaluate("(()=>{const S=__app.S();S.read=Array.from({length:30},(_,i)=>i+1);__app.go('today');})()"); w(); g.evaluate("document.querySelector('[data-a=recaps]').click()"); w(); ok('the short versions open',veil()==1); g.click('[data-a=recapdone]'); w(500); ok('and take you to today, with nothing left over',h()=='today' and veil()==0 and not g.evaluate('!!(history.state||{}).s'),(h(),veil(),g.evaluate('history.state')))
        ok('no errors',not err,err); br.close()
finally: srv.kill()
print(n-len(bad),'of',n,bad)
