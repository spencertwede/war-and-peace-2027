import json,sys
d=json.load(open('/home/claude/found_all.json')); Q=[l for l in open(sys.argv[1],encoding='utf8').read().strip().split('\n') if l]
for q in Q:
    print('##',q)
    for x in d.get(q,[]):
        if not x.get('w') or x['w']<420 or not any(k in (x['lic'] or '') for k in ('Public','CC0','PD','No restr')): continue
        if x['t'].lower().endswith(('.pdf','.djvu','.svg','.webm','.ogv','.gif','.mp4','.ogg','.oga','.wav')): continue
        print('  ',x['t'][:92],'|',x['a'][:26],'|',x['d'][:14],'|',f"{x['w']}x{x['h']}",'|',x['x'][:60])
