from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=2); pg=c.new_page()
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append('C:'+m.text) if m.type=='error' else None)
    pg.goto('file:///tmp/demo_test.html'); pg.wait_for_timeout(300); ev=pg.evaluate; txt=lambda s:pg.inner_text(s)
    def ok(n,v,x=''): print(('PASS ' if v else 'FAIL ')+n+(('  '+str(x)) if (x!='' ) else ''))
    setp=lambda k,h='today':(ev(f"__app.preset('{k}');__app.go('{h}');__app.render();scrollTo(0,0)"),pg.wait_for_timeout(60))
    S=lambda e:ev(f"(s=>{e})(__app.S())")
    # quote from reader
    setp('day9','read-9')
    ev("(()=>{const p=document.querySelectorAll('#book p')[3];const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r)})()"); pg.wait_for_timeout(120)
    ok('pick bar shows',pg.query_selector('.pick') is not None); pg.screenshot(path='/tmp/q1.png')
    pg.click('.pick [data-a=quote]'); pg.wait_for_timeout(250); ok('quote lands in answer',pg.input_value('#ans').startswith('“'),pg.input_value('#ans')[:80]); ok('marked read',S('s.read.includes(9)'))
    # share toggles
    pg.click('[data-a=share][data-g=friends]'); pg.wait_for_timeout(40); ok('one group',txt('#postbtn')=='Post to Family',txt('#postbtn')); pg.click('[data-a=share][data-g=family]'); pg.wait_for_timeout(40); ok('never empty',txt('#postbtn')=='Post to Family',txt('#postbtn'))
    pg.click('[data-a=share][data-g=me]'); pg.wait_for_timeout(40); ok('only me',txt('#postbtn')=='Keep it to yourself'); ok('draft kept',pg.input_value('#ans').startswith('“'))
    pg.click('#postbtn'); pg.wait_for_timeout(100); ok('private note shown','Your private notes' in txt('main')); ok('not in groups',ev("[...document.querySelectorAll('.msg.mine')].length")==0)
    pg.click('.toast button'); pg.wait_for_timeout(80); ok('undo brings question back',pg.query_selector('#ans') is not None and pg.input_value('#ans').startswith('“'))
    pg.click('[data-a=skip]'); pg.wait_for_timeout(80); ok('skip opens conversation','Conversation' in txt('main')); pg.click('.toast button'); pg.wait_for_timeout(60); ok('undo skip',pg.query_selector('#ans') is not None)
    # post to both, message appears in each, edit, delete, undo
    pg.click('[data-a=share][data-g=family]'); pg.click('[data-a=share][data-g=friends]'); pg.fill('#ans','Test one two'); pg.click('#postbtn'); pg.wait_for_timeout(80)
    ok('in family','Test one two' in txt('#msgs')); pg.click('[data-a=group][data-g=friends]'); pg.wait_for_timeout(50); ok('in friends','Test one two' in txt('#msgs') and 'Also in Family' in txt('#msgs'))
    pg.click('.msg.mine [data-a=edit]'); pg.wait_for_timeout(80); pg.fill('#ed','Test edited'); pg.click('[data-a=editsave]'); pg.wait_for_timeout(80); ok('edited','Test edited' in txt('#msgs'))
    pg.click('.msg.mine [data-a=del]'); pg.wait_for_timeout(60); ok('deleted','Test edited' not in txt('#msgs')); pg.click('.toast button'); pg.wait_for_timeout(60); ok('undo delete','Test edited' in txt('#msgs'))
    # react
    pg.click('.msg:not(.mine) [data-a=rxopen]'); pg.wait_for_timeout(60); pg.click('.rx [data-e="❤️"]'); pg.wait_for_timeout(60); ok('reaction',ev("!!document.querySelector('.rx .on')"))
    # say box keeps focus and text while a reply arrives
    pg.fill('.say input','half typed'); pg.focus('.say input'); pg.wait_for_timeout(9000); ok('typing survives replies',pg.input_value('.say input')=='half typed' and ev("document.activeElement.id")=='say'); 
    pg.press('.say input','Enter'); pg.wait_for_timeout(100); ok('sent only here',S("s.mine.filter(m=>m.x==='half typed')[0].g.join()")=='friends')
    # thread
    ev("__app.go('thread')"); pg.wait_for_timeout(80); pg.click('[data-t=servants]'); pg.wait_for_timeout(80); ok('thread',True,txt('.wall h1')+' / '+txt('.sofar').replace('\n',' ')[:120]); pg.click('main [data-a=addline]'); pg.wait_for_timeout(60); pg.fill('#ln','The footman on the sly'); pg.click('[data-a=linesave]'); pg.wait_for_timeout(60); ok('line added','The footman on the sly' in txt('main'))
    pg.fill('#chk','They see everything'); ev("__app.go('today')"); pg.wait_for_timeout(50); ev("__app.go('thread')"); pg.wait_for_timeout(50); ok('check-in saved',pg.input_value('#chk')=='They see everything')
    # name sheet focus and escape
    ev("__app.go('today')"); pg.wait_for_timeout(60); pg.click('.who [data-id=pierre]'); pg.wait_for_timeout(60); ok('focus in sheet',ev("!!document.activeElement.closest('.sheet')")); pg.keyboard.press('Escape'); pg.wait_for_timeout(40); ok('escape closes and returns focus',pg.query_selector('.veil') is None and ev("document.activeElement.dataset.id")=='pierre')
    pg.click('.who [data-id=pierre]'); pg.wait_for_timeout(60); pg.click('.sheet a[data-a=closego]'); pg.wait_for_timeout(120); ok('to full page',ev('location.hash')=='#who-pierre' and pg.query_selector('.veil') is None and ev("document.documentElement.style.overflow")=='')
    # pace
    ev("__app.go('you')"); pg.wait_for_timeout(50); pg.click('[data-a=timeme]'); pg.wait_for_timeout(50); pg.click('[data-a=timego]'); pg.wait_for_timeout(300); pg.click('[data-a=timedone]'); pg.wait_for_timeout(60); ok('too fast is refused','normal read' in txt('.toast')); 
    pg.click('[data-a=wpm][data-n="10"]'); pg.wait_for_timeout(40); ok('pace',S('s.wpm')==248)
    # letter
    setp('day1','letter'); 
    if pg.query_selector('#letter') is None: pg.click('[data-a=unseal]'); pg.wait_for_timeout(80)
    pg.fill('#letter','Hello <b>December</b> & me'); pg.click('#sealbtn'); pg.wait_for_timeout(1200); ok('sealed',pg.query_selector('.seal') is not None); setp('last'); pg.click('[data-a=open]'); pg.wait_for_timeout(900); ok('letter opens, text safe',txt('.letterpaper .txt')=='Hello <b>December</b> & me')
    # reload keeps state
    pg.reload(); pg.wait_for_timeout(300); ok('state survives reload',S('!!s.letter') and S('s.day')==365)
    # back button
    setp('day9'); ev("__app.go('plan')"); pg.wait_for_timeout(50); pg.click('.cell[data-d="3"]'); pg.wait_for_timeout(60); ok('plan to day',ev('location.hash')=='#day-3'); pg.go_back(); pg.wait_for_timeout(80); ok('back to plan',ev('location.hash')=='#plan')
    pg.click('[data-a=unit][data-u=min]'); pg.wait_for_timeout(50); ok('minutes on plan',txt('.cell[data-d="9"]')=='8',txt('.cell[data-d="9"]'))
    # future day and wipe
    pg.click('.cell[data-d="100"]'); pg.wait_for_timeout(60); print('day 100:',txt('main')[:230].replace('\n',' | '))
    pg.click('#demobtn'); pg.wait_for_timeout(60); pg.click('[data-a=wipe]'); pg.wait_for_timeout(100); ok('wiped',S('s.letter===null&&s.thread===null&&!s.mine.some(m=>m.typed)'))
    print('errors',errs); b.close()
