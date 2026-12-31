# one lossless file: each passage twice, first as it is now (one beep), then compressed (two beeps)
import subprocess,re,numpy as np,wave
D='/home/claude/ext/aud'; SR=44100
def pcm(f,ss=None,t=None):
    a=['ffmpeg','-v','error']+(['-ss',str(ss)] if ss is not None else [])+(['-t',str(t)] if t else [])+['-i',f,'-ar',str(SR),'-ac','1','-f','s16le','-']; return np.frombuffer(subprocess.run(a,capture_output=True).stdout,np.int16)
def pauses(f):
    o=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=noise=-38dB:d=0.35','-f','null','-'],capture_output=True,text=True).stderr
    return [(float(a),float(b)) for a,b in zip(re.findall(r'silence_start: ([\d.]+)',o),re.findall(r'silence_end: ([\d.]+)',o))]
def pick(f,after,lo=9,hi=13):   # a passage that starts and ends at a pause
    p=pauses(f)
    for i,(a,b) in enumerate(p):
        if b<after: continue
        for c,d in p[i+1:]:
            if lo<=c-b<=hi: return b-.12,c+.2
            if c-b>hi: break
beep=lambda f,n:np.concatenate([np.concatenate([(2600*np.sin(2*np.pi*f*np.arange(int(SR*.13))/SR)*np.hanning(int(SR*.13))).astype(np.int16),np.zeros(int(SR*.12),np.int16)]) for _ in range(n)])
gap=lambda s:np.zeros(int(SR*s),np.int16); out=[gap(.3)]; info=[]
for k,after in (('v1-001',40),('v2-060',200),('v4-020',120)):
    src=f'{D}/src/{k}.mp3'; enc=f'{D}/cmp/{k}.m4a'; subprocess.run(['fdkaac','-p','2','-m','0','-b','28000','-w','10000','--moov-before-mdat','-o',enc,f'{D}/wav/{k}.wav'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    a,b=pick(src,after); X=pcm(src); Y=pcm(enc); i,j=int(a*SR),int(b*SR); x=X[i:j]
    c=x[:SR*3:8].astype(float); best=max(range(-6000,6001,3),key=lambda q:float(np.dot(c,Y[i+q:i+q+SR*3:8].astype(float)))) ; y=Y[i+best:j+best]
    info.append((k,round(a,1),round(b-a,1),best)); out+=[beep(880,1),gap(.25),x,gap(.6),beep(880,2),gap(.25),y,gap(1.1)]
z=np.concatenate(out); w=wave.open(f'{D}/cmp/Audio comparison.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(z.tobytes()); w.close(); print(info,round(len(z)/SR,1),'seconds',round(len(z)*2/1e6,1),'MB')
