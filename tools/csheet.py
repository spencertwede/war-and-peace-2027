# csheet.py out.png cols boxw boxh file...: a labelled contact sheet
import sys
from PIL import Image,ImageDraw,ImageFont
Image.MAX_IMAGE_PIXELS=None
out,cols,bw,bh=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); fs=sys.argv[5:]
rows=(len(fs)+cols-1)//cols; S=Image.new('RGB',(cols*(bw+8),rows*(bh+26)),'white'); d=ImageDraw.Draw(S)
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB'); im.thumbnail((bw,bh)); x,y=(i%cols)*(bw+8),(i//cols)*(bh+26); S.paste(im,(x,y)); d.text((x+2,y+bh+4),f.split('/')[-1][:34]+f' {Image.open(f).size}',fill='black')
S.save(out); print(S.size)
