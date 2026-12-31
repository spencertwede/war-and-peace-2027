import json,subprocess,sys
C=json.load(open('/home/claude/se_covers.json'))
W=dict(x.split('=') for x in sys.argv[1:])
out=[]
for n,p in W.items():
    k=[r for r in C if r.startswith(p)]
    if len(k)!=1: print('??',n,p,k[:4]); 
    if k: out.append(f'{n}={k[0]}')
print(len(out)); subprocess.run(['./sedl.sh']+out,cwd='/home/claude')
