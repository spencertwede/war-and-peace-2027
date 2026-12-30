/**
 * War and Peace, 2027: the club's back room.
 *
 * Paste this whole file into Extensions > Apps Script of a new Google Sheet, save, reload the Sheet,
 * and use the "Book club" menu that appears. SETUP.md in the repository has every step.
 *
 * The Sheet is the only place anything is stored. The web page only ever sees what this file sends it.
 */
var SITE = 'https://spencertwede.github.io/war-and-peace-2027/';            // the page's address. You can change it later on the Settings tab.
var T = { people: 'People', posts: 'Posts', rx: 'Reactions', priv: 'Private', set: 'Settings' };
var HEAD = {
  People: ['Name', 'Email', 'Groups', 'Personal link', 'Invited', 'Last here', 'id', 'key', 'settings', 'progress', 'changed'],
  Posts: ['id', 'day', 'person', 'groups', 'text', 'sent', 'deleted', 'changed'],
  Reactions: ['post', 'person', 'emoji'],
  Private: ['person', 'what', 'value (scrambled)'],
  Settings: ['Setting', 'Value', 'What it does']
};
var C = { name: 0, email: 1, groups: 2, link: 3, invited: 4, seen: 5, id: 6, key: 7, set: 8, prog: 9, chg: 10 };
var MAX = 6000;                       // longest message, in characters

