const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..');
const clip = fs.readFileSync(path.join(__dirname, '..', 'test-clip.mp3'));
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'songs.js'), 'utf8');
const { CATALOGUE } = new Function(src + ';return {GENRES,CATALOGUE}')();
const ALL = []; for (const g in CATALOGUE) CATALOGUE[g].forEach(r => ALL.push({ t: r[0], a: r[1], f: r[2], y: r[3], g }));
const low = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

const server = http.createServer((req, res) => {
  if (req.url.startsWith('/sounds/')) { const f = path.join(ROOT, req.url.split('?')[0]); if (fs.existsSync(f)) { res.setHeader('content-type', f.endsWith('.json') ? 'application/json' : 'audio/mpeg'); return res.end(fs.readFileSync(f)); } res.statusCode = 404; return res.end('no'); }
  res.setHeader('content-type', 'text/html; charset=utf-8'); res.end(fs.readFileSync(path.join(ROOT, 'index.html')));
});
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };

async function makePage(browser, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', e => errors.push(String(e))); page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|CORS|ERR_FAILED/.test(m.text())) errors.push(m.text()); });
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') return route.continue();
    if (u.hostname === 'itunes.apple.com') {
      if (opts.itunesDown) return route.abort();
      const term = low(u.searchParams.get('term')), cb = u.searchParams.get('callback');
      const hits = ALL.filter(s => term.includes(low(s.t.replace(/\(.*?\)/g, ''))));
      const results = [];
      hits.forEach((s, i) => {
        // decoys first, the way real results sometimes rank
        results.push({ trackName: s.t + ' (Karaoke Version)', artistName: 'Karaoke Stars', collectionName: 'Bollywood Karaoke', previewUrl: 'https://audio-ssl.itunes.apple.com/decoy.m4a', trackViewUrl: 'https://music.apple.com/in/x' });
        results.push({ trackName: s.f && s.g !== 'indie' ? `${s.t} (From "${s.f}")` : s.t, artistName: s.a.replace(/, /g, ' & '), collectionName: s.f ? s.f + ' (Original Motion Picture Soundtrack)' : s.t + ' - Single', previewUrl: 'https://audio-ssl.itunes.apple.com/ok/' + i + '.m4a', trackViewUrl: 'https://music.apple.com/in/album/x', artworkUrl100: 'https://is1-ssl.mzstatic.com/a.jpg' });
      });
      if (opts.noMatch) results.length = 0;
      return route.fulfill({ contentType: 'text/javascript', body: `${cb}(${JSON.stringify({ resultCount: results.length, results })})` });
    }
    if (u.hostname === 'api.deezer.com') {
      if (opts.deezerDown) return route.abort();
      const term = low(u.searchParams.get('q')), cb = u.searchParams.get('callback');
      const hits = ALL.filter(s => term.includes(low(s.t.replace(/\(.*?\)/g, ''))));
      const data = hits.map(s => ({ title: s.t, artist: { name: s.artists ? s.artists[0] : s.a.split(',')[0] }, album: { title: s.f || s.t, cover_medium: '' }, preview: 'https://cdnt-preview.dzcdn.net/ok.mp3', link: 'https://www.deezer.com/track/1' }));
      return route.fulfill({ contentType: 'text/javascript', body: `${cb}(${JSON.stringify({ data })})` });
    }
    if (/itunes\.apple\.com|dzcdn\.net/.test(u.hostname)) {
      if (u.pathname.includes('decoy') || opts.audioDown) return route.abort();
      const headers = opts.noCors ? {} : { 'access-control-allow-origin': '*' };
      return route.fulfill({ contentType: 'audio/mpeg', headers, body: clip });
    }
    return route.abort(); // fonts, artwork
  });
  return { page, errors, ctx };
}

