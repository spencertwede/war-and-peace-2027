# Working files for War and Peace, 2027

The `main` branch is the live page. This branch is what it's built from.

## Building

1. Clone the text: `git clone --depth 1 https://github.com/standardebooks/leo-tolstoy_war-and-peace_louise-maude_aylmer-maude /home/claude/wp`
2. Put this branch's folders at `/home/claude/app`, `/home/claude/live` and `/home/claude/img` (the scripts use those paths; pictures are read from `/home/claude/img/out`).
3. `cd app && npm install && python3 prep.py` makes the calendar and January's text. `python3 site.py` builds the live page into `/home/claude/site`.
4. `python3 live/test.py` runs the whole club on a stand-in Sheet (43 checks). `python3 live/test_audio.py` tests the player (29 checks). It needs `/tmp/tone.mp3` and `/tmp/short.mp3`, 70 and 9 seconds long.
5. `python3 app/quotes.py` checks that every quotation is in the novel word for word. A dozen always show up: titles of articles, and quotations from other books.
6. `python3 live/feb.py` opens every February page and looks for broken layout, missing pictures and spoilers. Copy it for the next month.
7. Copy `/home/claude/site` over `main` and push.

`Code.gs` runs inside the Google Sheet. Changing it here does nothing until it's pasted there and redeployed as a new version of the same deployment.

## What's written

- `app/src/days.js`: January 1 to 10. `january.js`: January 11 to 31. `february.js`: February 1 to 28. Each month's file holds its people, threads, pictures, deep dives and lectures.
- To add a month, write `march.js` in the same shape and add it to the lists in `site.py`, `build.py` and `quotes.py`.
- March 1 onward still needs, for each day: a title `t`, a line before reading `b`, a note after `a`, a question `q`, a recap `r`, and links `g`; then thread notes, `WHODAY`, new people in `P`, a wall of pictures, and a lecture for each Sunday.

## House rules

- Nothing on a day's page may give away a later day. Deep-dive sections take a third value, the first day they may be shown.
- Every fact needs a source, listed on the page. If it can't be confirmed, it's cut, or labeled as unconfirmed.
- Quotations must match the Maude text in `text/` exactly. Names go in as `{id}` so they follow each reader's edition.
- Plain, short, warm. No homework.

## Pictures waiting for their day (all in `img/out`, from Wikimedia Commons)

| File | What it is | When |
|---|---|---|
| hud_plan, hud_night, hud_kutuzov, hud_charge, hud_death | Stanislav Hudeček, from a Czech edition, about 1923 | Volume 1, Part 3, chapters 12 to 19 |
| pasternak_ball | Leonid Pasternak, Natasha's first ball, 1893 | Volume 2, Part 3 |
| kivshenko_hunt | Aleksey Kivshenko, the Rostovs hunting at Otradnoe, 1893 | Volume 2, Part 4 |
| karazin_sleighs | Nikolay Karazin, the sleigh ride to the Melyukovs, 1893 | Volume 2, Part 4 |
| pasternak_napoleon | Leonid Pasternak, Napoleon and Lavrushka, 1893 | Volume 3, Part 2 |
| kivshenko_rostopchin | Aleksey Kivshenko, Rostopchin and Vereshchagin, 1893 | Volume 3, Part 3 |
| pasternak_mytishchi | Leonid Pasternak, Natasha and Prince Andrei at Mytishchi, 1893 | Volume 3, Part 3 |
| pasternak_moscow | Leonid Pasternak, the shooting of the arsonists, 1893 | Volume 4, Part 1 |
| karazin_petya | Nikolay Karazin, 1893 | Volume 4, Part 3. Don't name it before then |

## Finding more pictures

The `look` branch of `war-and-peace-2027-audio` searches Wikimedia Commons from GitHub's side. Put search words in `queries.txt` or exact file names in `want.txt`, change any line of `run.sh` so the workflow wakes up, and push. Results come back as `found.json`, `want.json` and `pics/`. Look at every picture before using it: one museum file labeled Suvorov is a photograph of a modern man.

Portraits of real people also come from the Tolstoy Museum's set, at `tolstoydigital/TEI`, `images/illustrations/{id}.png`. It doesn't name the painters, so those labels say the artist isn't confirmed.

## Recordings

Copies live in `war-and-peace-2027-audio`, fetched by its own workflow from `list.txt`. Volumes 1 and 2 cover January 1 to June 15. GitHub Pages allows about 1 GB per site, so before June 16, replace volume 1's lines with volumes 3 and 4 (delete `v1` and `v2` as they're finished with). The page falls back to the Internet Archive for anything missing.
