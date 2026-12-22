/* K-Storyteller Library — renders everything from data.js. Edit data.js, not this file. */
(function () {
  'use strict';

  var LEVELS = ['Beginner 1', 'Beginner 2', 'Beginner 3', 'Intermediate 1', 'Intermediate 2', 'Real-Life Korean'];
  var NEW_DAYS = 7;         // books (same as videos)
  var VIDEO_NEW_DAYS = 7;   // video cards: NEW for 7 days after the day they were added to this site (date in data.js)
  var NEW_RAIL = 8;
  var LEVELS_KO = { 'Beginner 1': '초급 1', 'Beginner 2': '초급 2', 'Beginner 3': '초급 3', 'Intermediate 1': '중급 1', 'Intermediate 2': '중급 2', 'Real-Life Korean': '상황별 한국어' };
  var SECTIONS = {
    story: { title: 'Story Videos', ko: '이야기 영상', desc: 'Watch a story in Korean', char: 'peter-fixed' },
    shadowing: { title: 'Shadowing', ko: '섀도잉', desc: 'Watch and repeat out loud', char: 'alien' },
    books: { title: 'Listening & Reading', ko: '듣기와 읽기', desc: 'Read and listen to stories', char: 'ghost' },
    hangul: { title: 'Hangul', ko: '한글', desc: 'Learn the Korean alphabet', char: 'knight' }
  };
  var ORDER = ['story', 'shadowing', 'books', 'hangul'];

  var ICONS = {
    back: '<path d="M15 18l-6-6 6-6"/>',
    headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    chevron: '<path d="M9 18l6-6-6-6"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/>',
    left: '<path d="M15 18l-6-6 6-6"/>',
    right: '<path d="M9 18l6-6-6-6"/>',
    text: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    close: '<path d="M18 6L6 18M6 6l12 12"/>'
  };
  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }
  function charImg(section, cls) {
    return '<img class="' + cls + '" src="brand/char-' + SECTIONS[section].char + '.png" alt="">';
  }

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function slug(s) {
    return String(s).toLowerCase().replace(/[^0-9a-zㄱ-ㆎ가-힣]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function levelOf(s) {
    var key = String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    for (var i = 0; i < LEVELS.length; i++) {
      if (LEVELS[i].toLowerCase().replace(/[^a-z0-9]/g, '') === key) return LEVELS[i];
    }
    return null;
  }
  // Pull the 11-character video id out of any YouTube link (or a bare id).
  function youtubeId(url) {
    url = String(url || '').trim();
    if (/^[\w-]{11}$/.test(url)) return url;
    var m = url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/|\/v\/)([\w-]{11})/);
    return m ? m[1] : null;
  }
  // Pull the file id out of any Google Drive link (or a bare id).
  function driveId(url) {
    url = String(url || '').trim();
    var m = url.match(/\/file\/d\/([\w-]{10,})/) || url.match(/[?&]id=([\w-]{10,})/) || url.match(/\/d\/([\w-]{10,})/);
    if (m) return m[1];
    return /^[\w-]{20,}$/.test(url) ? url : null;
  }
  // "2:15", "1:02:03", "135", "2m15s" -> seconds
  function seconds(t) {
    if (t == null || t === '') return 0;
    if (typeof t === 'number') return Math.max(0, Math.floor(t));
    t = String(t).trim();
    if (/:/.test(t)) return t.split(':').reduce(function (acc, p) { return acc * 60 + (parseInt(p, 10) || 0); }, 0);
    var hms = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
    return hms ? (+hms[1] || 0) * 3600 + (+hms[2] || 0) * 60 + (+hms[3] || 0) : 0;
  }
  function startFromUrl(url) {
    var m = String(url || '').match(/[?&#](?:t|start)=([\dhms]+)/);
    return m ? seconds(m[1]) : 0;
  }
  function imgSrc(name) {
    var base = String(name || '').trim().replace(/^.*[\\/]/, '').replace(/\.[a-z0-9]+$/i, '');
    return 'img/' + encodeURIComponent(base) + '.webp';
  }
  function dayValue(date) {
    var d = new Date(String(date || '').trim() + 'T00:00:00');
    return isNaN(d) ? 0 : d.getTime();
  }
  // English title on top, Korean underneath (smaller).
  function twoLine(en, ko) {
    return '<span class="t-en">' + esc(en) + '</span>' + (ko ? '<span class="t-ko" lang="ko">' + esc(ko) + '</span>' : '');
  }
  // "Beginner Korean Shadowing | Where Is Jerry? | S0001" -> { num: "S0001", text: "Where Is Jerry?" }
  // "S022 제리는 강아지를 가지고 싶어해요" -> { num: "S022", text: "제리는 강아지를 가지고 싶어해요" }
  var CODE = /^(?:S|F)\d{3,4}(?:-[0-9A-Za-z]+)?$/;
  function shortTitle(raw) {
    var t = String(raw || '').replace(/\s+/g, ' ').trim();
    var num = '';
    var parts = t.split(/\s*\|\s*/).filter(Boolean);
    if (parts.length > 1) {
      parts = parts.filter(function (p) { return !/^(?:(?:Beginner|Intermediate|Advanced)\s+)?Korean\s+(?:Shadowing|Story|Stories)$/i.test(p) && !/^Learn Korean\b/i.test(p); });
      parts = parts.filter(function (p) {
        if (!num && (CODE.test(p) || /^EP\s?\d+$/i.test(p))) { num = p; return false; }
        return true;
      });
      t = parts.join(' | ');
    }
    var m;
    if (!num && (m = t.match(/^((?:S|F)\d{3,4}(?:-[0-9A-Za-z]+)?)\s+(.+)$/))) { num = m[1]; t = m[2]; }
    if (!num && (m = t.match(/^(.+?)\s+(EP\s?\d+)$/i))) { num = m[2]; t = m[1]; }
    return { num: num, text: t || String(raw || '') };
  }
  function titleHtml(raw) {
    var s = shortTitle(raw);
    return (s.num ? '<span class="tile-num">' + esc(s.num) + '</span>' : '') + '<p class="tile-title">' + esc(s.text) + '</p>';
  }
  function isNew(date, days) {
    var t = dayValue(date);
    if (!t) return false;
    var age = (Date.now() - t) / 86400000;
    return age >= -1 && (days ? age < days : age <= NEW_DAYS);
  }
  function videoIsNew(v) { return isNew(v.date, VIDEO_NEW_DAYS); }
  function tabHasNew(t) { return t.videos.some(videoIsNew); }
  function sectionHasNew(section) {
    if (section === 'books') return Object.keys(books).some(function (n) { return bookIsNew(books[n]); });
    return (tabsBySection[section] || []).some(tabHasNew);
  }

  /* ---------- sentences + grammar patterns: videos.json (made daily from the teacher's video list) ---------- */
  var INFO = {};            // id -> { s: [sentences], e: [English lines], p: pattern key }
  var PATTERNS = {};
  var PATTERN_ORDER = [];
  var PATTERN_TABS = [];
  function loadVideoList() {
    if (!window.fetch) return;
    fetch('videos.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d) return;
      PATTERNS = d.patterns || {};
      PATTERN_ORDER = d.pattern_order || [];
      PATTERN_TABS = d.pattern_tabs || [];
      (d.videos || []).forEach(function (v) { INFO[v.id] = { s: v.sentences || [], e: v.en || [], p: v.pattern || '', ps: v.patterns || [] }; });
      var q = document.getElementById('q');
      var keep = q && document.activeElement === q;
      render(true);
      if (keep) { q = document.getElementById('q'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
    }).catch(function () {});
  }
  function squash(s) { return String(s || '').toLowerCase().replace(/[^0-9a-z가-힣]/g, ''); }
  function linkOf(id) { return 'https://youtu.be/' + id; }

  /* ---------- read data.js ---------- */
  var problems = [];
  var tabsBySection = { story: [], shadowing: [], hangul: [] };   // [{ name, label, slug, videos: [] }]
  var allVideos = [];
  var byId = {};
  (window.VIDEOS || []).forEach(function (pl, i) {
    if (!pl) return;
    var where = 'VIDEOS block #' + (i + 1) + ' "' + (pl.playlist || '') + '"';
    var section = String(pl.section || '').toLowerCase().trim();
    if (section === 'repeat') section = 'shadowing';   // old name
    if (!tabsBySection[section]) return problems.push(where + ': section must be "story", "shadowing" or "hangul".');
    var name = String(pl.playlist || '').trim();
    if (!name) return problems.push(where + ': playlist name is missing.');
    var label = name.split(' | ').pop().trim();
    var tab = null;
    tabsBySection[section].forEach(function (t) { if (t.label === label) tab = t; });
    if (!tab) { tab = { name: name, label: label, ko: String(pl.ko || '').trim(), slug: slug(label) || 'list-' + i, videos: [] }; tabsBySection[section].push(tab); }
    (pl.videos || []).forEach(function (v, j) {
      if (!v) return;
      var id = youtubeId(v.youtube);
      if (!id) return problems.push(where + ' video #' + (j + 1) + ' "' + (v.title || '') + '": YouTube link not recognised.');
      var item = { section: section, tab: tab, title: v.title || 'Untitled video', id: id, date: v.date || '', full: v.full ? youtubeId(v.full) : '' };
      if (!byId[id]) byId[id] = item;
      tab.videos.push(item);
      allVideos.push(item);
    });
  });

  var books = {}; // name -> { name, level, episodes: [] }
  var bookOrder = [];
  (window.EPISODES || []).forEach(function (e, i) {
    if (!e) return;
    var where = 'EPISODES #' + (i + 1) + ' "' + (e.book || '') + ' ' + (e.episode || '') + '"';
    var name = String(e.book || '').trim();
    var level = levelOf(e.level);
    if (!name) return problems.push(where + ': book name is missing.');
    if (!level) return problems.push(where + ': unknown level "' + (e.level || '') + '".');
    var ep = {
      num: parseInt(e.episode, 10) || 0,
      title: String(e.title || '').trim(),
      label: String(e.label || '').trim(),     // e.g. "Part 1" (shown instead of "Episode 1")
      en: String(e.en || '').trim(),
      text: String(e.text || ''),
      images: (e.images || []).filter(Boolean).slice(0, 8),
      target: e.target || null,
      date: e.date,
      audio: null,
      audioSoon: !!e.audioSoon,
      repeats: Array.isArray(e.repeatVideos) ? e.repeatVideos.map(function (u) { return youtubeId(u); }) : []   // same order as data.js; blanks stay blank
    };
    if (!ep.num) return problems.push(where + ': episode number is missing.');
    if (e.audio) {
      var y = youtubeId(e.audio);
      var d = /drive\.google|docs\.google/.test(e.audio) ? driveId(e.audio) : null;
      if (d) ep.audio = { kind: 'drive', id: d };
      else if (y) ep.audio = { kind: 'youtube', id: y, start: e.start != null && e.start !== '' ? seconds(e.start) : startFromUrl(e.audio) };
      else if (/^[a-z0-9_-]+\.mp3$/i.test(e.audio)) ep.audio = { kind: 'file', path: e.audio };
      else problems.push(where + ': audio link not recognised (use a Google Drive or YouTube link).');
    }
    if (!books[name]) { books[name] = { name: name, level: level, episodes: [] }; bookOrder.push(name); }
    var b = books[name];
    if (b.episodes.some(function (x) { return x.num === ep.num; })) return problems.push(where + ': this episode number is used twice.');
    b.episodes.push(ep);
  });
  bookOrder.forEach(function (n) { books[n].episodes.sort(function (a, b) { return a.num - b.num; }); });
  function bookIsNew(b) { return b.episodes.some(function (e) { return isNew(e.date); }); }
  function bookDate(b) { return Math.max.apply(null, b.episodes.map(function (e) { return dayValue(e.date); })); }

  // Tabs for a section — only the ones that have something in them.
  function tabsFor(section) {
    if (section === 'books') {
      return LEVELS.filter(function (lv) {
        return bookOrder.some(function (n) { return books[n].level === lv; });
      }).map(function (lv) { return { label: lv, ko: LEVELS_KO[lv], slug: slug(lv) }; });
    }
    var tabs = (tabsBySection[section] || []).filter(function (t) { return t.videos.length; });
    if (section === 'shadowing' && grammarReady()) tabs = tabs.concat([GRAMMAR_TAB]);
    return tabs;
  }
  function hasItems(section) { return tabsFor(section).length > 0; }

  /* ---------- Grammar Index (문형 찾기): patterns from videos.json, ㄱㄴㄷ order ---------- */
  var GRAMMAR_TAB = { label: 'Grammar Index', ko: '문형 찾기', slug: 'grammar-index', grammar: true, videos: [] };
  var HANGUL_ROW = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  function grammarReady() { return Object.keys(PATTERNS).length > 0; }
  function patternVideos(key) {
    return Object.keys(byId).filter(function (id) { return ((INFO[id] || {}).ps || []).indexOf(key) >= 0; })
      .map(function (id) { return byId[id]; });
  }
  function patternLetters(key) { var p = PATTERNS[key]; return (p && p.letters && p.letters.length) ? p.letters : ['ㅇ']; }
  function patternsFor(letter) {        // main ones (first letter) sorted by Korean, then cross-references
    var keys = Object.keys(PATTERNS).filter(function (k) { return patternVideos(k).length; });
    var main = keys.filter(function (k) { return patternLetters(k)[0] === letter; }).sort(function (a, b) {
      return squash(PATTERNS[a].ko).localeCompare(squash(PATTERNS[b].ko), 'ko');
    });
    var cross = keys.filter(function (k) { return patternLetters(k).slice(1).indexOf(letter) >= 0; });
    return { main: main, cross: cross };
  }
  function grammarHref(letter, key) {
    return '#/shadowing/grammar-index/' + encodeURIComponent(letter) + (key ? '/' + encodeURIComponent(key) : '');
  }
  function patternItem(k, letter) {
    var n = patternVideos(k).length;
    return '<a class="pattern-item lift" href="' + grammarHref(letter, k) + '">' +
      '<span class="pattern-ko" lang="ko">' + esc(PATTERNS[k].ko) + '</span>' +
      '<span class="pattern-en">' + esc(PATTERNS[k].en) + '</span>' +
      '<span class="pattern-count">' + n + (n === 1 ? ' video' : ' videos') + '</span></a>';
  }
  function viewGrammar(letter, key) {
    var avail = HANGUL_ROW.filter(function (L) { var x = patternsFor(L); return x.main.length || x.cross.length; });
    if (key && PATTERNS[key] && !letter) letter = patternLetters(key)[0];
    if (avail.indexOf(letter) < 0) letter = avail[0];
    var bar = '<div class="letter-bar" role="tablist" aria-label="Choose a letter">' + HANGUL_ROW.map(function (L) {
      var on = avail.indexOf(L) >= 0;
      return on ? '<a class="letter-btn" role="tab" data-replace href="' + grammarHref(L) + '" aria-selected="' + (L === letter) + '" lang="ko">' + L + '</a>'
        : '<span class="letter-btn" aria-disabled="true" lang="ko">' + L + '</span>';
    }).join('') + '</div>';
    if (key && PATTERNS[key]) {
      var vids = patternVideos(key);
      return bar + '<a class="back pattern-back" href="' + grammarHref(letter) + '">' + icon('back') + '<span lang="ko">' + letter + '</span></a>' +
        '<h2 class="pattern-head"><span class="pattern-ko" lang="ko">' + esc(PATTERNS[key].ko) + '</span>' +
        '<span class="pattern-en">' + esc(PATTERNS[key].en) + '</span></h2>' +
        '<p class="tab-count">' + vids.length + (vids.length === 1 ? ' video' : ' videos') + '</p>' + grid(vids);
    }
    var x = patternsFor(letter);
    return bar + '<div class="pattern-list">' + x.main.map(function (k) { return patternItem(k, letter); }).join('') + '</div>' +
      (x.cross.length ? '<p class="pattern-cross">' + x.cross.map(function (k) {
        var L = patternLetters(k)[0];
        return '<a href="' + grammarHref(L, k) + '"><span lang="ko">' + esc(PATTERNS[k].ko) + '</span> → <span lang="ko">' + L + '</span></a>';
      }).join('') + '</p>' : '');
  }

  /* ---------- views ---------- */
  var app = document.getElementById('app');

  function backLink(href) {
    return '<a class="back" href="' + href + '">' + icon('back') + '<span>Back</span></a>';
  }
  // Old sound-only videos whose YouTube thumbnail is plain black (checked 2026-10-28): drawn as an "Audio only" card instead.
  var AUDIO_ONLY = [
    '8HNzPtbpY3k', '8r6AmILfVjQ', 'C1upUISb21Q', 'CmU6RSyK35A', 'F9JEuWN_z9s', 'KlmRMcPgBco', 'SEfQFY4nl90',
    'TTitkxebJ8k', 'UC4a4QyhRwk', 'WmLcvubxwP8', 'XqqpZi0Ee1c', 'Y9QlQyF8bWg', '_gM4JRbBXBA', 'dhf7yD2Z1so',
    'j4WAE5YFzm8', 'jVHxXAHvwM4', 'puLLAeS_4SI', 't4aILpXaFOU', 'w52HMaNf0b8', 'x4dKLKf7Is0', 'xKY9tm_v1yg',
    'xZN67cYyIQs', 'zoFsR02O5Yg'
  ];
  function thumb(id) {
    if (AUDIO_ONLY.indexOf(id) >= 0) {
      return '<div class="tile-media video audio-lesson">' + icon('headphones') + '<span>Audio only</span></div>';
    }
    return '<div class="tile-media video"><img loading="lazy" src="https://i.ytimg.com/vi/' + id + '/mqdefault.jpg" alt=""></div>';
  }
  // Card = link to YouTube + two small buttons: copy this link / pick it (to copy several at once).
  var KIND = { story: 'Story', shadowing: 'Shadowing', hangul: 'Hangul' };
  function videoTile(v, label) {
    var picked = !!selected[v.id];
    var name = esc(shortTitle(v.title).text);
    return '<div class="tile lift video-tile' + (picked ? ' picked' : '') + '" data-id="' + v.id + '">' +
      '<a class="tile-link" href="https://www.youtube.com/watch?v=' + v.id + '" target="_blank" rel="noopener" title="' + esc(v.title) + '">' + thumb(v.id) +
      (videoIsNew(v) ? '<span class="badge-new">New</span>' : '') +
      (label && v.section === 'shadowing' ? '<span class="kind-band kind-shadowing">Shadowing</span>' : '') +
      '<div class="tile-body">' + (label && v.section !== 'shadowing' ? '<span class="rail-kind">' + (KIND[v.section] || '') + '</span>' : '') + titleHtml(v.title) + '</div></a>' +
      (v.full ? '<a class="tile-full" href="https://www.youtube.com/watch?v=' + v.full + '" target="_blank" rel="noopener" aria-label="Full version: ' + name + '">' + icon('external') + '<span>Full version</span></a>' : '') +
      '<div class="tile-actions">' +
      '<button type="button" class="tile-btn" data-copy="' + v.id + '" aria-label="Copy title and link: ' + name + '">' + icon('link') + '<span>Copy</span></button>' +
      '<button type="button" class="tile-btn pick" data-pick="' + v.id + '" aria-pressed="' + picked + '" aria-label="Pick: ' + name + '">' + icon(picked ? 'check' : 'plus') + '<span>' + (picked ? 'Picked' : 'Pick') + '</span></button>' +
      '</div></div>';
  }
  function grid(list, label) { return '<div class="grid">' + list.map(function (v) { return videoTile(v, label); }).join('') + '</div>'; }

  /* ---------- copy links ---------- */
  var selected = {};          // id -> true, kept while moving between tabs
  function copyText(text, done) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    else fallback();
  }
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }
  function pickedIds() { return Object.keys(byId).filter(function (id) { return selected[id]; }); }
  function pickBar() {
    var bar = document.getElementById('pickbar');
    var n = pickedIds().length;
    bar.hidden = !n;
    document.body.classList.toggle('has-pickbar', !!n);
    if (n) bar.querySelector('.pick-count').textContent = n + (n === 1 ? ' video picked' : ' videos picked');
  }
  function copyPicked() {
    var ids = pickedIds();
    var text = ids.map(function (id) { return shortTitle(byId[id].title).text + '\n' + linkOf(id); }).join('\n\n');
    copyText(text, function (ok) { toast(ok ? 'Copied ' + ids.length + (ids.length === 1 ? ' title + link' : ' titles + links') : 'Could not copy. Please try again.'); });
  }

  /* ---------- search (part of a sentence or a title) ---------- */
  var query = '';
  function searchBox() {                // phones get the short hint so it isn't cut off
    var hint = window.matchMedia('(max-width: 480px)').matches ? 'Korean or English, e.g. 학교 / school' : 'Search in Korean or English (e.g. 학교 / school)';
    return '<form class="search" role="search" onsubmit="return false">' +
      '<label class="search-field">' + icon('search') +
      '<input type="search" id="q" placeholder="' + hint + '" value="' + esc(query) + '" autocomplete="off" aria-label="Search videos and stories by sentence, word or title">' +
      '</label></form><div id="search-results" aria-live="polite"></div>';
  }
  function patternHits(q) {             // grammar patterns whose Korean name or English meaning has the words
    var nq = squash(q);
    if (!nq) return [];
    return Object.keys(PATTERNS).filter(function (k) {
      return patternVideos(k).length && (squash(PATTERNS[k].en).indexOf(nq) >= 0 || squash(PATTERNS[k].ko).indexOf(nq) >= 0);
    });
  }
  function searchHits(q) {
    var nq = squash(q);
    if (!nq) return [];
    var pk = patternHits(q);
    return Object.keys(byId).map(function (id) { return byId[id]; }).filter(function (v) {
      var info = INFO[v.id] || {};
      return [v.title].concat(info.s || [], info.e || []).some(function (s) { return squash(s).indexOf(nq) >= 0; }) ||
        (info.ps || []).some(function (k) { return pk.indexOf(k) >= 0; });
    });
  }
  /* books: title, English title, story sentences, words and key expressions (reading.js loads the first time someone searches) */
  function loadReading() {
    if (window.READING || readingAsked) return;
    readingAsked = true;
    var rs = document.createElement('script');
    rs.src = 'reading.js';
    rs.onload = function () { if (/^#\/books\/[^/]+\/[^/]+\/\d+/.test(location.hash)) render(true); else showSearch(); };
    document.head.appendChild(rs);
  }
  function bookHits(q) {
    var nq = squash(q);
    if (!nq) return [];
    var has = function (t) { return squash(t).indexOf(nq) >= 0; };
    var out = [];
    bookOrder.forEach(function (n) {
      var b = books[n];
      b.episodes.forEach(function (ep) {
    var x = (window.NARA_READING || {})[b.name + ' ' + ep.num] || (window.READING || {})[b.name + ' ' + ep.num];
        var hit = [b.name, ep.title, ep.en].some(has), snip = '';
        if (x) {
          (x.s || []).some(function (r) {
            if (has(r[0]) || has(r[1]) || (r[2] && has(r[2]))) { snip = r[0] + ' — ' + r[1]; return true; }
            return false;
          });
          if (!snip) (x.w || []).some(function (w) { if (has(w[0]) || has(w[1])) { snip = w[0] + ' — ' + w[1]; return true; } return false; });
          if (!snip) (x.p || []).some(function (k) { if (has(k.e) || has(k.s)) { snip = k.s; return true; } return false; });
        }
        if (!snip) ep.text.split(/[\r\n]+/).some(function (ln) {
          if (/^\s*\[(?:그림|image|picture)\]\s*$/i.test(ln)) return false;
          if (has(ln)) { snip = ln.replace(/^##\s+/, '').trim(); return true; }
          return false;
        });
        if (hit || snip) out.push({ b: b, ep: ep, snip: snip });
      });
    });
    return out;
  }
  function bookResults(list) {
    return '<div class="grid">' + list.map(function (h) {
      var cover = h.ep.images[0], multi = h.b.episodes.length > 1;
      return '<a class="tile lift" href="' + bookHref(h.b) + '/' + h.ep.num + '">' +
        '<div class="tile-media book">' + (cover ? '<img loading="lazy" src="' + imgSrc(cover) + '" alt="">' : '') + '</div>' +
        '<span class="kind-band kind-reading">' + esc(SECTIONS.books.title) + '</span>' +
        '<div class="tile-body"><p class="tile-title book-font" lang="ko">' + esc(h.b.name) + (multi ? ' · ' + (h.ep.label || 'Ep ' + h.ep.num) : '') + '</p>' +
        (h.ep.en ? '<p class="tile-en">' + esc(h.ep.en) + '</p>' : '') +
        (h.snip ? '<p class="tile-snippet">' + esc(h.snip.length > 110 ? h.snip.slice(0, 108) + '…' : h.snip) + '</p>' : '') +
        '</div></a>';
    }).join('') + '</div>';
  }
  function resultGroup(title, n, cards) {   // one titled block of search results; nothing when empty
    return n ? '<section class="result-group"><h2 class="result-title">' + esc(title) + ' <span class="result-count">(' + n + ')</span></h2>' + cards + '</section>' : '';
  }
  function showSearch() {
    var box = document.getElementById('search-results');
    var body = document.getElementById('page-body');
    if (!box || !body) return;
    var q = query.trim();
    body.hidden = !!q;
    if (!q) { box.innerHTML = ''; return; }
    loadReading();
    var hits = searchHits(q);
    var pk = patternHits(q);
    var bk = bookHits(q);
    box.innerHTML = (pk.length ? '<div class="search-patterns"><p class="tab-count">Grammar patterns</p><div class="pattern-list">' +
        pk.map(function (k) { return patternItem(k, patternLetters(k)[0]); }).join('') + '</div></div>' : '') +
      resultGroup(SECTIONS.books.title, bk.length, bk.length ? bookResults(bk) : '') +
      ['shadowing', 'story', 'hangul'].map(function (sec) {
        var list = hits.filter(function (v) { return v.section === sec; });
        return resultGroup(SECTIONS[sec].title, list.length, grid(list, true));
      }).join('') +
      (!hits.length && !bk.length ? '<p class="tab-count">No results for “' + esc(q) + '”</p>' : '');
  }

  // "Just added": only items that carry a date in data.js (the day they were added to this site).
  function newRail() {
    var items = allVideos.map(function (v, i) {
      return { t: dayValue(v.date), i: i, html: function () {
        return '<a class="rail-item lift" href="https://www.youtube.com/watch?v=' + v.id + '" target="_blank" rel="noopener" title="' + esc(v.title) + '">' + thumb(v.id) +
          '<div class="tile-body"><span class="rail-kind">' + SECTIONS[v.section].title + '</span>' + titleHtml(v.title) + '</div></a>';
      } };
    });
    bookOrder.forEach(function (n, k) {
      var b = books[n];
      items.push({ t: bookDate(b), i: allVideos.length + k, html: function () {
        var cover = b.episodes[0].images[0];
        return '<a class="rail-item lift" href="' + bookLink(b) + '">' +
          '<div class="tile-media video">' + (cover ? '<img loading="lazy" src="' + imgSrc(cover) + '" alt="">' : '') + '</div>' +
          '<div class="tile-body"><span class="rail-kind">' + esc(SECTIONS.books.title) + '</span>' +
          '<p class="tile-title book-font" lang="ko">' + esc(b.name) + '</p></div></a>';
      } });
    });
    items = items.filter(function (x) { return x.t; })
      .sort(function (a, b) { return b.t - a.t || a.i - b.i; })
      .slice(0, NEW_RAIL);
    if (!items.length) return '';
    return '<section class="rail-wrap" aria-labelledby="new-title">' +
      '<h2 class="rail-title" id="new-title"><span class="badge-new">New</span> Just added</h2>' +
      '<div class="rail-frame">' +
      '<button type="button" class="rail-btn prev" data-rail="-1" aria-label="Scroll left">' + icon('left') + '</button>' +
      '<div class="rail" id="rail">' + items.map(function (x) { return x.html(); }).join('') + '</div>' +
      '<button type="button" class="rail-btn next" data-rail="1" aria-label="Scroll right">' + icon('right') + '</button>' +
      '</div></section>';
  }

  // Arrow buttons: one screen per click; dimmed at the start / end. No auto-scroll.
  function railState() {
    var r = document.getElementById('rail');
    if (!r) return;
    var prev = document.querySelector('.rail-btn.prev'), next = document.querySelector('.rail-btn.next');
    prev.disabled = r.scrollLeft <= 2;
    next.disabled = r.scrollLeft + r.clientWidth >= r.scrollWidth - 2;
  }
  function railMove(dir) {
    var r = document.getElementById('rail');
    if (!r) return;
    var smooth = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    r.scrollBy({ left: dir * Math.max(160, r.clientWidth - 48), behavior: smooth ? 'smooth' : 'auto' });
  }

  function viewHome() {
    var cards = ORDER.filter(hasItems).map(function (key) {
      var s = SECTIONS[key];
      return '<a class="home-card lift" href="#/' + key + '">' +
        (sectionHasNew(key) ? '<span class="badge-new home-new">New</span>' : '') +
        '<span class="home-card-text"><span class="home-card-title">' + twoLine(s.title, s.ko) + '</span>' +
        '<span class="home-card-desc">' + s.desc + '</span></span>' +
        charImg(key, 'home-card-char') + '</a>';
    }).join('');
    return '<h1 class="greeting">Welcome back! Happy studying.</h1>' +
      '<p class="greeting-sub">What would you like to do today?</p>' + searchBox() +
      '<div id="page-body"><nav class="home-cards" aria-label="Sections">' + cards +
      (grammarReady() ? '<a class="home-card home-card-wide lift" href="' + '#/shadowing/grammar-index' + '">' +
        '<span class="home-card-text"><span class="home-card-title">' + twoLine('Grammar Index', '문형 찾기') + '</span>' +
        '<span class="home-card-desc">Find videos by grammar pattern (ㄱ ㄴ ㄷ …)</span></span>' +
        '<img class="home-card-char" src="brand/char-peter.png" alt=""></a>' : '') +
      '</nav>' + newRail() + '</div>' +
      '<p class="privacy-link"><a href="privacy.html">Privacy</a></p>';
  }

  function heading(section) {
    return '<h1 class="page-title">' + charImg(section, 'title-char') + '<span class="title-stack">' + twoLine(SECTIONS[section].title, SECTIONS[section].ko) + '</span></h1>';
  }

  function pickTab(section, tabSlug) {
    var tabs = tabsFor(section);
    for (var i = 0; i < tabs.length; i++) if (tabs[i].slug === tabSlug) return tabs[i];
    return tabs[0] || null;
  }

  function tabBar(section, current) {
    var tabs = tabsFor(section);
    if (!tabs.length) return '';
    return '<div class="tabs tabs-' + section + '" role="tablist" aria-label="Choose a list">' + tabs.map(function (t) {
      return '<a class="tab" role="tab" data-replace href="#/' + section + '/' + t.slug + '" aria-selected="' + (t.slug === current.slug) + '">' + twoLine(t.label, t.ko) +
        (t.videos && tabHasNew(t) ? '<span class="badge-new tab-new">New</span>' : '') + '</a>';
    }).join('') + '</div>';
  }

  // short note above the Story Videos tabs (new channel, first story)
  var STORY_NOTE = '<div class="story-note"><p class="story-note-main">Please watch this one all the way through 🙏</p>' +
    '<p>New channel: the longer you watch, the more learners YouTube shows it to.</p></div>';

  function viewVideos(section, tabSlug, sub, sub2) {
    var tab = pickTab(section, tabSlug);
    if (!tab) return null;
    if (tab.grammar) return backLink('#/') + heading(section) + searchBox() + '<div id="page-body">' + tabBar(section, tab) + viewGrammar(sub, sub2) + '</div>';
    // NEW videos first (in their data.js order), then everything else in its usual order.
    var list = tab.videos.filter(videoIsNew).concat(tab.videos.filter(function (v) { return !videoIsNew(v); }));
    return backLink('#/') + heading(section) + searchBox() + '<div id="page-body">' + (section === 'story' ? STORY_NOTE : '') + tabBar(section, tab) +
      '<p class="tab-count">' + list.length + (list.length === 1 ? ' video' : ' videos') + '</p>' +
      (PATTERN_TABS.indexOf(tab.name) >= 0 ? patternGroups(list) : grid(list)) + '</div>';
  }

  // Big lists (e.g. Beginner 2): one group per grammar pattern, in PATTERN_ORDER; videos without a pattern yet -> "More videos".
  function patternGroups(videos) {
    var groups = {}, keys = [];
    videos.forEach(function (v) {
      var p = (INFO[v.id] || {}).p;
      var k = p && PATTERNS[p] ? p : '';
      if (!groups[k]) { groups[k] = []; keys.push(k); }
      groups[k].push(v);
    });
    function rank(k) { var i = PATTERN_ORDER.indexOf(k); return !k ? 1e6 : i < 0 ? 1e5 : i; }
    keys.sort(function (a, b) { return rank(a) - rank(b); });
    return keys.map(function (k) {
      var p = PATTERNS[k];
      return '<section class="pattern-group"><h2 class="pattern-title">' +
        (p ? '<span class="t-en">' + esc(p.en) + '</span>' + (p.ko ? '<span class="t-ko" lang="ko">' + esc(p.ko) + '</span>' : '') : '<span class="t-en">More videos</span>') +
        '</h2>' + grid(groups[k]) + '</section>';
    }).join('');
  }

  function bookHref(b) { return '#/books/' + slug(b.level) + '/' + encodeURIComponent(b.name); }
  // a book with one episode opens that episode straight away (no "choose an episode" page)
  function bookLink(b) { return b.episodes.length === 1 ? bookHref(b) + '/' + b.episodes[0].num : bookHref(b); }
  function epLabel(ep) { return ep.label || ('Episode ' + ep.num); }

  function howToRead() {
    var steps = [['Read it once', "Don't stop. Just keep going."], ['Read it again', 'Look up only the words that stop you.'],
      ['Listen', 'Always. At least once.'], ['Get the big picture', "Some parts fuzzy? Fine. Don't stop."],
      ['Listen again', 'And again. It gets clearer every time.']];
    return '<details class="fold how-read"><summary>How to read a story</summary><ol>' + steps.map(function (x) {
      return '<li><strong>' + x[0] + '</strong> ' + x[1] + '</li>';
    }).join('') + '</ol></details>';
  }

  function viewBooks(levelSlug) {
    var tab = pickTab('books', levelSlug);
    if (!tab) return null;
    var list = bookOrder.map(function (n) { return books[n]; }).filter(function (b) { return b.level === tab.label; });
    return backLink('#/') + heading('books') + howToRead() + tabBar('books', tab) +
      '<div class="grid">' + list.map(function (b) {
        var cover = b.episodes[0].images[0];
        var n = b.episodes.length;
        return '<a class="tile lift" href="' + bookLink(b) + '">' +
          '<div class="tile-media book">' + (cover ? '<img loading="lazy" src="' + imgSrc(cover) + '" alt="">' : '') + '</div>' +
          (bookIsNew(b) ? '<span class="badge-new">New</span>' : '') +
          '<div class="tile-body"><p class="tile-title book-font" lang="ko">' + esc(b.name) + '</p>' +
          (b.episodes[0].en ? '<p class="tile-en">' + esc(b.episodes[0].en) + '</p>' : '') +
          '<p class="tile-meta">' + n + (n === 1 ? ' episode' : ' episodes') + '</p></div></a>';
      }).join('') + '</div>';
  }

  function viewBook(name) {
    var b = books[name];
    if (!b) return null;
    return backLink('#/books/' + slug(b.level)) +
      '<h1 class="page-title book-font" lang="ko">' + esc(b.name) + '</h1>' +
      '<p class="page-lead">' + b.level + ' · Choose an episode</p>' +
      (b.episodes[0].en && b.episodes.length === 1 ? '<p class="page-en">' + esc(b.episodes[0].en) + '</p>' : '') +
      '<ol class="ep-list">' + b.episodes.map(function (ep) {
        var th = ep.images[0];
        return '<li><a class="ep-row lift" href="' + bookHref(b) + '/' + ep.num + '">' +
          (th ? '<img class="ep-thumb" loading="lazy" src="' + imgSrc(th) + '" alt="">' : '') +
          '<span class="ep-text"><span class="ep-num">' + epLabel(ep) + (isNew(ep.date) ? ' <span class="badge-new">New</span>' : '') + '</span>' +
          (ep.title ? '<span class="ep-name book-font" lang="ko">' + esc(ep.title) + '</span>' : '') +
          '</span><span class="go">' + icon('chevron') + '</span></a></li>';
      }).join('') + '</ol>';
  }

  function paragraphs(text) {
    var marker = /^\s*\[(?:그림|image|picture)\]\s*$/i;
    var blocks = text.replace(/\r\n?/g, '\n').split(/\n[ \t]*\n/);
    var out = [], markerAt = -1, markers = [];
    blocks.forEach(function (blk) {
      var keep = [];
      blk.split('\n').forEach(function (ln) {
        if (marker.test(ln)) {
          if (keep.join('').trim()) { out.push(keep.join('\n').trim()); keep = []; }
          markers.push(out.length);
          if (markerAt < 0) markerAt = out.length;
        } else keep.push(ln);
      });
      var p = keep.join('\n').trim();
      if (p) out.push(p);
    });
    return { list: out, markerAt: markerAt, markers: markers };
  }

  function audioPlayer(a) {
    if (a.kind === 'file') return '<audio controls preload="metadata" style="width:100%" src="' + a.path + '">Your browser does not support audio playback.</audio>';
    if (a.kind === 'drive') {
      return '<iframe class="drive" src="https://drive.google.com/file/d/' + a.id + '/preview" title="Story audio" allow="autoplay" loading="lazy"></iframe>';
    }
    var t = a.start || 0;
    return '<iframe class="yt" src="https://www.youtube-nocookie.com/embed/' + a.id + '?rel=0&start=' + t + '" title="Story audio" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>' +
      '<a class="open-link" href="https://www.youtube.com/watch?v=' + a.id + (t ? '&t=' + t + 's' : '') + '" target="_blank" rel="noopener">' + icon('external') + 'Open in YouTube</a>';
  }

  function viewEpisode(name, num) {
    var b = books[name];
    if (!b) return null;
    var idx = -1;
    b.episodes.forEach(function (e, i) { if (e.num === +num) idx = i; });
    if (idx < 0) return null;
    var ep = b.episodes[idx];
    var p = paragraphs(ep.text);
    if (!window.READING && !readingAsked) {       // word lists and translations load only on story pages
      readingAsked = true;
      var rs = document.createElement('script');
      rs.src = 'reading.js';
      rs.onload = render;
      document.head.appendChild(rs);
    }
    var extra = (window.NARA_READING || {})[b.name + ' ' + ep.num] || (window.READING || {})[b.name + ' ' + ep.num] || null;
    var mark = sentenceMarker(extra);
    var fig = function (n, cls) {
      return ep.images[n] ? '<figure class="story-figure ' + cls + '"><img src="' + imgSrc(ep.images[n]) + '" alt="Illustration ' + (n + 1) + '"></figure>' : '';
    };
    var mid = p.markerAt >= 0 ? p.markerAt : Math.ceil(p.list.length / 2);
    var body = '';
    var many = ep.images.length > 2;     // 3+ pictures: picture n+1 goes at the n-th [그림] line
    var gap = '</div>' + '%F%' + '<div class="story-text" lang="ko">';
    var isAside = function (q) { return /^>\s?/.test(q || ''); };
    p.list.forEach(function (para, i) {
      if (isAside(para)) return;          // drawn together with the paragraph before it
      if (/^##\s/.test(para)) {          // "## 01 chapter title": small chapter heading, no sentence number
        if (many) p.markers.forEach(function (m, k) { if (m === i && ep.images[k + 1]) body += gap.replace('%F%', fig(k + 1, 'mid')); });
        body += '<h3 class="story-ch">' + esc(para.replace(/^##\s+/, '')) + '</h3>';
        return;
      }
      if (many) {
        p.markers.forEach(function (m, k) { if (m === i && ep.images[k + 1]) body += gap.replace('%F%', fig(k + 1, 'mid')); });
      } else if (i === mid) body += gap.replace('%F%', fig(1, 'mid'));
      var nx = p.list[i + 1];
      if (isAside(nx)) {                  // "> line" right after a paragraph: side note to its right (below on phones)
        body += '<div class="story-row"><p>' + mark(para) + '</p><p class="story-aside">' +
          mark(nx.replace(/^>\s?/gm, '')) + '</p></div>';
      } else body += '<p>' + mark(para) + '</p>';
    });
    if (many) {
      p.markers.forEach(function (m, k) { if (m >= p.list.length && ep.images[k + 1]) body += gap.replace('%F%', fig(k + 1, 'mid')); });
    } else if (mid >= p.list.length) body += gap.replace('%F%', fig(1, 'mid'));

    var modes = '', player = '';
    if (ep.audio) {
      modes = '<div class="modes" role="group" aria-label="How do you want to study?">' +
        '<button type="button" class="mode" data-mode="both" aria-pressed="true">' + icon('book') + 'Read + listen</button>' +
        '<button type="button" class="mode" data-mode="read" aria-pressed="false">' + icon('eye') + 'Read only</button>' +
        '<button type="button" class="mode" data-mode="listen" aria-pressed="false">' + icon('headphones') + 'Listen only</button></div>';
      player = '<section class="player" id="player" aria-label="Audio">' + audioPlayer(ep.audio) + '</section>';
    } else if (ep.audioSoon) {      // audio not uploaded yet: keep the same layout with a placeholder
      modes = '<div class="modes" role="group" aria-label="How do you want to study?">' +
        '<button type="button" class="mode" data-mode="both" aria-pressed="true">' + icon('book') + 'Read + listen</button>' +
        '<button type="button" class="mode" data-mode="read" aria-pressed="false">' + icon('eye') + 'Read only</button>' +
        '<button type="button" class="mode" data-mode="listen" aria-pressed="false">' + icon('headphones') + 'Listen only</button></div>';
      player = '<section class="player player-soon" id="player" aria-label="Audio">' + icon('headphones') + '<span>Audio coming soon</span></section>';
    }
    // "Repeat video" buttons: only the links that exist; none at all when the list is empty
    var reps = '';
    ep.repeats.forEach(function (id, k) {
      if (id) reps += '<a class="repeat-btn" href="' + linkOf(id) + '" target="_blank" rel="noopener">' + icon('external') +
        'Repeat video' + (ep.repeats.length > 1 ? ' ' + (k + 1) : '') + '</a>';
    });
    if (reps) reps = '<div class="repeat-videos">' + reps + '</div>';
    var prev = b.episodes[idx - 1], next = b.episodes[idx + 1];
    var nav = (prev || next) ? '<nav class="ep-nav">' +
      (prev ? '<a href="' + bookHref(b) + '/' + prev.num + '">' + icon('back') + epLabel(prev) + '</a>' : '') +
      (next ? '<a class="next" href="' + bookHref(b) + '/' + next.num + '">' + epLabel(next) + icon('chevron') + '</a>' : '') +
      '</nav>' : '';

    return backLink(b.episodes.length === 1 ? '#/books/' + slug(b.level) : bookHref(b)) +
      '<h1 class="page-title book-font" lang="ko">' + esc(b.name) + '</h1>' +
      '<p class="page-lead">' + epLabel(ep) + (ep.title ? ' · <span class="book-font" lang="ko">' + esc(ep.title) + '</span>' : '') + '</p>' +
      (ep.en ? '<p class="page-en">' + esc(ep.en) + '</p>' : '') +
      reps + modes + player +
      '<article class="story' + (/^beginner/i.test(b.level) ? ' story-beginner' : '') + '" id="story">' +
      '<div class="hidden-note" role="status">' + icon('headphones') + '<span>Text is hidden.</span>' +
      '<button type="button" class="show-text">' + icon('text') + ' Show text</button></div>' +
      fig(0, 'top') + targetBox(ep.target) +
      '<div class="story-text" lang="ko">' + body + '</div>' +
      storyExtras(extra, ep) +
      '</article>' + nav;
  }

  // keep each pattern ("-았/었을 거예요") in one piece; lines may break only between patterns
  function keep(s) { return esc(s).replace(/-[^\s]+(?:\s[가-힣]+)*/g, '<span class="target-keep">$&</span>'); }

  // Walks the story text and puts a small number (shown only while the translation is open) where each sentence starts.
  var readingAsked = false;
  function sentenceMarker(extra) {
    var plain = function (para) { return esc(para).replace(/\n/g, '<br>'); };
    if (!extra) return plain;
    var want = extra.s.map(function (x) { return x[0].replace(/\s+/g, ''); }), si = 0, sj = 0;
    return function (para) {
      return para.split('').map(function (ch) {
        if (ch === '\n') return '<br>';
        var out = esc(ch);
        if (/\s/.test(ch) || si >= want.length) return out;
        if (ch === want[si][sj]) {
          if (sj === 0) out = '<sup class="sent-no" aria-hidden="true">' + (si + 1) + '</sup>' + out;
          sj++;
          if (sj === want[si].length) { si++; sj = 0; }
        }
        return out;
      }).join('');
    };
  }

  // Key expressions with practice videos, then the word list and translation, both folded.
  function storyExtras(x, ep) {
    if (!x) return '';
    var keys = (x.p || []).map(function (k) {
      // "r": 1 = use the story's 1st repeat video (data.js repeatVideos), so the link is typed only once
      var rid = k.r && ep && ep.repeats ? ep.repeats[k.r - 1] : null;
      return '<li><p class="key-expr" lang="ko">' + keep(k.e) + '</p><p class="key-sent" lang="ko">' + esc(k.s) + '</p>' +
        (rid ? '<a class="key-video" href="' + linkOf(rid) + '" target="_blank" rel="noopener">▶ Practice video<span>Repeat video ' + k.r + '</span></a>'
          : k.v ? '<a class="key-video" href="https://www.youtube.com/watch?v=' + k.v + '" target="_blank" rel="noopener">▶ Practice video' +
          (k.r ? '<span>Repeat video ' + k.r + '</span>' : '<span lang="ko">' + esc(shortTitle(k.t).text) + '</span>') + '</a>'
          : '<p class="key-empty">Practice video · coming soon</p>') + '</li>';
    }).join('');
    var trans = x.s.map(function (r, i) {
      return '<li><span class="trans-no">' + (i + 1) + '</span>' +
        (r[2] ? '<span class="tl">' + esc(r[2]) + '</span><span class="tn">' + esc(r[1]) + '</span>' : '<span>' + esc(r[1]) + '</span>') + '</li>';
    }).join('');
    return (keys ? '<section class="keys"><h2>Key expressions</h2><ul>' + keys + '</ul></section>' : '') +
      '<details class="fold"><summary>Word list <span>If you get stuck</span></summary><ul class="words">' + x.w.map(function (w) {
        return '<li><span lang="ko">' + esc(w[0]) + '</span><span>' + esc(w[1]) + '</span></li>';
      }).join('') + '</ul></details>' +
      '<details class="fold fold-trans"><summary>English translation <span>If you get stuck</span></summary>' +
      (x.s.some(function (r) { return r[2]; }) ? '<div class="trans-switch" role="group" aria-label="Translation style">' +
      '<button type="button" data-trans="l" aria-pressed="true">Literal</button>' +
      '<button type="button" data-trans="n" aria-pressed="false">Natural</button></div>' : '') +
      '<ol class="trans show-l">' + trans + '</ol></details>';
  }

  // Small "Target structure" box above the story text; comes from `target` on the episode in data.js.
  function targetBox(t) {
    if (!t || !t.title) return '';
    return '<aside class="target" aria-label="Target structure">' +
      '<p class="target-title"><strong>Target structure:</strong> <span lang="ko">' + keep(t.title) + '</span></p>' +
      (t.banmal ? '<p class="target-banmal" lang="ko">(반말: ' + keep(t.banmal) + ')</p>' : '') +
      (t.note ? '<p class="target-note">' + esc(t.note) + '</p>' : '') +
      ((t.verbs || []).length ? '<div class="target-verbs"><div>' + t.verbs.map(function (v) {
        return '<span>' + esc(v) + '</span>';
      }).join('') + '</div></div>' : '') +
      ((t.examples || []).length ? '<ul class="target-examples">' + t.examples.map(function (x) {
        return '<li><span lang="ko">' + esc(x[0]) + '</span> <span class="target-en">→ ' + esc(x[1]) + '</span></li>';
      }).join('') + '</ul>' : '') +
      '</aside>';
  }

  function setMode(mode) {
    var player = document.getElementById('player');
    var story = document.getElementById('story');
    if (!story) return;
    Array.prototype.forEach.call(document.querySelectorAll('.mode'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === mode));
    });
    if (player) player.hidden = mode === 'read';
    story.classList.toggle('text-hidden', mode === 'listen');
  }

  function teacherNote() {
    if (!problems.length) return '';
    return '<div class="teacher-note"><strong>Note for the teacher:</strong> some items in data.js could not be shown.<ul>' +
      problems.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>';
  }

  /* ---------- router ---------- */
  // old book names that were merged into another book: old links still open the right episode
  // (2026-12-08: 「제리의 지각」 became 「제리가 배가 아팠어요」 Part 1; its link was already sent to a student)
  // { old name: { book: new name, ep: { old episode: new episode }, def: episode when none given } } — no ep = same episode number
  var BOOK_ALIAS = {
    '제리의 지각': { book: '제리가 배가 아팠어요', ep: { '1': 1 }, def: 1 },
    // 2026-12-09 title changes (old links were sent to students)
    '맥도날드에서 만난 요코': { book: '제리가 오늘 맥도날드에 갔어요' },
    '제리의 강아지와 고양이': { book: '제리가 강아지가 있어요' },
    '강아지 한 마리, 고양이 한 마리': { book: '제리가 고양이가 한 마리 있어요' },
    '제리의 피곤한 하루': { book: '4시에 학교가 끝나요' },
    '사냥개들 시즌 2': { book: '제리가 넷플릭스를 봤어요' },
    '거꾸로 가는 밤': { book: '제리하고 민수가 자고 있어요' },
    '티나의 로봇 청소기': { book: '청소를 하려고 하는데 슬리퍼가 안 보였어요' },   // also moved Beginner 1 → Beginner 2
    // 2026-12-10 Beginner 2 title changes (73) — old links go to the new page
    '민지의 수영 배우기': { book: '수영 선생님은 수영을 할 수 있어요' },
    '민수의 강아지': { book: '민수가 강아지를 사고 싶어해요' },
    '민지의 부산 스시': { book: '민지가 스시를 먹으러 횟집에 갔어요' },
    '민지와 민수의 맛있는 하루': { book: '떡볶이가 많이 매웠어요' },
    '민지의 첫 헬스장': { book: '민지가 100kg 바벨을 들어봤어요' },
    '빠른 민지': { book: '민지가 항상 밥을 빨리 먹어요' },
    '민지네·민수네 태국 여행': { book: '민지네 가족은 태국에 안 가 봤어요' },
    '6시에 일어난 민지': { book: '아침에 밥을 먹고 스트레칭을 했어요' },
    '오늘은 조금 달라요': { book: '오늘 아침에는 아침을 먹고 학교에 갔어요' },
    '민지의 토요일': { book: '민지가 오후에 민수를 만나서 영화를 봤어요' },
    '민수의 하루': { book: '편의점에 가서 커피를 사 마셨어요' },
    '요코의 시험 준비': { book: '내일 시험이 있어서 늦게까지 공부했어요' },
    '식빵도 원두도 없어요': { book: '오늘은 식빵이 없어서 샌드위치를 못 만들었어요' },
    '더운 날 제리의 옷차림': { book: '제리가 반팔 티셔츠하고 반바지를 입고 나갔어요' },
    '비 오는 날 축구': { book: '오늘 비가 오는데 제리가 밖에서 축구를 했어요' },
    '제리의 소개팅': { book: '손가락에 반지를 많이 끼고 있었어요' },
    '지은이의 빨간 팔찌': { book: '민수가 선물한 팔찌하고 똑같았어요' },
    '민수와 도서관 여학생': { book: '그렇지만 다음 주에 시험이 있어요' },
    '미나의 알바 첫날': { book: "그렇지만 재빨리 \"죄송합니다\"라고 했어요" },
    '비행기가 무서운 준호': { book: '그렇지만 아직도 무서웠어요' },
    '소연이의 다이어트': { book: '그렇지만 다이어트 중이라서 거절했어요' },
    '엄마는 몰라요': { book: '엄마는 민지가 학교를 싫어하는 거 몰라요' },
    '티나의 짝사랑': { book: '민지는 민수가 자기를 좋아하는 거 몰라요' },
    '민지는 티나가 자기를 좋아하는 거 몰라요': { book: '민지는 민수가 자기를 좋아하는 거 몰라요' },
    '민지와 티나의 모자 쇼핑': { book: '흰 게 더 예뻐' },
    '멤버들의 숙소 회의': { book: '우리 멤버들이 다 같이 아침 먹으면 좋을 것 같아' },
    '민지 어디 있어?': { book: '자기 방에서 자고 있을 거예요' },
    '민지의 일기': { book: '그냥 화해하기로 했다' },
    '민지와 할머니': { book: '이번 주에는 할머니 집에 못 갔어요' },
    '지훈이의 소개팅': { book: '지훈이가 자기가 옷을 잘 입는 줄 알아요' },
    '민지의 일요일': { book: '민지가 전에 김밥을 안 만들어 봤어요' },
    '민지가 아픈 날': { book: '민지가 오늘 아침에 몸이 좋지 않았어요' },
    '티나의 생일 선물': { book: '티나 흰색 싫어하지 않아?' },
    '민지와 티나의 에버랜드': { book: '티나가 롤러코스터를 타지 못해요' },
    '호프집에 간 민지와 민수': { book: '민지는 술을 많이 마시면 다음 날 머리가 아파요' },
    '민지의 한식 뷔페 가는 날': { book: '친구들하고 한식 뷔페에 점심을 먹으러 가기로 했어요' },
    '민수의 머리': { book: '너 머리 염색했어?' },
    '민지와 큰 개': { book: '점점 숨이 빨라졌어요' },
    '민지의 시험 공부와 데이트': { book: '오늘 티나하고 데이트를 하기로 했어요' },
    '민지의 새해 결심': { book: '매일 아침에 조깅을 하기로 했어요' },
    '어머니께 커피 타 드리기': { book: '민지가 어머니한테 커피를 타 드렸어요' },
    '엘리스는 음식을 남겨요': { book: '제리는 절대 음식을 안 남겨요' },
    '너무 더운 날': { book: '아버지, 창문 좀 열까요?' },
    '미주가 배가 아파요': { book: '엄마가 미주를 점집에 데리고 갔어요' },
    '미주와 주인 없는 강아지': { book: '왜 더러운 강아지를 집에 데리고 왔어?' },
    '비 오는 날 학교 가는 길': { book: '민지가 여동생을 매일 학교에 데려다 줘요' },
    '엘리스의 캠핑과 버너': { book: '버너를 안 가지고 왔어요' },
    '또 못 한 데이트': { book: '민지가 티나랑 뮤지컬을 보려고 했어요' },
    '민지의 바쁜 하루': { book: '내일 일찍 일어나려고 오늘 일찍 잤어요' },
    '민지의 태국 비행기표': { book: '민지가 태국에 가려고 돈을 모았어요' },
    '민지의 에어 조던': { book: '돈을 모으려고 네 달 동안 일을 했어요' },
    '민지와 토니의 철권': { book: '토니한테 이기려고 연습을 많이 했어요' },
    '민지의 주중과 주말': { book: '주중에 일찍 일어나야 돼요' },
    '민수의 발렌타인 선물': { book: '오늘 선물을 사야 돼요' },
    '민지의 한국어 수업': { book: '수업시간에 하품을 해도 돼요' },
    'BTS 알아요?': { book: '잘 생겼죠?' },
    '민지와 토니의 추억': { book: '버스에서 내릴 때 발목을 접질렸어' },
    '시험 끝난 날': { book: '민지가 오늘 축구를 하거나 골프를 칠 거예요' },
    '심심한 민수': { book: '민수가 민지하고 같이 놀고 싶어 했어요' },
    '민지의 피자 네 조각': { book: '내일 먹으려고 네 조각 남겼어요' },
    '남은 라면': { book: '라면이 반 정도 남았어요' },
    '게임 벌칙': { book: '복수하려고 자기가 이길 때까지 기다렸어요' },
    '엄마의 쿠키': { book: '엄마한테 쿠키 만들어 달라고 졸랐거든요' },
    '티나의 강아지 쿠키': { book: '만들 줄 몰라서 엄마한테 도와달라고 했어요' },
    '햄버거가 땡기는 날': { book: '햄버거 당기는데, 롯데리아 갈래?' },
    '민지 아버지의 젊은 시절': { book: '민지 아버지가 어렸을 때 강남에 살았었어요' },
    '엄마의 크리스마스 선물 작전': { book: '노트북을 넣어야 하기 때문에 큰 걸로 샀어요' },
    '해도 지고 사랑도 지고': { book: '고개를 숙이고 걷다가 고개를 드니까 앞에 노을이 보였어요' },
    '민지의 모자 모으기': { book: '돈이 없어서 싼 모자밖에 안 사요' },
    '민지의 토요일 등산': { book: '민지가 맑은 날에만 등산 가요' },
    '경포대 여행': { book: '탄 삼겹살을 먹었어요' },
    '이만의 등산': { book: '30분만 더 가면 돼요' },
    '아기 아라': { book: '아기 나라' },
    '아라의 돌잔치': { book: '나라의 돌잔치' },
    '아기 사라': { book: '아기 나라' },
    '사라의 돌잔치': { book: '나라의 돌잔치' },
    '이만의 시장 쇼핑': { book: '2개는 여기서 먹을게요' },
    '하늘이가 울어요': { book: '수진이가 하늘이한테 분유를 먹여요' }
  };
  function render(keepScroll) {
    var parts = location.hash.replace(/^#\/?/, '').split('/').map(function (s) {
      try { return decodeURIComponent(s); } catch (e) { return s; }
    });
    var html = null;
    if (parts[0] === 'repeat') { location.replace('#/shadowing' + (parts[1] ? '/' + parts[1] : '')); return; }   // old links
    if (!parts[0]) html = viewHome();
    else if (parts[0] === 'story' || parts[0] === 'shadowing' || parts[0] === 'hangul') html = viewVideos(parts[0], parts[1], parts[2], parts[3]);
    else if (parts[0] === 'books') {
      var al = BOOK_ALIAS[parts[2]];
      if (al && books[al.book] && !books[parts[2]]) {
        var nb = books[al.book], en = al.ep ? (al.ep[parts[3]] || al.def) : parts[3];
        location.replace(en ? bookHref(nb) + '/' + en : bookLink(nb)); return;
      }
      if (parts[3]) html = viewEpisode(parts[2], parts[3]);
      else if (parts[2]) {
        if (books[parts[2]] && books[parts[2]].episodes.length === 1) { location.replace(bookLink(books[parts[2]])); return; }
        html = viewBook(parts[2]);
      }
      else html = viewBooks(parts[1]);
    }
    if (html == null) { location.replace('#/'); return; }
    app.innerHTML = html + teacherNote();
    showSearch();
    pickBar();
    var rail = document.getElementById('rail');
    if (rail) { rail.addEventListener('scroll', railState, { passive: true }); railState(); }
    if (keepScroll !== true) window.scrollTo(0, 0);
    document.title = (parts[0] && SECTIONS[parts[0]] ? SECTIONS[parts[0]].title + ' · ' : '') + 'K-Storyteller Library';
  }

  app.addEventListener('input', function (ev) {
    if (ev.target.id !== 'q') return;
    query = ev.target.value;
    showSearch();
  });
  function redrawTile(id) {
    Array.prototype.forEach.call(document.querySelectorAll('.video-tile[data-id="' + id + '"]'), function (tile) { tile.outerHTML = videoTile(byId[id], !!query.trim()); });
  }
  app.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-copy], [data-pick]') : null;
    if (b) {
      var id = b.getAttribute('data-copy');
      if (id) {   // same "title + link" form as copying picked videos
        copyText(shortTitle(byId[id].title).text + '\n' + linkOf(id), function (ok) { toast(ok ? 'Copied title + link' : 'Could not copy. Please try again.'); });
        return;
      }
      id = b.getAttribute('data-pick');
      if (selected[id]) delete selected[id]; else selected[id] = true;
      redrawTile(id);
      pickBar();
      return;
    }
    var t = ev.target.closest ? ev.target.closest('[data-trans], [data-mode], .show-text, [data-replace], [data-rail]') : null;
    if (!t) return;
    if (t.hasAttribute('data-trans')) {
      var lit = t.getAttribute('data-trans') === 'l';
      var fold = t.closest('.fold-trans');
      fold.querySelector('.trans').className = 'trans ' + (lit ? 'show-l' : 'show-n');
      Array.prototype.forEach.call(fold.querySelectorAll('[data-trans]'), function (b) { b.setAttribute('aria-pressed', String(b === t)); });
      return;
    }
    if (t.hasAttribute('data-rail')) { railMove(+t.getAttribute('data-rail')); return; }
    if (t.hasAttribute('data-replace')) {          // tabs: don't pile up history
      ev.preventDefault();
      location.replace(t.getAttribute('href'));
      return;
    }
    if (t.classList.contains('show-text')) setMode('both');
    else setMode(t.getAttribute('data-mode'));
  });

  app.addEventListener('toggle', function (ev) {     // sentence numbers show only while the translation is open
    if (!ev.target.classList || !ev.target.classList.contains('fold-trans')) return;
    var story = document.getElementById('story');
    if (story) story.classList.toggle('show-numbers', ev.target.open);
  }, true);

  document.body.insertAdjacentHTML('beforeend',
    '<div class="pickbar" id="pickbar" hidden><span class="pick-count"></span>' +
    '<button type="button" class="pick-copy">' + icon('link') + '<span>Copy titles + links</span></button>' +
    '<button type="button" class="pick-clear" aria-label="Clear picks">' + icon('close') + '</button></div>' +
    '<div class="toast" id="toast" role="status" aria-live="polite"></div>');
  document.getElementById('pickbar').addEventListener('click', function (ev) {
    if (ev.target.closest('.pick-copy')) copyPicked();
    else if (ev.target.closest('.pick-clear')) {
      var ids = pickedIds();
      selected = {};
      ids.forEach(redrawTile);
      pickBar();
    }
  });
  window.addEventListener('hashchange', function () { query = ''; render(); });
  loadVideoList();
  window.addEventListener('resize', railState);
  render();
})();

