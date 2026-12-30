import re,json,html,glob,unicodedata
txt=' '.join(re.sub(r'<[^>]+>',' ',html.unescape(open(f,encoding='utf8').read())) for f in sorted(glob.glob('/home/claude/site/text/*.html'),key=lambda f:int(f.split('/')[-1][:-5])))
plain=lambda s:''.join(c for c in unicodedata.normalize('NFD',s) if not unicodedata.combining(c))
norm=lambda s: re.sub(r'[^a-z0-9 ]','',re.sub(r'\s+',' ',plain(s).lower().replace('’','').replace("'",'').replace('—',' ').replace('-',' ').replace('…',' '))).strip()
N=re.sub(r' +',' ',norm(txt))
out=[]
for f in ('days','pages','people','extras','pics','january','february'):
    s=open(f'src/{f}.js',encoding='utf8').read()
    for m in re.finditer(r'“([^”]{3,400})”',s):
        q=re.sub(r'<[^>]+>',' ',m.group(1)); q=re.sub(r'\{[^}]+\}','',q)
        parts=[re.sub(r' +',' ',norm(p)) for p in re.split(r'…|\.\.\.',q)]
        ok=all((not p) or p in N for p in parts)
        if not ok: out.append((f,q[:130]))
print(len(out),'quotes not found word for word in the novel')
for o in out: print(o)
