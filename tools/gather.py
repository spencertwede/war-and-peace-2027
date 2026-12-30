import os,json,subprocess,sys,time
env={**os.environ,'GIT_ASKPASS':'/tmp/askpass.sh','GIT_TERMINAL_PROMPT':'0'}; L=lambda p:json.load(open(p)) if os.path.exists(p) else {}
found,want=L('/home/claude/found_all.json'),L('/home/claude/want_all.json'); T0=time.time(); left=set(range(int(sys.argv[1])))
while left and time.time()-T0<int(sys.argv[2]):
    for n in list(left):
        d=f'/tmp/look{n}'; subprocess.run(['git','fetch','-q','origin',f'look{n}'],cwd=d,env=env,capture_output=True)
        if subprocess.run(['git','log','-1','--format=%s',f'origin/look{n}'],cwd=d,capture_output=True,text=True).stdout.strip()=='Found':
            subprocess.run(['git','reset','-q','--hard',f'origin/look{n}'],cwd=d); f=L(d+'/found.json'); w=L(d+'/want.json'); found.update(f)
            for t,x in w.items(): subprocess.run(['cp',f"{d}/pics/{x['id']}.jpg",'/home/claude/look/pics/']); want[t]=x
            left.discard(n); print(n,len(f),len(w),open(d+'/log.txt').read()[:120].replace('\n',' | '))
    if left: time.sleep(10)
json.dump(found,open('/home/claude/found_all.json','w'),ensure_ascii=False); json.dump(want,open('/home/claude/want_all.json','w'),ensure_ascii=False); print('still out:',sorted(left))
