# setnotes.py: replace a or r of given days in a month file. usage: from setnotes import setn; setn('june',{(152,'a'):'…'})
import re
def setn(month,new):
    p=f'/home/claude/app/src/{month}.js'; s=open(p,encoding='utf8').read()
    for (d,k),v in new.items():
        assert "'" not in v,(d,k)
        i=s.index(f"\n {d}:{{t:"); j=s.find("l:['",i); blk=s[i:j]
        m=re.search(rf"\n  {k}:'([^']*)'",blk); assert m,(d,k)
        s=s[:i]+blk[:m.start(1)]+v+blk[m.end(1):]+s[j:]
    open(p,'w',encoding='utf8').write(s); print(len(new),'set')
