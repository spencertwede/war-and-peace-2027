import sys,re,glob,unicodedata
pat=sys.argv[1]; pre=int(sys.argv[2]) if len(sys.argv)>2 else 120; post=int(sys.argv[3]) if len(sys.argv)>3 else 160; files=sys.argv[4] if len(sys.argv)>4 else '/home/claude/read/apr-*.txt'; mx=int(sys.argv[5]) if len(sys.argv)>5 else 6
n=0
for f in sorted(glob.glob(files)):
    t=''.join(c for c in unicodedata.normalize('NFD',open(f,encoding='utf8').read()) if not unicodedata.combining(c)).replace('\u2060','')
    t=re.sub(r'\s+',' ',t)
    for m in re.finditer(pat,t,re.I):
        print('-',t[max(0,m.start()-pre):m.end()+post]); n+=1
        if n>=mx: sys.exit()
