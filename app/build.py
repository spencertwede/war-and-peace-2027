import base64,json,os,sys,re
S='/home/claude/app/src/'; I='/home/claude/img/out/'
test='--test' in sys.argv
rd=lambda f:open(S+f,encoding='utf8').read()
used=set()
MONTHS=[m+'.js' for m in ('january','february','march','april','may','june','july','august','september','october','november','december','roles') if os.path.exists(S+m+'.js')]
js='\n'.join(rd(f) for f in ['icons.js','people.js','days.js','pages.js','extras.js','pics.js']+MONTHS+['app.js'])
P=rd('pics.js')+''.join(rd(m).split('Object.assign(WALL',1)[1] for m in MONTHS); used=set(re.findall(r"'(\w+)'",P[P.index('/* Walls'):]))|set(re.findall(r"pic:'(\w+)'",js))|{'wanderer'}
imgs={}
for f in sorted(os.listdir(I)):
    if f.endswith('.webp'):
        k=f[:-5]
        if k in used or '@'+k+'"' in js: imgs[k]='data:image/webp;base64,'+base64.b64encode(open(I+f,'rb').read()).decode()
        else: print('unused image',k)
h=rd('index.html')
local=''
if test:
    n='file:///home/claude/app/node_modules/@fontsource-variable/'
    for sub in ('latin','latin-ext','cyrillic'):
        rng={'latin':'U+0-FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+2000-206F,U+20AC,U+2212','latin-ext':'U+100-2BA,U+1E00-1E9F','cyrillic':'U+400-45F,U+490-491'}[sub]
        local+=f'@font-face{{font-family:Commissioner;font-weight:100 900;src:url({n}commissioner/files/commissioner-{sub}-wght-normal.woff2);unicode-range:{rng}}}'
        for st in ('normal','italic'): local+=f'@font-face{{font-family:Literata;font-style:{st};font-weight:200 900;src:url({n}literata/files/literata-{sub}-opsz-{st}.woff2);unicode-range:{rng}}}'
    h=re.sub(r'<link rel="(preconnect|stylesheet)"[^>]*>\n?','',h)
def put(k,v):
    global h; assert h.count(k)==1,k; h=h.replace(k,v)
put('/*FLARED*/',base64.b64encode(open(S+'flared.woff2','rb').read()).decode())
put('/*LOCALFONTS*/\n',local+'\n' if local else '')
put('/*CSS*/',rd('style.css')); put('/*PLAN*/',rd('plan.json')); put('/*TEXT*/',rd('text.json')); put('/*IMG*/',json.dumps(imgs)); put('/*DIM*/',open(I+'info.json').read()); put('/*AUDIO*/',rd('audio.json')); put('/*JS*/',js)
assert '</script' not in rd('plan.json')+rd('text.json')
out='/tmp/demo_test.html' if test else '/mnt/user-data/outputs/war-and-peace-2027-demo.html'
os.makedirs(os.path.dirname(out),exist_ok=True); open(out,'w',encoding='utf8').write(h); print(out,round(len(h.encode())/1e6,2),'MB',len(imgs),'images')
