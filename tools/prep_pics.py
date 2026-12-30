# prep_pics.py: crop, shrink and save pictures as webp into img/out. go({key:(source,(left,top,right,bottom) as fractions,max size,quality)})
# source: a number = look/pics (Commons), 'td123' = a museum portrait in ext/pp, 'se:name' = a Standard Ebooks cover painting in ext/se/img, 'tl:name' = ext/pp/tl
from PIL import Image; import json,os
Image.MAX_IMAGE_PIXELS=None
L='/home/claude/look/pics/'; T='/home/claude/ext/pp/'; E='/home/claude/ext/se/img/'; O='/home/claude/img/out/'
def path(p):
    p=str(p); b=E+p[3:] if p.startswith('se:') else T+'tl/'+p[3:] if p.startswith('tl:') else L+p if p.isdigit() else T+p.replace('td','')
    return next((b+e for e in ('.jpg','.png','') if os.path.isfile(b+e)),None)
def go(J):
    info=json.load(open(O+'info.json')); tot=0
    for k,(p,c,m,q) in J.items():
        f=path(p)
        if not f: print('missing',k,p); continue
        im=Image.open(f).convert('RGB'); w,h=im.size; im=im.crop((int(c[0]*w),int(c[1]*h),int(c[2]*w),int(c[3]*h))); im.thumbnail((m,m),Image.LANCZOS); im.save(O+k+'.webp',quality=q,method=6); info[k]=list(im.size); tot+=os.path.getsize(O+k+'.webp')
    json.dump(info,open(O+'info.json','w')); print(len(J),'pictures',tot//1024,'KB')
