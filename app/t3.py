from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True); pg=c.new_page()
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append('C:'+m.text) if m.type=='error' else None)
    pg.goto('file:///tmp/demo_test.html'); pg.wait_for_timeout(300); ev=pg.evaluate
    ok=lambda n,v,x='':print(('PASS ' if v else 'FAIL ')+n,x if not v or x else '')
    setp=lambda k,h='today':(ev(f"__app.preset('{k}');__app.go('{h}');__app.render();scrollTo(0,0)"),pg.wait_for_timeout(60))
    txt=lambda s:pg.inner_text(s)
    # A editions
    for k in ['app','briggs','pv','oxford','signet','garnett','edmonds','maude']:
        out=[]
        for d in [3,4,9,10,11,28,29,100,364]:
            ev(f"(()=>{{const s=__app.S();s.ed='{k}';s.chap=25;s.read=s.read.filter(x=>x!=={d});}})()"); ev(f"__app.go('day-{d}');__app.render()"); pg.wait_for_timeout(25)
            w=pg.query_selector('.where'); out.append(f"{d}: {w.inner_text().replace(chr(10),' / ') if w else '-'}")
        print(k); [print('   ',o) for o in out]
    # B
    setp('day9','you'); pg.click('[data-a=editions]'); pg.click('[data-k=other]'); pg.wait_for_timeout(100); ok('chapter count sheet','How many chapters' in txt('.sheet')); pg.click('[data-n="28"]'); pg.wait_for_timeout(80); ev("__app.go('today')"); pg.wait_for_timeout(80); ok('28-chapter copy',True,txt('.where').replace('\n',' / '))
    # I behind
    ev("__app.S().ed='briggs'"); setp('behind'); ok('behind text',True,txt('.big')+' | '+txt('.paper .lead')+' | '+txt('.steps').replace('\n',' '))
    # G names in talk
    setp('sunday','talk'); m=ev("[...document.querySelectorAll('.bub .nm')].map(b=>b.textContent+'>'+b.dataset.id)"); print(sorted(set(m)))
    pg.click('[data-g=friends]'); pg.wait_for_timeout(60); m=ev("[...document.querySelectorAll('.bub .nm')].map(b=>b.textContent+'>'+b.dataset.id)"); print(sorted(set(m)))
    # F search
    setp('day9','explore')
    for q in ['Andrew','andrei','Ellen','Hippolyte','Анна','duke','bear','zzz']:
        pg.fill('#find',q); pg.wait_for_timeout(40); print('search',q,'->',ev("[...document.querySelectorAll('#ex .grid button')].map(b=>b.textContent.trim()).concat([...document.querySelectorAll('#ex .row b')].map(b=>b.textContent))"))
    # H reader
    res={}
    for d in range(1,32):
        ev(f"__app.go('read-{d}');__app.render()"); pg.wait_for_timeout(20); res[d]=ev("[document.querySelectorAll('#book .nm').length,document.querySelectorAll('#book .fn').length,document.querySelector('#book').textContent.length]")
    print(res)
    ev("__app.go('read-1');__app.render()"); pg.wait_for_timeout(30); print('d1',ev("[...document.querySelectorAll('#book .nm')].filter(b=>/Bolk|Meinen|M[áa]rya|Empress|Annette/.test(b.textContent)).map(b=>b.textContent+'>'+b.dataset.id)"))
    ev("__app.go('read-9');__app.render()"); pg.wait_for_timeout(30); print('d9',ev("[...new Set([...document.querySelectorAll('#book .nm')].map(b=>b.textContent+'>'+b.dataset.id))]"))
    ev("__app.go('read-10');__app.render()"); pg.wait_for_timeout(30); print('d10',ev("[...new Set([...document.querySelectorAll('#book .nm')].map(b=>b.textContent+'>'+b.dataset.id))]"))
    # J bad routes
    for h in ['page-zzz','who-zzz','day-999','read-40','lecture-9','nonsense']:
        ev(f"__app.go('{h}');__app.render()"); pg.wait_for_timeout(30); print(h,'->',txt('main')[:60].replace('\n',' | '))
    print('errors',errs); b.close()
