import json,urllib.request,sys
t=open('/tmp/.ghtok').read()
def api(p,m='GET',b=None):
    r=urllib.request.Request('https://api.github.com'+p,method=m,data=json.dumps(b).encode() if b is not None else None,headers={'Authorization':'Bearer '+t,'Accept':'application/vnd.github+json','User-Agent':'wp27','X-GitHub-Api-Version':'2022-11-28'})
    try:
        with urllib.request.urlopen(r,timeout=30) as x: return x.status,json.loads(x.read() or b'null')
    except urllib.error.HTTPError as e: return e.code,json.loads(e.read() or b'null')
