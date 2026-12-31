# reccheck.py: is every small file the same reading as the one it came from? length, loudness through the whole chapter, sound quality, playable from the start
import subprocess,os,sys,json,glob,struct,warnings; warnings.filterwarnings('ignore')
import numpy as np
from pesq import pesq
from concurrent.futures import ProcessPoolExecutor as Px
R='/home/claude/ext/rec'; SR=16000
def pcm(f):
    p=subprocess.run(['ffmpeg','-v','error','-xerror','-i',f,'-ar',str(SR),'-ac','1','-f','s16le','-'],capture_output=True); return np.frombuffer(p.stdout,np.int16).astype(np.float32),p.stderr.decode()[:200]
def atoms(f):
    out=[]; n=os.path.getsize(f)
    with open(f,'rb') as h:
        at=0
        while at<n:
            h.seek(at); b=h.read(8); z,t=struct.unpack('>I4s',b); 
            if z==1: z=struct.unpack('>Q',h.read(8))[0]
            out.append(t.decode()); at+=z or n
    return out
def one(k):
    a,e1=pcm(f'{R}/mp3/{k}.mp3'); b,e2=pcm(f'{R}/m4a/{k}.m4a'); r={'k':k,'mp3':len(a)/SR,'m4a':len(b)/SR,'err':e1+e2,'bytes':os.path.getsize(f'{R}/m4a/{k}.m4a'),'atoms':atoms(f'{R}/m4a/{k}.m4a')}
    s=int(SR*30); c=a[s:s+SR*3]; best=max(range(-3200,3201,2),key=lambda q:float(np.dot(c[::3],b[s+q:s+q+SR*3][::3]))); r['lag']=best/SR
    b2=b[best:] if best>=0 else np.concatenate([np.zeros(-best,np.float32),b]); n=min(len(a),len(b2))//1600*1600; A=np.sqrt((a[:n].reshape(-1,1600)**2).mean(1))+1; B=np.sqrt((b2[:n].reshape(-1,1600)**2).mean(1))+1
    r['same']=float(np.corrcoef(np.log(A),np.log(B))[0,1]); loud=A>np.percentile(A,60); d=20*np.log10(B/A)[loud]; r['db']=float(np.median(d)); r['worstdb']=float(np.percentile(np.abs(d),99.5)); r['tail']=float(20*np.log10((np.sqrt((b[-SR//4:]**2).mean())+1)/(np.sqrt((a[-SR//4:]**2).mean())+1)))
    P=[]
    for f in (.4,.75):
        i=int(n*f)
        try: P.append(float(pesq(SR,a[i:i+SR*10],b2[i:i+SR*10],'wb')))
        except Exception as e: pass
    r['pesq']=P; return r
if __name__=='__main__':
    K=sorted(json.load(open('/home/claude/expect.json'))); K=[k[:-4] for k in K]; O=[]
    with Px(2) as ex:
        for i,r in enumerate(ex.map(one,K,chunksize=4)):
            O.append(r)
            if i%60==0: print(i,flush=True)
    json.dump(O,open(R+'/check.json','w'))
    E=json.load(open('/home/claude/expect.json')); bad=[]
    for r in O:
        w=[]
        if r['err']: w.append('decode: '+r['err'])
        if abs(r['mp3']-r['m4a'])>.25: w.append(f"length {r['mp3']:.2f} {r['m4a']:.2f}")
        if abs(r['m4a']-E[r['k']+'.mp3'])>1.5: w.append(f"length in the app {E[r['k']+'.mp3']} {r['m4a']:.2f}")
        if r['same']<.985: w.append(f"shape {r['same']:.3f}")
        if abs(r['db'])>.6: w.append(f"loudness {r['db']:.2f} dB")
        if r['atoms'].index('moov')>r['atoms'].index('mdat'): w.append('index at the end')
        if r['pesq'] and min(r['pesq'])<3.3: w.append(f"quality {min(r['pesq']):.2f}")
        if w: bad.append((r['k'],w))
    q=[x for r in O for x in r['pesq']]; print(len(O),'files',round(sum(r['bytes'] for r in O)/1e6,1),'MB',round(sum(r['m4a'] for r in O)/3600,2),'hours'); print('quality average',round(np.mean(q),2),'lowest',round(min(q),2),'5% below',round(np.percentile(q,5),2),'| shape lowest',round(min(r['same'] for r in O),4),'| loudness',round(min(r['db'] for r in O),2),'to',round(max(r['db'] for r in O),2),'dB | start offset',min(r['lag'] for r in O),'to',max(r['lag'] for r in O),'s | biggest file',max((r['bytes'],r['k']) for r in O)); print('to look at:',len(bad)); [print(' ',*b) for b in bad[:30]]
