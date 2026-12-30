import re,json,html
txt=' '.join(re.sub(r'<[^>]+>',' ',html.unescape(t)) for t in json.load(open('src/text.json',encoding='utf8')).values())
norm=lambda s: re.sub(r'[^a-zà-ÿ0-9 ]','',re.sub(r'\s+',' ',s.lower().replace('’','').replace("'",'').replace('—',' ').replace('-',' ').replace('…',' '))).strip()
N=re.sub(r' +',' ',norm(txt))
out=[]
for f in ('days','pages','people','extras','pics','january'):
    s=open(f'src/{f}.js',encoding='utf8').read()
    for m in re.finditer(r'“([^”]{3,400})”',s):
        q=re.sub(r'<[^>]+>',' ',m.group(1)); q=re.sub(r'\{[^}]+\}','',q)
        parts=[re.sub(r' +',' ',norm(p)) for p in re.split(r'…|\.\.\.',q)]
        ok=all((not p) or p in N for p in parts)
        if not ok: out.append((f,q[:130]))
print(len(out),'quotes not found word for word in days 1-31')
for o in out: print(o)