(async () => {
  await new Promise(r => server.listen(8765, r));
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  const URL0 = 'http://localhost:8765/';
  const shot = (page, name) => page.screenshot({ path: path.join(__dirname, name + '.png'), fullPage: true });

  // ---- 1. daily game: skip, wrong, close, correct ----
  let { page, errors } = await makePage(browser);
  await page.goto(URL0);
  ok(await page.locator('#dlgHelp[open]').count() === 1, 'help opens on first visit');
  await shot(page, '01-help');
  await page.click('#dlgHelp [data-close]');
  await page.waitForFunction(() => window.__dhun.G.phase === 'ready', null, { timeout: 15000 });
  const info = await page.evaluate(() => ({ id: __dhun.G.song.id, t: __dhun.G.song.t, a: __dhun.G.song.artists[0], f: __dhun.G.song.f, from: __dhun.G.track.from, preview: __dhun.G.track.preview }));
  console.log('daily song:', JSON.stringify(info));
  ok(!info.preview.includes('decoy'), 'karaoke decoy rejected, real track chosen');
  ok(await page.textContent('#playTitle') === 'Play 0.1s', 'first clip is 0.1s');
  await shot(page, '02-start');
  // play a clip and see it stop by itself
  await page.click('#play');
  const wasPlaying = await page.waitForFunction(() => document.getElementById('tape').classList.contains('is-playing'), null, { timeout: 2000 }).then(() => true, () => false);
  const stopped = await page.waitForFunction(() => !document.getElementById('tape').classList.contains('is-playing'), null, { timeout: 2000 }).then(() => true, () => false);
  ok(wasPlaying && stopped, '0.1s clip plays then stops on its own');
  const mode = await page.evaluate(() => ({ buf: !!document.querySelector('#play') && true }));
  // skip
  await page.click('#skip');
  ok(await page.textContent('#playTitle') === 'Play 0.5s', 'skip opens the 0.5s clip');
  // wrong guess: a song sharing neither singer nor film
  const picks = await page.evaluate(() => {
    const s = __dhun.G.song, f = __dhun.fold;
    const shares = x => x.artists.some(a => s.artists.some(b => f(a) === f(b)));
    const wrong = __dhun.SONGS.find(x => x.id !== s.id && !shares(x) && f(x.f) !== f(s.f));
    const close = __dhun.SONGS.find(x => x.id !== s.id && (shares(x) || (s.f && f(x.f) === f(s.f))));
    return { wrong: wrong.t, close: close ? close.t : null, right: s.t };
  });
  async function guess(title) {
    await page.fill('#q', title);
    await page.waitForSelector('#sug li[data-id]');
    const first = await page.textContent('#sug li[data-id] .s-t');
    await page.click('#sug li[data-id]');
    await page.click('#go');
    return first;
  }
  await page.fill('#q', picks.wrong.slice(0, 5));
  await page.waitForSelector('#sug li');
  await shot(page, '03-suggest');
  ok(await guess(picks.wrong) === picks.wrong, 'search finds exact title first');
  ok(await page.locator('#tries li.wrong').count() === 1, 'wrong guess marked');
  ok(await page.evaluate(() => new Promise(r => setTimeout(() => r(window.__dhun.buckets.wrong.length === 9 && window.__dhun.buckets.correct_fast.length === 3 && window.__dhun.buckets.out_of_tries.length === 3 && window.__dhun.buckets.correct.length === 1 && /^wrong:/.test(window.__dhun.fxPlayed)), 300))), 'wrong guess plays a clip from the wrong bucket; listed-but-missing files are skipped');
  if (picks.close) { await guess(picks.close); ok(await page.locator('#tries li.close').count() === 1, 'same-singer or same-film guess marked close'); }
  else await page.click('#skip');
  ok((await page.locator('#hints .hint').count()) === 1, 'era hint shows after three misses');
  await shot(page, '04-midgame');
  await page.fill('#q', picks.wrong); await page.waitForSelector('#sug li[data-id]'); await page.click('#sug li[data-id]'); await page.click('#go');
  ok(await page.locator('#tries li.wrong').count() === 1, 'repeat guess is refused');
  await guess(picks.right);
  ok(await page.locator('#tries li.correct').count() === 1 && await page.locator('.result-kicker.win').count() === 1, 'correct guess wins');
  // sound switches: meme clips off falls back to the tune, action sounds off is silent
  await page.evaluate(() => { __dhun.fxPlayed = null; });
  ok((await page.textContent('.result-title')) === picks.right, 'result shows the song');
  await shot(page, '05-won');
  await page.click('#share');
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  console.log(copied.replace(/\n/g, ' | '));
  ok(/Dhun daily no\. \d+/.test(copied) && copied.includes('\u{1F7E9}'), 'share text copied');
  await page.click('#btnStats');
  ok((await page.textContent('#statsBody .nums b')) === '1', 'stats count the game');
  await shot(page, '06-stats');
  await page.click('#dlgStats [data-close]');
  // full preview after the round
  await page.click('#play'); await page.waitForTimeout(900);
  ok(await page.evaluate(() => document.getElementById('tape').classList.contains('is-playing')), 'full preview keeps playing after the round');
  ok(await page.evaluate(() => __dhun.player.a && __dhun.player.a.duration > 25), 'post-round play is the whole preview, not the 15s clip');
  ok(/^0:0\d of 0:30$/.test(await page.textContent('#playNote')), 'post-round play shows elapsed time out of the full 30 seconds');
  ok(await page.locator('.full-links a').count() === 4 && (await page.getAttribute('.full-links a', 'href')).startsWith('https://music.youtube.com/search?q='), 'result card links to the full song in four apps');
  await page.click('#play');
  // reload: daily state restored
  await page.reload();
  await page.waitForFunction(() => window.__dhun.G.phase === 'ready');
  ok(await page.locator('.result-kicker.win').count() === 1 && await page.locator('#dlgHelp[open]').count() === 0, 'daily result survives a reload');
  ok(await page.locator('#genres .tick').count() === 1, 'genre chip shows the solved tick');
  // another genre daily, lose by skipping six times
  await page.click('#genres button[data-genre="retro"]');
  await page.waitForFunction(() => window.__dhun.G.phase === 'ready' && __dhun.G.genre === 'retro' && !__dhun.G.done);
  for (let i = 0; i < 6; i++) await page.click('#skip');
  ok(await page.locator('.result-kicker.loss').count() === 1, 'six skips ends the round as a miss');
  ok(await page.evaluate(() => __dhun.G.song.g === 'retro'), 'retro daily picks a retro song');
  await shot(page, '07-lost');
  // sound settings
  await page.click('#btnSound'); await page.click('#setMemes'); await page.click('#dlgSound [data-close]');
  ok(await page.evaluate(() => __dhun.store().memes === false), 'meme clips switch is saved');
  ok(await page.evaluate(() => Object.keys(__dhun.tunes).length === 9), 'all nine built-in tunes are rendered');
  await shot(page, '10-sound');
  // free play
  await page.click('#again');
  await page.waitForFunction(() => window.__dhun.G.phase === 'ready' && __dhun.G.mode === 'free' && !__dhun.G.done);
  const s1 = await page.evaluate(() => __dhun.G.song.id);
  for (let i = 0; i < 6; i++) await page.click('#skip');
  await page.click('#again');
  await page.waitForFunction(id => window.__dhun.G.phase === 'ready' && !__dhun.G.done && __dhun.G.song.id !== id, s1);
  ok(true, 'free play serves a new song each round');
  ok(await page.evaluate(() => new Promise(r => setTimeout(() => { const q = __dhun.queue[__dhun.G.genre]; r(q.length >= 3 && __dhun.decoded.has(q[0].p) && __dhun.bytes.has(q[1].p) && __dhun.bytes.has(q[2].p)); }, 1200))), 'next song is decoded and the two after are downloaded ahead');
  const t0 = Date.now(); for (let i = 0; i < 6; i++) await page.click('#skip'); await page.click('#again');
  await page.waitForFunction(() => window.__dhun.G.phase === 'ready' && !__dhun.G.done);
  const instant = await page.evaluate(() => document.getElementById('playTitle').textContent);
  ok(instant === 'Play 0.1s', 'preloaded next song is ready without a loading state');
  // backgrounding the page marks audio stale; the next tap still plays
  await page.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); Object.defineProperty(document, 'hidden', { value: false, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  await page.click('#skip'); await page.click('#play');
  const woke = await page.waitForFunction(() => document.getElementById('tape').classList.contains('is-playing'), null, { timeout: 2000 }).then(() => true, () => false);
  const wokeEnd = await page.waitForFunction(() => !document.getElementById('tape').classList.contains('is-playing'), null, { timeout: 3000 }).then(() => true, () => false);
  ok(woke && wokeEnd, 'clip still plays after the page was backgrounded');
  // keyboard: arrow + enter
  const right = await page.evaluate(() => __dhun.G.song.t);
  await page.fill('#q', right); await page.waitForSelector('#sug li[data-id]');
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await page.keyboard.press('Enter');
  ok(await page.locator('.result-kicker.win').count() === 1, 'keyboard-only guess works');
  ok(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.join(' ; ') : ''));
  await page.context().close();

  // ---- 2. preview host without CORS: falls back to the audio element ----
  ({ page, errors } = await makePage(browser, { noCors: true }));
  await page.goto(URL0); await page.click('#dlgHelp [data-close]');
  await page.waitForFunction(() => window.__dhun.G.phase === 'ready', null, { timeout: 20000 });
  await page.click('#skip'); await page.click('#play');
  const p1 = await page.waitForFunction(() => document.getElementById('tape').classList.contains('is-playing'), null, { timeout: 3000 }).then(() => true, () => false);
  const p2 = !(await page.waitForFunction(() => !document.getElementById('tape').classList.contains('is-playing'), null, { timeout: 3000 }).then(() => true, () => false));
  ok(p1 && !p2, 'no-CORS fallback: 0.5s clip plays through the audio element and stops');
  ok(errors.length === 0, 'no page errors in fallback' + (errors.length ? ': ' + errors.join(' ; ') : ''));
  await page.context().close();

  // ---- 3. iTunes down: Deezer backup ----
  ({ page, errors } = await makePage(browser, { itunesDown: true }));
  await page.goto(URL0); await page.click('#dlgHelp [data-close]');
  await page.waitForFunction(() => window.__dhun.G.phase === 'ready', null, { timeout: 20000 });
  ok(await page.evaluate(() => !!__dhun.G.song.p && __dhun.G.track.preview === __dhun.G.song.p), 'saved clip plays with the search service unreachable (the iPhone case)');
  await page.context().close();

  // ---- 4. everything blocked: clear message ----
  ({ page, errors } = await makePage(browser, { itunesDown: true, deezerDown: true, audioDown: true }));
  await page.goto(URL0); await page.click('#dlgHelp [data-close]');
  await page.waitForFunction(() => window.__dhun.G.phase === 'offline', null, { timeout: 60000 });
  ok(await page.locator('.notice h2').count() === 1, 'blocked network shows the explanation and a retry');
  await shot(page, '08-offline');
  await page.context().close();

  // ---- 5. desktop layout ----
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }); const dp = await ctx.newPage();
  await dp.route('**/*', r => (new URL(r.request().url()).hostname === 'localhost') ? r.continue() : r.abort());
  await dp.goto(URL0); await dp.click('#dlgHelp [data-close]'); await dp.waitForTimeout(300);
  await dp.screenshot({ path: path.join(__dirname, '09-desktop.png') });

  await browser.close(); server.close();
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
