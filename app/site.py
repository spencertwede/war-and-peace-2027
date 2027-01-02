import re,os,json,html,shutil,hashlib,base64,collections,subprocess,sys
S='/home/claude/app/src/'; I='/home/claude/img/out/'; O='/home/claude/site/'
rd=lambda f:open(S+f,encoding='utf8').read()
exec(open('/home/claude/app/prep.py').read().split("text={str(i+1)")[0].replace("open(root+'content.opf'","open(root+'content.opf'"))
shutil.rmtree(O,ignore_errors=True); [os.makedirs(O+d) for d in ('img','text')]
tags=collections.Counter()
for i,f in enumerate(chs):
    t=clean(body(f)); tags.update(re.findall(r'<(/?\w+)',t)); open(f'{O}text/{i+1}.html','w',encoding='utf8').write(t)
print(dict(tags))
MONTHS=[m+'.js' for m in ('january','february','march','april','may','june','july','august','september','october','november','december','roles') if os.path.exists(S+m+'.js')]
P=rd('pics.js')+''.join(rd(m).split('Object.assign(WALL',1)[1] for m in MONTHS); allc='\n'.join(rd(f) for f in ['pages.js','extras.js','people.js','days.js']+MONTHS)
used=set(re.findall(r"'(\w+)'",P[P.index('/* Walls'):]))|set(re.findall(r"pic:'(\w+)'",allc))|set(re.findall(r'@(\w+)"',allc))|{'wanderer'}
dim=json.load(open(I+'info.json')); keep={k:v for k,v in dim.items() if k in used and os.path.exists(I+k+'.webp')}
for k in keep: shutil.copy(I+k+'.webp',O+'img/')
for k in ('sigbu','sigbo'):
    if os.path.exists(I+k+'.webp') and k not in keep: shutil.copy(I+k+'.webp',O+'img/'); keep[k]=dim.get(k,[300,120])
