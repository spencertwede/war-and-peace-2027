from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True,device_scale_factor=1.6); pg=c.new_page()
    pg.goto('file:///tmp/demo_test.html'); pg.wait_for_timeout(400); ev=pg.evaluate; i=[0]
    def s(n): pg.wait_for_timeout(120); pg.screenshot(path=f'/tmp/v_{n}.png')
    s('a'); pg.click('[data-a=read]'); pg.wait_for_timeout(100); ev("document.querySelector('.q').scrollIntoView({block:'start'});scrollBy(0,-90)"); s('b')
    pg.fill('#ans','He never decides to break the promise. He just keeps finding reasons it wasn’t one.'); pg.click('#postbtn'); pg.wait_for_timeout(1700); ev("document.querySelector('#typing').scrollIntoView({block:'center'})"); s('c')
    ev("__app.go('read-9')"); pg.wait_for_timeout(150); ev("scrollTo(0,900)"); ev("(()=>{const p=document.querySelectorAll('#book p')[4];const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);p.scrollIntoView({block:'center'})})()"); s('d')
    ev("getSelection().removeAllRanges()"); pg.wait_for_timeout(80); ev("[...document.querySelectorAll('#book .nm')].find(b=>b.dataset.id==='andrey').click()"); s('e')
    b.close()