/* ---------- Arcade demo in the header: a reaper comes for Peter (every time the home page opens; click Peter to watch again) ---------- */
(function () {
  'use strict';
  var FRAMES = ['1-stand', '2-walk', '3-punch', '4-hit'].map(function (n) { return 'brand/reaper-' + n + '.png'; });
  var STAND_H = 170;                     // height of the standing frame in the files
  var head = document.querySelector('.masthead');
  var peter = document.querySelector('.masthead-peter');
  var text = document.querySelector('.masthead-text');
  if (!head || !peter || !text || !Element.prototype.animate) return;
  var calm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var imgs = null, timers = [], layer = null;

  function reduced() { return !!(calm && calm.matches); }
  function atHome() { return ['', '#', '#/'].indexOf(location.hash) >= 0; }
  function el(tag, cls, parent) { var e = document.createElement(tag); e.className = cls; parent.appendChild(e); return e; }
  function at(ms, fn) { timers.push(setTimeout(fn, ms)); }

  function preload(done) {
    if (imgs) { done(); return; }
    var left = FRAMES.length, list = [], bad = false;
    FRAMES.forEach(function (src, i) {
      var im = new Image();
      im.onload = function () { if (--left === 0 && !bad) { imgs = list; done(); } };
      im.onerror = function () { bad = true; };
      im.src = src;
      list[i] = im;
    });
  }

  function stop() {
    timers.forEach(clearTimeout);
    timers = [];
    if (layer) layer.remove();
    layer = null;
    document.documentElement.classList.remove('arcade-on');   // home cards may move again
    if (peter.getAnimations) peter.getAnimations().forEach(function (a) { a.cancel(); });
  }

  function play() {
    stop();
    var hb = head.getBoundingClientRect(), pb = peter.getBoundingClientRect(), tb = text.getBoundingClientRect();
    var ground = Math.round(pb.bottom - hb.top);
    var stageL = Math.round(tb.right - hb.left) + 8;          // never over the logo text
    var stageW = Math.round(pb.right - hb.left) - stageL;
    var peterX = stageW - pb.width;                             // Peter's left edge, in stage pixels
    var k = pb.height * 0.86 / STAND_H;
    function w(i) { return Math.round(imgs[i].naturalWidth * k); }

    layer = el('div', 'arcade', head);
    layer.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.add('arcade-on');      // home cards stay still while the scene plays
    var stage = el('div', 'arcade-stage', layer);
    stage.style.left = stageL + 'px';
    stage.style.width = stageW + 'px';
    stage.style.height = ground + 'px';
    var guy = el('img', 'arcade-reaper', stage);
    guy.alt = '';
    var x = -w(1);
    function frame(i) {
      guy.src = FRAMES[i];
      guy.style.width = w(i) + 'px';
      guy.style.height = Math.round(imgs[i].naturalHeight * k) + 'px';
    }
    function moveTo(nx, ms) {
      guy.animate([{ transform: 'translateX(' + x + 'px)' }, { transform: 'translateX(' + nx + 'px)' }], { duration: ms, fill: 'forwards' });
      x = nx;
    }
    function say(words, centerX, until, typeMs) {   // speech bubble on the floor, tail pointing up at the speaker
      var b = el('div', 'arcade-bubble', layer);
      b.textContent = words;
      var bw = b.offsetWidth;
      if (typeMs) {                                 // game dialog box: letters appear one by one, the box keeps its full size
        b.textContent = '';
        words.split('').forEach(function (ch, i) {
          var s = el('span', '', b);
          s.textContent = ch;
          s.style.visibility = 'hidden';
          at(i * typeMs, function () { s.style.visibility = ''; });
        });
      }
      var left = Math.max(8, Math.min(hb.width - bw - 8, centerX - bw * 0.7));
      b.style.left = Math.round(left) + 'px';
      b.style.top = (ground + 4) + 'px';
      b.style.setProperty('--tail', Math.round(Math.min(bw - 14, Math.max(14, centerX - left))) + 'px');
      at(until, function () { b.remove(); });
    }
    function pow(words, cx, cy) {
      var p = el('div', 'arcade-pow', layer);
      p.textContent = words;
      var left = Math.max(stageL, cx - p.offsetWidth / 2);
      p.style.left = Math.round(left) + 'px';
      p.style.top = Math.round(cy - p.offsetHeight / 2) + 'px';
      p.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(1.25)', opacity: 1, offset: 0.25 },
        { transform: 'scale(1)', opacity: 1, offset: 0.7 }, { transform: 'scale(1)', opacity: 0 }], { duration: 800, fill: 'forwards' });
      at(800, function () { p.remove(); });
    }

    // 1. walks in from the left, walk/stand frames in turn
    var standX = peterX - w(0) - 4;
    frame(1);
    moveTo(standX, 2000);
    for (var t = 0; t < 2000; t += 250) at(t, (function (n) { return function () { frame(n % 2 ? 0 : 1); }; })(t / 250));
    // 2-3. the talk
    at(2000, function () { frame(0); say('고릴라 씨, 같이 가실 시간이에요.', stageL + standX + w(0) / 2, 2200, 45); });
    at(4300, function () { say('나 지금 바나나 먹는 중인데?', stageL + peterX + pb.width / 2, 2000); });
    // 4. runs in and punches: Peter shakes, 탁!
    at(6400, function () { frame(1); moveTo(peterX - w(2) + 6, 220); });
    at(6620, function () {
      frame(2);
      pow('탁!', stageL + peterX + 4, ground - pb.height * 0.62);
      peter.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(-3px)' },
        { transform: 'translateX(2px)' }, { transform: 'translateX(0)' }], { duration: 380 });
    });
    // 5. Peter hits back: 쾅!, the reaper spins away to the upper left
    at(7300, function () {
      peter.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(0)' }], { duration: 300 });
    });
    at(7420, function () {
      frame(3);
      pow('쾅!', stageL + x + w(3) / 2, ground - pb.height * 0.55);
      guy.animate([{ transform: 'translate(' + x + 'px, 0) rotate(0deg)', opacity: 1 },
        { transform: 'translate(' + (x - stageW * 0.7) + 'px, ' + (-ground * 1.3) + 'px) rotate(-720deg)', opacity: 0 }],
        { duration: 900, easing: 'ease-in', fill: 'forwards' });
    });
    // 6. Peter hops: 다음 손님!
    at(8600, function () {
      peter.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-9px)' }, { transform: 'translateY(0)' },
        { transform: 'translateY(-4px)' }, { transform: 'translateY(0)' }], { duration: 650, easing: 'ease-out' });
      say('다음 손님!', stageL + peterX + pb.width / 2, 1700);
    });
    at(10500, stop);
  }

  function start() { if (!reduced() && !layer) preload(play); }   // already playing: let it finish, no second scene
  head.classList.add('arcade-ready');
  peter.addEventListener('click', function (e) {
    if (reduced()) return;                 // then it stays a plain home link
    e.preventDefault();
    start();
  });
  window.addEventListener('resize', function () { if (layer) stop(); });
  function auto() {
    if (atHome()) setTimeout(function () { if (atHome()) start(); }, 600);
  }
  window.addEventListener('hashchange', auto);
  if (document.readyState === 'complete') auto(); else window.addEventListener('load', auto);
})();

