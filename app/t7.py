from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':1280,'height':860}); g=c.new_page(); errs=[]; g.on('pageerror',lambda e:errs.append(str(e)))
    g.goto('file:///tmp/demo_test.html'); g.wait_for_timeout(400)
    def s(k,h,n): g.evaluate(f"__app.preset('{k}');__app.go('{h}');__app.render();scrollTo(0,0)"); g.wait_for_timeout(250); g.screenshot(path=f'/tmp/w_{n}.png')
    s('day1','today','a'); s('jan31','day-25','b'); s('jan31','today','c'); s('jan31','who-natasha','d'); s('jan31','explore','e'); g.evaluate("scrollTo(0,300)"); g.wait_for_timeout(100); g.screenshot(path='/tmp/w_e.png')
    g.evaluate("__app.go('day-11');__app.render()"); g.wait_for_timeout(200); g.click('.work button'); g.wait_for_timeout(500); g.screenshot(path='/tmp/w_f.png'); print(errs); b.close()
ims=[Image.open(f'/tmp/w_{x}.png').convert('RGB') for x in 'abcdef']; S=Image.new('RGB',(1280*2+12,860*3+24),(255,0,255))
for i,m in enumerate(ims): S.paste(m,((i%2)*1292,(i//2)*872))
S.thumbnail((1900,1950)); S.save('/tmp/W.png')
