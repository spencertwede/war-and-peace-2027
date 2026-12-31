# dlt.py key="title words" …  : like dl.py, but finds the book by the painting's title in se_covers.json
import json,subprocess,sys,re
C=json.load(open('/home/claude/se_covers.json')); out=[]
for x in sys.argv[1:]:
    n,p=x.split('=',1); k=[r for r,v in C.items() if p.lower() in json.dumps(v,ensure_ascii=False).lower()]
    print(n,k[:3],C[k[0]][:120] if k else '??')
    if k: out.append(f'{n}={k[0]}')
subprocess.run(['./sedl.sh']+out,cwd='/home/claude')