/* ---------- Home cards: the character does one short pixel-step move on mouse-over / touch ----------
   Still when nothing happens, never while the header scene plays, never with "reduce motion".
   Alien and guard: only the arm piece (cut out of the same picture) turns; the rest stays put. */
(function () {
  'use strict';
  var app = document.getElementById('app');
  if (!app || !Element.prototype.animate) return;
  var calm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var F = 80;                                        // one frame, ms (pixel-game choppy)
  function hold(list) { return list.map(function (k) { k.easing = 'steps(1, end)'; return k; }); }
  function tf(list) { return hold(list.map(function (t) { return { transform: t }; })); }
  var MOVES = {
    // gorilla: chest beat — squat, hop up leaning left, squat, hop up leaning right (쿵쿵)
    'peter-fixed': { origin: '50% 100%', keys: tf(['none', 'scale(1.12,.86)', 'translateY(-14px) rotate(-8deg)', 'scale(1.12,.86)',
      'translateY(-14px) rotate(8deg)', 'scale(1.12,.86)', 'translateY(-8px) rotate(-4deg)', 'scale(1.06,.93)', 'none']) },
    // alien: waves the raised hand (turns at the elbow)
    alien: { part: 'polygon(77.7% 42.1%, 100% 42.1%, 100% 63%, 67.6% 63%, 67.6% 55.3%, 71.9% 55.3%, 71.9% 48.1%, 77.7% 48.1%)',
      rest: 'polygon(0 0, 100% 0, 100% 42.1%, 77.7% 42.1%, 77.7% 48.1%, 71.9% 48.1%, 71.9% 55.3%, 67.6% 55.3%, 67.6% 63%, 100% 63%, 100% 100%, 0 100%)',
      origin: '71.9% 62.1%', keys: tf(['none', 'rotate(-16deg)', 'rotate(8deg)', 'rotate(-16deg)', 'rotate(8deg)', 'rotate(-16deg)', 'rotate(4deg)', 'none']) },
    // ghost: floats up and down
    ghost: { origin: '50% 100%', keys: tf(['none', 'translate(2px,-8px)', 'translate(3px,-16px)', 'translate(1px,-24px)', 'translate(-2px,-18px)',
      'translate(-3px,-10px)', 'translate(-1px,-18px)', 'translate(2px,-8px)', 'none']) },
    // guard: raises the sword, swings it down, back to rest (turns at the hand)
    knight: { part: 'polygon(68% 0, 100% 0, 100% 71.6%, 60.8% 71.6%, 60.8% 62.5%, 66% 62.5%, 66% 49.1%, 68% 49.1%)',
      rest: 'polygon(0 0, 68% 0, 68% 49.1%, 66% 49.1%, 66% 62.5%, 60.8% 62.5%, 60.8% 71.6%, 100% 71.6%, 100% 100%, 0 100%)',
      origin: '74.7% 57.9%', keys: tf(['none', 'rotate(-14deg)', 'rotate(-24deg)', 'rotate(10deg)', 'rotate(32deg)', 'rotate(32deg)', 'rotate(14deg)', 'none']) }
  };

  function still() { return (calm && calm.matches) || document.documentElement.classList.contains('arcade-on'); }
  function charOf(card) {
    var img = card.querySelector('img.home-card-char');
    var m = img && /char-([a-z-]+)\.png$/.exec(img.getAttribute('src') || '');
    return m && MOVES[m[1]] ? { img: img, move: MOVES[m[1]] } : null;
  }

  // plays once; returns how long it lasts (0 = not played)
  function act(card) {
    if (card._acting || still()) return 0;
    var c = charOf(card);
    if (!c) return 0;
    var mv = c.move, ms = (mv.keys.length - 1) * F, piece = null, target = c.img;
    if (mv.part) {                                   // copy of the picture showing only the arm, laid exactly on top
      piece = c.img.cloneNode(false);
      piece.className = 'home-card-char char-piece';
      piece.style.left = c.img.offsetLeft + 'px';
      piece.style.top = c.img.offsetTop + 'px';
      piece.style.width = c.img.offsetWidth + 'px';
      piece.style.height = c.img.offsetHeight + 'px';
      piece.style.clipPath = mv.part;
      card.appendChild(piece);
      c.img.style.clipPath = mv.rest;                // the arm is hidden in the picture underneath meanwhile
      target = piece;
    }
    target.style.transformOrigin = mv.origin;
    card._acting = true;
    var a = target.animate(mv.keys, { duration: ms });
    function done() {
      card._acting = false;
      target.style.transformOrigin = '';
      if (piece) { piece.remove(); c.img.style.clipPath = ''; }
    }
    a.onfinish = done;
    a.oncancel = done;
    return ms;
  }

  function cardAt(t) { return t && t.closest ? t.closest('.home-card') : null; }
  // mouse: when the pointer comes onto a card
  app.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    var card = cardAt(e.target);
    if (card && !card.contains(e.relatedTarget)) act(card);
  });
  // phone: the touch plays the move, and the page opens when the move ends (under 0.7 s)
  var pending = null;
  app.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    var card = cardAt(e.target);
    if (!card) return;
    var ms = act(card);
    pending = ms ? { card: card, until: Date.now() + ms } : null;
  });
  app.addEventListener('click', function (e) {
    var card = cardAt(e.target);
    if (!card || !pending || pending.card !== card) return;
    var wait = pending.until - Date.now();
    pending = null;
    if (wait <= 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    var href = card.getAttribute('href');
    setTimeout(function () { location.hash = href.replace(/^#/, ''); }, wait);
  }, true);
})();
