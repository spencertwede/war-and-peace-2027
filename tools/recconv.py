# recconv.py: every recording, from 64 kbps MP3 to 28 kbps AAC, with the settings the club's owner listened to and approved on December 31, 2026
import subprocess,os,glob,json,time,sys
from concurrent.futures import ThreadPoolExecutor as Ex
R='/home/claude/ext/rec'; S=sorted(glob.glob(R+'/mp3/v*/*.mp3')); T='/dev/shm' if os.access('/dev/shm',os.W_OK) else '/tmp'
def one(s):
    k=s[len(R)+5:-4]; o=f'{R}/m4a/{k}.m4a'
    if os.path.exists(o): return
    os.makedirs(os.path.dirname(o),exist_ok=True); w=f'{T}/{k.replace("/","-")}.wav'
    g=json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','format_tags','-of','json',s],capture_output=True,text=True).stdout)['format'].get('tags',{})
    subprocess.run(['ffmpeg','-v','error','-y','-i',s,'-map','0:a','-ar','22050','-ac','1',w],check=True)
    subprocess.run(['fdkaac','-p','2','-m','0','-b','28000','-w','10000','--moov-before-mdat','--title',g.get('title',k),'--artist',g.get('artist','Leo Tolstoy'),'--album-artist','LibriVox, read by Mark Nelson','--album',g.get('album','War and Peace'),'--comment',g.get('comment',''),'-o',o+'.part',w],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    os.remove(w); os.rename(o+'.part',o)
t=time.time()
with Ex(2) as ex:
    for i,_ in enumerate(ex.map(one,S)):
        if i%40==0: print(i,round(time.time()-t),flush=True)
F=glob.glob(R+'/m4a/v*/*.m4a'); print('done',len(F),'files',round(sum(map(os.path.getsize,F))/1e6,1),'MB in',round(time.time()-t),'s',flush=True)
