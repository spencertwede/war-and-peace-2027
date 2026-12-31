# Tolstoy's own letters and diaries, from the Tolstoy Museum's archive. tol.py find <text in file name>  |  tol.py read <file name>  |  tol.py list <dir under texts>
import sys,json,re,html,os,urllib.request
C='/home/claude/ext/tol'; os.makedirs(C,exist_ok=True)
def names(d): return json.load(open(f'{C}/{d}.json'))  # made from: git ls-tree -r --name-only HEAD texts/<d> in a blobless clone of tolstoydigital/TEI
def read(d,f):
    p=f'{C}/{f}'
    if not os.path.exists(p): open(p,'wb').write(urllib.request.urlopen(f'https://raw.githubusercontent.com/tolstoydigital/TEI/master/texts/{d}/{f}').read())
    t=open(p,encoding='utf8').read(); h=t[:t.find('<text')]; b=t[t.find('<text'):]
    return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<(sic|orig)\b(?:[^>/]|/(?!>))*>.*?</\1>','',b,flags=re.S)))).strip()
if __name__=='__main__':
    if sys.argv[1]=='find': [print(n) for d in ('letters','diaries','notes') for n in names(d) if re.search(sys.argv[2],n,re.I)]
    elif sys.argv[1]=='read':
        for f in sys.argv[2:]: print('##',f); print(read('letters' if f in names('letters') else 'diaries' if f in names('diaries') else 'notes',f)[:9000])
