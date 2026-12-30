# Working files for War and Peace, 2027

The `main` branch is the live page. This branch is what it's built from.

## Building

1. Clone the text: `git clone --depth 1 https://github.com/standardebooks/leo-tolstoy_war-and-peace_louise-maude_aylmer-maude /home/claude/wp`
2. Put this branch's folders at `/home/claude/app`, `/home/claude/live` and `/home/claude/img` (the scripts use those paths; pictures are read from `/home/claude/img/out`).
3. `cd app && npm install && python3 prep.py` makes the calendar and January's text. `python3 site.py` builds the live page into `/home/claude/site`.
4. `python3 live/test.py` runs the whole club on a stand-in Sheet (43 checks). `python3 live/test_audio.py` tests the player (30 checks). It needs `/tmp/tone.mp3` and `/tmp/short.mp3`, 70 and 9 seconds long (make them with ffmpeg's `sine` source).
5. `python3 app/quotes.py` checks that every quotation is in the novel word for word. A dozen always show up: titles of articles, and quotations from other books.
6. `python3 live/month.py 60 90 "" "Bazdeev,Iogel"` opens every page for those days and looks for broken layout, missing pictures and spoilers. The last list is names that mustn't show on the first day. `python3 live/shots.py 90 "day-71=S1,page-club=S2"` takes full-length phone screenshots into `/tmp`.
7. `tools/push.sh "message"` publishes `/home/claude/site` to `main`. `tools/srcpush.sh "message"` saves this branch. Save often, because the workspace can be wiped between sessions. The scripts in `tools` belong in `/home/claude`.

`Code.gs` runs inside the Google Sheet. Changing it here does nothing until it's pasted there and redeployed as a new version of the same deployment.

## What's written

- `app/src/days.js`: January 1 to 10. `january.js`: January 11 to 31. `february.js`: February 1 to 28. `march.js`: March 1 to 31. Each month's file holds its people, threads, pictures, deep dives and lectures.
- To add a month, write `april.js` in the same shape and add it to the lists in `site.py`, `build.py` and `quotes.py`.
- April 1 onward still needs, for each day: a title `t`, a line before reading `b`, a note after `a`, a question `q`, a recap `r`, and links `g`; then thread notes, `WHODAY`, new people in `P`, a wall of pictures, and a lecture for each Sunday.

## House rules

- Nothing on a day's page may give away a later day. Deep-dive sections take a third value, the first day they may be shown.
- Every fact needs a source, listed on the page. If it can't be confirmed, it's cut, or labeled as unconfirmed.
- Quotations must match the Maude text in `text/` exactly. Names go in as `{id}` so they follow each reader's edition.
- Plain, short, warm. No homework.

## Pictures waiting for their day (all in `img/out`, from Wikimedia Commons)

| File | What it is | When |
|---|---|---|
| pasternak_ball | Leonid Pasternak, Natasha's first ball, 1893 | Volume 2, Part 3 |
| kivshenko_hunt | Aleksey Kivshenko, the Rostovs hunting at Otradnoe, 1893 | Volume 2, Part 4 |
| karazin_sleighs | Nikolay Karazin, the sleigh ride to the Melyukovs, 1893 | Volume 2, Part 4 |
| pasternak_napoleon | Leonid Pasternak, Napoleon and Lavrushka, 1893 | Volume 3, Part 2 |
| kivshenko_rostopchin | Aleksey Kivshenko, Rostopchin and Vereshchagin, 1893 | Volume 3, Part 3 |
| pasternak_mytishchi | Leonid Pasternak, Natasha and Prince Andrei at Mytishchi, 1893 | Volume 3, Part 3 |
| pasternak_moscow | Leonid Pasternak, the shooting of the arsonists, 1893 | Volume 4, Part 1 |
| karazin_petya | Nikolay Karazin, 1893 | Volume 4, Part 3. Don't name it before then |

## Finding pictures and sources

- `tools/finder.py queries.txt 6` searches Wikimedia Commons from GitHub's side, split over several short jobs. Lines can start with `wd:` (look a painting up on Wikidata, best for famous ones), `cat:` (everything in a category), `all:` (every result) or `of:` (a file's categories). `tools/finder.py titles.txt 6 fetch` downloads exact file names into `look/pics`. `show.py` prints results and `sheet.py` makes a contact sheet. Look at every picture before using it.
- `tools/prep_pics.py` crops and shrinks pictures into `img/out`.
- `WALL` pictures show before the chapter is read. `AFTER` pictures wait until it has been.
- Portraits of real people also come from the Tolstoy Museum's set, at `tolstoydigital/TEI`, `images/illustrations/{id}.png`. It doesn't name the painters. Match them on Wikidata, or the label says the artist isn't confirmed.
- `tools/tol.py` reads Tolstoy's own letters, diaries and drafts from the same archive, and `tolgrep.py` searches the scholars' commentary. `comments/v16_019_141` is the history of how the book was written.

## Recordings

Copies live in two repositories. `war-and-peace-2027-audio` has volumes 1 and 2 (January 1 to June 15), and `war-and-peace-2027-audio-2` has volumes 3 and 4 (June 16 on). The page falls back to the Internet Archive for anything missing.
