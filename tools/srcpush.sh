#!/bin/bash
# save the working files to the source branch. Run it often: this workspace can be reset at any time.
set -e
D=/home/claude/srcrepo; cd /home/claude
rm -rf $D/app/src; cp -r app/src $D/app/; cp app/{site.py,build.py,prep.py,quotes.py} $D/app/
rm -f $D/live/feb.py; cp live/{proof.js,setnotes.py,g2.py,Code.gs,harness.js,test.py,test_audio.py,month.py,shots.py,gate.py,len.js,svgs.js,g.py,picsused.js,samename.js,figs.py,year.js,names.py,lastday.py,wrap.py,sametext.py,nav.py,look.py,dump.js,rd.sh,newmsg.py,realaudio.py,webkit.py,firstday.py,people.py} $D/live/
mkdir -p $D/tools $D/img; rm -f $D/tools/{gather.py,gh.py,half.py}; rm -f $D/tools/finder.py; cp sedl.sh csheet.py rd.py cal.py show.py tol.py tolgrep.py sheet.py prep_pics.py srcpush.sh push.sh want_all.json se_covers.json persons.json avail2.txt avail3.txt dl.py dlt.py recdl.py recconv.py reccheck.py $D/tools/; cp -r img/out $D/img/
rm -rf $D/notes/parts; [ -d parts ] && cp -r parts $D/notes/; cd $D; printf 'node_modules\n' > .gitignore; git add -A; git diff --cached --quiet && { echo same; exit 0; }
git commit -q -m "$1"; git push -q origin HEAD:source; git log --oneline | head -1
