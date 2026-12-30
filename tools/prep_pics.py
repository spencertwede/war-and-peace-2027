# prep_pics.py: crop, shrink and save pictures as webp into img/out. Called with a dict from each month's step.
from PIL import Image; import json,os
Image.MAX_IMAGE_PIXELS=None
L='/home/claude/look/pics/'; T='/home/claude/ext/pp/'; O='/home/claude/img/out/'
def go(J):
    info=json.load(open(O+'info.json')); tot=0
    for k,(p,c,m,q) in J.items():
        p=str(p); p=(L if p.isdigit() else T)+p.replace('td','') ; f=next((p+e for e in ('.jpg','.png') if os.path.exists(p+e)),None)
        if not f: print('missing',k,p); continue
        im=Image.open(f).convert('RGB'); w,h=im.size; im=im.crop((int(c[0]*w),int(c[1]*h),int(c[2]*w),int(c[3]*h))); im.thumbnail((m,m),Image.LANCZOS); im.save(O+k+'.webp',quality=q,method=6); info[k]=list(im.size); tot+=os.path.getsize(O+k+'.webp')
    json.dump(info,open(O+'info.json','w')); print(len(J),'pictures',tot//1024,'KB')
