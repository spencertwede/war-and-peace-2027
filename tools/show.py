import json,sys
d=json.load(open('/home/claude/found_all.json')); Q=[l for l in open(sys.argv[1],encoding='utf8').read().strip().split('\n') if l]; N=int(sys.argv[2]) if len(sys.argv)>2 else 5
for q in Q:
    r=[x for x in d.get(q,[]) if isinstance(x,dict) and (x.get('w') or 0)>=420 and any(k in (x['lic'] or '') for k in ('Public','CC0','PD','No restr')) and not x['t'].lower().endswith(('.pdf','.djvu','.svg','.webm','.ogv','.gif','.mp4','.ogg','.oga','.wav','.tif','.tiff'))]
    print('##',q,len(r)); [print('  ',x['t'][:88],'|',x['a'][:22],'|',x['d'][:10],'|',f"{x['w']}x{x['h']}") for x in r[:N]]
