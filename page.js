// The page around the game: downloads and unpacks it, lets people pick a match while they wait, streams
// the music, and keeps hold of the mouse. The game's side is Web.cs and Gully.jslib.
(() => {
  const $ = s => document.querySelector(s), pack = window.PACK, canvas = $('#unity-canvas'), cover = $('#cover');
  let unity = null, ready = false, picked = -1;

  // ---------------------------------------------------------------- layout: the same scale the game gives its interface
  const fit = () => document.documentElement.style.setProperty('--u', Math.sqrt(innerWidth / 1920 * innerHeight / 1080) + 'px');
  addEventListener('resize', fit); fit();

  function note(words, label, act) {
    $('#note p').textContent = words; const b = $('#note button'); b.textContent = label; b.onclick = () => act(b); $('#note').classList.add('show');
  }

  // ---------------------------------------------------------------- who can play
  const phone = matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches;
  if (phone) {
    note('This one needs a keyboard and a mouse. Open it on a laptop.', navigator.share ? 'Send the link' : 'Copy the link', async b => {
      try { if (navigator.share) await navigator.share({ title: 'Gully FC', url: location.href }); else { await navigator.clipboard.writeText(location.href); b.textContent = 'Copied'; } } catch { }
    });
    return;
  }
  const glTest = document.createElement('canvas').getContext('webgl2');
  if (!glTest || !window.DecompressionStream) { note('This browser is too old for the game. Update it, or open the link in Chrome.', 'Try again', () => location.reload()); return; }
  glTest.getExtension('WEBGL_lose_context')?.loseContext();

  // ---------------------------------------------------------------- download: packed files, unpacked by the browser as they arrive, kept for next time
  let form = 'gz'; try { new DecompressionStream('brotli'); form = 'br'; } catch { }
  const bar = $('.bar'); let got = 0, shown = 0;
  const total = Object.values(pack.files).reduce((n, f) => n + f[form], 0);
  const fill = x => { shown = Math.max(shown, x); bar.style.clipPath = `inset(0 ${(100 - shown * 100).toFixed(1)}% 0 0)`; bar.setAttribute('aria-valuenow', Math.round(shown * 100)); };
  const store = window.caches ? caches.open('gully-fc').catch(() => null) : Promise.resolve(null);
  async function open(name) {
    const url = `Build/${name}.${form}`, keep = await store; let r = await keep?.match(url);
    for (let go = 0; !r; go++) {
      try { r = await real(url); if (!r.ok) throw new Error(r.status + ' ' + url); if (keep) keep.put(url, r.clone()).catch(() => { }); }
      catch (e) { r = null; if (go > 2) throw e; await new Promise(f => setTimeout(f, 800 * (go + 1))); }
    }
    const count = new TransformStream({ transform(c, out) { got += c.byteLength; fill(got / total * .9); out.enqueue(c); } });
    return new Response(r.body.pipeThrough(count).pipeThrough(new DecompressionStream(form === 'br' ? 'brotli' : 'gzip')), { headers: { 'Content-Type': name.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream', 'Content-Length': pack.files[name].raw } });
  }
  const real = window.fetch.bind(window), coming = {};
  for (const name in pack.files) (coming[name] = open(name)).catch(lost);
  window.fetch = (what, how) => { const name = String(what?.url ?? what).split('/').pop(); if (!coming[name]) return real(what, how); const r = coming[name]; delete coming[name]; return r; };
  store.then(async keep => { if (keep) for (const r of await keep.keys()) if (!Object.keys(pack.files).some(n => r.url.includes(n))) keep.delete(r); }).catch(() => { });
  function lost(e) { console.error(e); if (!ready) note('The download stopped. Check the connection.', 'Try again', () => location.reload()); }

  // ---------------------------------------------------------------- sound: nothing plays while the tab is hidden, or before the first click
  const contexts = [], Plain = window.AudioContext;
  window.AudioContext = class extends Plain { constructor(o) { super(o); contexts.push(this); } };
  document.addEventListener('visibilitychange', () => { for (const c of contexts) document.hidden ? c.suspend() : c.resume(); });

  // Songs are cut to whole bars, with a little of the far end added on each side, so that the loop has no gap.
  const music = (() => {
    const PAD = .1; let ctx, soft, live = [], want = null, turn = 0, level = [0, 0], cut = 22000;
    function wake() {
      if (!ctx) { ctx = new AudioContext({ latencyHint: 'playback' }); soft = ctx.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = cut; soft.connect(ctx.destination); if (want) play(); }
      if (ctx.state === 'suspended' && !document.hidden) ctx.resume();
    }
    for (const e of ['pointerdown', 'pointerup', 'keydown']) addEventListener(e, wake, true);
    async function load(name) { const raw = await (await real(`music/${name}.m4a`)).arrayBuffer(); return new OfflineAudioContext(2, 1, 32000).decodeAudioData(raw); }
    async function play() {
      const mine = ++turn, names = want.filter(Boolean); for (const s of live) s.node.stop(); live = [];
      let songs; try { songs = await Promise.all(names.map(load)); } catch (e) { console.warn(e); return; }
      if (mine !== turn) return;
      const at = ctx.currentTime + .1;
      live = songs.map((song, i) => {
        const node = ctx.createBufferSource(), gain = ctx.createGain(); node.buffer = song; node.loop = true; node.loopStart = PAD; node.loopEnd = song.duration - PAD > 0 ? PAD + pack.songs[names[i]] : 0;
        gain.gain.value = 0; gain.gain.setTargetAtTime(level[i], at, .5); node.connect(gain).connect(soft); node.start(at, PAD); return { node, gain };
      });
    }
    return {
      put(bed, tune) { want = [bed, tune]; if (ctx) play(); },
      levels(a, b, c) {
        const was = level; level = [a, b]; if (!ctx) { cut = c; return; }
        live.forEach((s, i) => { if (Math.abs(was[i] - level[i]) > .0005) s.gain.gain.setTargetAtTime(level[i], ctx.currentTime, .05); });
        if (Math.abs(c - cut) > 1) { cut = c; soft.frequency.setTargetAtTime(c, ctx.currentTime, .02); }
      },
      get state() { return { state: ctx?.state, live: live.length, level, cut, t: ctx?.currentTime }; }
    };
  })();

  // ---------------------------------------------------------------- the mouse
  let wanted = false, held = false, nag = 0; const hint = $('#hint');
  const nudge = () => { clearTimeout(nag); if (wanted && !held) nag = setTimeout(() => hint.classList.add('show'), 500); else hint.classList.remove('show'); };
  document.addEventListener('pointerlockchange', () => { const had = held; held = !!document.pointerLockElement; if (had && !held && wanted) unity?.SendMessage('Interface', 'Unlocked'); nudge(); });
  // Safari only gives the mouse away inside the click itself, and Chrome not for a second after Esc. The game asks a
  // frame later, so a refusal is no error: the hint comes up, and the next press takes the mouse right here.
  const ask = canvas.requestPointerLock.bind(canvas);
  const grab = canvas.requestPointerLock = how => { try { return Promise.resolve(ask(how)).catch(nudge); } catch { nudge(); return Promise.resolve(); } };
  canvas.addEventListener('pointerdown', () => { if (wanted && !held) grab(); });
  addEventListener('contextmenu', e => e.preventDefault());

  // ---------------------------------------------------------------- picking a match, before or after the game is here
  const walls = [...document.querySelectorAll('.mode')], go = $('#go'), word = $('#go span'), street = $('.street');
  const look = m => { street.classList.toggle('look1', m === 1); street.classList.toggle('look0', m === 0); };
  let last = 2;      // the wall you are on is fresh paint, as in the game
  for (const b of walls) { const m = +b.dataset.mode; b.addEventListener('pointerenter', () => { if (picked < 0) look(last = m); }); b.addEventListener('focus', () => { if (picked < 0) look(last = m); }); b.addEventListener('click', () => pick(m)); }
  go.addEventListener('click', () => pick(picked < 0 ? last : picked));
  function pick(m) { picked = m; look(m); if (ready && unity) start(); else word.textContent = 'Loading'; }
  function start() { cover.classList.add('away'); canvas.focus(); if (picked >= 0) { grab(); unity.SendMessage('Interface', 'FromPage', picked); } picked = -1; for (const b of [...walls, go]) b.tabIndex = -1; }
  function open_() {
    if (!ready || !unity) return; fill(1);
    // A browser only gives the mouse away just after a click. Picked long ago: ask for one more.
    if (picked >= 0 && navigator.userActivation && !navigator.userActivation.isActive) { word.textContent = 'Kick off'; return; }
    start();
  }

  window.Gully = {
    music,
    ready() { ready = true; performance.mark('gully-ready'); open_(); },
    playing(on) { wanted = on; nudge(); },
    async fullscreen() {
      if (document.fullscreenElement) { document.exitFullscreen(); return; }
      try { await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); await navigator.keyboard?.lock?.(['Escape']); } catch { }
    }
  };

  // A browser may turn down something optional, such as one sound or the mouse. Unity would stop the match with a pop-up for that.
  addEventListener('unhandledrejection', e => { if (e.reason instanceof DOMException && /^(NotSupported|NotAllowed|Abort)Error$/.test(e.reason.name)) { console.warn('Turned down:', e.reason.name, e.reason.message); e.preventDefault(); e.stopImmediatePropagation(); } });

  const loader = document.createElement('script'); loader.src = `Build/${pack.loader}`; loader.onerror = lost;
  loader.onload = () => createUnityInstance(canvas, {
    dataUrl: 'Build/' + pack.data, frameworkUrl: 'Build/' + pack.framework, codeUrl: 'Build/' + pack.code,
    companyName: 'Gully FC', productName: 'Gully FC', productVersion: pack.version, devicePixelRatio: Math.min(devicePixelRatio, 2),
    showBanner: (words, kind) => (kind === 'error' ? lost : console.warn)(words)
  }, p => { if (p > .9) fill(.9 + (p - .9)); }).then(u => { unity = window.Gully.unity = u; open_(); }, lost);
  document.body.append(loader);
})();
