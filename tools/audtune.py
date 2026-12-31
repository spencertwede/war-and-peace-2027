import subprocess,os,glob,numpy as np,warnings; warnings.filterwarnings('ignore')
from pesq import pesq
from concurrent.futures import ProcessPoolExecutor as Px
D='/home/claude/ext/aud'; S=[f'{D}/wav/{x}.wav' for x in ('v1-045','v2-060','v3-070','v4-020')]
pcm=lambda f,sr:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar',str(sr),'-ac','1','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(float)
def bands(x):   # energy in dB by band, at 22.05 kHz
    n=1024; w=np.hanning(n); F=np.fft.rfftfreq(n,1/22050); E=np.zeros(len(F)); k=0
    for i in range(0,len(x)-n,n*4): E+=np.abs(np.fft.rfft(x[i:i+n]*w))**2; k+=1
    E/=k; return [10*np.log10(E[(F>=a)&(F<b)].mean()+1e-9) for a,b in ((300,3400),(3400,6000),(6000,8000),(8000,9500),(9500,11000))]
def one(a):
    kbps,bw,enc,s=a; b=os.path.basename(s)[:-4]; o=f'{D}/enc/{b}.t-{enc}-{kbps}-{bw}.m4a'
    if not os.path.exists(o):
        if enc=='fdk': subprocess.run(['fdkaac','-p','2','-m','0','-b',str(int(kbps*1000))]+(['-w',str(bw)] if bw else [])+['--moov-before-mdat','-o',o,s],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        else: subprocess.run(['ffmpeg','-v','error','-y','-i',s,'-c:a','aac','-b:a',f'{kbps}k']+(['-cutoff',str(bw)] if bw else [])+['-movflags','+faststart',o],check=True)
    x=pcm(s,16000); y=pcm(o,16000); a0=16000*30; c=x[a0:a0+32000]; best=max(range(-1600,1601),key=lambda k:float(np.dot(c[::4],y[a0+k:a0+k+32000][::4]))); y=np.roll(y,-best); P=[]
    for i in np.linspace(35,min(len(x),len(y))/16000-20,6): i=int(i*16000); P.append(pesq(16000,x[i:i+160000],y[i:i+160000],'wb'))
    return (enc,kbps,bw),os.path.getsize(o),len(x)/16000,P,bands(pcm(s,22050)),bands(pcm(o,22050))
if __name__=='__main__':
    J=[(k,w,e,s) for e,k,w in (('fdk',28,8000),('fdk',28,9000),('fdk',28,10000),('fdk',28,0),('fdk',26,8000),('fdk',26,7000),('fdk',30,9000),('fdk',30,10000),('fdk',32,10000),('ff',28,0),('ff',32,0)) for s in S]
    R={}
    with Px(2) as ex:
        for n,z,t,P,b0,b1 in ex.map(one,J): r=R.setdefault(n,[0,0,[],[]]); r[0]+=z; r[1]+=t; r[2]+=P; r[3].append(np.array(b1)-np.array(b0))
    print('encoder kbps  band   real kbps  library   quality  worst   change by band, dB: 0.3-3.4k 3.4-6k 6-8k 8-9.5k 9.5-11k')
    for n,(z,t,P,B) in R.items(): print(f'{n[0]:4s} {n[1]:4} {n[2]:6}   {z*8/t/1000:5.1f}   {z/t*224900/1e6:5.0f} MB   {np.mean(P):.2f}   {np.min(P):.2f}   ',' '.join(f'{v:6.1f}' for v in np.mean(B,0)))
