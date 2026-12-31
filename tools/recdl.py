# recdl.py: fetch all 365 of today's recordings from the two repositories, and check each against the fingerprint git has for it
import subprocess,os,sys,hashlib,time
from concurrent.futures import ThreadPoolExecutor as Ex
R='/home/claude/ext/rec'; OUT=R+'/mp3'
J=[]
for r in ('audio','audio-2'):
    h=subprocess.run(['git','-C',f'{R}/{r}','rev-parse','HEAD'],capture_output=True,text=True).stdout.strip()
    for l in subprocess.run(['git','-C',f'{R}/{r}','ls-tree','-r','HEAD'],capture_output=True,text=True).stdout.splitlines():
        m,p=l.split('\t'); 
        if p.endswith('.mp3'): J.append((r,h,m.split()[2],p))
def sha(f):
    b=open(f,'rb').read(); return hashlib.sha1(b'blob %d\0'%len(b)+b).hexdigest()
def one(a):
    r,h,s,p=a; o=f'{OUT}/{p}'; os.makedirs(os.path.dirname(o),exist_ok=True)
    for k in range(5):
        if os.path.exists(o) and sha(o)==s: return None
        subprocess.run(['curl','-fsS','--retry','3','--max-time','180','-o',o,f'https://raw.githubusercontent.com/spencertwede/war-and-peace-2027-{r}/{h}/{p}'],capture_output=True); time.sleep(k)
    return p
t=time.time()
with Ex(8) as ex: bad=[x for x in ex.map(one,J) if x]
z=sum(os.path.getsize(f'{OUT}/{j[3]}') for j in J if os.path.exists(f'{OUT}/{j[3]}'))
print(len(J),'files',round(z/1e6),'MB, bad:',bad,'in',round(time.time()-t),'s')
