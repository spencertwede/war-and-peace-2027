from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for (w,h,fs) in ((320,640,'100%'),(390,844,'135%'),(768,1024,'100%'),(1024,768,'100%'),(1600,900,'100%')):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=w<900,is_mobile=w<900,device_scale_factor=1.4); pg=c.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto('file:///tmp/demo_test.html'); pg.add_style_tag(content=f'html{{font-size:{fs}}}'); pg.wait_for_timeout(300); bad=[]
        for k,hs in (('day1',['today','letter']),('day9',['today','talk','explore','plan','you','thread','who-andrey','who-annamikh','page-napoleon','page-names','page-englishes','page-road','read-9']),('behind',['today','plan']),('sunday',['today','lecture-2']),('last',['today'])):
            for r in hs:
                pg.evaluate(f"__app.preset('{k}');__app.go('{r}');__app.render()"); pg.wait_for_timeout(40)
                sw=pg.evaluate("document.documentElement.scrollWidth"); 
                off=pg.evaluate("""w=>[...document.querySelectorAll('main *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>w+2&&!e.closest('.who')&&getComputedStyle(e).position!=='absolute'}).slice(0,3).map(e=>e.tagName+'.'+e.className+' '+e.textContent.slice(0,30)+' '+Math.round(e.getBoundingClientRect().right))""",w)
                if sw>w+1 or off: bad.append((k,r,sw,off))
                if (w,fs) in ((320,'100%'),(390,'135%')) and (k,r) in (('day9','today'),('day9','plan'),('behind','today'),('day9','you'),('sunday','today')): 
                    pg.evaluate("document.getElementById('tabs').style.position='static'"); pg.screenshot(path=f'/tmp/n{w}_{k}_{r}.png',full_page=True); pg.evaluate("document.getElementById('tabs').style.position=''")
        print(w,fs,'errors',errs,'overflow',bad); c.close()
    b.close()
