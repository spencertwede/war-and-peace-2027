import re, html, glob, os, datetime as dt, statistics
base='wp/src/epub/text/'
def se(f):
    t=open(f,encoding='utf8').read()
    b=re.search(r'<body[^>]*>(.*)</body>',t,re.S).group(1)
    b=re.sub(r'<h[1-6][^>]*>.*?</h[1-6]>','',b,flags=re.S)
    b=re.sub(r'<a [^>]*noteref[^>]*>.*?</a>','',b,flags=re.S)
    return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',b))).strip()
wc=lambda s: len(re.findall(r"\w[\w’'\-]*",s.replace('—',' ')))
opf=open('wp/src/epub/content.opf',encoding='utf8').read()
ids={}
for m in re.finditer(r'<item ([^>]*)/?>',opf):
    a=dict(re.findall(r'([\w:-]+)="([^"]*)"',m.group(1)))
    if 'id' in a and 'href' in a: ids[a['id']]=a['href']
order=[ids[s] for s in re.findall(r'<itemref[^>]*idref="([^"]+)"',opf)]
chs=[f for f in order if re.search(r'(chapter-\d-\d-\d+|epilogue-[12]-\d+)\.xhtml$',f)]
assert len(chs)==364
d0=dt.date(2027,1,1)
data=[]
for i,f in enumerate(chs):
    k=os.path.basename(f)[:-6].replace('chapter-','').replace('epilogue-','E')
    t=se('wp/src/epub/'+f); data.append((i,k,d0+dt.timedelta(days=i),t,wc(t)))
print('Jan 1 2027 is',d0.strftime('%A'),'| last chapter on',data[-1][2])
# part boundaries
seen=None
for i,k,d,t,w in data:
    p='-'.join(k.split('-')[:-1]) 
    if p!=seen: print('part',p,'starts',d.strftime('%b %d'),'day',i+1); seen=p
def find(pat,vol=None):
    print('\n==',pat)
    for i,k,d,t,w in data:
        if vol and not k.startswith(vol): continue
        m=re.findall(pat,t)
        if m:
            j=re.search(pat,t).start()
            print(k,d.strftime('%b %d'),len(m),'…'+t[max(0,j-90):j+110].replace('\n',' ')+'…')
find(r'Niemen','3-1'); find(r'Pokl[óo]nny','3'); find(r'(?i)fire of Moscow|Moscow (was )?(burn|on fire)|conflagration','3-3')
print('\n#################### part 2')
def show(pat,vols,n=70):
    print('\n==',pat)
    for i,k,d,t,w in data:
        if not any(k.startswith(v) for v in vols): continue
        ms=list(re.finditer(pat,t))
        if ms:
            j=ms[0].start(); print(' ',k,d.strftime('%b %d'),len(ms),'…'+t[max(0,j-n):j+n+20]+'…')
show(r'(?i)(sixth|seventh|fifth|eleventh|tenth) of October|October \d+|\d+ October',['4'])
show(r'Tar[úu]tino',['4-2'],60)
show(r'Kr[áa]sno',['4-3','4-4'],60)
show(r'Ber[ëe]zin[áa]',['4-3','4-4'],60)
show(r'(?i)twenty-sixth of August|twenty-fourth of August',['3-2'],60)
show(r'Smol[ée]nsk',['3-2-3','3-2-4','3-2-5'],60)
show(r'Vílna|Vilna',['4-4'],60)