/* ---------- menu ---------- */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Book club')
    .addItem('1. Set up this Sheet', 'setup')
    .addItem('2. Make personal links', 'makeLinks')
    .addItem('3. Send me a test invitation', 'testInvite')
    .addItem('4. Send invitations', 'sendInvites')
    .addSeparator()
    .addItem('Send me a test reminder', 'testReminder')
    .addItem('Check everything', 'checkAll')
    .addToUi();
}
function say(m) { try { SpreadsheetApp.getUi().alert('Book club', m, SpreadsheetApp.getUi().ButtonSet.OK); } catch (e) { Logger.log(m); } return m; }
function book() { return SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET')); }
function tab(n) { return book().getSheetByName(n); }
function rows(n) { var s = tab(n), r = s.getLastRow(); return r < 2 ? [] : s.getRange(2, 1, r - 1, HEAD[n].length).getValues(); }

function setup() {
  var b = book(), n;
  PropertiesService.getScriptProperties().setProperty('SHEET', b.getId());
  for (n in HEAD) {
    var s = b.getSheetByName(n) || b.insertSheet(n);
    if (s.getLastRow() < 1) {
      s.getRange(1, 1, 1, HEAD[n].length).setValues([HEAD[n]]).setFontWeight('bold').setBackground('#14503f').setFontColor('#ffffff');
      s.setFrozenRows(1);
    }
    if (n !== 'Settings') s.getRange(1, 1, s.getMaxRows(), HEAD[n].length).setNumberFormat('@');
  }
  if (tab('Settings').getLastRow() < 2) tab('Settings').getRange(2, 1, 6, 3).setValues([
    ['Page address', SITE, 'Where the club page lives. Links and emails use it.'],
    ['Your first name', '', 'Shown on the page as the person who keeps the Sheet.'],
    ['Reminder hour', 6, 'Hour of the morning email, 0 to 23. Only people who have not read yet get one.'],
    ['Reminders', 'on', 'Type off to stop all reminder emails.'],
    ['Time zone', Session.getScriptTimeZone(), 'Decides when a new day starts for the morning email.'],
    ['Script address', '', 'Fills itself in after you deploy.']]);
  b.setSpreadsheetTimeZone(tz());
  tab('People').hideColumns(7, 5);
  ['Reactions', 'Private'].forEach(function (x) { tab(x).hideSheet(); });
  var first = b.getSheetByName('Sheet1'); if (first && first.getLastRow() === 0) b.deleteSheet(first);
  b.setActiveSheet(tab('People'));
  timer();
  return say('The Sheet is ready.\n\nOn the People tab, type a name, an email and the groups for each person, separated by commas (for example: Family, Friends). Include yourself.\n\nIf you haven’t yet, deploy the script as a web app and open its address once.');
}
function timer() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'morning') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('morning').timeBased().everyDays(1).atHour(setting('Reminder hour') === '' ? 6 : Number(setting('Reminder hour'))).inTimezone(tz()).create();
}
function tz() { return String(setting('Time zone') || book().getSpreadsheetTimeZone()); }
function setting(k) { var v = rows('Settings').filter(function (r) { return r[0] === k; })[0]; return v ? v[1] : ''; }
function putSetting(k, v) { var r = rows('Settings'), i; for (i = 0; i < r.length; i++) if (r[i][0] === k) { tab('Settings').getRange(i + 2, 2).setValue(v); return; } tab('Settings').appendRow([k, v, '']); }
function site() { return String(setting('Page address') || SITE).trim().replace(/[?#].*$/, '').replace(/\/?$/, '/'); }
function gid(n) { return String(n).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function groupsOf(r) { return String(r[C.groups]).split(',').map(function (x) { return x.trim(); }).filter(Boolean); }
function first(n) { return String(n).trim().split(/\s+/)[0]; }
function randomKey() { return (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '').slice(0, 32); }

/* ---------- people ---------- */
function makeLinks() {
  var id = (String(setting('Script address')).match(/\/s\/([\w-]+)\/exec/) || [])[1];
  if (!id) return say('Deploy the script as a web app first, then open the address it gives you once. After that, run this again.');
  if (/SITE_ADDRESS/.test(site())) return say('Put the page address on the Settings tab first.');
  var p = rows('People'), n = 0, s = tab('People'), used = p.map(function (r) { return String(r[C.id]); });
  p.forEach(function (r, i) {
    if (!String(r[C.name]).trim()) return;
    if (!r[C.id]) { var k = 1; while (used.indexOf('p' + k) >= 0) k++; r[C.id] = 'p' + k; used.push(r[C.id]); }
    if (!r[C.key]) { r[C.key] = randomKey(); n++; }
    r[C.link] = site() + '#join-' + id + '.' + r[C.key];
    s.getRange(i + 2, 1, 1, r.length).setValues([r]);
  });
  return say(n ? n + (n === 1 ? ' new link' : ' new links') + ' made. Each one is that person’s key, so only send it to them.' : 'Everyone already had a link. They’re up to date.');
}

/* ---------- the web app ---------- */
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doGet() {
  var u = ScriptApp.getService().getUrl(), ok = /\/exec$/.test(u || '');
  if (ok) putSetting('Script address', u);
  return HtmlService.createHtmlOutput('<div style="font:18px/1.5 sans-serif;max-width:32rem;margin:15vh auto;padding:0 1.5rem"><h1 style="font-size:1.6rem">' +
    (ok ? 'Connected' : 'Almost') + '</h1><p>' + (ok ? 'You can close this tab. Back in the Sheet, choose Book club, then Make personal links.' : 'This is the test address. Open the one that ends in /exec.') + '</p></div>').setTitle('Book club');
}
function doPost(e) {
  var q; try { q = JSON.parse(e.postData.contents); } catch (x) { return out({ err: 'bad' }); }
  var lock = LockService.getScriptLock(), writing = q.ops && q.ops.length;
  if (writing && !lock.tryLock(25000)) return out({ err: 'busy' });
  try { return out(answer(q)); }
  catch (x) { console.error(x && x.stack || x); return out({ err: 'oops' }); }
  finally { if (writing) { SpreadsheetApp.flush(); lock.releaseLock(); } }
}
function answer(q) {
  var P = rows('People'), at = -1, i, now = Date.now();
  if (typeof q.k === 'string' && q.k.length >= 20) for (i = 0; i < P.length; i++) if (P[i][C.key] === q.k) at = i;
  if (at < 0) return { err: 'link' };
  var me = P[at], id = me[C.id], mine = groupsOf(me).map(gid), prog = parse(me[C.prog], { read: [], recap: [], done: {} }), set = parse(me[C.set], null), ch = parse(me[C.chg], {});
  var posts = null, getPosts = function () { return posts || (posts = rows('Posts')); };
  (Array.isArray(q.ops) ? q.ops.slice(0, 60) : []).forEach(function (o) {
    if (o.a === 'prog' && o.v) { prog = { read: days(o.v.read), recap: days(o.v.recap), done: doneOf(o.v.done) }; ch.p = now; }
    else if (o.a === 'set' && o.v) { set = o.v; ch.s = now; }
    else if (o.a === 'post') savePost(o, id, mine, getPosts(), now);
    else if (o.a === 'del') dropPost(o, id, getPosts(), now);
    else if (o.a === 'rx') react(o, id, mine, getPosts(), now);
    else if (o.a === 'priv') keepPrivate(o, id);
  });
  var line = [JSON.stringify(set || {}), JSON.stringify(prog), JSON.stringify(ch)];
  if (ch.p === now || ch.s === now) tab('People').getRange(at + 2, C.set + 1, 1, 3).setValues([line]);
  var stamp = Utilities.formatDate(new Date(now), tz(), 'MMM d, h:mm a');
  if (q.full && me[C.seen] !== stamp) tab('People').getRange(at + 2, C.seen + 1).setValue(stamp);

  var since = Number(q.since) || 0, want = (q.want || []).map(Number), a = { now: now, me: id };
  if (q.full || ch.p > since) a.prog = prog;
  if (set && (q.full || ch.s > since)) a.set = set;
  if (q.full) {
    a.owner = String(setting('Your first name') || ''); a.who = {}; a.groups = {};
    P.forEach(function (r) {
      if (!r[C.id] || !r[C.key]) return;
      var both = groupsOf(r).filter(function (g) { return mine.indexOf(gid(g)) >= 0; }); if (!both.length && r[C.id] !== id) return;
      var s = parse(r[C.set], {}); a.who[r[C.id]] = { n: label(r, P), ed: s.ed || 'app', th: s.thread || '' };
      both.forEach(function (g) { var k = gid(g); (a.groups[k] = a.groups[k] || { n: g, m: [] }).m.push(r[C.id]); });
    });
    a.priv = {}; rows('Private').forEach(function (r) { if (r[0] === id && r[2]) a.priv[r[1]] = r[2]; });
  }
  var R = {}; rows('Reactions').forEach(function (r) { if (r[2]) { var z = R[r[0]] = R[r[0]] || {}; (z[r[2]] = z[r[2]] || []).push(r[1]); } });
  a.posts = getPosts().filter(function (r) {
    var g = String(r[3]).split(','), see = r[2] === id || g.some(function (x) { return mine.indexOf(x) >= 0; });
    return see && (Number(r[7]) > since || want.indexOf(Number(r[1])) >= 0);
  }).map(function (r) {
    var own = r[2] === id, d = Number(r[1]), open = own || !!prog.done[d];   // unread days stay closed: the text doesn't leave the Sheet
    return [r[0], d, r[2], String(r[3]).split(',').filter(function (x) { return own || mine.indexOf(x) >= 0; }), r[6] ? '' : open ? r[4] : null, Number(r[5]), r[6] ? 1 : 0, open ? R[r[0]] || {} : {}];
  });
  return a;
}
function parse(s, d) { try { return s ? JSON.parse(s) : d; } catch (e) { return d; } }
function days(a) { return (Array.isArray(a) ? a : []).map(Number).filter(function (d) { return d >= 1 && d <= 365; }); }
function doneOf(o) { var r = {}; for (var k in o || {}) if (k >= 1 && k <= 365 && (o[k] === 'post' || o[k] === 'skip')) r[k] = o[k]; return r; }
/* two people with the same first name get an initial */
function label(r, P) { var f = first(r[C.name]), twin = P.some(function (x) { return x !== r && first(x[C.name]) === f; }), l = String(r[C.name]).trim().split(/\s+/)[1]; return twin && l ? f + ' ' + l[0] + '.' : f; }
function text(v) { return String(v == null ? '' : v).slice(0, MAX); }
function savePost(o, id, mine, posts, now) {
  var g = (o.g || []).filter(function (x) { return mine.indexOf(x) >= 0; }), d = Number(o.d), t = text(o.x), i;
  if (!g.length || !t.trim() || !(d >= 1 && d <= 365) || String(o.id).indexOf(id + '-') !== 0) return;
  for (i = 0; i < posts.length; i++) if (posts[i][0] === o.id) {
    if (posts[i][2] !== id) return;
    posts[i] = [o.id, d, id, g.join(','), t, posts[i][5], '', now]; tab('Posts').getRange(i + 2, 1, 1, 8).setValues([posts[i].map(str)]); return;
  }
  var row = [o.id, d, id, g.join(','), t, Math.min(now, Number(o.ts) || now), '', now];
  tab('Posts').getRange(posts.length + 2, 1, 1, 8).setNumberFormat('@').setValues([row.map(str)]); posts.push(row);
}
function dropPost(o, id, posts, now) {
  for (var i = 0; i < posts.length; i++) if (posts[i][0] === o.id && posts[i][2] === id) { posts[i][4] = ''; posts[i][6] = 'yes'; posts[i][7] = now; tab('Posts').getRange(i + 2, 5, 1, 4).setValues([['', str(posts[i][5]), 'yes', str(now)]]); }
}
function react(o, id, mine, posts, now) {
  var i, p = -1; for (i = 0; i < posts.length; i++) if (posts[i][0] === o.id) p = i;
  if (p < 0 || !String(posts[p][3]).split(',').some(function (x) { return mine.indexOf(x) >= 0; })) return;
  var e = ['❤️', '😂', '🤔', '😮'].indexOf(o.e) >= 0 ? o.e : '', r = rows('Reactions'), at = -1;
  for (i = 0; i < r.length; i++) if (r[i][0] === o.id && r[i][1] === id) at = i;
  if (at >= 0) tab('Reactions').getRange(at + 2, 3).setValue(e); else if (e) tab('Reactions').appendRow([o.id, id, e]);
  posts[p][7] = now; tab('Posts').getRange(p + 2, 8).setValue(str(now));
}
function keepPrivate(o, id) {
  var k = String(o.k).slice(0, 80), v = String(o.v || ''), r = rows('Private'), i; if (v.length > 45000) return;
  for (i = 0; i < r.length; i++) if (r[i][0] === id && r[i][1] === k) { tab('Private').getRange(i + 2, 3).setValue(v); return; }
  if (v) tab('Private').appendRow([id, k, v]);
}
function str(v) { v = String(v == null ? '' : v); return /^[=+\-@']/.test(v) ? "'" + v : v; }   // never let a message turn into a formula

/* ---------- emails ---------- */
function mailDays() { return JSON.parse(UrlFetchApp.fetch(site() + 'mail.json').getContentText()); }
function dayNumber() { var s = Utilities.formatDate(new Date(), tz(), 'yyyy-MM-dd').split('-').map(Number); return Math.round((Date.UTC(s[0], s[1] - 1, s[2]) - Date.UTC(2027, 0, 1)) / 864e5) + 1; }
function h(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
var FONT = "font-family:Commissioner,'Gill Sans','Trebuchet MS',Verdana,sans-serif;";
function shell(pre, pic, alt, credit, num, title, sub, body, wall) {
  wall = wall || '#14503f';
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><style>@media(max-width:520px){.pad{padding-left:22px!important;padding-right:22px!important}.big{font-size:32px!important;line-height:36px!important}.num{font-size:96px!important;line-height:88px!important}}</style></head>' +
    '<body style="margin:0;padding:0;background:#e9eae6"><div style="display:none;max-height:0;overflow:hidden;opacity:0">' + h(pre) + '</div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#e9eae6"><tr><td align="center" style="padding:20px 10px 36px">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px"><tr><td bgcolor="' + wall + '" class="pad" style="background:' + wall + ';padding:20px 38px 0;color:#ffffff;' + FONT + 'font-size:15px;line-height:22px;font-weight:600">War and Peace, 2027</td></tr>' +
    '<tr><td bgcolor="' + wall + '" class="pad" style="background:' + wall + ';padding:26px 38px 0"><img src="' + h(pic) + '" alt="' + h(alt) + '" width="' + (credit[2] || 320) + '" style="display:block;width:' + (credit[2] || 320) + 'px;max-width:100%;height:auto;border:0;box-shadow:0 16px 22px -10px rgba(0,0,0,.6)">' +
    '<p style="margin:16px 0 0;color:#ffffff;' + FONT + 'font-size:13px;line-height:18px"><b>' + h(credit[0]) + '</b><br>' + h(credit[1]) + '</p></td></tr>' +
    '<tr><td bgcolor="' + wall + '" class="pad" style="background:' + wall + ';padding:22px 38px 34px;color:#ffffff;' + FONT + '">' + (num ? '<div class="num" style="font-size:132px;line-height:118px;font-weight:700;letter-spacing:-4px">' + num + '</div>' : '') +
    '<div class="big" style="font-size:40px;line-height:44px;font-weight:600;letter-spacing:-.5px;padding-top:6px">' + h(title) + '</div>' + (sub ? '<div style="font-size:17px;line-height:26px;padding-top:8px">' + h(sub) + '</div>' : '') + '</td></tr>' +
    '<tr><td bgcolor="#ffffff" class="pad" style="background:#ffffff;padding:32px 38px 36px;color:#111111;' + FONT + 'font-size:17px;line-height:27px">' + body + '</td></tr></table></td></tr></table></body></html>';
}
function button(u, t) { return '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0"><tr><td bgcolor="#14503f" style="background:#14503f;border-radius:2px"><a href="' + h(u) + '" style="display:inline-block;padding:15px 26px;color:#ffffff;text-decoration:none;font-weight:600;font-size:17px;line-height:22px;' + FONT + '">' + h(t) + '</a></td></tr></table>'; }
function para(t) { return '<p style="margin:0 0 16px">' + t + '</p>'; }
function invitation(name, groups, link, from) {
  var g = groups.length > 1 ? groups.slice(0, -1).join(', ') + ' and ' + groups[groups.length - 1] : groups[0] || '';
  var item = function (n, t, s) { return '<tr><td valign="top" width="34" style="padding:0 0 14px;font-size:22px;line-height:27px;font-weight:700;color:#14503f">' + n + '</td><td valign="top" style="padding:0 0 14px"><b>' + t + '</b><br>' + s + '</td></tr>'; };
  return shell('One chapter a day, starting January 1.', site() + 'img/mail-invite.jpg', 'A Russian painting of a woman in a white gown leaning on a chair', ['François Gérard', 'Madame de Talleyrand, about 1804', 250], '', 'You’re invited to read War\u00a0and\u00a0Peace', 'One chapter a day, all year. We start Friday, January 1.',
    para('Hi ' + h(first(name)) + ',') +
    para('I’m reading <i>War and Peace</i> in 2027, and I’d love for you to read it with me. It has 364 short chapters, so one a day gets us to the end on December 30. Most take about six minutes.') +
    para('I made us a place to do it. Every day has that day’s chapter, one question, and a conversation that stays closed until you’ve read. No homework. You can skip a question any time, and catching up is easy.') +
    button(link, 'Come in') +
    '<table role="presentation" cellpadding="0" cellspacing="0" style="' + FONT + 'font-size:17px;line-height:27px;color:#111111">' +
    item('1', 'Any copy works', 'Use the one on your shelf, or read it in the app for free. Tell it which translation you have and it matches the names and chapter numbers.') +
    item('2', 'You’ll never be lost', 'Tap any name to see who it is and what you know about them so far. No spoilers.') +
    item('3', 'Write yourself a letter', 'Say what you expect from the book, and from the year. It’s sealed until December 31.') + '</table>' +
    para('You’re in ' + (g ? '<b>' + h(g) + '</b>' : 'the club') + '. That link is only for you, so please don’t forward it.') +
    para(h(from || 'See you there')));
}
function reminder(name, link, d, m, waiting) {
  return shell(m.b, site() + 'img/' + (m.p ? 'mail-' + d + '.jpg' : 'mail-invite.jpg'), m.p ? m.p[1] : 'A painting', m.p ? [m.p[0], m.p[1], m.p[2]] : ['François Gérard', 'Madame de Talleyrand, about 1804', 250], d, m.t || 'Day ' + d, m.w + '. About ' + m.m + (m.m === 1 ? ' minute' : ' minutes'),
    (m.b ? para(h(m.b)) : '') + (waiting ? para(waiting + (waiting === 1 ? ' message is' : ' messages are') + ' waiting for you after the chapter.') : '') + button(link, 'Open Day ' + d) +
    '<p style="margin:0;font-size:14px;line-height:21px;color:#555555">You get this once in the morning, and only on days you haven’t read yet. You can turn it off on your page under You, Reminders.</p>', ['', '#14503f', '#1f3f63', '#7c1f2c', '#6a4708', '#4b3a63'][m.v] || '#14503f');
}
function send(to, subject, html, plain) { MailApp.sendEmail({ to: to, subject: subject, htmlBody: html, body: plain, name: String(setting('Your first name') || 'War and Peace, 2027') }); }
function inviteOne(r, to) {
  send(to || r[C.email], 'Read War and Peace with me in 2027?', invitation(r[C.name], groupsOf(r), r[C.link], setting('Your first name')),
    'Hi ' + first(r[C.name]) + ',\n\nI’m reading War and Peace in 2027, one short chapter a day, starting Friday, January 1. I’d love for you to read it with me.\n\nThis is your personal link. Please don’t forward it:\n' + r[C.link] + '\n\n' + setting('Your first name'));
}
function ownRow() { var e = String(Session.getEffectiveUser().getEmail()).toLowerCase(), p = rows('People'); return p.filter(function (r) { return String(r[C.email]).trim().toLowerCase() === e && r[C.link]; })[0]; }
function testInvite() { var r = ownRow(); if (!r) return say('Add yourself to the People tab with the email you’re signed in with, and make links first.'); inviteOne(r); return say('Sent to ' + r[C.email] + '. The link in it is yours.'); }
function sendInvites() {
  var p = rows('People'), todo = p.map(function (r, i) { return [r, i]; }).filter(function (x) { return x[0][C.link] && !x[0][C.invited] && /@/.test(x[0][C.email]); }), ui = SpreadsheetApp.getUi();
  if (!todo.length) return say('Nobody is waiting for an invitation.');
  if (ui.alert('Book club', 'Send an invitation to ' + todo.map(function (x) { return x[0][C.name]; }).join(', ') + '?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  if (MailApp.getRemainingDailyQuota() < todo.length) return say('Google limits how many emails you can send in a day, and there aren’t enough left. Try again tomorrow.');
  todo.forEach(function (x) { inviteOne(x[0]); tab('People').getRange(x[1] + 2, C.invited + 1).setValue(Utilities.formatDate(new Date(), tz(), 'MMM d')); });
  return say('Sent ' + todo.length + '.');
}
function waitingFor(r, d) { var g = groupsOf(r).map(gid); return rows('Posts').filter(function (p) { return Number(p[1]) === d && !p[6] && p[2] !== r[C.id] && String(p[3]).split(',').some(function (x) { return g.indexOf(x) >= 0; }); }).length; }
function remind(r, d, M) { var m = M[d]; send(r[C.email], 'Day ' + d + (m.t ? ': ' + m.t : ''), reminder(r[C.name], r[C.link], d, m, waitingFor(r, d)), 'Day ' + d + (m.t ? ': ' + m.t : '') + '\n' + (m.b || '') + '\n\n' + r[C.link]); }
function morning() {
  var d = dayNumber(); if (d < 1 || d > 364 || String(setting('Reminders')).toLowerCase() === 'off') return;
  var M = mailDays();
  rows('People').forEach(function (r) {
    if (!r[C.link] || !r[C.seen] || !/@/.test(r[C.email])) return;         // only people who have opened their link
    var s = parse(r[C.set], {}), p = parse(r[C.prog], { read: [], recap: [] });
    if (s.remind === false || p.read.indexOf(d) >= 0 || (p.recap || []).indexOf(d) >= 0 || !M[d]) return;
    if (MailApp.getRemainingDailyQuota() > 0) try { remind(r, d, M); } catch (e) { console.error(r[C.name] + ': ' + e); }
  });
}
function testReminder() { var r = ownRow(); if (!r) return say('Add yourself to the People tab and make links first.'); var d = Math.min(364, Math.max(1, dayNumber())); remind(r, d, mailDays()); return say('Sent Day ' + d + ' to ' + r[C.email] + '.'); }
function checkAll() {
  var p = rows('People').filter(function (r) { return String(r[C.name]).trim(); }), m = [];
  m.push(p.length + ' people, ' + p.filter(function (r) { return r[C.link]; }).length + ' with links, ' + p.filter(function (r) { return r[C.seen]; }).length + ' have opened theirs.');
  p.forEach(function (r) { if (!groupsOf(r).length) m.push(r[C.name] + ' isn’t in a group.'); if (!/@/.test(r[C.email])) m.push(r[C.name] + ' has no email.'); });
  m.push(/\/exec$/.test(setting('Script address')) ? 'The script is deployed.' : 'The script isn’t deployed yet, or its address hasn’t been opened.');
  try { mailDays(); m.push('The page is online.'); } catch (e) { m.push('The page isn’t answering at ' + site()); }
  m.push(ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'morning'; }) ? 'Morning reminders are scheduled.' : 'Morning reminders aren’t scheduled. Run Set up again.');
  m.push(MailApp.getRemainingDailyQuota() + ' emails left today.');
  return say(m.join('\n'));
}
