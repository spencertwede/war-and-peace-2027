#!/bin/bash
# rd.sh A B: the notes for days A to B
cd /home/claude; awk -F'|' -v a=$1 -v b=$2 '{split($1,k,".");if(k[1]+0>=a&&k[1]+0<=b&&k[1]~/^[0-9]+$/){if(k[2]=="t")printf "\n%s %s\n",k[1],$2;else printf "%s: %s\n",k[2],$2}}' out/all.txt
