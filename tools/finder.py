# usage: finder.py queries-file [jobs] [search|fetch]  splits the work over several GitHub runners, gathers the answers in found_all.json / want_all.json and look/pics, and deletes its branches.
# finder.py gather  picks up anything that was still running. GitHub skips a workflow when an unrelated commit is forced onto an existing branch, so every job gets a new branch name.
import sys,os,json,subprocess,time
GATHER=sys.argv[1]=='gather'
Q=[] if GATHER else [l for l in open(sys.argv[1],encoding='utf8').read().strip().split('\n') if l]; N=int(sys.argv[2]) if len(sys.argv)>2 else 6
env={**os.environ,'GIT_TERMINAL_PROMPT':'0'}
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
    if q.startswith(('all:','cat:')):
        got={}; more={}; k,v=q.split(':',1); base=dict(generator='search',gsrsearch=v,gsrnamespace=6,gsrlimit=50) if k=='all' else dict(generator='categorymembers',gcmtitle='Category:'+v,gcmtype='file',gcmlimit=50)
        for _ in range(14):
            j=call(**base,**more,prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=1280)
            if not j: break
            got.update(j.get('query',{}).get('pages',{})); more={a:b for a,b in j.get('continue',{}).items()}
            if not more: break
            time.sleep(1)
        out[q]=[row(p) for p in sorted(got.values(),key=lambda p:p['title'])]; continue
    if q.startswith('wd:'):
        W=lambda **p: json.loads(urllib.request.urlopen(urllib.request.Request('https://www.wikidata.org/w/api.php?'+urllib.parse.urlencode({'format':'json',**p}),headers={'User-Agent':UA}),timeout=40).read())
        got=[]
        for k in range(5):
            try:
                ids=[x['title'] for x in W(action='query',list='search',srsearch=q[3:],srlimit=8)['query']['search'] if x['title'][0]=='Q']
                E=W(action='wbgetentities',ids='|'.join(ids),props='claims|labels|descriptions',languages='en|ru|fr|de')['entities'] if ids else {}
                F={}
                for i in ids:
                    e=E.get(i,{}); c=e.get('claims',{}).get('P18') or []
                    for z in c[:2]:
                        v=z['mainsnak'].get('datavalue',{}).get('value')
                        if v: F[v]=(next(iter(e.get('labels',{}).values()),{}).get('value',''),next(iter(e.get('descriptions',{}).values()),{}).get('value',''))
                if F:
                    j=call(titles='|'.join('File:'+f for f in F),prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=1280) or {}
                    for p in j.get('query',{}).get('pages',{}).values():
                        r=row(p); l=F.get(r['t']) or ('',''); r['x']=(l[0]+' / '+l[1]+' / '+(r['x'] or ''))[:200]; got.append(r)
                break
            except Exception as e: log.append('wd '+q+' '+str(e)); time.sleep(5+5*k)
        out[q]=got; time.sleep(1); continue
    if q.startswith('of:'):
        j=call(titles='File:'+q[3:],prop='categories',cllimit=50) or {}; out[q]=[c['title'] for p in j.get('query',{}).get('pages',{}).values() for c in p.get('categories',[])]; continue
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
B='/tmp/looks.json'; J=lambda p,d: json.load(open(p)) if os.path.exists(p) else d
out=J(B,{}); stamp=str(int(time.time()))
def sh(d,*a): return subprocess.run(a,cwd=d,env=env,capture_output=True,text=True)
for n,c in enumerate([Q[i::N] for i in range(N) if Q[i::N]]):
    b=f'look-{stamp}-{n}'; d='/tmp/'+b; os.makedirs(d+'/.github/workflows')
    subprocess.run(['cp','/home/claude/look/.github/workflows/fetch.yml',d+'/.github/workflows/'])
    open(d+'/look.py','w').write(LOOK); open(d+'/run.sh','w').write(RUN%stamp); open(d+'/list.txt','w').write(stamp+'\n')
    open(d+'/queries.txt','w',encoding='utf8').write('\n'.join(c)+'\n' if mode=='search' else '')
    if mode!='search': open(d+'/want.txt','w',encoding='utf8').write('\n'.join(c)+'\n')
    sh(d,'git','init','-q','-b',b); sh(d,'git','add','-A'); sh(d,'git','commit','-q','-m','Look '+stamp); sh(d,'git','remote','add','origin','https://github.com/spencertwede/war-and-peace-2027-audio.git')
    r=sh(d,'git','push','-q','origin',b)
    if r.returncode: print(r.stderr[-300:]); continue
    out[b]=c
F,W='/home/claude/found_all.json','/home/claude/want_all.json'; found,want=J(F,{}),J(W,{}); T0=time.time(); os.makedirs('/home/claude/look/pics',exist_ok=True)
while out and time.time()-T0<255:
    time.sleep(7)
    for b in list(out):
        d='/tmp/'+b; sh(d,'git','fetch','-q','origin',b)
        if sh(d,'git','log','-1','--format=%s',f'origin/{b}').stdout.strip()!='Found': continue
        sh(d,'git','reset','-q','--hard',f'origin/{b}'); f=J(d+'/found.json',{}); w=J(d+'/want.json',{}); found.update(f)
        for t,x in w.items(): subprocess.run(['cp',f"{d}/pics/{x['id']}.jpg",'/home/claude/look/pics/']); want[t]=x
        print(b[-2:],len(f),'searches',len(w),'pictures',open(d+'/log.txt').read()[:200].replace('\n',' | ')); sh(d,'git','push','-q','origin','--delete',b); del out[b]
json.dump(found,open(F,'w'),ensure_ascii=False); json.dump(want,open(W,'w'),ensure_ascii=False); json.dump(out,open(B,'w'))
print('still running:',len(out)); print('no answer:',[q for q in Q if q not in found and q not in want])
