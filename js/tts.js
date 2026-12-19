/* Read-aloud engine using the browser's built-in speech synthesis (works offline with system voices).
   - Text is split into sentence spans (.s) by the renderer.
   - Play starts from: selected text > sentence you clicked > where you paused > first sentence on screen.
   - Pause remembers the sentence; Stop resets. Reading follows and highlights the current sentence. */
window.TTS = (() => {
  const synth = window.speechSynthesis;
  const ok = !!synth && 'SpeechSynthesisUtterance' in window;
  let units = [], idx = -1, cursor = null, playing = false, token = 0, startOffset = 0, current = null;
  let rate = 1, voiceName = '', follow = true, onState = () => {}, lastError = '', silentEnds = 0;
  try { rate = +localStorage.getItem('bf.rate') || 1; voiceName = localStorage.getItem('bf.voice') || ''; } catch (e) {}

  const root = () => document.getElementById('view');
  const collect = () => { units = [...root().querySelectorAll('.s')]; };
  const norm = t => t.replace(/\s+/g, ' ');
  const textOf = el => { const c = el.cloneNode(true); c.querySelectorAll('.cite,.noread').forEach(x => x.remove()); return norm(c.textContent).trim(); };

  function voices() { return ok ? synth.getVoices() : []; }
  function pickVoice() {
    const vs = voices(); if (!vs.length) return null;
    return vs.find(v => v.name === voiceName) || vs.find(v => /^en(-|_)/i.test(v.lang) && v.default) || vs.find(v => /^en/i.test(v.lang)) || vs[0];
  }
  function mark(el) {
    document.querySelectorAll('#view .s.speaking').forEach(x => x.classList.remove('speaking'));
    if (!el) return;
    el.classList.add('speaking');
    if (follow) {
      const r = el.getBoundingClientRect();
      if (r.top < 80 || r.bottom > innerHeight - 110) el.scrollIntoView({block:'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    }
  }
  function setCursor(el) {
    document.querySelectorAll('#view .s.cursor').forEach(x => x.classList.remove('cursor'));
    cursor = el; if (el) el.classList.add('cursor');
    onState();
  }
  function speakNext(my) {
    if (my !== token) return;
    if (idx >= units.length) { stop(); return; }
    const el = units[idx];
    let t = textOf(el);
    if (startOffset) { t = t.slice(startOffset).trim(); startOffset = 0; }
    if (!t) { idx++; return speakNext(my); }
    mark(el);
    const u = new SpeechSynthesisUtterance(t);
    const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = document.documentElement.lang || 'en-US';
    u.rate = rate;
    let started = false;
    u.onstart = () => { started = true; silentEnds = 0; };
    u.onend = () => {
      if (my !== token) return;
      // Some environments have no working voice: 'end' fires instantly without 'start'. Don't race through the page.
      if (!started && ++silentEnds >= 3) { pause(); lastError = 'No speech output. Check device volume and installed voices, or try Chrome, Edge or Safari.'; onState(); return; }
      idx++; speakNext(my);
    };
    u.onerror = e => {
      if (my !== token) return;
      if (e.error === 'interrupted' || e.error === 'canceled') return;
      if (e.error === 'not-allowed') { pause(); lastError = 'The browser blocked speech. Press play again.'; onState(); return; }
      idx++; speakNext(my);
    };
    current = u; // keep a reference so it isn't garbage-collected mid-sentence (Chrome)
    synth.speak(u);
  }
  function startAt(i, offset = 0) {
    if (!ok) return;
    collect(); if (!units.length) return;
    token++; const my = token;
    synth.cancel();
    idx = Math.max(0, Math.min(i, units.length - 1)); startOffset = offset; playing = true; lastError = ''; silentEnds = 0;
    setCursor(null); onState();
    setTimeout(() => speakNext(my), 60); // Chrome sometimes drops speech issued right after cancel()
  }
  function selectionStart() {
    const sel = getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    const r = sel.getRangeAt(0);
    const node = r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentElement;
    let el = node && node.closest && node.closest('.s');
    if (!el || !root().contains(el)) {
      // selection started outside a sentence: take the first sentence inside the selection
      collect(); el = units.find(u => sel.containsNode(u, true)); if (!el) return null;
      return {el, offset:0};
    }
    const pre = document.createRange(); pre.selectNodeContents(el); pre.setEnd(r.startContainer, r.startOffset);
    const frag = pre.cloneContents(); frag.querySelectorAll && frag.querySelectorAll('.cite,.noread').forEach(x => x.remove());
    const full = textOf(el);
    let off = norm(frag.textContent).replace(/^\s+/, '').length;
    while (off > 0 && full[off - 1] && full[off - 1] !== ' ') off--; // snap back to start of word
    return {el, offset: off};
  }
  function firstVisible() {
    collect();
    return Math.max(0, units.findIndex(u => { const r = u.getBoundingClientRect(); return r.bottom > 70 && r.top < innerHeight; }));
  }
  function play() {
    if (!ok) return;
    const s = selectionStart();
    if (s) { collect(); const i = units.indexOf(s.el); getSelection().removeAllRanges(); return startAt(i, s.offset); }
    if (cursor && root().contains(cursor)) { collect(); return startAt(units.indexOf(cursor)); }
    if (idx >= 0 && units[idx] && root().contains(units[idx])) return startAt(idx);
    startAt(firstVisible());
  }
  function pause() { token++; synth && synth.cancel(); playing = false; onState(); } // idx kept so Play resumes this sentence
  function stop() { token++; synth && synth.cancel(); playing = false; idx = -1; mark(null); setCursor(null); onState(); }
  function toggle() { playing ? pause() : play(); }
  function step(d) { collect(); const base = idx >= 0 ? idx : (cursor ? units.indexOf(cursor) : firstVisible()); startAt(base + d); }
  function readElement(container) { collect(); const first = container.querySelector('.s'); if (first) startAt(units.indexOf(first)); }
  function clickSentence(el) { if (playing) { collect(); startAt(units.indexOf(el)); } else { idx = -1; setCursor(el); } }
  function setRate(r) { rate = r; try { localStorage.setItem('bf.rate', r); } catch (e) {} if (playing) startAt(idx); }
  function setVoice(n) { voiceName = n; try { localStorage.setItem('bf.voice', n); } catch (e) {} if (playing) startAt(idx); }
  function reset() { stop(); units = []; cursor = null; lastError = ''; }
  function status() {
    const el = playing ? units[idx] : (cursor || (idx >= 0 ? units[idx] : null));
    return {ok, playing, rate, voiceName, follow, error: lastError, label: el ? textOf(el).slice(0, 70) : ''};
  }
  return {ok, voices, play, pause, stop, toggle, step, readElement, clickSentence, setCursor, setRate, setVoice, reset, status,
          setFollow: f => { follow = f; }, onChange: f => { onState = f; }, pickVoice};
})();
