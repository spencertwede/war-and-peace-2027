# audtest.py: re-encode a few chapters several ways; how small do they get, and how much is lost?
import subprocess,os,sys,glob,json,warnings; warnings.filterwarnings('ignore')
import numpy as np
from concurrent.futures import ThreadPoolExecutor as Ex, ProcessPoolExecutor as Px
from pesq import pesq
from pystoi import stoi
D='/home/claude/ext/aud'; SRC=sorted(glob.glob(D+'/src/*.mp3')); os.makedirs(D+'/enc',exist_ok=True); os.makedirs(D+'/wav',exist_ok=True)
run=lambda *a:subprocess.run(a,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
def mp3(k): return ('mp3-%d'%k,'mp3',lambda s,w,o:run('ffmpeg','-y','-i',s,'-map','0:a','-c:a','libmp3lame','-b:a',f'{k}k','-compression_level','0','-ar','22050','-ac','1',o))
def lc(k): return ('aac-%d'%k,'m4a',lambda s,w,o:run('fdkaac','-p','2','-m','0','-b',str(k*1000),'-w','0' if 0 else '10000' if k>=40 else '8500','--moov-before-mdat','-o',o,w))
def he(k): return ('heaac-%d'%k,'m4a',lambda s,w,o:run('fdkaac','-p','5','-m','0','-b',str(k*1000),'--moov-before-mdat','-o',o,w[:-4]+'.32.wav'))
def opus(k): return ('opus-%d'%k,'ogg',lambda s,w,o:run('ffmpeg','-y','-i',s,'-map','0:a','-c:a','libopus','-b:a',f'{k}k','-application','audio','-ac','1',o))
ALL=[mp3(48),mp3(40),mp3(32),mp3(24),lc(40),lc(32),lc(28),lc(24),lc(20),opus(24)]
def pcm(f,sr): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar',str(sr),'-ac','1','-f','s16le','-'],capture_output=True).stdout,np.int16)
def one(a):
    (name,ext,_),s=a; b=os.path.basename(s)[:-4]; o=f'{D}/enc/{b}.{name}.{ext}'
    x=pcm(s,16000).astype(float); y=pcm(o,16000).astype(float); n=min(len(x),len(y)); P=[];Q=[];hi=[]
    # line the two up
    a0=int(16000*30); c=x[a0:a0+32000]; best=max(range(-1600,1601,1),key=lambda k:float(np.dot(c[::4],y[a0+k:a0+k+32000][::4]))) if n>a0+40000 else 0
    y=np.roll(y,-best)
    for i in np.linspace(35,n/16000-20,6):
        i=int(i*16000); u=x[i:i+16000*10]; v=y[i:i+16000*10]
        if len(u)<16000*10 or len(v)<16000*10 or np.abs(u).max()<500: continue
        try: P.append(pesq(16000,u,v,'wb')); Q.append(stoi(u,v,16000))
        except Exception as e: pass
    return name,os.path.getsize(o),n/16000,P,Q
if __name__=='__main__':
    for s in SRC:
        w=f'{D}/wav/{os.path.basename(s)[:-4]}.wav'
        if not os.path.exists(w): run('ffmpeg','-y','-i',s,'-map','0:a','-ar','22050','-ac','1',w)
        if not os.path.exists(w[:-4]+'.32.wav'): run('ffmpeg','-y','-i',s,'-map','0:a','-ar','32000','-ac','1',w[:-4]+'.32.wav')
    jobs=[(c,s) for c in ALL for s in SRC]
    def enc(a):
        (name,ext,f),s=a; b=os.path.basename(s)[:-4]; o=f'{D}/enc/{b}.{name}.{ext}'
        if not os.path.exists(o): f(s,f'{D}/wav/{b}.wav',o)
    with Ex(2) as ex: list(ex.map(enc,jobs))
    TOT=json.load(open('/home/claude/expect.json')); T=sum(TOT.values()); R={}
    for (name,ext,f),s in jobs:
        n,z,sec,P,Q=one(((name,ext,None),s)); r=R.setdefault(name,[0,0,[],[]]); r[0]+=z; r[1]+=sec; r[2]+=P; r[3]+=Q
    print('setting    kbps  whole library  quality (4.6 = the same)  worst  clear speech')
    for n,(z,sec,P,Q) in R.items(): print(f'{n:9s} {z*8/sec/1000:5.1f}  {z/sec*T/1e6:7.0f} MB      {np.mean(P):.2f}                 {np.min(P):.2f}   {np.mean(Q):.3f}')
    json.dump({n:[z,sec,P,Q] for n,(z,sec,P,Q) in R.items()},open(D+'/results.json','w'))
