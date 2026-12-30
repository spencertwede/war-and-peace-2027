from PIL import Image, ImageOps
import os, json
Image.MAX_IMAGE_PIXELS=None
E='/home/claude/ext/'
J={ # key: (file, crop, max side, quality)
 'novosiltsev':(E+'pp/9897.png',(0,0,1,1),760,74),'lavater':(E+'pp/7668.png',(0,0,1,1),420,80),'hardenberg':(E+'pp/3119.png',(0,0,1,1),760,74),'haugwitz':(E+'pp/3163.png',(0,0,1,1),520,74),
 'enghien':(E+'pp/15981.png',(0,0,1,1),660,76),'george':(E+'pp/5156.png',(0,0,1,1),420,82),'kutuzov':(E+'pp/7484.png',(0,0,1,1),740,74),'alexdawe':(E+'pp/202.png',(0,0,1,1),600,76),
 'maria':(E+'pp/8538.png',(0,0,1,1),760,74),'paul':(E+'pp/10391.png',(0,0,1,1),780,74),'appiani':(E+'pp/9541.png',(0,0,1,1),560,78),'frederick':(E+'pp/14764.png',(0,0,1,1),800,74),
 'volkonsky':(E+'pp/2785.png',(0,0,1,1),380,84),'ntolstoy':(E+'pp/13890.png',(0,0,1,1),740,74),'american':(E+'pp/13909.png',(0,0,1,1),700,76),'tanya':(E+'pp/7286.png',(0.02,0.08,0.98,0.72),640,78),
 'talley':(E+'pp/13484.png',(0,0,1,1),780,74),'rousseau':(E+'pp/12005.png',(0,0,1,1),760,74),'rumyantsev':(E+'pp/11954.png',(0,0,1,1),660,76),'catherine':(E+'pp/4865.png',(0,0,1,1),800,74),
 'silhouette':(E+'tl/3_Smert_materi.jpg',(0,0,1,1),760,74),'bers':(E+'tl/113_Roman_s_S.A._Bers.jpg',(0.06,0.03,0.94,0.97),820,74),'sofya':(E+'tl/114_Tolstoj_delaet_Sofe_Bers_predlozhenie.jpg',(0.02,0.02,0.98,0.98),800,74),
 'year1805':(E+'tl/126_Pechataetsja_roman_Tysjacha_vosemsot_pjatyj_god.jpg',(0,0,1,1),900,74),'vaults':(E+'tl/116_Rabota_nad_Vojnoj_i_mirom.jpg',(0.02,0.03,0.98,0.96),980,72),'maid':(E+'tl/87_Sblizhenie_s_gr._A.A._Tolstoj.jpg',(0.02,0.02,0.98,0.98),820,74),
 'manifesto':(E+'tl/h_Otmena_krepostnogo_prava.jpg',(0,0,1,1),1050,72),'officer':(E+'tl/64_Priezd_v_Peterburg.jpg',(0.05,0.03,0.95,0.97),760,74),'estate':(E+'tl/14_Zhizn_v_Jasnoj_Poljane.jpg',(0,0,1,1),960,66),
 'ducreux':('ducreux.jpg',(0.02,0.02,0.98,0.98),820,76),'bertin':('bertin.jpg',(0,0,1,1),900,74),'binney':('binney.jpg',(0,0,1,1),820,74),'foucher':('foucher.jpg',(0.05,0.04,0.95,0.96),820,74),'keats':('keats.jpg',(0,0,1,1),880,76),
 'federation':('federation.jpg',(0,0,1,1),1080,68),'louis17':('louis17.jpg',(0,0,1,1),800,74),'waldegrave':('waldegrave.jpg',(0,0,1,1),1000,70),'paelinck':('paelinck.jpg',(0,0,1,1),860,74),'pemberton':('pemberton.jpg',(0,0,1,1),800,74),
 'sansculotte':('sanscul.jpg',(0,0,1,1),880,72),'chasseur':('chasseur.jpg',(0,0,1,1),980,70),'hamelin':('hamelin.jpg',(0,0,1,1),820,74)}
info=json.load(open('out/info.json')); tot=0
for k,(f,c,mx,q) in J.items():
    im=Image.open(f)
    if im.mode in('RGBA','LA','P'):
        im=im.convert('RGBA'); bg=Image.new('RGBA',im.size,(255,255,255,255)); im=Image.alpha_composite(bg,im)
    im=im.convert('RGB'); w,h=im.size; im=im.crop((int(c[0]*w),int(c[1]*h),int(c[2]*w),int(c[3]*h))); im.thumbnail((mx,mx),Image.LANCZOS)
    im.save(f'out/{k}.webp',quality=q,method=6); s=os.path.getsize(f'out/{k}.webp'); tot+=s; info[k]=list(im.size)
json.dump(info,open('out/info.json','w')); print(len(J),'new,',tot//1024,'KB; all',len(info),sum(os.path.getsize('out/'+x) for x in os.listdir('out') if x.endswith('.webp'))//1024,'KB')
fs=['/home/claude/img/out/%s.webp'%k for k in ('year1805','silhouette','maid','vaults','bers','officer','tanya','federation')]
exec(open('sheet.py').read().split("a=[p for p")[0]); sheet(fs,'/tmp/sheetE.jpg',cols=4,cell=(420,460))
