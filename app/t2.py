import sys
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]) if len(sys.argv)>1 else 390; H=int(sys.argv[2]) if len(sys.argv)>2 else 844; dark=len(sys.argv)>3 and sys.argv[3]=='dark'
pre='d' if dark else ('w' if W>800 else 'p')
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=1.4,has_touch=W<800,is_mobile=W<800,color_scheme='dark' if dark else 'light'); pg=c.new_page()
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append('C:'+m.text) if m.type=='error' else None)
    n=[0]
    def shot(name,full=True):
        n[0]+=1; w=pg.evaluate("document.documentElement.scrollWidth")
        if w>W+1: errs.append(f'{name}: overflow {w}')
        if W<800: pg.evaluate("f=>{document.getElementById('tabs').style.position=f?'static':''}",full)
        pg.screenshot(path=f'/tmp/{pre}_{name}.png',full_page=full)
    U='file:///tmp/demo_test.html'
    pg.goto(U); pg.wait_for_timeout(500)
    ev=lambda s:pg.evaluate(s)
    def setp(k,h='today'): ev(f"__app.preset('{k}');__app.go('{h}');__app.render();scrollTo(0,0)"); pg.wait_for_timeout(120)
    setp('day9'); shot('01_day9')
    pg.click('[data-a=read]'); pg.wait_for_timeout(150); shot('02_afterread')
    pg.fill('#ans','He never decides to break the promise. He just keeps finding reasons it wasn’t one.'); pg.wait_for_timeout(80)
    pg.click('#postbtn'); pg.wait_for_timeout(150); shot('03_posted'); pg.wait_for_timeout(8200); shot('04_replies')
    pg.click('.who [data-id=dolokhov]'); pg.wait_for_timeout(300); shot('05_person',False); pg.keyboard.press('Escape')
    setp('day9','explore'); shot('06_explore'); setp('day9','who-andrey'); shot('07_who')
    setp('day9','plan'); shot('08_plan'); 
    setp('behind'); shot('09_behind'); setp('behind','plan'); shot('10_behindplan'); pg.click('[data-a=recaps]'); pg.wait_for_timeout(300); shot('11_recap',False); pg.keyboard.press('Escape')
    setp('day9','you'); shot('12_you'); pg.click('[data-a=editions]'); pg.wait_for_timeout(300); shot('13_editions',False); pg.keyboard.press('Escape')
    setp('day9','thread'); shot('14_threads'); pg.click('[data-t=pierre]'); pg.wait_for_timeout(200); shot('15_thread')
    setp('day1'); shot('16_day1'); ev("__app.go('letter')"); pg.wait_for_timeout(200); pg.fill('#letter','Dear me,\n\nFinish it. Notice things. Call the people in the chat, not just type at them.'); shot('17_letter'); pg.click('#sealbtn'); pg.wait_for_timeout(1300); shot('18_sealed')
    setp('last'); shot('19_last'); pg.click('[data-a=open]'); pg.wait_for_timeout(1200); shot('20_opened')
    setp('sunday'); shot('21_sunday'); setp('sunday','lecture-2'); shot('22_lecture')
    setp('day9','page-napoleon'); shot('23_page'); setp('day9','page-names'); shot('24_names'); setp('day9','page-road'); shot('25_road')
    setp('day9','talk'); shot('26_talk'); setp('day9','read-9'); shot('27_reader',False)
    print('errors',errs); b.close()
