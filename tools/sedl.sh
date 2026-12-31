#!/bin/bash
# sedl.sh name=repo ...
cd /home/claude/ext/se/img
for x in "$@"; do n=${x%%=*}; r=${x#*=}; [ -s $n.jpg ] && continue
  curl -s -f -m 60 -o $n.jpg https://raw.githubusercontent.com/standardebooks/$r/master/images/cover.source.jpg || { curl -s -f -m 60 -o $n.png https://raw.githubusercontent.com/standardebooks/$r/master/images/cover.source.png && python3 -c "from PIL import Image; Image.MAX_IMAGE_PIXELS=None; Image.open('$n.png').convert('RGB').save('$n.jpg',quality=93)" && rm -f $n.png; } || { curl -s -f -m 90 -o $n.tif https://raw.githubusercontent.com/standardebooks/$r/master/images/cover.source.tif && python3 -c "from PIL import Image; Image.MAX_IMAGE_PIXELS=None; Image.open('$n.tif').convert('RGB').save('$n.jpg',quality=93)" && rm -f $n.tif; }
  [ -s $n.jpg ] && echo "$n ok" || echo "$n FAIL $r"
done
