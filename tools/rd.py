import sys
exec(open('/home/claude/cal.py').read().split("# part boundaries")[0].replace("'wp/","'/home/claude/wp/").replace('print(','(lambda *a,**k:None)('))
a,b=int(sys.argv[1]),int(sys.argv[2])
for i,k,d,t,w in data[a-1:b]:
    print('\n########',i+1,d.strftime('%a %b %d'),k,w); print(t)
