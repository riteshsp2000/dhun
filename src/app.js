/* Dhun game logic */
(function () {
  'use strict';

  // ---------- constants ----------
  const STEPS = [0.1, 0.5, 1, 3, 7, 15];           // clip length per try, in seconds
  const MAX_TRIES = STEPS.length;
  const IST_OFFSET = 19800000;                      // +05:30 in ms
  const DAY = 86400000;
  const EPOCH_DAY = Math.floor(Date.UTC(2026, 11, 22) / DAY); // daily no. 1
  const STORE_KEY = 'dhun:v1';
  const JUNK = /karaoke|instrumental|remix|lofi|lo-fi|cover|reprise|unplugged|slowed|reverb|mashup|tribute|revisited|recreat|jhankar|revival|medley|8d|ringtone|sped up|acoustic|\blive\b|\bdj\b|dialogue|version|flute|piano|violin|saxophone|\bmix\b|insta|trap|bootleg|edit\b/;

  // ---------- catalogue ----------
  const FILM_GENRES = { retro: 1, y2k: 1, naya: 1 };   // elsewhere the third column is an album, or empty
  const SONGS = [];
  const POOLS = { mix: [] };
  const BAKED = typeof PREVIEWS === 'object' && PREVIEWS ? PREVIEWS : {};
  const USE_BAKED = Object.keys(BAKED).length > 50;   // once clips are baked in, only those songs are playable
  function expand(code) {
    if (!code) return '';
    if (/^https:/.test(code)) return code;
    const p = code.split('|');
    if (p[2].charAt(0) === 'z') { let n = 0n; for (const c of p[2].slice(1)) n = n * 36n + BigInt(parseInt(c, 36)); p[2] = n.toString(); }
    return 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview' + p[0] + '/v4/' + p[1].slice(0, 2) + '/' + p[1].slice(2, 4) + '/' + p[1].slice(4, 6) + '/' + p[1] + '/mzaf_' + p[2] + '.plus.aac.p.m4a';
  }
  function compress(url) {
    const m = /^https:\/\/audio-ssl\.itunes\.apple\.com\/itunes-assets\/AudioPreview(\d+)\/v4\/(\w\w)\/(\w\w)\/(\w\w)\/([0-9a-f-]{36})\/mzaf_(\d+)\.plus\.aac\.p\.m4a$/.exec(url);
    return m && (m[2] + m[3] + m[4]) === m[5].slice(0, 6) ? m[1] + '|' + m[5] + '|z' + BigInt(m[6]).toString(36) : url;
  }
  Object.keys(CATALOGUE).forEach(function (g) {
    POOLS[g] = [];
    CATALOGUE[g].forEach(function (row, i) {
      const s = { id: g + i, g: g, t: row[0], a: row[1], f: row[2], y: row[3] };
      s.artists = s.a.split(',').map(function (x) { return x.trim(); });
      s.p = expand(BAKED[s.id]);
      SONGS.push(s);
      if (!USE_BAKED || s.p) { POOLS[g].push(s); POOLS.mix.push(s); }
    });
  });
  const DIAG = [];
  function diag(msg) { DIAG.push(msg); if (DIAG.length > 6) DIAG.shift(); }
  const LIVE_GENRES = GENRES.filter(function (g) { return POOLS[g.id] && POOLS[g.id].length > 0; });
  const BY_ID = {};
  SONGS.forEach(function (s) { BY_ID[s.id] = s; });

  // ---------- text helpers ----------
  function fold(s, stripBrackets) {
    s = String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (stripBrackets) s = s.replace(/\(.*?\)|\[.*?\]/g, ' ');
    return s.replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim()
      .replace(/aa/g, 'a').replace(/ee|ii/g, 'i').replace(/oo|ou/g, 'u')
      .replace(/w/g, 'v').replace(/ph/g, 'f').replace(/q/g, 'k').replace(/z/g, 'j')
      .replace(/chh/g, 'ch').replace(/([aeiou])h\b/g, '$1').replace(/([a-z])\1/g, '$1');
  }
  function dice(a, b) {
    a = a.replace(/ /g, ''); b = b.replace(/ /g, '');
    if (!a || !b) return 0;
    if (a === b) return 1;
    if (a.length < 2 || b.length < 2) return 0;
    const m = {};
    for (let i = 0; i < a.length - 1; i++) { const k = a.substr(i, 2); m[k] = (m[k] || 0) + 1; }
    let hit = 0;
    for (let j = 0; j < b.length - 1; j++) { const k2 = b.substr(j, 2); if (m[k2] > 0) { m[k2]--; hit++; } }
    return 2 * hit / (a.length + b.length - 2);
  }
  function titleSim(mine, theirs) {
    let best = 0;
    [fold(mine, true), fold(mine, false)].forEach(function (a) {
      [fold(theirs, true), fold(theirs, false)].forEach(function (b) {
        let s = dice(a, b);
        const x = a.replace(/ /g, ''), y = b.replace(/ /g, '');
        const sh = x.length <= y.length ? x : y, lg = x.length <= y.length ? y : x;
        if (sh.length >= 6 && lg.indexOf(sh) === 0) s = Math.max(s, 0.8 + 0.2 * sh.length / lg.length);
        if (s > best) best = s;
      });
    });
    return best;
  }
  function hasName(haystack, name) {
    const h = ' ' + fold(haystack, false) + ' ', n = fold(name, false);
    if (!n) return false;
    if (h.indexOf(' ' + n + ' ') >= 0) return true;
    const last = n.split(' ').pop();
    return last.length >= 4 && h.indexOf(' ' + last + ' ') >= 0;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(sec) { return (sec < 1 ? String(sec) : String(Math.round(sec))) + 's'; }
  function byline(s) { return s.a + (s.f && s.f !== s.t ? ', ' + s.f : ''); }

  // ---------- storage ----------
  let store = { v: 1, help: false, mode: 'daily', genre: 'mix',
    stats: { daily: { played: 0, won: 0, dist: [0, 0, 0, 0, 0, 0], streak: 0, best: 0, lastWin: 0 }, free: { played: 0, won: 0, streak: 0, best: 0 } },
    daily: {}, cache: {} };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (raw && raw.v === 1) store = Object.assign(store, raw);
  } catch (e) { /* storage unavailable: play without saving */ }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {} }
  function today() { return Math.floor((Date.now() + IST_OFFSET) / DAY); }
  (function prune() {
    const t = today();
    Object.keys(store.daily).forEach(function (d) { if (+d < t - 3) delete store.daily[d]; });
    Object.keys(store.cache).forEach(function (k) { if (Date.now() - store.cache[k].ts > 7 * DAY) delete store.cache[k]; });
  })();

  // ---------- seeded order for the daily song ----------
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function dailyOrder(genre, day) {
    const pool = POOLS[genre], n = pool.length, no = day - EPOCH_DAY;
    const cycle = Math.floor(no / n), idx = ((no % n) + n) % n;
    const r = rng(hash('dhun:' + genre + ':' + cycle)), order = pool.slice();
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const tmp = order[i]; order[i] = order[j]; order[j] = tmp; }
    return order.slice(idx).concat(order.slice(0, idx));
  }

  // ---------- finding the official preview ----------
  let cbSeq = 0;
  function jsonp(url) {
    return new Promise(function (resolve, reject) {
      const name = '__dhun' + (++cbSeq), s = document.createElement('script');
      let done = false;
      const timer = setTimeout(function () { if (!done) { done = true; window[name] = function () {}; s.remove(); reject(new Error('timeout')); } }, 9000);
      window[name] = function (data) { if (done) return; done = true; clearTimeout(timer); delete window[name]; s.remove(); resolve(data); };
      s.onerror = function () { if (done) return; done = true; clearTimeout(timer); delete window[name]; s.remove(); reject(new Error('network')); };
      s.src = url + '&callback=' + name;
      document.head.appendChild(s);
    });
  }
  const PROVIDERS = [
    { name: 'Apple Music', search: function (q) {
        return jsonp('https://itunes.apple.com/search?term=' + encodeURIComponent(q) + '&country=IN&media=music&entity=song&limit=15').then(function (d) {
          return (d.results || []).map(function (r) { return { title: r.trackName, artist: r.artistName, album: r.collectionName, preview: r.previewUrl, link: r.trackViewUrl, art: r.artworkUrl100 }; });
        });
      } },
    { name: 'Deezer', search: function (q) {
        return jsonp('https://api.deezer.com/search?q=' + encodeURIComponent(q) + '&limit=15&output=jsonp').then(function (d) {
          return (d.data || []).map(function (r) { return { title: r.title, artist: r.artist && r.artist.name, album: r.album && r.album.title, preview: r.preview, link: r.link, art: r.album && r.album.cover_medium }; });
        });
      } }
  ];
  function pickBest(song, list, floor) {
    floor = floor || 0.8;
    let best = null, bestScore = 0;
    const own = fold(song.t + ' ' + song.a + ' ' + song.f, false);
    list.forEach(function (r) {
      if (!r.preview || !r.title) return;
      const sim = titleSim(song.t, r.title);
      const artistHit = song.artists.some(function (a) { return hasName(r.artist || '', a); });
      const filmHit = !!song.f && (fold((r.album || '') + ' ' + r.title, false).indexOf(fold(song.f, false)) >= 0);
      let score;
      if (sim >= 0.8 && (artistHit || filmHit)) score = sim + (artistHit ? 0.6 : 0) + (filmHit ? 0.2 : 0);
      else if (sim >= 0.95) score = sim - 0.1;
      else return;
      const label = (r.title + ' ' + (r.album || '')).toLowerCase().split(/[^a-z0-9-]+/).filter(function (w) { return own.indexOf(fold(w, false) || '~') < 0; }).join(' ');
      if (JUNK.test(label)) score -= 0.6;
      if (/\bdj\b/i.test(r.artist || '') && !/\bdj\b/i.test(song.a)) score -= 0.6;
      // a track tagged as from some other film is a recreation, not the original
      const fm = /from\s+["\u201c]([^"\u201d]+)/i.exec(r.title);
      if (fm && song.f && fold(fm[1], false).indexOf(fold(song.f, false)) < 0 && fold(song.f, false).indexOf(fold(fm[1], false)) < 0) score -= 0.6;
      if (score >= (artistHit ? floor : 0.8) && score > bestScore) { bestScore = score; best = r; r.weak = !artistHit; }
    });
    return best;
  }
  async function resolveSong(song) {
    const c = store.cache[song.id];
    if (c && c.preview) return c;
    const first = song.artists[0];
    const queries = (!FILM_GENRES[song.g] || !song.f || song.f === song.t)
      ? [song.t + ' ' + first, song.t]
      : [song.t + ' ' + song.f, song.t + ' ' + first, song.t];
    let unreachable = 0;
    for (const p of PROVIDERS) {
      if (p.down && Date.now() - p.down < 60000) { unreachable++; continue; }
      for (const q of queries) {
        let list;
        try { list = await p.search(q.replace(/[()?]/g, ' ')); } catch (e) { unreachable++; p.down = Date.now(); diag(p.name + ' search: ' + e.message); break; }
        const hit = pickBest(song, list);
        if (hit) { const rec = { preview: hit.preview, link: hit.link, art: hit.art, from: p.name, ts: Date.now(), title: hit.title, artist: hit.artist }; store.cache[song.id] = rec; save(); return rec; }
      }
    }
    throw new Error(unreachable >= PROVIDERS.length ? 'offline' : 'nomatch');
  }

  function appleLink(song) { return 'https://music.apple.com/in/search?term=' + encodeURIComponent(song.t + ' ' + song.artists[0]); }
  // Baked clip first (no search call, so it works on iPhones); live search only as a fallback.
  async function cue(song) {
    if (song.p && !song.pBad) {
      try { await Player.load(song.p); return { preview: song.p, link: appleLink(song), from: 'Apple Music' }; }
      catch (e) { song.pBad = true; diag('saved clip for ' + song.id + ': ' + e.message); }
    }
    const track = await resolveSong(song);
    try { await Player.load(track.preview); } catch (e) { diag('clip for ' + song.id + ': ' + e.message); throw new Error('nomatch'); }
    return track;
  }

  // ---------- audio ----------
  // All sound goes out through plain <audio> elements fed with in-memory WAV or MP3 data. iPhones silence the
  // Web Audio API when the page is backgrounded or the ringer is off, and it does not always come back; media
  // elements started from a tap do not have that problem. Web Audio is only used offline, to decode and render.
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  let decoder = null;
  function decodeCtx() { if (!decoder && OAC) { try { decoder = new OAC(2, 2, 44100); } catch (e) {} } return decoder; }
  const LEAD = 0.06, TAIL = 0.05;   // silence around every clip so the phone's audio start-up never eats the sound
  function wavUrl(chans, rate, from, count) {
    const n = chans.length, lead = Math.round(rate * LEAD), tail = Math.round(rate * TAIL), total = lead + count + tail;
    const bytes = new ArrayBuffer(44 + total * n * 2), v = new DataView(bytes);
    const str = function (o, t) { for (let k = 0; k < t.length; k++) v.setUint8(o + k, t.charCodeAt(k)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + total * n * 2, true); str(8, 'WAVE'); str(12, 'fmt '); v.setUint32(16, 16, true);
    v.setUint16(20, 1, true); v.setUint16(22, n, true); v.setUint32(24, rate, true); v.setUint32(28, rate * n * 2, true);
    v.setUint16(32, n * 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, total * n * 2, true);
    const out = new Int16Array(bytes, 44, total * n);
    const fin = Math.min(Math.floor(rate * 0.004), count >> 1), fout = Math.min(Math.floor(rate * 0.012), count >> 1);   // short fades so cuts do not click
    for (let c = 0; c < n; c++) {
      const ch = chans[c];
      for (let k = 0, o = lead * n + c; k < count; k++, o += n) {
        let x = ch[from + k] || 0;
        if (k < fin) x *= k / fin; else if (k >= count - fout) x *= (count - 1 - k) / fout;
        out[o] = x < -1 ? -32767 : x > 1 ? 32767 : x * 32767;
      }
    }
    return URL.createObjectURL(new Blob([bytes], { type: 'audio/wav' }));
  }
  let clipEl = null, fxEl = null;
  function audioEl(which) {
    const make = function () { const a = new Audio(); a.preload = 'auto'; a.setAttribute('playsinline', ''); return a; };
    if (which === 'clip') return clipEl || (clipEl = make());
    return fxEl || (fxEl = make());
  }
  function setSrc(a, url) { if (a._url !== url) { a.src = url; a._url = url; } else { try { a.currentTime = 0; } catch (e) {} } }

  // Preview audio is fetched and decoded once, then kept so later rounds start instantly.
  const BYTES = new Map(), DECODED = new Map(), TYPES = new Map();
  function trim(map, keep) { while (map.size > keep) map.delete(map.keys().next().value); }
  function getBytes(url) {
    if (!BYTES.has(url)) {
      const p = fetch(url).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); TYPES.set(url, r.headers.get('content-type') || 'audio/mp4'); return r.arrayBuffer(); });
      BYTES.set(url, p); p.catch(function () { BYTES.delete(url); }); trim(BYTES, 12);
    }
    return BYTES.get(url);
  }
  function getDecoded(url) {
    if (!DECODED.has(url)) {
      const p = getBytes(url).then(function (data) {
        const ctx = decodeCtx(); if (!ctx) throw new Error('no web audio');
        return new Promise(function (ok, bad) { const d = ctx.decodeAudioData(data.slice(0), ok, bad); if (d && d.catch) d.catch(bad); });
      }).then(function (buf) {
        // start at the first audible sample so a 0.1s clip is never silence
        const ch = buf.getChannelData(0), lim = Math.min(ch.length, buf.sampleRate * 4);
        let peak = 0, offset = 0; for (let i = 0; i < lim; i += 16) { const v = Math.abs(ch[i]); if (v > peak) peak = v; }
        const gate = Math.max(0.02, peak * 0.08);
        for (let k = 0; k < lim; k++) { if (Math.abs(ch[k]) > gate) { offset = Math.max(0, k / buf.sampleRate - 0.005); break; } }
        return { buf: buf, offset: offset };
      });
      DECODED.set(url, p); p.catch(function () { DECODED.delete(url); }); trim(DECODED, 3);
    }
    return DECODED.get(url);
  }

  const Player = {
    buf: null, el: null, a: null, offset: 0, urls: {}, timer: 0, raf: 0, turn: 0, playing: false, onstate: function () {}, ontick: function () {},
    async load(url) {
      this.stop(); this.buf = null; this.el = null; this.offset = 0;
      Object.keys(this.urls).forEach(function (k) { URL.revokeObjectURL(Player.urls[k]); }); this.urls = {};
      if (this.fullUrl) { URL.revokeObjectURL(this.fullUrl); this.fullUrl = null; }
      try {
        const d = await getDecoded(url);
        this.buf = d.buf; this.offset = d.offset; this.mode = 'buffer';
        // the untouched preview file, for playing the whole thing once the round is over
        try { this.fullUrl = URL.createObjectURL(new Blob([await getBytes(url)], { type: TYPES.get(url) || 'audio/mp4' })); } catch (e) {}
      } catch (e) {
        // preview could not be downloaded and decoded here: fall back to streaming it in a plain audio element
        this.buf = null;
        const el = new Audio(); el.preload = 'auto';
        const why = e && e.message;
        await new Promise(function (ok, bad) {
          const t = setTimeout(ok, 2500);   // iOS loads nothing before the first tap: no error by now means go
          const done = function () { clearTimeout(t); ok(); };
          el.addEventListener('loadedmetadata', done, { once: true });
          el.addEventListener('canplay', done, { once: true });
          el.addEventListener('error', function () { clearTimeout(t); bad(new Error('audio error (' + why + ')')); }, { once: true });
          el.src = url; el.load();
        });
        this.el = el; this.mode = 'element';
      }
    },
    ready() { return !!(this.buf || this.el); },
    // An exact-length WAV for this clip length, built once per song and length.
    clipUrl(dur) {
      const key = String(dur);
      if (!this.urls[key]) {
        const b = this.buf, chans = []; for (let c = 0; c < Math.min(2, b.numberOfChannels); c++) chans.push(b.getChannelData(c));
        const from = Math.floor(this.offset * b.sampleRate), count = Math.max(1, Math.min(Math.round(dur * b.sampleRate), b.length - from));
        this.urls[key] = wavUrl(chans, b.sampleRate, from, count);
      }
      return this.urls[key];
    },
    prepare(dur) { if (this.buf) { try { this.clipUrl(Math.min(dur, this.buf.duration - this.offset)); } catch (e) {} } },
    play(dur, whole) {
      this.stop();
      const self = this, turn = this.turn;
      if (this.buf) {
        const full = whole && this.fullUrl, lead = full ? 0 : LEAD;
        dur = full ? this.buf.duration : Math.min(dur, this.buf.duration - this.offset);
        const a = audioEl('clip');
        setSrc(a, full ? this.fullUrl : this.clipUrl(dur));
        this.a = a;
        const tick = function () { if (!self.playing || turn !== self.turn) return; self.ontick(Math.max(0, Math.min(dur, a.currentTime - lead)), dur); self.raf = requestAnimationFrame(tick); };
        a.onplaying = function () { if (turn !== self.turn || self.playing) return; self.playing = true; self.onstate(true); tick(); };
        a.onended = function () { if (turn === self.turn) self.stop(); };
        const p = a.play();   // called straight from the tap, with nothing awaited first
        if (p && p.catch) p.catch(function (e) {
          if (turn !== self.turn) return;
          diag('play: ' + (e && e.name)); clipEl = null; self.stop(); toast('Sound did not start. Tap play again.');
        });
        this.timer = setTimeout(function () { if (turn === self.turn) self.stop(); }, (dur + 4) * 1000);
      } else if (this.el) {
        const el = this.el;
        (async function () {
          try { el.currentTime = 0; } catch (e) {}
          try { await el.play(); } catch (e) { diag('play: ' + e.message); return; }
          // wait until sound is actually moving, so buffering does not eat a short clip
          await new Promise(function (ok) { const lim = Date.now() + 8000; (function w() { if (el.currentTime > 0.01 || Date.now() > lim || el.paused) ok(); else setTimeout(w, 15); })(); });
          if (el.paused || turn !== self.turn) return;
          const t0 = performance.now() - el.currentTime * 1000;
          self.timer = setTimeout(function () { self.stop(); }, dur * 1000);
          self.playing = true; self.onstate(true);
          (function tick() { if (!self.playing) return; self.ontick(Math.max(0, Math.min(dur, (performance.now() - t0) / 1000)), dur); self.raf = requestAnimationFrame(tick); })();
        })();
      }
    },
    stop() {
      this.turn++;
      if (this.a) { const a = this.a; this.a = null; a.onplaying = a.onended = null; try { a.pause(); } catch (e) {} }
      if (this.el) { try { this.el.pause(); } catch (e) {} }
      clearTimeout(this.timer); cancelAnimationFrame(this.raf);
      if (this.playing) { this.playing = false; this.onstate(false); }
    },
    length() { return this.buf ? this.buf.duration : (this.el && isFinite(this.el.duration) ? this.el.duration : 30); }
  };

  window.__dhun = {};
  // ---------- feedback: sound, vibration, reaction lines ----------
  // Reaction shown on the result card, one per clip length (edit freely).
  const REACT_WIN = [
    'Crorepati kaan! 0.1 second mein pakad liya.',
    'Aadha second. Kaan nahi, radar hai.',
    'Ek second, ek hi vaar.',
    'Teen second. Shaandaar, bas thoda warm-up laga.',
    'Saat second. Der aaye, durust aaye.',
    'Poore pandrah second. Bach gaye, boss.'
  ];
  const REACT_LOSE = ['Arre yaar. Yeh toh har shaadi mein bajta hai.', 'Gaya haath se. Kal phir aana.', 'Playlist update karne ka time aa gaya.'];
  const REACT_WRONG = ['Galat jawab.', 'Nahi re.', 'Yeh nahi tha, boss.', 'Kaan saaf karo, phir try karo.'];
  // Clip buckets. sounds/sounds.json lists the files in each bucket; one is picked at random each time.
  // A file that is listed but missing is skipped, and an empty bucket falls back to the built-in tune.
  const BUCKETS = { correct_fast: [], correct: [], wrong: [], out_of_tries: [] };
  const lastClip = {};
  fetch('sounds/sounds.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (cfg) {
    if (!cfg) return;
    Object.keys(BUCKETS).forEach(function (bucket) {
      (Array.isArray(cfg[bucket]) ? cfg[bucket] : []).forEach(function (file) {
        if (typeof file !== 'string' || !/^[\w .-]+\.(mp3|m4a|wav|ogg)$/i.test(file)) return;
        fetch('sounds/' + encodeURIComponent(file)).then(function (r) {
          return r.ok && /audio|octet/.test(r.headers.get('content-type') || '') ? r.blob() : null;
        }).then(function (blob) {
          if (blob) BUCKETS[bucket].push({ name: file, url: URL.createObjectURL(blob) });
        }).catch(function () {});
      });
    });
  }).catch(function () {});
  function pickClip(kind, level) {
    let bucket = kind === 'win' ? (level <= 2 ? 'correct_fast' : 'correct') : kind === 'lose' ? 'out_of_tries' : (kind === 'wrong' || kind === 'close') ? 'wrong' : null;
    if (!bucket) return null;
    if (bucket === 'correct_fast' && !BUCKETS.correct_fast.length) bucket = 'correct';
    const list = BUCKETS[bucket];
    if (!list.length) return null;
    let c = list[Math.floor(Math.random() * list.length)];
    if (list.length > 1 && c.name === lastClip[bucket]) c = list[(list.indexOf(c) + 1) % list.length];   // never the same clip twice running
    lastClip[bucket] = c.name;
    window.__dhun.fxPlayed = bucket + ':' + c.name;
    return c.url;
  }
  // Built-in tunes, rendered once into small WAVs when the page loads.
  function tone(ctx, t, freq, dur, type, vol, slideTo) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur + 0.03);
  }
  function scoreTune(ctx, t, kind, level) {
    if (kind === 'win') {
      // the faster the guess, the longer the fanfare
      const scale = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568, 2093], n = Math.max(3, 9 - level);
      for (let i = 0; i < n; i++) tone(ctx, t + i * 0.085, scale[Math.min(i, scale.length - 1)], 0.2, 'triangle', 0.2);
      const end = t + n * 0.085;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f) { tone(ctx, end, f, level <= 2 ? 0.9 : 0.5, 'triangle', 0.12); });
      if (level <= 2) for (let k = 0; k < 6; k++) tone(ctx, end + 0.1 + k * 0.07, 2093 + (k % 3) * 523, 0.07, 'square', 0.05);
    } else if (kind === 'lose') {
      [233.08, 220, 207.65].forEach(function (f, i) { tone(ctx, t + i * 0.3, f, 0.27, 'sawtooth', 0.13, f * 0.97); });
      tone(ctx, t + 0.9, 196, 0.8, 'sawtooth', 0.14, 150);
    } else if (kind === 'wrong') {
      tone(ctx, t, 196, 0.13, 'square', 0.1); tone(ctx, t + 0.14, 146.83, 0.22, 'square', 0.1);
    } else if (kind === 'close') {
      tone(ctx, t, 440, 0.12, 'triangle', 0.16); tone(ctx, t + 0.13, 392, 0.2, 'triangle', 0.16);
    }
  }
  const TUNES = {};
  function renderTune(name, kind, level) {
    if (!OAC) return;
    const rate = 44100, secs = kind === 'win' ? 2.2 : kind === 'lose' ? 1.9 : 0.5;
    let ctx; try { ctx = new OAC(1, Math.ceil(rate * secs), rate); } catch (e) { return; }
    scoreTune(ctx, 0.01, kind, level);
    const done = function (buf) { if (!TUNES[name] && buf) TUNES[name] = wavUrl([buf.getChannelData(0)], rate, 0, buf.length); };
    ctx.oncomplete = function (e) { done(e.renderedBuffer); };
    try { const p = ctx.startRendering(); if (p && p.then) p.then(done, function () {}); } catch (e) {}
  }
  setTimeout(function () {
    for (let l = 1; l <= 6; l++) renderTune('win-' + l, 'win', l);
    renderTune('lose', 'lose'); renderTune('wrong', 'wrong'); renderTune('close', 'close');
  }, 200);
  function stopFx() { if (fxEl) { try { fxEl.pause(); } catch (e) {} } }
  function playFx(kind, level) {
    const url = (store.memes === false ? null : pickClip(kind, level)) || TUNES[kind === 'win' ? 'win-' + level : kind];
    if (!url) return;
    stopFx();
    const a = audioEl('fx'); setSrc(a, url);
    const p = a.play();   // straight from the tap that made the guess
    if (p && p.catch) p.catch(function (e) { diag('effect: ' + (e && e.name)); fxEl = null; });
  }
  let hapticLabel = null;
  function haptic(pattern) {
    try {
      if (navigator.vibrate) { navigator.vibrate(pattern); return; }
      // iPhones have no vibration API; toggling a hidden switch control gives a tap on recent iOS
      if (!hapticLabel) {
        hapticLabel = document.createElement('label'); hapticLabel.setAttribute('aria-hidden', 'true'); hapticLabel.style.display = 'none';
        const sw = document.createElement('input'); sw.type = 'checkbox'; sw.setAttribute('switch', ''); hapticLabel.appendChild(sw); document.body.appendChild(hapticLabel);
      }
      let at = 0;
      pattern.forEach(function (ms, i) { if (i % 2 === 0) { setTimeout(function () { hapticLabel.click(); }, at); } at += ms + 40; });
    } catch (e) {}
  }
  function feedback(kind, level) {
    if (store.fx !== false) playFx(kind, level);
    if (store.haptics !== false) haptic(kind === 'win' ? [30, 50, 30, 50, 80] : kind === 'lose' ? [220, 90, 220] : kind === 'wrong' ? [140] : kind === 'close' ? [40, 70, 40] : [15]);
  }
  function pick(list, seed) { return list[seed % list.length]; }

  // ---------- game state ----------
  const $ = function (id) { return document.getElementById(id); };
  const G = { mode: store.mode, genre: store.genre, song: null, tries: [], done: false, won: false, track: null, phase: 'loading', seen: [], token: 0, picked: null };
  if (!POOLS[G.genre] || !POOLS[G.genre].length) G.genre = 'mix';

  function dailyRec(genre) { const d = today(); store.daily[d] = store.daily[d] || {}; return store.daily[d][genre]; }
  function persistDaily() {
    if (G.mode !== 'daily' || !G.song) return;
    const d = today(); store.daily[d] = store.daily[d] || {};
    store.daily[d][G.genre] = { sid: G.song.id, tries: G.tries, done: G.done, won: G.won };
    save();
  }

  // Picking songs for free play.
  // - store.hist remembers what has been played, across sessions and across genres (Mix shares songs with the rest),
  //   so a song does not come back until the songs not yet heard in that genre are used up.
  // - The order is shuffled with the browser's secure random source, then spaced so the same singer or film
  //   does not come up twice in a row.
  // - Today's daily songs are kept out, so free play never spoils a daily.
  function rand(n) {
    try { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; } catch (e) { return Math.floor(Math.random() * n); }
  }
  function shuffle(list) { for (let i = list.length - 1; i > 0; i--) { const j = rand(i + 1); const t = list[i]; list[i] = list[j]; list[j] = t; } return list; }
  function related(a, b) {
    if (a.f && b.f && fold(a.f) === fold(b.f)) return true;
    return a.artists.some(function (x) { return b.artists.some(function (y) { return fold(x) === fold(y); }); });
  }
  function spaceOut(list) {
    const out = [], rest = list.slice();
    while (rest.length) {
      let at = 0;
      for (let k = 0; k < Math.min(rest.length, 14); k++) {
        const clash = out.slice(-2).some(function (p) { return related(p, rest[k]); });
        if (!clash) { at = k; break; }
      }
      out.push(rest.splice(at, 1)[0]);
    }
    return out;
  }
  function dailyIdsToday() {
    const ids = {}, day = store.daily[today()] || {};
    LIVE_GENRES.forEach(function (g) { const rec = day[g.id]; const s = (rec && BY_ID[rec.sid]) || dailyOrder(g.id, today())[0]; if (s) ids[s.id] = 1; });
    return ids;
  }
  function buildQueue(genre) {
    const hist = store.hist || [], last = {}, dailies = dailyIdsToday();
    hist.forEach(function (id, i) { last[id] = i; });
    const pool = POOLS[genre].filter(function (s) { return !dailies[s.id] && (!G.song || s.id !== G.song.id); });
    const fresh = shuffle(pool.filter(function (s) { return !(s.id in last); }));
    // heard before: longest-ago first, shuffled in small groups so the order is not a replay of last time
    const heard = pool.filter(function (s) { return s.id in last; }).sort(function (a, b) { return last[a.id] - last[b.id]; });
    const older = [];
    for (let k = 0; k < heard.length; k += 8) shuffle(heard.slice(k, k + 8)).forEach(function (s) { older.push(s); });
    return spaceOut(fresh).concat(spaceOut(older));
  }
  const QUEUE = {};
  function queueFor(genre) {
    if (!QUEUE[genre] || QUEUE[genre].length < 6) QUEUE[genre] = buildQueue(genre);
    return QUEUE[genre];
  }
  function markPlayed(song) {
    const hist = store.hist = (store.hist || []).filter(function (id) { return id !== song.id; });
    hist.push(song.id); if (hist.length > 600) hist.splice(0, hist.length - 600);
    save();
    Object.keys(QUEUE).forEach(function (g) { QUEUE[g] = QUEUE[g].filter(function (s) { return s.id !== song.id; }); });   // drop it from every genre's queue
  }
  let aheadTimer = 0;
  function loadAhead() {
    clearTimeout(aheadTimer);
    aheadTimer = setTimeout(function () {
      const lite = navigator.connection && navigator.connection.saveData;
      const next = queueFor(G.genre).filter(function (s) { return s.p && !s.pBad && (!G.song || s.id !== G.song.id); }).slice(0, 3);
      next.forEach(function (s, i) { (i === 0 ? getDecoded(s.p) : getBytes(s.p)).catch(function () {}); });   // next one ready to play, two more downloaded
      if (lite) return;
      // one song for every other genre, download only, so switching genre is quick too
      LIVE_GENRES.forEach(function (g) {
        if (g.id === G.genre) return;
        const rec = G.mode === 'daily' ? dailyRec(g.id) : null;
        const s = G.mode === 'daily' ? (rec && BY_ID[rec.sid]) || dailyOrder(g.id, today())[0] : queueFor(g.id)[0];
        if (s && s.p && !s.pBad) getBytes(s.p).catch(function () {});
      });
    }, 400);
  }

  async function startRound() {
    const token = ++G.token;
    Player.stop();
    G.song = null; G.tries = []; G.done = false; G.won = false; G.track = null; G.phase = 'loading'; G.picked = null;
    let candidates;
    if (G.mode === 'daily') {
      const rec = dailyRec(G.genre);
      if (rec && BY_ID[rec.sid]) { candidates = [BY_ID[rec.sid]]; G.tries = rec.tries || []; G.done = !!rec.done; G.won = !!rec.won; }
      else {
        candidates = dailyOrder(G.genre, today());
        if (G.genre === 'mix') {
          const taken = {}; LIVE_GENRES.forEach(function (g) { if (g.id !== 'mix') { const d = dailyOrder(g.id, today())[0]; if (d) taken[d.id] = 1; } });
          candidates = candidates.filter(function (c) { return !taken[c.id]; });
        }
        candidates = candidates.slice(0, 8);
      }
    } else {
      candidates = queueFor(G.genre).slice(0, 8);
    }
    render();
    let offline = false;
    for (const song of candidates) {
      try {
        const track = await cue(song);
        if (token !== G.token) return;
        G.song = song; G.track = track; G.phase = 'ready';
        if (G.mode === 'free') { const q = QUEUE[G.genre], at = q ? q.indexOf(song) : -1; if (at > 0) q.splice(0, at); }   // drop any that failed before it
        markPlayed(song);
        persistDaily(); render(); loadAhead(); return;
      } catch (e) {
        if (token !== G.token) return;
        delete store.cache[song.id];
        if (e.message === 'offline') offline = true;
      }
    }
    G.phase = offline ? 'offline' : 'nomatch';
    render();
  }

  function clipLen() { return STEPS[Math.min(G.tries.length, MAX_TRIES - 1)]; }

  function judge(guess) {
    const s = G.song;
    if (guess.id === s.id) return { k: 'correct' };
    const sameSinger = guess.artists.filter(function (a) { return s.artists.some(function (b) { return fold(a) === fold(b); }); })[0];
    if (sameSinger) return { k: 'close', why: 'Right singer: ' + sameSinger };
    if (s.f && guess.f && fold(s.f) === fold(guess.f)) return { k: 'close', why: 'Right ' + (FILM_GENRES[s.g] ? 'film' : 'album') + ': ' + s.f };
    return { k: 'wrong' };
  }

  function addTry(t) {
    Player.stop();
    G.tries.push(t);
    if (t.k === 'correct') finish(true);
    else if (G.tries.length >= MAX_TRIES) finish(false);
    else { persistDaily(); render(); }
  }
  function guess(id) {
    if (G.done || G.phase !== 'ready') return;
    const g = BY_ID[id]; if (!g) return;
    if (G.tries.some(function (t) { return t.id === id; })) { toast('You already tried that one'); return; }
    const v = judge(g);
    G.picked = null;
    if (v.k !== 'correct' && G.tries.length + 1 < MAX_TRIES) feedback(v.k);
    addTry({ k: v.k, id: id, why: v.why || '' });
    if (v.k === 'close') toast(v.why + '. Wrong song.');
    else if (v.k === 'wrong' && !G.done) toast(pick(REACT_WRONG, G.tries.length + id.length));
  }
  function skip() { if (G.done || G.phase !== 'ready') return; G.picked = null; if (G.tries.length + 1 < MAX_TRIES) feedback('skip'); addTry({ k: 'skip' }); }

  function finish(won) {
    G.done = true; G.won = won;
    const n = G.tries.length;
    feedback(won ? 'win' : 'lose', n);
    if (G.mode === 'daily') {
      const st = store.stats.daily, d = today();
      st.played++;
      if (won) {
        st.won++; st.dist[n - 1]++;
        if (st.lastWin !== d) { st.streak = (st.lastWin === d - 1) ? st.streak + 1 : 1; st.lastWin = d; }
        if (st.streak > st.best) st.best = st.streak;
      }
      persistDaily();
    } else {
      const f = store.stats.free; f.played++;
      if (won) { f.won++; f.streak++; if (f.streak > f.best) f.best = f.streak; } else f.streak = 0;
      save();
    }
    render();
  }

  // ---------- rendering ----------
  function genreInfo(id) { return GENRES.filter(function (g) { return g.id === id; })[0]; }

  function renderPickers() {
    Array.prototype.forEach.call($('modes').children, function (b) { b.setAttribute('aria-selected', String(b.dataset.mode === G.mode)); });
    const day = store.daily[today()] || {};
    $('genres').innerHTML = LIVE_GENRES.map(function (g) {
      const rec = G.mode === 'daily' ? day[g.id] : null;
      const tick = rec && rec.done ? '<span class="tick" aria-label="' + (rec.won ? 'solved' : 'missed') + '">' + (rec.won ? '\u2713' : '\u2715') + '</span>' : '';
      return '<button role="tab" type="button" data-genre="' + g.id + '" aria-selected="' + (g.id === G.genre) + '">' + esc(g.name) + tick + '</button>';
    }).join('');
  }

  function renderTape() {
    const g = genreInfo(G.genre);
    $('tapeTitle').textContent = g.name;
    $('tapeSub').textContent = g.sub;
    $('tapeSide').textContent = G.mode === 'daily' ? 'Daily no. ' + (today() - EPOCH_DAY + 1) : 'Free play';
    const used = G.done ? 1 : G.tries.length / MAX_TRIES;
    $('spoolL').style.setProperty('--amt', String(1 - used));
    $('spoolR').style.setProperty('--amt', String(used));
    const open = G.done ? MAX_TRIES : G.tries.length + 1;
    $('ladder').innerHTML = STEPS.map(function (s, i) {
      const cls = (i < open ? 'open' : '') + (!G.done && i === G.tries.length ? ' now' : '');
      return '<li class="' + cls + '"><i></i><span>' + fmt(s) + '</span></li>';
    }).join('');
  }
  function mmss(t) { t = Math.floor(t); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }
  function paintProgress(t, total) {
    const cells = $('ladder').children, whole = G.done && total > 0;
    if (whole && Player.playing) $('playNote').textContent = mmss(t) + ' of ' + mmss(total);
    for (let i = 0; i < cells.length; i++) {
      const lo = i ? STEPS[i - 1] : 0, hi = STEPS[i];
      const f = whole ? Math.max(0, Math.min(1, t / total * cells.length - i)) : t <= lo ? 0 : t >= hi ? 1 : (t - lo) / (hi - lo);
      cells[i].firstChild.style.width = (f * 100) + '%';
      cells[i].classList.toggle('lit', f > 0.5);
    }
  }

  function renderPlay() {
    const b = $('play'), ready = G.phase === 'ready';
    b.disabled = !ready;
    $('icoPlay').hidden = Player.playing; $('icoStop').hidden = !Player.playing;
    b.setAttribute('aria-label', Player.playing ? 'Stop' : 'Play clip');
    if (G.phase === 'loading') { $('playTitle').textContent = 'Cueing the tape'; $('playNote').textContent = 'Finding the preview for this round.'; }
    else if (!ready) { $('playTitle').textContent = 'No clip loaded'; $('playNote').textContent = ''; }
    else if (G.done) { $('playTitle').textContent = Player.playing ? 'Playing the full preview' : 'Play the full ' + Math.round(Player.length()) + '-second preview'; if (!Player.playing) $('playNote').textContent = 'The whole clip, start to finish. For the whole song, use the links below.'; }
    else {
      $('playTitle').textContent = 'Play ' + fmt(clipLen());
      $('playNote').textContent = 'Try ' + (G.tries.length + 1) + ' of ' + MAX_TRIES + '. Replay as often as you like.';
    }
  }

  function renderHints() {
    const out = [];
    if (G.song && !G.done) {
      const misses = G.tries.length;
      if (misses >= 3) out.push('<span class="hint">Era <b>' + (Math.floor(G.song.y / 10) * 10) + 's</b></span>');
      if (misses >= 5) {
        if (FILM_GENRES[G.song.g] && G.song.f) out.push('<span class="hint">Film starts with <b>' + esc(G.song.f.replace(/^the /i, '').charAt(0).toUpperCase()) + '</b></span>');
        else out.push('<span class="hint">Singer starts with <b>' + esc(G.song.artists[0].charAt(0).toUpperCase()) + '</b></span>');
      }
    }
    $('hints').innerHTML = out.join('');
  }

  function renderTries() {
    let html = '';
    for (let i = 0; i < MAX_TRIES; i++) {
      const t = G.tries[i];
      if (!t) { html += '<li class="' + (!G.done && i === G.tries.length && G.phase === 'ready' ? 'next' : '') + '"><span class="t-main"></span><span class="t-len">' + fmt(STEPS[i]) + '</span></li>'; continue; }
      if (t.k === 'skip') { html += '<li class="skip"><span class="t-main"><span class="t-title">Skipped</span></span><span class="t-len">' + fmt(STEPS[i]) + '</span></li>'; continue; }
      const s = BY_ID[t.id] || { t: 'Unknown song', a: '' };
      const note = t.k === 'close' ? t.why : t.k === 'correct' ? 'Correct' : s.a;
      html += '<li class="' + t.k + '"><span class="t-main"><span class="t-title">' + esc(s.t) + '</span><span class="t-note">' + esc(note) + '</span></span><span class="t-len">' + fmt(STEPS[i]) + '</span></li>';
    }
    $('tries').innerHTML = html;
  }

  let countdownTimer = 0;
  function renderPanel() {
    clearInterval(countdownTimer);
    const p = $('panel');
    if (G.phase === 'loading') { p.innerHTML = ''; return; }
    if (G.phase === 'offline') {
      p.innerHTML = '<div class="notice"><h2>Can\'t reach the song previews</h2><p>Dhun streams its clips from Apple and Deezer, and neither answered. This happens offline, behind a strict network filter, or inside an app preview that blocks outside audio. Open this page in a regular browser tab, then try again.</p><p class="fine-dark">' + esc(DIAG.join(' / ')) + '</p><button class="btn" type="button" id="retry">Try again</button></div>';
      $('retry').onclick = startRound; return;
    }
    if (G.phase === 'nomatch') {
      p.innerHTML = '<div class="notice"><h2>No preview for these songs right now</h2><p>The preview service answered, but had no clip for this round\'s picks.</p><p class="fine-dark">' + esc(DIAG.join(' / ')) + '</p><button class="btn" type="button" id="retry">Pick another song</button></div>';
      $('retry').onclick = function () { if (G.mode === 'daily') { G.mode = 'free'; store.mode = 'free'; save(); } startRound(); }; return;
    }
    if (G.done) { renderResult(p); return; }
    const next = G.tries.length + 1 < MAX_TRIES ? 'Skip, hear ' + fmt(STEPS[G.tries.length + 1]) : 'Give up';
    p.innerHTML =
      '<div class="field"><label class="sr" for="q">Search for a song</label>' +
      '<input id="q" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Search a song, singer or film" role="combobox" aria-expanded="false" aria-controls="sug">' +
      '<ul class="suggest" id="sug" role="listbox" hidden></ul></div>' +
      '<div class="actions"><button class="btn ghost" type="button" id="skip">' + next + '</button><button class="btn" type="button" id="go" disabled>Lock in guess</button></div>';
    wireForm();
  }

  // The game can only play Apple's 30-second preview itself; the whole track lives in the streaming apps.
  function fullLinks(song) {
    const q = encodeURIComponent(song.t.replace(/\(.*?\)/g, '').trim() + ' ' + (FILM_GENRES[song.g] && song.f ? song.f : song.artists[0]));
    return [
      ['YouTube Music', 'https://music.youtube.com/search?q=' + q],
      ['YouTube', 'https://www.youtube.com/results?search_query=' + q],
      ['Spotify', 'https://open.spotify.com/search/' + q],
      ['Apple Music', 'https://music.apple.com/in/search?term=' + q]
    ];
  }
  function renderResult(p) {
    const s = G.song, n = G.tries.length, tr = G.track || {};
    const kicker = G.won ? 'Sahi jawab. You got it in ' + fmt(STEPS[n - 1]) + (n === 1 ? ', on the first try.' : ', on try ' + n + '.') : 'Not this time. The song was:';
    const art = tr.art ? '<img class="result-art" src="' + esc(tr.art) + '" alt="" onerror="this.remove()">' : '';
    const again = G.mode === 'daily' ? 'Keep going in free play' : 'Next song';
    const react = G.won ? REACT_WIN[n - 1] : pick(REACT_LOSE, s.t.length);
    p.innerHTML = '<div class="result"><p class="result-react">' + esc(react) + '</p><p class="result-kicker ' + (G.won ? 'win' : 'loss') + '">' + kicker + '</p>' +
      '<div class="result-song">' + art + '<div><h2 class="result-title">' + esc(s.t) + '</h2><p class="result-by">' + esc(s.a) + (s.f && s.f !== s.t ? '<br>' + esc(s.f) + ', ' + s.y : '<br>' + s.y) + '</p></div></div>' +
      '<div class="actions"><button class="btn ghost" type="button" id="share">Share result</button><button class="btn" type="button" id="again">' + again + '</button></div>' +
      '<div class="full"><p class="full-label">Hear the full song</p><div class="full-links">' + fullLinks(s).map(function (l) { return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + l[0] + '</a>'; }).join('') + '</div></div>' +
      '<p class="result-foot"><span></span>' +
      (G.mode === 'daily' ? '<span id="count"></span>' : '<span>Free play streak ' + store.stats.free.streak + '</span>') + '</p></div>';
    $('share').onclick = share;
    $('again').onclick = function () { if (G.mode === 'daily') setMode('free'); else startRound(); };
    if (G.mode === 'daily') {
      const tick = function () {
        const left = DAY - ((Date.now() + IST_OFFSET) % DAY), h = Math.floor(left / 3600000), m = Math.floor(left % 3600000 / 60000), sec = Math.floor(left % 60000 / 1000);
        const el = $('count'); if (!el) { clearInterval(countdownTimer); return; }
        el.textContent = 'Next daily in ' + h + 'h ' + String(m).padStart(2, '0') + 'm ' + String(sec).padStart(2, '0') + 's';
      };
      tick(); countdownTimer = setInterval(tick, 1000);
    }
  }

  let prepTimer = 0;
  function render() {
    renderPickers(); renderTape(); renderPlay(); renderHints(); renderPanel(); renderTries(); paintProgress(0);
    clearTimeout(prepTimer);
    if (G.phase === 'ready' && !G.done) prepTimer = setTimeout(function () { Player.prepare(clipLen()); }, 30);
  }

  // ---------- search box ----------
  const INDEX = SONGS.map(function (s) {
    return { s: s, t: fold(s.t), tw: fold(s.t).split(' '), aw: fold(s.a).split(' '), fw: fold(s.f).split(' ') };
  });
  function find(q) {
    const k = fold(q); if (k.length < 2) return [];
    const words = k.split(' '), out = [];
    INDEX.forEach(function (e) {
      let score = 0;
      for (const w of words) {
        let m = 0;
        if (e.tw.some(function (x) { return x.indexOf(w) === 0; })) m = 3;
        else if (e.t.replace(/ /g, '').indexOf(w) >= 0) m = 2;
        else if (e.aw.some(function (x) { return x.indexOf(w) === 0; })) m = 1.5;
        else if (e.fw.some(function (x) { return x.indexOf(w) === 0; })) m = 1;
        if (!m) return;
        score += m;
      }
      if (e.t.indexOf(k) === 0) score += 4;
      out.push([score - e.t.length * 0.01, e.s]);
    });
    out.sort(function (a, b) { return b[0] - a[0]; });
    return out.slice(0, 8).map(function (x) { return x[1]; });
  }

  function wireForm() {
    const q = $('q'), sug = $('sug'), go = $('go');
    let items = [], cur = -1;
    function close() { sug.hidden = true; q.setAttribute('aria-expanded', 'false'); cur = -1; }
    function paint() {
      if (!items.length) { sug.innerHTML = '<li class="none">No song by that name in Dhun yet.</li>'; }
      else sug.innerHTML = items.map(function (s, i) { return '<li role="option" data-id="' + s.id + '" aria-selected="' + (i === cur) + '"><span class="s-t">' + esc(s.t) + '</span><span class="s-a">' + esc(byline(s)) + '</span></li>'; }).join('');
      sug.hidden = false; q.setAttribute('aria-expanded', 'true');
    }
    function choose(s) { G.picked = s.id; q.value = s.t + ', ' + s.artists[0]; go.disabled = false; close(); }
    q.addEventListener('input', function () {
      G.picked = null; go.disabled = true; cur = -1;
      if (fold(q.value).length < 2) { close(); return; }
      items = find(q.value); paint();
    });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (sug.hidden || !items.length) return;
        e.preventDefault(); cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; paint();
        const el = sug.children[cur]; if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (!sug.hidden && items.length) choose(items[Math.max(cur, 0)]);
        else if (G.picked) guess(G.picked);
      } else if (e.key === 'Escape') close();
    });
    sug.addEventListener('mousedown', function (e) { e.preventDefault(); });
    sug.addEventListener('click', function (e) { const li = e.target.closest('li[data-id]'); if (li) choose(BY_ID[li.dataset.id]); });
    q.addEventListener('blur', function () { setTimeout(close, 150); });
    go.onclick = function () { if (G.picked) guess(G.picked); };
    $('skip').onclick = skip;
  }

  // ---------- share, stats, toast ----------
  function shareText() {
    const marks = { skip: '\u2B1B', wrong: '\uD83D\uDFE5', close: '\uD83D\uDFE8', correct: '\uD83D\uDFE9' };
    let row = G.tries.map(function (t) { return marks[t.k]; }).join('');
    for (let i = G.tries.length; i < MAX_TRIES; i++) row += '\u2B1C';
    const head = G.mode === 'daily' ? 'Dhun daily no. ' + (today() - EPOCH_DAY + 1) + ', ' + genreInfo(G.genre).name : 'Dhun free play, ' + genreInfo(G.genre).name;
    const line = G.won ? 'Named it from ' + fmt(STEPS[G.tries.length - 1]) : 'Missed it';
    const url = /^https?:/.test(location.protocol) ? '\n' + location.origin + location.pathname : '';
    return head + '\n' + row + '\n' + line + url;
  }
  async function share() {
    const text = shareText();
    try { if (navigator.share && /Mobi|Android|iPhone|iPad/.test(navigator.userAgent)) { await navigator.share({ text: text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text); toast('Result copied'); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {} ta.remove();
      toast(ok ? 'Result copied' : 'Copying is blocked here');
    }
  }
  function renderStats() {
    const d = store.stats.daily, f = store.stats.free, t = today();
    const streak = d.lastWin >= t - 1 ? d.streak : 0;
    const pct = d.played ? Math.round(100 * d.won / d.played) : 0;
    const top = Math.max(1, Math.max.apply(null, d.dist), d.played - d.won);
    const last = G.mode === 'daily' && G.done && G.won ? G.tries.length - 1 : -1;
    let bars = d.dist.map(function (c, i) { return '<div><span>' + fmt(STEPS[i]) + '</span><i class="' + (i === last ? 'hit' : '') + '" style="width:' + Math.max(8, 100 * c / top) + '%">' + c + '</i></div>'; }).join('');
    bars += '<div><span>Missed</span><i style="width:' + Math.max(8, 100 * (d.played - d.won) / top) + '%">' + (d.played - d.won) + '</i></div>';
    $('statsBody').innerHTML =
      '<p><b>Daily songs</b></p><div class="nums"><div><b>' + d.played + '</b><span>Played</span></div><div><b>' + pct + '%</b><span>Named</span></div><div><b>' + streak + '</b><span>Day streak</span></div><div><b>' + d.best + '</b><span>Best streak</span></div></div>' +
      '<p class="fine">Clip length you named each daily song from</p><div class="dist">' + bars + '</div>' +
      '<p><b>Free play</b></p><div class="nums"><div><b>' + f.played + '</b><span>Played</span></div><div><b>' + (f.played ? Math.round(100 * f.won / f.played) : 0) + '%</b><span>Named</span></div><div><b>' + f.streak + '</b><span>In a row</span></div><div><b>' + f.best + '</b><span>Best run</span></div></div>' +
      '<p class="fine">Stats live in this browser only.</p>';
  }
  let toastTimer = 0;
  function toast(msg) { const t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 2600); }

  // ---------- wiring ----------
  function setMode(m) { if (m === G.mode) return; G.mode = m; store.mode = m; save(); startRound(); }
  $('modes').addEventListener('click', function (e) { const b = e.target.closest('button[data-mode]'); if (b) setMode(b.dataset.mode); });
  $('genres').addEventListener('click', function (e) {
    const b = e.target.closest('button[data-genre]'); if (!b || b.dataset.genre === G.genre) return;
    G.genre = b.dataset.genre; store.genre = G.genre; save(); startRound();
  });
  $('play').addEventListener('click', function () {
    if (G.phase !== 'ready') return;
    if (Player.playing) { Player.stop(); return; }
    stopFx();
    Player.play(G.done ? Player.length() : clipLen(), G.done);
  });
  Player.onstate = function (on) { $('tape').classList.toggle('is-playing', on); renderPlay(); if (!on) paintProgress(0); };
  Player.ontick = function (t, total) { paintProgress(t, total); };
  document.addEventListener('keydown', function (e) {
    if (e.code === 'Space' && !/INPUT|TEXTAREA|BUTTON/.test(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { e.preventDefault(); $('play').click(); }
  });
  [['setFx', 'fx'], ['setMemes', 'memes'], ['setHaptics', 'haptics']].forEach(function (pair) {
    const box = $(pair[0]); if (!box) return;
    box.checked = store[pair[1]] !== false;
    box.addEventListener('change', function () { store[pair[1]] = box.checked; save(); syncSound(); });
  });
  function syncSound() { const m = $('setMemes'); if (m) { m.disabled = store.fx === false; m.closest('.switch-row').classList.toggle('off', store.fx === false); } }
  syncSound();
  function openDlg(d) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
  $('btnHelp').onclick = function () { openDlg($('dlgHelp')); };
  $('btnStats').onclick = function () { renderStats(); openDlg($('dlgStats')); };
  $('btnSound').onclick = function () { openDlg($('dlgSound')); };
  Array.prototype.forEach.call(document.querySelectorAll('dialog'), function (d) {
    d.addEventListener('click', function (e) { if (e.target === d || e.target.hasAttribute('data-close')) { if (d.close) d.close(); else d.removeAttribute('open'); } });
  });

  Object.assign(window.__dhun, { player: Player, buildQueue: buildQueue, tunes: TUNES, buckets: BUCKETS, decoded: DECODED, bytes: BYTES, queue: QUEUE, store: function () { return store; }, G: G, SONGS: SONGS, POOLS: POOLS, pickBest: pickBest, find: find, dailyOrder: dailyOrder, fold: fold, shareText: shareText });

  // ---------- maintenance tools: ?resolve bakes clip addresses, ?verify checks them ----------
  const tool = /[?&](resolve|verify)\b/.exec(location.search);
  if (tool) {
    document.body.innerHTML = '<pre id="out" style="white-space:pre-wrap;word-break:break-all;font:12px/1.35 monospace;padding:8px;margin:0"></pre>';
    const out = $('out'), sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    const arg = function (k, d) { const m = new RegExp('[?&]' + k + '=(\\d+)').exec(location.search); return m ? +m[1] : d; };
    const only = /[?&]only=([\w,]+)/.exec(location.search);
    const from = arg('from', 0), to = arg('to', SONGS.length), list = only ? only[1].split(',').map(function (id) { return BY_ID[id]; }).filter(Boolean) : SONGS.slice(from, to);
    if (tool[1] === 'resolve') (async function () {
      let okN = 0; const miss = [];
      for (let i = 0; i < list.length; i++) {
        const s = list[i]; document.title = 'R ' + (i + 1) + '/' + list.length;
        const first = s.artists[0];
        const qs = (!FILM_GENRES[s.g] || !s.f || s.f === s.t) ? [s.t + ' ' + first, s.t] : [s.t + ' ' + s.f, s.t + ' ' + first, s.t];
        let hit = null, weak = null;
        for (const q of qs) {
          let res = null;
          for (let tryN = 0; tryN < 4 && !res; tryN++) {
            try { res = await PROVIDERS[0].search(q.replace(/[()?]/g, ' ')); } catch (e) { await sleep(25000); }
            await sleep(3100);
          }
          if (res) hit = pickBest(s, res, 1.3);
          if (hit && hit.weak) { weak = weak || hit; hit = null; }
          if (hit) break;
        }
        const flag = hit ? '' : '?';
        hit = hit || weak;
        if (hit) { okN++; out.textContent += s.id + ":'" + compress(hit.preview) + "',//" + flag + String(hit.title).slice(0, 30) + '~' + String(hit.artist).slice(0, 16) + '\n'; }
        else miss.push(s.id + ' ' + s.t);
      }
      out.textContent += 'DONE ' + okN + ' ok, missing: ' + miss.join('; ') + '\n'; document.title = 'R DONE';
    })();
    else (async function () {
      const withP = list.filter(function (s) { return s.p; }), bad = []; let n = 0;
      try { const r = await fetch(withP[0].p); const b = await r.arrayBuffer(); out.textContent += 'cors fetch ok ' + b.byteLength + '\n'; } catch (e) { out.textContent += 'cors fetch FAIL ' + e.message + '\n'; }
      const q = withP.slice();
      await Promise.all([0, 1, 2, 3, 4, 5].map(async function () {
        while (q.length) {
          const s = q.shift();
          const ok = await new Promise(function (res) { const a = new Audio(); const t = setTimeout(function () { res(false); }, 15000); a.onloadedmetadata = function () { clearTimeout(t); res(a.duration > 5); }; a.onerror = function () { clearTimeout(t); res(false); }; a.preload = 'metadata'; a.src = s.p; });
          if (!ok) bad.push(s.id); document.title = 'V ' + (++n) + '/' + withP.length;
        }
      }));
      out.textContent += 'DONE checked ' + withP.length + ', bad: ' + bad.join(' ') + '\n'; document.title = 'V DONE';
    })();
    return;
  }

  startRound();
  if (!store.help) { store.help = true; save(); openDlg($('dlgHelp')); }
})();
