import sys,json; sys.path.insert(0,'/home/claude'); from gh import api
R='/repos/spencertwede/war-and-peace-2027-audio'; E=json.load(open('/home/claude/expect.json'))
s,t=api(R+'/git/trees/half2?recursive=1'); v={x['path']:x.get('size') for x in t.get('tree',[]) if x['type']=='blob' and x['path'].endswith('.mp3')}
bad=[(k,round(z/8000),E[k]) for k,z in v.items() if abs(z/8000-E[k])>4]
s,r=api(R+'/actions/runs?per_page=30&branch=half2'); x=[x for x in r['workflow_runs'] if x['name']=='fetch'][:1]
print('second half:',len(v),'of 198,',round(sum(v.values())/1e6),'MB, wrong length',bad[:5],'|',x and (x[0]['status'],x[0]['conclusion']))
