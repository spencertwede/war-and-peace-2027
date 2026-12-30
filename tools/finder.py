# usage: finder.py queries-file  -> splits searches over several GitHub runners and gathers the results in /home/claude/found_all.json
import sys,os,json,subprocess,time
sys.path.insert(0,'/home/claude'); from gh import api
Q=[l for l in open(sys.argv[1],encoding='utf8').read().strip().split('\n') if l]; N=int(sys.argv[2]) if len(sys.argv)>2 else 6
R='/repos/spencertwede/war-and-peace-2027-audio'; env={**os.environ,'GIT_ASKPASS':'/tmp/askpass.sh','GIT_TERMINAL_PROMPT':'0'}
LOOK=r'''import json,urllib.request,urllib.parse,time,re,html,os
UA='WarAndPeace2027/1.0 (private reading club; https://github.com/spencertwede/war-and-peace-2027)'
cl=lambda s: re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',s or ''))).strip()
def row(p):
    i=(p.get('imageinfo') or [{}])[0]; m=i.get('extmetadata',{}); g=lambda k: cl(m.get(k,{}).get('value',''))[:260]
    return dict(id=p.get('pageid'),t=p['title'][5:],w=i.get('width'),h=i.get('height'),a=g('Artist'),d=g('DateTimeOriginal'),lic=g('LicenseShortName'),x=g('ImageDescription'),u=i.get('thumburl') or i.get('url'),c=g('Credit'))
out={}; log=[]; end=time.time()+420
def call(**q):
    for k in range(7):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode({'action':'query','format':'json',**q}),headers={'User-Agent':UA}),timeout=40).read())
        except Exception as e: log.append(str(e)); time.sleep(6+6*k)
        if time.time()>end: return None
for q in open('queries.txt',encoding='utf8').read().strip().split('\n'):
    if time.time()>end: break
    j=call(generator='search',gsrsearch=q,gsrnamespace=6,gsrlimit=9,prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=1280)
    if j is not None: out[q]=[row(p) for p in sorted(j.get('query',{}).get('pages',{}).values(),key=lambda p:p.get('index',99))]
    time.sleep(1.5)
os.makedirs('pics',exist_ok=True); meta={}
if os.path.exists('want.txt'):
    T=[t for t in open('want.txt',encoding='utf8').read().strip().split('\n') if t]
    if T:
        j=call(titles='|'.join('File:'+t for t in T),prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=1280) or {}
        for p in j.get('query',{}).get('pages',{}).values():
            r=row(p)
            if not r['u']: log.append('missing '+r['t']); continue
            for k in range(5):
                try: open(f"pics/{r['id']}.jpg",'wb').write(urllib.request.urlopen(urllib.request.Request(r['u'],headers={'User-Agent':UA}),timeout=60).read()); meta[r['t']]=r; break
                except Exception as e: log.append(r['t']+' '+str(e)); time.sleep(5+5*k)
            time.sleep(1.2)
json.dump(out,open('found.json','w'),ensure_ascii=False,indent=0); json.dump(meta,open('want.json','w'),ensure_ascii=False,indent=0); open('log.txt','w').write('\n'.join(log))
'''
RUN='''#!/bin/bash
git config user.name "github-actions[bot]"; git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
python3 look.py; git add -A; git commit -q -m "Found"; git push -q
# %s
'''
mode=sys.argv[3] if len(sys.argv)>3 else 'search'
chunks=[Q[i::N] for i in range(N) if Q[i::N]]
stamp=str(int(time.time()))
for n,c in enumerate(chunks):
    d=f'/tmp/look{n}'; subprocess.run(['rm','-rf',d]); os.makedirs(d+'/.github/workflows'); sh=lambda *a: subprocess.run(a,cwd=d,env=env,capture_output=True,text=True)
    subprocess.run(['cp','/home/claude/look/.github/workflows/fetch.yml',d+'/.github/workflows/'])
    open(d+'/look.py','w').write(LOOK); open(d+'/run.sh','w').write(RUN%stamp); open(d+'/list.txt','w').write(stamp+'\n')
    open(d+('/queries.txt' if mode=='search' else '/want.txt'),'w',encoding='utf8').write('\n'.join(c)+'\n')
    if mode!='search': open(d+'/queries.txt','w').write('')
    sh('git','init','-q','-b',f'look{n}'); sh('git','config','user.name','spencertwede'); sh('git','config','user.email',open('/tmp/ghid').read().strip()+'+spencertwede@users.noreply.github.com'); sh('git','add','-A'); sh('git','commit','-q','-m','Look '+stamp); sh('git','remote','add','origin','https://github.com/spencertwede/war-and-peace-2027-audio.git')
    r=sh('git','push','-q','-f','origin',f'look{n}'); 
    if r.returncode: print(r.stderr[-300:])
left=set(range(len(chunks))); T0=time.time(); found=json.load(open('/home/claude/found_all.json')) if os.path.exists('/home/claude/found_all.json') else {}; want=json.load(open('/home/claude/want_all.json')) if os.path.exists('/home/claude/want_all.json') else {}
while left and time.time()-T0<270:
    time.sleep(8)
    for n in list(left):
        d=f'/tmp/look{n}'; subprocess.run(['git','fetch','-q','origin',f'look{n}'],cwd=d,env=env,capture_output=True); m=subprocess.run(['git','log','-1','--format=%s',f'origin/look{n}'],cwd=d,capture_output=True,text=True).stdout.strip()
        if m=='Found':
            subprocess.run(['git','reset','-q','--hard',f'origin/look{n}'],cwd=d); f=json.load(open(d+'/found.json')); found.update({k:v for k,v in f.items()}); w=json.load(open(d+'/want.json'))
            os.makedirs('/home/claude/look/pics',exist_ok=True)
            for t,x in w.items(): subprocess.run(['cp',f"{d}/pics/{x['id']}.jpg",'/home/claude/look/pics/']); want[t]=x
            left.discard(n); print(n,len(f),'searches',len(w),'pictures',open(d+'/log.txt').read()[:160].replace('\n',' | '))
json.dump(found,open('/home/claude/found_all.json','w'),ensure_ascii=False); json.dump(want,open('/home/claude/want_all.json','w'),ensure_ascii=False)
print('not back yet:',sorted(left)); print('no answer:',[q for q in Q if q not in found and q not in want])
