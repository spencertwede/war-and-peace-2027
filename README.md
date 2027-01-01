# Working files for War and Peace, 2027

The `main` branch is the live page. This branch is what it's built from.

## Building

1. Clone the text: `git clone --depth 1 https://github.com/standardebooks/leo-tolstoy_war-and-peace_louise-maude_aylmer-maude /home/claude/wp`
2. Put this branch's folders at `/home/claude/app`, `/home/claude/live` and `/home/claude/img` (the scripts use those paths; pictures are read from `/home/claude/img/out`).
3. `cd app && npm install && python3 prep.py` makes the calendar and January's text. `python3 site.py` builds the live page into `/home/claude/site`.
4. `python3 live/test.py` runs the whole club on a stand-in Sheet (43 checks), `test_audio.py` tests the player (39), `firstday.py` tests a page left open from December 31 to January 2 and the first morning email, `people.py` tests changing an address, removing an unused row and sending an invitation again while people have the page open, `nav.py` the ways back (53), and `newmsg.py` new-message marks and unfinished writing (29). They need ffmpeg and fdkaac. `realaudio.py 7` plays every seventh day's real recording in the app, if the recordings are in `/home/claude/ext/rec/m4a`. `webkit.py` does the same in WebKit, the engine Safari uses. It needs `gir1.2-webkit2-4.1`, GStreamer's plugins and a pretend speaker (`pulseaudio` with `module-null-sink`).
5. `python3 app/quotes.py` checks that every quotation is in the novel word for word. A dozen always show up: titles of articles, and quotations from other books.
6. `python3 live/month.py 60 90 "" "Bazdeev,Iogel"` opens every page for those days and looks for broken layout, missing pictures and spoilers. The last list is names that mustn't show on the first day. `python3 live/shots.py 90 "day-71=S1,page-club=S2"` takes full-length phone screenshots into `/tmp`.
7. `tools/push.sh "message"` publishes `/home/claude/site` to `main`. `tools/srcpush.sh "message"` saves this branch. Save often, because the workspace can be wiped between sessions. The scripts in `tools` belong in `/home/claude`.

`Code.gs` runs inside the Google Sheet. Changing it here does nothing until it's pasted there and redeployed as a new version of the same deployment.

## What's written

The whole year: 364 days, 52 lectures, 262 deep dives, 183 people, 621 pictures, and a page for December 31.

- `app/src/days.js` is January 1 to 10, `january.js` is January 11 to 31, and then there's one file for each month. Each holds its own people, threads, pictures, deep dives and lectures.
- `roles.js` is the one-line description of each main character, which changes as the days are read. It has to come after the months.
- `app.js` holds the page itself. `lastDay()` is December 31. `linkBook()` decides whose name is whose in the chapter text, including the Epilogue's children, who have their aunts' and uncles' names.
- `notes/` has the research for each month from July on, with sources. `notes/parts/` has the last months in pieces.

## Checks

- `node live/year.js`: gaps, broken links, repeated pictures and wrong dates, across the whole year. It takes a second.
- `python3 live/month.py 335 364`: opens every day of a month on a phone-sized screen.
- `python3 live/lastday.py`: December 31, for somebody who's finished and somebody who's behind.
- `python3 live/gate.py "337|page-sevenyears|Holy Alliance|Elba"`: on that day the page must show the first words, and mustn't show the second.
- `python3 live/names.py "352:Nikól"`: whose name is whose in a chapter.
- `python3 live/wrap.py 390`: no line may start with a comma that belongs to a name. `python3 live/sametext.py`: linking the names mustn't lose a character of the text.
- `node live/proof.js days|pages|lec|people 335 364`: everything for those days as plain text, for proofreading.

## House rules

- Nothing on a day's page may give away a later day. Deep-dive sections take a third value, the first day they may be shown.
- Every fact needs a source, listed on the page. If it can't be confirmed, it's cut, or labeled as unconfirmed.
- Quotations must match the Maude text in `text/` exactly. Names go in as `{id}` so they follow each reader's edition.
- Plain, short, warm. No homework.

## Finding pictures and sources

- `python3 dlt.py key="painting title"` fetches a painting from Standard Ebooks’ covers. `node live/picsused.js "painter|title"` says whether it’s been used.
- `tools/prep_pics.py` crops and shrinks pictures into `img/out`.
- `WALL` pictures show before the chapter is read. `AFTER` pictures wait until it has been.
- Portraits of real people also come from the Tolstoy Museum's set, at `tolstoydigital/TEI`, `images/illustrations/{id}.png`. It doesn't name the painters. Match them on Wikidata, or the label says the artist isn't confirmed.
- `tools/tol.py` reads Tolstoy's own letters, diaries and drafts from the same archive, and `tolgrep.py` searches the scholars' commentary. `comments/v16_019_141` is the history of how the book was written.

## Recordings

All 365 are on one site, `war-and-peace-2027-audio-2`, as 28 kbps AAC: `v1/001.m4a` and so on, 809 MB in all. GitHub Pages allows 1 GB. They were made from LibriVox's 64 kbps MP3s (1,803 MB) on December 31, 2026, after a listening test. `tools/recdl.py` fetches the MP3s, `recconv.py` converts them, and `reccheck.py` compares each one with its original.

The player tries that site first, and then the Internet Archive. The first recordings site, `war-and-peace-2027-audio`, was retired on December 31, 2026, and nothing uses it. The MP3s of volumes 3 and 4 are on the `mp3` branch of `war-and-peace-2027-audio-2`; the MP3s of volumes 1 and 2 are at the Internet Archive. `list.txt` in `war-and-peace-2027-audio-2` names every one.

## Changing people while the club is running

The script knows people by the key in their link, never by their email. So an address can be typed over at any time, and a person's link, progress and messages stay as they are. To send the invitation again, empty the Invited cell and choose Send invitations.

Delete a whole row, never just its cells, because the hidden columns have to stay lined up. Only delete someone who has never opened their link. Otherwise leave the row and empty the email: their messages stay and the morning emails stop.

If `Code.gs` is ever changed again, two things to add: `makeLinks` should skip ids that are still in Posts, Private or Reactions (today a new person can be given a deleted person's id), and `morning` could send an email on December 31.
