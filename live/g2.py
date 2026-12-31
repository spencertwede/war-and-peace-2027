import sys,re,unicodedata,glob
# g2.py pre post first last pattern pattern ... : search chapters by day, once each
pre,post,a,b=map(int,sys.argv[1:5])
import importlib.util
def txt(d):
    s=open(f'/home/claude/site/text/{d}.html',encoding='utf8').read()
    s=re.sub(r'<[^>]+>',' ',s); import html; s=html.unescape(s)
    s=''.join(c for c in unicodedata.normalize('NFD',s) if not unicodedata.combining(c)).replace('\u2060','')
    return re.sub(r'\s+',' ',s)
T={d:txt(d) for d in range(a,b+1)}
for pat in sys.argv[5:]:
    print('===',pat); n=0
    for d,t in T.items():
        for m in re.finditer(pat,t,re.I):
            print(f' {d}:',t[max(0,m.start()-pre):m.end()+post]); n+=1
            if n>=8: break
        if n>=8: break
