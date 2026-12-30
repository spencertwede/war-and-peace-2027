#!/bin/bash
# publish: sync the built site into the live repository's main branch
set -e
R=/home/claude/war-and-peace-2027; cd $R; git checkout -q main
find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +; cp -a /home/claude/site/. ./
git add -A; git diff --cached --quiet && { echo "nothing new"; exit 0; }
git commit -q -m "$1"; timeout 300 git push -q origin main; git log --oneline | head -1
