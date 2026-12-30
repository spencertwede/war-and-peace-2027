# tolgrep.py <regex> [chars] [max] [file filter]: search the commentary, drafts and Tolstoy's papers already downloaded
import sys,re,glob
pat=sys.argv[1]; w=int(sys.argv[2]) if len(sys.argv)>2 else 300; mx=int(sys.argv[3]) if len(sys.argv)>3 else 8; flt=sys.argv[4] if len(sys.argv)>4 else 'v16_019'
for f in sorted(glob.glob('/home/claude/ext/tol/*.txt')):
    if not re.search(flt,f): continue
    t=open(f,encoding='utf8').read(); last=-9999; n=0
    for m in re.finditer(pat,t):
        if m.start()-last<w: continue
        last=m.start(); n+=1
        if n>mx: break
        print('['+f.split('/')[-1][:14]+' @'+str(m.start())+']',t[max(0,m.start()-w):m.start()+w],'\n')
