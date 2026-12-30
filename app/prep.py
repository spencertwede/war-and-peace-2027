import re, html, os, json
root='/home/claude/wp/src/epub/'
opf=open(root+'content.opf',encoding='utf8').read()
ids={}
for m in re.finditer(r'<item ([^>]*)/?>',opf):
    a=dict(re.findall(r'([\w:-]+)="([^"]*)"',m.group(1)))
    if 'id' in a and 'href' in a: ids[a['id']]=a['href']
order=[ids[s] for s in re.findall(r'<itemref[^>]*idref="([^"]+)"',opf)]
chs=[f for f in order if re.search(r'(chapter-\d-\d-\d+|epilogue-[12]-\d+)\.xhtml$',f)]
assert len(chs)==364
en=open(root+'text/endnotes.xhtml',encoding='utf8').read()
notes={k:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',v))).replace('↩','').strip() for k,v in re.findall(r'<li id="(note-\d+)"[^>]*>(.*?)</li>',en,re.S)}
def body(f):
    t=open(root+f,encoding='utf8').read()
    b=re.search(r'<section[^>]*>(.*)</section>',t,re.S).group(1)
    return re.sub(r'<h[1-6][^>]*>.*?</h[1-6]>','',b,count=1,flags=re.S)
def plain(b):
    b=re.sub(r'<a [^>]*noteref[^>]*>.*?</a>','',b,flags=re.S)
    return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',b))).replace('\u2060','').strip()
wc=lambda s: len(re.findall(r"\w[\w’'\-]*",s.replace('—',' ')))
def clean(b):
    b=re.sub(r'<a href="endnotes\.xhtml#(note-\d+)"[^>]*>(.*?)</a>',lambda m:'<fn n="%s">'%html.escape(notes.get(m.group(1),''),quote=True),b,flags=re.S)
    b=re.sub(r'<(i|em)(\s[^>]*)?>',lambda m:'<i lang="fr">' if 'xml:lang="fr"' in (m.group(2) or '') else '<i>',b)
    b=re.sub(r'</em>','</i>',b)
    b=re.sub(r'</?(span|abbr|q|time|footer|header|cite|b|small|section|a|bridgehead|strong)(\s[^>]*)?>','',b)
    b=re.sub(r'<(p|blockquote)(\s[^>]*)?>',r'<\1>',b); b=re.sub(r'<(br|hr)[^>]*>',r'<\1>',b)
    b=b.replace('\u2060','').replace('\u200a','')
    b=re.sub(r'\s+',' ',b); b=re.sub(r'> <(p|/p|blockquote|/blockquote|hr)',r'><\1',b).strip()
    b=re.sub(r'<(\w+)> ',r'<\1>',b)
    return b
parts=[]; plan=[]; prev=None
for i,f in enumerate(chs):
    m=re.search(r'chapter-(\d)-(\d)-(\d+)|epilogue-([12])-(\d+)',f)
    if m.group(1): v,p,c=int(m.group(1)),int(m.group(2)),int(m.group(3))
    else: v,p,c=5,int(m.group(4)),int(m.group(5))
    if (v,p)!=prev: parts.append([v,p,0,0]); prev=(v,p)
    t=plain(body(f)); w=wc(t); parts[-1][2]+=1; parts[-1][3]+=w
    ws=t.split(' '); s=' '.join(ws[:9]); 
    while len(s)>62: s=s.rsplit(' ',1)[0]
    s=s.rstrip(',;:—. ')
    plan.append([len(parts)-1,c,w,s])
text={str(i+1):clean(body(chs[i])) for i in range(31)}
json.dump({'parts':parts,'plan':plan},open('src/plan.json','w'),ensure_ascii=False,separators=(',',':'))
json.dump(text,open('src/text.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(parts),len(plan),sum(p[3] for p in parts)); print(plan[:10]); print(plan[-3:]); print(os.path.getsize('src/plan.json'),os.path.getsize('src/text.json'))
print(text['2'][:900]); 
import collections; print(collections.Counter(re.findall(r'<(/?\w+)',' '.join(text.values()))))