open(O+'data.js','w',encoding='utf8').write('window.WP=Object.assign(window.WP||{},{plan:'+rd('plan.json')+',dim:'+json.dumps(keep,separators=(',',':'))+',audio:'+rd('audio.json')+'});\n')
content='\n'.join(rd(f) for f in ['icons.js','people.js','days.js','pages.js','extras.js','pics.js']+MONTHS)
# the made-up readers never ship
a=content.index('const TALK=['); b=content.index('];',a)+2; content=content[:a]+'const TALK=[];'+content[b:]
content=re.sub(r"const WHO=\{.*?\n\};",'const WHO={};',content,count=1,flags=re.S); content=re.sub(r"const GROUP=\{.*?\};\n",'const GROUP={};\n',content,count=1,flags=re.S); content=re.sub(r"const REPLY=\{.*?\};\n",'const REPLY={};\n',content,count=1,flags=re.S)
app=rd('app.js').replace('/*LIVE*/',rd('player.js')+rd('live.js'))
app=re.sub(r"const MINE=\{.*?\};\n",'const MINE={};\n',app,count=1,flags=re.S)
open(O+'content.js','w',encoding='utf8').write(content); open(O+'app.js','w',encoding='utf8').write(app)
css='@font-face{font-family:"Commissioner Flared";font-weight:600;font-display:swap;src:url(flared.woff2) format("woff2")}\n'+rd('style.css')+'\nbody::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:50;background:var(--floor)}\n'
open(O+'style.css','w',encoding='utf8').write(css); shutil.copy(S+'flared.woff2',O)
v=lambda f:hashlib.sha1(open(O+f,'rb').read()).hexdigest()[:8]
open(O+'index.html','w',encoding='utf8').write(f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>War and Peace, 2027</title>
<meta name="description" content="A private book club. One chapter a day.">
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="War and Peace">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="icon" href="icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Commissioner:wght@400;500;600;700&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&display=swap">
<link rel="stylesheet" href="style.css?{v('style.css')}">
</head>
<body>
<div class="edge" aria-hidden="true"></div>
<nav class="tabs" id="tabs" aria-label="Main" hidden><ul><li><a href="#today">Today</a></li><li><a href="#talk">Talk</a></li><li><a href="#explore">Explore</a></li><li><a href="#plan">Plan</a></li></ul></nav>
<main id="app"></main>
<noscript><p style="padding:2rem">This page needs JavaScript.</p></noscript>
<script src="data.js?{v('data.js')}"></script>
<script src="content.js?{v('content.js')}"></script>
<script src="app.js?{v('app.js')}"></script>
</body>
</html>
''')
open(O+'.nojekyll','w').write('')
# what the morning email needs, and its pictures
js=r'''
const fs=require('fs');const c=fs.readFileSync(process.argv[2]+'content.js','utf8');
const X=new Function(c+';return{P,DAY,WALL,PIC,EDK}')();const plan=JSON.parse(fs.readFileSync(process.argv[3]+'plan.json','utf8')),W=['','One','Two','Three','Four','Five'],V=['','Volume One','Volume Two','Volume Three','Volume Four','Epilogue'];
const T=s=>String(s||'').replace(/\{(P:|=)?(\w+)(?:@\w+)?\}/g,(m,k,id)=>{const p=X.P[id];return(k==='P:'?p.pre||'':'')+(p.n[1]||p.n[2]||p.n[0])}).replace(/<[^>]+>/g,'');
const o={},pic={};plan.plan.forEach(([pi,ch,w],i)=>{const d=i+1,a=X.DAY[d],[v,p]=plan.parts[pi],k=a&&(X.WALL[d]?[].concat(X.WALL[d][0])[0]:'winternight');  /* the wall is bare on Day 77, but the email needs something quiet */o[d]={t:a?T(a.t):'',b:a?T(a.b):'',w:(v===5?'Epilogue':V[v])+', Part '+W[p],m:Math.max(1,Math.round(w/238)),v};if(k){o[d].p=[X.PIC[k].a||'Tolstoy Museum',T(X.PIC[k].t)];pic[d]=k}});
fs.writeFileSync('/tmp/mail.json',JSON.stringify([o,pic]));'''
open('/tmp/mk.js','w').write(js); subprocess.run(['node','/tmp/mk.js',O,S],check=True)
from PIL import Image
o,pic=json.load(open('/tmp/mail.json'))
def jpg(k,name,h=360,wmax=500):
    im=Image.open(I+k+'.webp').convert('RGB'); r=min(2*h/im.height,2*wmax/im.width,1); im=im.resize((round(im.width*r),round(im.height*r)),Image.LANCZOS); im.save(O+'img/'+name,quality=80,optimize=True,progressive=True); w=min(wmax,round(im.width/2) if r<1 else im.width); return min(w,round(h*im.width/im.height))
for d,k in pic.items(): o[d]['p'].append(jpg(k,f'mail-{d}.jpg'))
jpg('talleyrand','mail-invite.jpg',400,340)
open(O+'mail.json','w',encoding='utf8').write(json.dumps(o,ensure_ascii=False,separators=(',',':')))
sz=lambda p:sum(os.path.getsize(os.path.join(a,f)) for a,_,fs in os.walk(p) for f in fs)
print('files',sum(len(f) for _,_,f in os.walk(O)),'MB',round(sz(O)/1e6,1),'app',os.path.getsize(O+'app.js')//1024,'content',os.path.getsize(O+'content.js')//1024,'data',os.path.getsize(O+'data.js')//1024,'KB'); print(o['1']); print(o['100'])
bad=[w for w in ['Ruth','Walt ','Walt’','Priya','Marcus']+[x for x in os.environ.get('PRIVATE','').split(',') if x] if any(w in open(O+f,encoding='utf8').read() for f in ('app.js','content.js','data.js','index.html','mail.json'))]; print('names that should not be public:',bad)
# icon: the wax seal from the sealed letter
from playwright.sync_api import sync_playwright
svg='''<style>body{margin:0;background:#14503f;width:512px;height:512px;display:grid;place-items:center}</style><svg width="400" viewBox="0 0 100 100"><path d="M50 3c9 0 14 6 22 9s16 5 19 14-1 16 2 25 5 17-2 25-15 7-22 14-12 9-21 8-14-7-23-9S9 83 7 74s2-15-1-24S4 32 11 25s15-7 22-13S41 3 50 3z" fill="#8c1e2e"/><circle cx="50" cy="50" r="32" fill="none" stroke="#5f121e" stroke-width="3"/><text x="50" y="64" text-anchor="middle" font-family="Commissioner" font-weight="800" font-size="40" fill="#fff">27</text></svg>'''
face="<style>@font-face{font-family:Commissioner;font-weight:100 900;src:url(file:///home/claude/app/node_modules/@fontsource-variable/commissioner/files/commissioner-latin-wght-normal.woff2)}</style>"
open('/tmp/icon.html','w').write(face+svg)
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':512,'height':512}); g.goto('file:///tmp/icon.html'); g.wait_for_timeout(300); g.screenshot(path='/tmp/icon.png'); b.close()
im=Image.open('/tmp/icon.png').convert('RGB'); im.resize((180,180),Image.LANCZOS).save(O+'icon-180.png',optimize=True); im.save(O+'icon-512.png',optimize=True)
shutil.copy('/home/claude/live/Code.gs',O+'Code.gs')
open(O+'README.md','w',encoding='utf8').write('''# War and Peace, 2027

A private reading club for *War and Peace*, one chapter a day.

This repository is only the page. It holds no names, messages, emails or links. All of that lives in one private Google Sheet, and the page talks to it through the script in `Code.gs`. Members come in with a personal link.

- `index.html`, `style.css`, `app.js`: the page
- `content.js`: notes, questions, people, deep dives, lectures and picture captions
- `data.js`: the reading calendar, picture sizes and recording addresses
- `text/`: the 364 chapters
- `img/`: pictures
- `mail.json`: what the morning email says
- `Code.gs`: the script to paste into the Google Sheet
- `SETUP.md`: how to set it up

## Where things come from

- **Text:** Louise and Aylmer Maude's translation, in the Standard Ebooks edition (public domain in the United States; Standard Ebooks dedicates its work under CC0).
- **Recordings:** LibriVox, read by Mark Nelson (public domain in the United States).
- **Pictures:** paintings, prints and photographs whose makers died long ago, by way of Standard Ebooks, Project Gutenberg and Tolstoy Digital. Each one is credited where it hangs.
- **Notes:** each deep dive and lecture lists its sources at the bottom.
''')
open(O+'SETUP.md','w',encoding='utf8').write('''# Setting up the club

You need the Google account that will own the Sheet. It takes about ten minutes.

## 1. The Sheet and the script

1. Make a new Google Sheet. Call it "War and Peace 2027".
2. In the Sheet, choose **Extensions > Apps Script**. Delete what's there and paste in all of `Code.gs`. Save.
3. Go back to the Sheet and reload it. A **Book club** menu appears after a few seconds.
4. Choose **Book club > 1. Set up this Sheet**. Google asks for permission the first time. It will say the app isn't verified, because you wrote it yourself: choose **Advanced**, then **Go to (project name)**, then **Allow**. Run the menu item again if nothing happened.
5. On the **Settings** tab, check the page address and type your first name.

## 2. Turn it on

1. Back in Apps Script, choose **Deploy > New deployment**. Pick the type **Web app**.
2. Set **Execute as** to **Me**, and **Who has access** to **Anyone**. Deploy.
3. Open the web app address it gives you. It should say **Connected**. Close the tab.

"Anyone" means anyone can knock. Without a personal link the script answers nothing.

## 3. The people

1. On the **People** tab, type each person's name, email and groups, separated by commas. Include yourself.
2. Choose **Book club > 2. Make personal links**.
3. Choose **3. Send me a test invitation**, and open the link in it on your phone.
4. When it looks right, choose **4. Send invitations**.

A personal link is that person's key. Send it only to them.

## Later

- **Adding someone:** add a row, make links, send invitations. Only people who haven't had one get one.
- **Someone lost their link:** copy it from the People tab.
- **Someone's link got out:** clear the `key` cell in their row (unhide columns G to K), make links, and send them the new one.
- **Changed `Code.gs`:** paste the new version, save, then **Deploy > Manage deployments > Edit > New version**. Don't make a new deployment, or everyone's link changes.
- **Is it all working?** Choose **Book club > Check everything**.
''')
print('done')
