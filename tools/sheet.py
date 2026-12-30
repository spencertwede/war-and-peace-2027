# contact sheet: sheet.py titles-file out.png [columns]
import json,sys
from PIL import Image,ImageDraw,ImageFont
Image.MAX_IMAGE_PIXELS=None
W=json.load(open('/home/claude/want_all.json')); T=[l for l in open(sys.argv[1],encoding='utf8').read().strip().split('\n') if l in W]; c=int(sys.argv[3]) if len(sys.argv)>3 else 8; cw,ch=245,235
S=Image.new('RGB',(c*cw,((len(T)+c-1)//c)*ch),'white'); d=ImageDraw.Draw(S); f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11)
for n,t in enumerate(T):
    x=W[t]; im=Image.open(f"/home/claude/look/pics/{x['id']}.jpg").convert('RGB'); w,h=im.size; im.thumbnail((cw-8,ch-22)); X,Y=(n%c)*cw+4,(n//c)*ch+2; S.paste(im,(X,Y)); d.text((X,Y+ch-18),f"{n+1}. {x['id']} {w}x{h}",fill='black',font=f)
S.save(sys.argv[2]); print(S.size,'missing',[l for l in open(sys.argv[1],encoding='utf8').read().strip().split('\n') if l and l not in W])
