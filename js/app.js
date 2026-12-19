/* Best Friend 4 U — app shell: routing, rendering, child profiles, progress, citations, printing, player UI. */
{
const $ = s => document.querySelector(s);
const view = $('#view');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const bandById = Object.fromEntries(BF.bands.map(b => [b.id, b]));
const framed = (() => { try { return window.top !== window.self; } catch (e) { return true; } })();
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let installEvt = null;

/* ---------- citations & speakable text ---------- */
let refNums = new Map();
const citeHTML = ids => ids.split(',').map(id => id.trim()).filter(id => BF.refs[id]).map(id => {
  if (!refNums.has(id)) refNums.set(id, refNums.size + 1);
  return `<button class="cite-b" data-ref="${id}" aria-label="Source ${refNums.get(id)}: ${esc(BF.refs[id].a)} ${BF.refs[id].y}">${refNums.get(id)}</button>`;
}).join('');
const withCites = t => esc(t).replace(/\[([a-z0-9_,\s]+)\]/gi, (m, ids) => `<sup class="cite">${citeHTML(ids)}</sup>`);
const idsIn = t => [...String(t).matchAll(/\[([a-z0-9_,\s]+)\]/gi)].flatMap(m => m[1].split(',').map(s => s.trim()));
const splitSentences = t => t.split(/(?<=[.!?]["”')]?)\s+(?=["“(]?[A-Z0-9])/);
const say = t => splitSentences(t).map(s => `<span class="s">${withCites(s)}</span>`).join(' ');
const sayH = t => `<span class="s">${esc(t)}</span>`;
const gradeBadge = g => `<span class="grade g${g}" title="${esc(BF.grades[g].text)}">${g === 'M' ? 'Myth' : 'Evidence ' + g} · ${esc(BF.grades[g].label)}</span>`;

/* ---------- children & progress ---------- */
const kids = () => store.get('bf.kids', []);
const activeKid = () => { const id = store.get('bf.active', null); return kids().find(k => k.id === id) || null; };
const parseDate = s => { const [y, m, d] = (s || '').split('-').map(Number); return y ? new Date(y, m - 1, d) : null; };
const monthsOld = dob => { const b = parseDate(dob); if (!b) return null; const n = new Date(); let m = (n.getFullYear() - b.getFullYear()) * 12 + n.getMonth() - b.getMonth(); if (n.getDate() < b.getDate()) m--; return m; };
const ageText = m => m == null ? '' : m < 0 ? 'not born yet' : m < 24 ? `${m} month${m === 1 ? '' : 's'}` : `${Math.floor(m / 12)} years${m % 12 ? ', ' + (m % 12) + ' mo' : ''}`;
const bandFor = m => m == null ? null : BF.bands.find(b => m >= b.from && m < b.to) || (m < 0 ? BF.bands[0] : BF.bands[BF.bands.length - 1]);
const done = () => store.get('bf.done', {});
const bandProgress = b => { const d = done(); const n = b.secs.filter(s => d[b.id + '/' + s.id]).length; return [n, b.secs.length]; };

/* ---------- small illustrations ---------- */
const heroArt = () => {
  const kidsArt = [[60, 0.45, '#ff5a3c'], [150, 0.6, '#0e4d4f'], [245, 0.75, '#ff5a3c'], [345, 0.88, '#0e4d4f'], [450, 1, '#ff5a3c'], [555, 1.12, '#0e4d4f']];
  const labels = ['0–1', '1–3', '3–5', '6–8', '9–11', '12–15'];
  return `<svg class="hero-art" viewBox="0 0 620 300" role="img" aria-label="Six children growing taller from baby to teen, walking along a path">
  <path d="M10 270 C150 250 260 285 380 262 S560 240 615 250" fill="none" stroke="var(--ink)" stroke-opacity=".18" stroke-width="22" stroke-linecap="round"/>
  ${kidsArt.map(([x, s, c], i) => { const h = 170 * s, top = 255 - h; return `<g>
    <ellipse cx="${x}" cy="262" rx="${30 * s + 6}" ry="7" fill="var(--ink)" opacity=".12"/>
    <rect x="${x - 25 * s}" y="${top + 42 * s}" width="${50 * s}" height="${h - 42 * s - 6}" rx="${20 * s}" fill="${c}"/>
    <circle cx="${x}" cy="${top + 22 * s}" r="${21 * s}" fill="#f2c9a0"/>
    <circle cx="${x}" cy="${top + 22 * s}" r="${21 * s}" fill="none" stroke="var(--ink)" stroke-opacity=".25"/>
    <path d="M${x - 8 * s} ${top + 27 * s} q${8 * s} ${7 * s} ${16 * s} 0" stroke="#3a2a20" stroke-width="2" fill="none"/>
    <circle cx="${x - 7 * s}" cy="${top + 18 * s}" r="2.2" fill="#3a2a20"/><circle cx="${x + 7 * s}" cy="${top + 18 * s}" r="2.2" fill="#3a2a20"/>
    <text x="${x}" y="292" text-anchor="middle" class="art-l">${labels[i]}</text></g>`; }).join('')}
  </svg>`;
};
const icon = {
  play: '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
  stop: '<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5L9 12l11 7z"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5l11 7-11 7z"/></svg>',
  ear: '<svg viewBox="0 0 24 24"><path d="M3 10v4h4l5 4V6L7 10zm13.5 2A4.5 4.5 0 0014 8v8a4.5 4.5 0 002.5-4zM14 3.2v2.1a7 7 0 010 13.4v2.1a9 9 0 000-17.6z"/></svg>',
  print: '<svg viewBox="0 0 24 24"><path d="M6 2h12v6H6zM4 9h16a2 2 0 012 2v6h-4v5H6v-5H2v-6a2 2 0 012-2zm4 8v3h8v-5H8z"/></svg>'
};

/* ---------- views ---------- */
function tipOfDay(b) {
  const pool = b.secs.flatMap(s => [s.tryit, ...(s.do || [])].filter(Boolean).map(t => ({t, s})));
  const d = new Date(); const n = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate();
  return pool[n % pool.length];
}
function kidCard(k) {
  const m = monthsOld(k.dob), b = bandFor(m), act = activeKid()?.id === k.id;
  const [n, t] = b ? bandProgress(b) : [0, 1];
  return `<article class="kid ${act ? 'on' : ''}">
    <div class="kid-top"><h3>${esc(k.name)}</h3><span class="muted">${ageText(m)}${k.sex ? ' · ' + (k.sex === 'boy' ? 'boy' : 'girl') : ''}</span></div>
    ${b ? `<p>Guide: <b>${esc(b.name)} (${esc(b.range)})</b></p>
    <div class="bar"><i style="width:${Math.round(100 * n / t)}%"></i></div><p class="muted small">${n} of ${t} topics done</p>
    <div class="btns"><a class="btn" href="#age-${b.id}" data-kid="${esc(k.id)}">Open guide</a>
    <button class="btn ghost" data-edit="${esc(k.id)}">Edit</button></div>` : ''}
  </article>`;
}
function renderHome() {
  const ks = kids(), a = activeKid() || ks[0];
  const b = a ? bandFor(monthsOld(a.dob)) : null;
  const tip = b ? tipOfDay(b) : null;
  view.innerHTML = `
  <section class="hero band-sun"><div class="wrap hero-in">
    <div><h1>${sayH('Raise them with the best of what science knows.')}</h1>
    <p class="lead">${say('Research-backed guides for every age from birth to 15: what to do, what to avoid, and the studies behind each tip. Press play to listen, click any sentence to start there, and print worksheets to use with your child.')}</p>
    <div class="btns"><a class="btn big" href="#${b ? 'age-' + b.id : 'children'}">${b ? 'Continue: ' + esc(b.name) + ' guide' : 'Add your child'}</a><a class="btn ghost big" href="#principles">The 10 core principles</a></div></div>
    ${heroArt()}</div></section>
  ${tip ? `<section class="wrap today"><div class="today-in"><span class="kicker">Try this today${a ? ' with ' + esc(a.name) : ''}</span><p class="today-t">${say(tip.t)}</p><a href="#age-${b.id}" data-jump="${tip.s.id}">From: ${esc(tip.s.t)}</a></div></section>` : ''}
  <section class="wrap"><h2 class="h2">${sayH('Choose an age')}</h2>
    <div class="ages">${BF.bands.map(x => { const [n, t] = bandProgress(x); return `<a class="age" href="#age-${x.id}"><b>${esc(x.range)}</b><span>${esc(x.name)}</span><span class="bar"><i style="width:${Math.round(100 * n / t)}%"></i></span></a>`; }).join('')}</div>
  </section>
  <section class="wrap"><h2 class="h2">${sayH('Activities for brain, speech and skills')}</h2>
    <p>${say('Step-by-step exercises for indoors and outdoors, each with what to do, why it matters for your child and what you get as a parent.')}</p>
    <div class="ages">${BF.bands.map(x => { const l = actsFor(x.id), dn = l.filter(a => done()['act/' + a.id]).length; return `<a class="age" href="#acts-${x.id}"><b>${esc(x.range)}</b><span>${l.length} activities${dn ? ' · ' + dn + ' done' : ''}</span></a>`; }).join('')}</div>
  </section>
  <section class="wrap"><h2 class="h2">${sayH('Your children')}</h2>
    <div class="kids">${ks.map(kidCard).join('')}<a class="kid add" href="#children">+ Add a child</a></div>
  </section>
  <section class="band-teal"><div class="wrap grades">
    <h2 class="h2">${sayH('How to read the evidence grades')}</h2>
    <div class="glist">${Object.entries(BF.grades).map(([g, x]) => `<div>${gradeBadge(g)}<p>${say(x.text)}</p></div>`).join('')}</div>
    <p class="small">${say('Every claim links to its source. Click a small number to see what the study found and to look it up. This app is educational and does not replace advice from your doctor or a qualified professional.')}</p>
  </div></section>`;
}
function renderChildren(editId) {
  const ks = kids(), k = ks.find(x => x.id === editId) || {id: '', name: '', dob: '', sex: ''};
  view.innerHTML = `<section class="wrap narrow"><h1 class="h1">${editId ? 'Edit child' : 'Add a child'}</h1>
  <p>${say('The app uses your child\'s age to open the right guide. If you choose boy or girl, research findings for that sex are highlighted in each guide (all findings stay visible). Everything stays in this browser on this device: nothing is uploaded.')}</p>
  <form id="kidform" class="form">
    <label>First name or nickname<input id="k-name" required maxlength="40" value="${esc(k.name)}" autocomplete="off"></label>
    <label>Date of birth (or due date)<input id="k-dob" type="date" required value="${esc(k.dob)}"></label>
    <fieldset><legend>Highlight research for</legend>
      <label class="radio"><input type="radio" name="k-sex" id="k-boy" value="boy" ${k.sex === 'boy' ? 'checked' : ''}> Boy</label>
      <label class="radio"><input type="radio" name="k-sex" id="k-girl" value="girl" ${k.sex === 'girl' ? 'checked' : ''}> Girl</label>
      <label class="radio"><input type="radio" name="k-sex" id="k-none" value="" ${!k.sex ? 'checked' : ''}> Don't specify</label>
    </fieldset>
    <p class="small muted">${say('Why no race or ethnicity field? Research on culture and race (for example, talking openly about race, cultural pride and earlier puberty in some groups) is shown to every family, because it is useful to all parents.')}</p>
    <div class="btns"><button class="btn big" type="submit">Save</button>${editId ? `<button class="btn ghost" type="button" id="k-del">Remove</button>` : ''}<a class="btn ghost" href="#home">Cancel</a></div>
  </form>
  ${ks.length ? `<h2 class="h2">Saved children</h2><div class="kids">${ks.map(kidCard).join('')}</div>` : ''}</section>`;
  $('#kidform').addEventListener('submit', e => {
    e.preventDefault();
    const rec = {id: k.id || 'k' + Date.now(), name: $('#k-name').value.trim(), dob: $('#k-dob').value, sex: document.querySelector('input[name="k-sex"]:checked')?.value || ''};
    const list = kids().filter(x => x.id !== rec.id); list.push(rec); store.set('bf.kids', list); store.set('bf.active', rec.id);
    const b = bandFor(monthsOld(rec.dob)); location.hash = b ? 'age-' + b.id : 'home';
  });
  $('#k-del')?.addEventListener('click', () => { store.set('bf.kids', kids().filter(x => x.id !== k.id)); location.hash = 'home'; });
}
function refList(ids) {
  const u = [...new Set(ids)].filter(id => BF.refs[id]);
  if (!u.length) return '';
  return `<details class="refs"><summary>Research behind this (${u.length})</summary><ol>${u.map(id => { const r = BF.refs[id]; return `<li value="${refNums.get(id) || ''}"><button class="linkish" data-ref="${id}">${esc(r.a)} (${r.y}). ${esc(r.t)}.</button> <span class="muted">${esc(r.s)}</span></li>`; }).join('')}</ol></details>`;
}
function renderBand(id) {
  const b = bandById[id]; if (!b) return renderHome();
  const kid = activeKid(), sex = kid && bandFor(monthsOld(kid.dob))?.id === id ? kid.sex : (kid?.sex || '');
  const d = done(); const [n, t] = bandProgress(b);
  const sec = s => {
    const ids = [...s.p, ...(s.do || []), ...(s.dont || []), ...(s.help || []), s.tryit || ''].flatMap(idsIn);
    const pr = (s.pr || []).map(x => BF.printById[x]).filter(Boolean);
    return `<article class="sec" id="sec-${s.id}">
    <header class="sec-h"><h2>${sayH(s.t)}</h2>${gradeBadge(s.g)}
      <div class="sec-tools noprint"><button class="btn ghost sm" data-listen="sec-${s.id}">${icon.ear} Listen</button>
      <label class="chk"><input type="checkbox" data-done="${b.id}/${s.id}" ${d[b.id + '/' + s.id] ? 'checked' : ''}> Done</label></div></header>
    ${s.p.map(p => `<p>${say(p)}</p>`).join('')}
    <div class="dd">
      ${s.do ? `<div class="do"><h3>${sayH('Do')}</h3><ul>${s.do.map(x => `<li>${say(x)}</li>`).join('')}</ul></div>` : ''}
      ${s.dont ? `<div class="dont"><h3>${sayH('Avoid')}</h3><ul>${s.dont.map(x => `<li>${say(x)}</li>`).join('')}</ul></div>` : ''}
    </div>
    ${s.tryit ? `<div class="try"><h3>${sayH('Try this')}</h3><p>${say(s.tryit)}</p></div>` : ''}
    ${s.help ? `<div class="help"><h3>${sayH('Get help if')}</h3><ul>${s.help.map(x => `<li>${say(x)}</li>`).join('')}</ul></div>` : ''}
    ${pr.length ? `<div class="prs noprint">${pr.map(p => `<a class="chip" href="#print-${p.id}">${icon.print} ${esc(p.t)}</a>`).join('')}</div>` : ''}
    ${refList(ids)}</article>`;
  };
  refNums = new Map();
  const introH = say(b.intro), topH = b.top.map(x => `<li>${say(x)}</li>`).join(''); // number header citations first
  const body = b.secs.map(sec).join('');
  const col = (key, title) => `<div class="dcol ${sex && sex + 's' === key ? 'hl' : ''}"><h3>${sayH(title)}${sex && sex + 's' === key ? ' <span class="tag noread">your child</span>' : ''}</h3><ul>${b.diff[key].map(x => `<li>${say(x)}</li>`).join('')}</ul></div>`;
  const diffIds = [...b.diff.boys, ...b.diff.girls, ...b.diff.culture].flatMap(idsIn);
  const diff = `<article class="sec diff" id="sec-diff"><header class="sec-h"><h2>${sayH('Boys, girls, culture and race: what research shows')}</h2>
    <div class="sec-tools noprint"><button class="btn ghost sm" data-listen="sec-diff">${icon.ear} Listen</button></div></header>
    <p class="note">${say('These are average differences between groups. The differences within any group are far larger than the differences between groups, so use these as things to watch for, not as predictions about your child.')}</p>
    <div class="dcols">${col('boys', 'Boys')}${col('girls', 'Girls')}<div class="dcol wide"><h3>${sayH('Culture, race and ethnicity')}</h3><ul>${b.diff.culture.map(x => `<li>${say(x)}</li>`).join('')}</ul></div></div>
    ${refList(diffIds)}</article>`;
  const prs = [...new Set(b.secs.flatMap(s => s.pr || []))];
  view.innerHTML = `
  <section class="band-sun"><div class="wrap band-head">
    <div><span class="kicker">${esc(b.range)}</span><h1>${sayH(b.name)}</h1>
    ${kid ? `<p class="muted">Viewing for ${esc(kid.name)}, ${ageText(monthsOld(kid.dob))}. <a href="#children">Change</a></p>` : ''}
    <p class="lead">${introH}</p>
    <div class="btns noprint"><button class="btn big" data-listen="view">${icon.play} Listen from the start</button><button class="btn ghost" id="print-guide">${icon.print} Print this guide</button>${prs.length ? `<button class="btn ghost" id="print-all" data-ids="${prs.join(',')}">${icon.print} Print all ${prs.length} worksheets</button>` : ''}<a class="btn ghost" href="#acts-${b.id}">${actsFor(b.id).length} activities for this age →</a></div></div>
    <aside class="top3"><h2>${sayH('If you only remember three things')}</h2><ol>${topH}</ol>
      <div class="bar big"><i style="width:${Math.round(100 * n / t)}%"></i></div><p class="small">${n} of ${t} topics marked done</p></aside>
  </div></section>
  <nav class="wrap scroll toc noprint" aria-label="Topics">${b.secs.map(s => `<button class="chip ${d[b.id + '/' + s.id] ? 'ok' : ''}" data-jump="${s.id}">${esc(s.t)}</button>`).join('')}<button class="chip" data-jump="diff">Boys, girls &amp; culture</button></nav>
  <div class="wrap content">${body}${diff}</div>
  <nav class="wrap pager noprint">${(() => { const i = BF.bands.indexOf(b); return `${i > 0 ? `<a class="btn ghost" href="#age-${BF.bands[i - 1].id}">← ${esc(BF.bands[i - 1].range)}</a>` : '<span></span>'}${i < BF.bands.length - 1 ? `<a class="btn ghost" href="#age-${BF.bands[i + 1].id}">${esc(BF.bands[i + 1].range)} →</a>` : ''}`; })()}</nav>`;
  $('#print-guide').addEventListener('click', () => printNow(null));
  $('#print-all')?.addEventListener('click', e => printNow(e.currentTarget.dataset.ids.split(',').map(x => BF.printById[x].html()).join('')));
}
function renderPrinciples() {
  refNums = new Map();
  view.innerHTML = `<section class="band-sun"><div class="wrap"><span class="kicker">All ages</span><h1>${sayH('The 10 core principles')}</h1>
    <p class="lead">${say('Across hundreds of studies and the best-tested parenting programs, the same ideas keep coming back. They apply from the first day to the fifteenth birthday and beyond.')}</p>
    <div class="btns noprint"><button class="btn big" data-listen="view">${icon.play} Listen</button><button class="btn ghost" id="print-guide">${icon.print} Print</button></div></div></section>
  <div class="wrap content">${BF.principles.map((p, i) => `<article class="sec" id="sec-p${i}"><header class="sec-h"><h2>${sayH((i + 1) + '. ' + p.t)}</h2>${gradeBadge(p.g)}</header>
    ${p.p.map(x => `<p>${say(x)}</p>`).join('')}
    <div class="dd"><div class="do"><h3>${sayH('Do')}</h3><ul>${p.do.map(x => `<li>${say(x)}</li>`).join('')}</ul></div><div class="dont"><h3>${sayH('Avoid')}</h3><ul>${p.dont.map(x => `<li>${say(x)}</li>`).join('')}</ul></div></div>
    ${refList([...p.p, ...p.do, ...p.dont].flatMap(idsIn))}</article>`).join('')}</div>`;
  $('#print-guide').addEventListener('click', () => printNow(null));
}
function renderMyths() {
  refNums = new Map();
  view.innerHTML = `<section class="band-sun"><div class="wrap"><span class="kicker">Myth or fact</span><h1>${sayH('Popular parenting myths, tested')}</h1>
    <p class="lead">${say('Some widely shared beliefs have been put to the test and failed. Here is what the research actually shows.')}</p>
    <div class="btns noprint"><button class="btn big" data-listen="view">${icon.play} Listen</button></div></div></section>
  <div class="wrap content myths">${BF.myths.map(m => `<article class="sec myth"><h2><span class="tag red">Myth</span> ${sayH(m.m)}</h2><p><span class="tag green">Evidence</span> ${say(m.r)}</p>${refList(idsIn(m.r))}</article>`).join('')}</div>`;
}
function renderLibrary() {
  refNums = new Map();
  view.innerHTML = `<section class="band-sun"><div class="wrap"><span class="kicker">Library</span><h1>${sayH('The best books and proven programs')}</h1>
    <p class="lead">${say('Books are graded by how well their core advice is supported by research, not by popularity. Programs with an A grade have several randomized trials. Many are offered by local health services or online.')}</p></div></section>
  <div class="wrap content">
    <h2 class="h2">${sayH('Evidence-based parenting programs')}</h2>
    <div class="table-wrap"><table class="lib stack"><thead><tr><th>Program</th><th>Ages</th><th>Grade</th><th>What it is</th></tr></thead><tbody>
    ${BF.programs.map(([n, a, g, w, r]) => `<tr><td data-l="Program"><b>${esc(n)}</b></td><td data-l="Ages">${esc(a)}</td><td data-l="Grade">${gradeBadge(g)}</td><td data-l="What it is">${say(w)} <sup class="cite">${citeHTML(r)}</sup></td></tr>`).join('')}</tbody></table></div>
    <h2 class="h2">${sayH('Books for parents')}</h2>
    <div class="filters noprint"><label>Show books for age <select id="bookage"><option value="">All ages</option>${[0, 2, 4, 6, 8, 10, 12, 14].map(a => `<option value="${a}">${a}</option>`).join('')}</select></label></div>
    <div class="books" id="books">${BF.books.map(([t, a, y, ages, g, w]) => { const [lo, hi] = ages.split('–').map(Number); return `<article class="book" data-lo="${lo}" data-hi="${hi}"><h3>${sayH(t)}</h3><p class="muted">${esc(a)} · ${y} · ages ${esc(ages)}</p>${gradeBadge(g)}<p>${say(w)}</p>
      <a class="small" href="https://www.google.com/search?tbm=bks&q=${encodeURIComponent(t + ' ' + a)}" target="_blank" rel="noopener">Find this book ↗</a></article>`; }).join('')}</div>
  </div>`;
  $('#bookage').addEventListener('change', e => { const v = e.target.value; document.querySelectorAll('.book').forEach(el => { el.hidden = v !== '' && !(+v >= +el.dataset.lo && +v <= +el.dataset.hi); }); });
}
function renderRefs() {
  const kinds = Object.keys(BF.kindLabel);
  view.innerHTML = `<section class="band-sun"><div class="wrap"><span class="kicker">${BF.refRows.length} sources</span><h1>${sayH('References')}</h1>
    <p class="lead">${say('Every study, review, guideline and book cited in the app, with a one-line summary of what it found. Use "Find it" to search for the full text on Google Scholar.')}</p></div></section>
  <div class="wrap content"><div class="filters noprint"><label>Search<input id="rq" type="search" placeholder="author, topic, year…"></label>
    <label>Type<select id="rk"><option value="">All types</option>${kinds.map(k => `<option value="${k}">${esc(BF.kindLabel[k])}</option>`).join('')}</select></label></div>
  <ol class="reflist" id="reflist">${[...BF.refRows].sort((a, b) => a[1].localeCompare(b[1])).map(r => refItem(BF.refs[r[0]])).join('')}</ol></div>`;
  const f = () => { const q = $('#rq').value.toLowerCase(), k = $('#rk').value; document.querySelectorAll('#reflist li').forEach(li => { li.hidden = (q && !li.textContent.toLowerCase().includes(q)) || (k && li.dataset.k !== k); }); };
  $('#rq').addEventListener('input', f); $('#rk').addEventListener('change', f);
}
const scholar = r => `https://scholar.google.com/scholar?q=${encodeURIComponent('"' + r.t + '"')}`;
const refItem = r => `<li data-k="${r.k}" id="ref-${r.id}"><b>${esc(r.a)} (${r.y}).</b> ${esc(r.t)}. <i>${esc(r.s)}</i>. <span class="kind">${esc(BF.kindLabel[r.k])}</span>
  <p class="found"><span class="s">${esc(r.f)}</span></p><a class="small" href="${scholar(r)}" target="_blank" rel="noopener">Find it ↗</a></li>`;
function renderPrintables() {
  view.innerHTML = `<section class="band-sun"><div class="wrap"><span class="kicker">${BF.printables.length} printables</span><h1>${sayH('Worksheets, games and trackers')}</h1>
    <p class="lead">${say('Print these to use with your child or for yourself. Each one is built on a technique from the research and names its source at the bottom.')}</p>
    ${framed ? `<p class="warn">${say('Printing is blocked inside this embedded viewer. Open the app from its index.html file in your browser to print, or use your browser\'s own print menu.')}</p>` : ''}</div></section>
  <div class="wrap content"><div class="filters noprint"><label>For age<select id="pa"><option value="">All ages</option>${BF.bands.map(b => `<option value="${b.id}">${esc(b.range)}</option>`).join('')}</select></label></div>
  <div class="plist">${BF.printables.map(p => `<a class="pcard" href="#print-${p.id}" data-ages="${esc(p.ages)}"><div class="thumb">${p.html()}</div><div class="pc-t"><b>${esc(p.t)}</b><span class="muted small">Ages ${esc(p.ages)} · ${esc(p.who)}</span><span class="small">${esc(p.d)}</span></div></a>`).join('')}</div></div>`;
  $('#pa').addEventListener('change', e => {
    const b = bandById[e.target.value];
    document.querySelectorAll('.pcard').forEach(c => {
      if (!b) { c.hidden = false; return; }
      const a = c.dataset.ages; if (a === 'All') { c.hidden = false; return; }
      const [lo, hi] = a.split('–').map(Number), blo = b.from / 12, bhi = b.to / 12 - 0.01;
      c.hidden = !(lo <= bhi && hi >= blo);
    });
  });
}
function renderPrint(id) {
  const p = BF.printById[id]; if (!p) return renderPrintables();
  view.innerHTML = `<section class="wrap content"><div class="btns noprint"><a class="btn ghost" href="#printables">← All printables</a><button class="btn big" id="doprint">${icon.print} Print</button></div>
    <p class="muted noprint">${esc(p.d)} Source: <button class="linkish" data-ref="${p.ref}">${esc(BF.refs[p.ref]?.a || '')} (${BF.refs[p.ref]?.y || ''})</button></p>
    ${framed ? `<p class="warn noprint">Printing is blocked inside this embedded viewer. Open index.html in your browser to print.</p>` : ''}
    <div class="preview">${p.html()}</div></section>`;
  $('#doprint').addEventListener('click', () => printNow(p.html()));
}
/* ---------- activities: step-by-step exercises ---------- */
const actFilter = {dom: '', where: ''};
const actsFor = bandId => BF.activities.filter(a => a.band === bandId);
const plainCites = t => String(t).replace(/\s*\[([a-z0-9_,\s]+)\]/gi, '');
const actSheet = a => {
  const b = bandById[a.band], ids = [...new Set(idsIn(a.why))].filter(id => BF.refs[id]);
  return `<div class="sheet act-sheet"><div class="sh-head"><h1>${esc(a.t)}</h1>
    <p><b>Ages ${esc(b.range)}</b> · ${a.dom.map(d => esc(BF.domains[d].label)).join(', ')} · ${esc(BF.places[a.where])} · ${esc(a.min)}</p>
    <p><b>You need:</b> ${esc(a.need)}</p></div>
    <h2>What to do</h2><ol class="steps">${a.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    <h2>Why it matters for your child</h2><p>${esc(plainCites(a.why))}</p>
    <h2>What you get as a parent</h2><p>${esc(a.you)}</p>
    <div class="tips"><b>Make it easier or harder.</b> ${esc(a.adapt)}</div>
    <h2>Notes</h2><div class="wline"></div><div class="wline"></div><div class="wline"></div>
    <div class="sh-foot">Best Friend 4 U · Evidence ${a.g}: ${esc(BF.grades[a.g].label)}. ${ids.length ? 'Sources: ' + ids.map(id => esc(BF.refs[id].a.split(',')[0]) + ' ' + BF.refs[id].y).join('; ') + '.' : ''}</div></div>`;
};
function actCard(a, d) {
  const pr = a.pr && BF.printById[a.pr];
  return `<article class="sec act" id="sec-${a.id}">
    <header class="sec-h"><h2>${sayH(a.t)}</h2>${gradeBadge(a.g)}
      <div class="sec-tools noprint"><button class="btn ghost sm" data-listen="sec-${a.id}">${icon.ear} Listen</button>
      <button class="btn ghost sm" data-printact="${a.id}">${icon.print} Print</button>
      <label class="chk"><input type="checkbox" data-done="act/${a.id}" ${d['act/' + a.id] ? 'checked' : ''}> Done</label></div></header>
    <p class="act-meta">${a.dom.map(x => `<span class="pill d-${x}">${esc(BF.domains[x].label)}</span>`).join('')}<span class="pill">${esc(BF.places[a.where])}</span><span class="pill">${esc(a.min)}</span></p>
    <p><b>${sayH('You need:')}</b> ${say(a.need)}</p>
    <h3>${sayH('What to do')}</h3><ol class="steps2">${a.steps.map(s => `<li>${say(s)}</li>`).join('')}</ol>
    <div class="why"><h3>${sayH('Why it matters for your child')}</h3><p>${say(a.why)}</p></div>
    <div class="you"><h3>${sayH('What you get as a parent')}</h3><p>${say(a.you)}</p></div>
    <p class="adapt">${say(a.adapt)}</p>
    ${pr ? `<div class="prs noprint"><a class="chip" href="#print-${pr.id}">${icon.print} ${esc(pr.t)}</a></div>` : ''}
    ${refList(idsIn(a.why))}</article>`;
}
function renderActivities(sel) {
  const kid = activeKid(), kb = kid ? bandFor(monthsOld(kid.dob)) : null;
  const bandId = sel === 'all' ? '' : sel && bandById[sel] ? sel : sel == null && kb ? kb.id : '';
  const d = done();
  const match = a => (!bandId || a.band === bandId) && (!actFilter.dom || a.dom.includes(actFilter.dom)) && (!actFilter.where || a.where === actFilter.where || a.where === 'both');
  const shown = BF.activities.filter(match);
  refNums = new Map();
  const groups = BF.bands.map(b => [b, shown.filter(a => a.band === b.id)]).filter(([, l]) => l.length);
  const body = groups.map(([b, l]) => `${bandId ? '' : `<h2 class="h2 act-band">${sayH(b.range + ' · ' + b.name)}</h2>`}${l.map(a => actCard(a, d)).join('')}`).join('');
  const nDone = shown.filter(a => d['act/' + a.id]).length;
  view.innerHTML = `<section class="band-sun"><div class="wrap"><span class="kicker">${BF.activities.length} activities · indoors and outdoors</span>
    <h1>${sayH('Activities for brain, speech and skills')}</h1>
    <p class="lead">${say('Step-by-step exercises to do with your child. Each one says what to do, why it matters for your child, what you get as a parent, and how to make it easier or harder. A few minutes a day, done often, works better than long sessions.')}</p>
    <div class="btns noprint"><button class="btn big" data-listen="view">${icon.play} Listen</button>${shown.length ? `<button class="btn ghost" id="print-acts">${icon.print} Print ${shown.length} activity card${shown.length === 1 ? '' : 's'}</button>` : ''}</div>
    ${kid && kb && bandId === kb.id ? `<p class="muted">Showing activities for ${esc(kid.name)}, ${ageText(monthsOld(kid.dob))}.</p>` : ''}</div></section>
  <div class="wrap content"><div class="filters noprint">
    <label>Age<select id="act-age"><option value="all">All ages</option>${BF.bands.map(b => `<option value="${b.id}" ${b.id === bandId ? 'selected' : ''}>${esc(b.range)} · ${esc(b.name)} (${actsFor(b.id).length})</option>`).join('')}</select></label>
    <label>Area<select id="act-dom"><option value="">All areas</option>${Object.entries(BF.domains).map(([k, v]) => `<option value="${k}" ${k === actFilter.dom ? 'selected' : ''}>${esc(v.label)}</option>`).join('')}</select></label>
    <label>Where<select id="act-where"><option value="">Anywhere</option><option value="in" ${actFilter.where === 'in' ? 'selected' : ''}>Indoors</option><option value="out" ${actFilter.where === 'out' ? 'selected' : ''}>Outdoors</option></select></label>
  </div>
  <p class="muted small noprint">${shown.length} shown · ${nDone} marked done</p>
  ${body || `<p>${say('No activities match these filters. Try another area or place.')}</p>`}</div>`;
  $('#act-age').addEventListener('change', e => { location.hash = 'acts-' + e.target.value; });
  $('#act-dom').addEventListener('change', e => { actFilter.dom = e.target.value; route(); });
  $('#act-where').addEventListener('change', e => { actFilter.where = e.target.value; route(); });
  $('#print-acts')?.addEventListener('click', () => printNow(shown.map(actSheet).join('')));
}
function renderIdeas() {
  refNums = new Map();
  view.innerHTML = `<section class="band-sun"><div class="wrap"><span class="kicker">Roadmap</span><h1>${sayH('Ideas to make this app even better')}</h1>
    <p class="lead">${say('Features and content that would turn this guide into a complete coaching companion for families.')}</p></div></section>
  <div class="wrap content ideas">${BF.ideas.map(g => `<article class="sec"><h2>${sayH(g.h)}</h2><ul>${g.items.map(i => `<li>${say(i)}</li>`).join('')}</ul></article>`).join('')}</div>`;
}
function renderAbout() {
  view.innerHTML = `<section class="wrap narrow content"><h1 class="h1">${sayH('How to use this app')}</h1>
  <h2>${sayH('Listening')}</h2><p>${say('Press the play button in the bar at the bottom to hear the page read aloud. To start from a particular place, click any sentence (a small marker appears) or select some text, then press play. Click a sentence while it is reading to jump there. Pause keeps your place. Change the speed or voice in the bar. Voices come from your device, so more voices appear if you install them in your system settings.')}</p>
  <h2>${sayH('Citations')}</h2><p>${say('Small numbers after a sentence are sources. Click one to see the study, the type of evidence and what it found. Each section has a list of its research at the end, and the References page lists everything.')}</p>
  <h2 id="install">${sayH('Install on your phone')}</h2>
  ${standalone ? `<p>${say('You are using the installed app. It works offline after the first visit.')}</p>` : `
  ${installEvt ? `<p class="btns"><button class="btn" id="install-btn" type="button">Install app</button></p>` : ''}
  <p>${say('On iPhone or iPad: open this page in Safari, tap the Share button, then tap Add to Home Screen.')}</p>
  <p>${say('On Android, for example a Google Pixel: open this page in Chrome, tap the three-dot menu, then tap Add to Home screen or Install app.')}</p>
  <p>${say('The installed app gets its own icon, opens full screen and works without internet. It updates itself whenever you are online.')}</p>`}
  <h2>${sayH('Privacy')}</h2><p>${say('Children\'s names, birth dates and progress are stored only in this browser on this device. Nothing is sent anywhere.')}</p>
  <h2>${sayH('Important')}</h2><p>${say('This app summarizes published research for education. It is not medical, psychological or legal advice. Always consult your pediatrician or a qualified professional about your own child. In an emergency, call your local emergency number.')}</p></section>`;
}

/* ---------- routing ---------- */
const routes = {home: renderHome, children: () => renderChildren(store.get('bf.editing', null)), principles: renderPrinciples, myths: renderMyths, library: renderLibrary, references: renderRefs, printables: renderPrintables, ideas: renderIdeas, about: renderAbout};
let pendingJump = null;
function route() {
  TTS.reset(); closePop();
  const h = location.hash.slice(1) || 'home';
  if (h.startsWith('age-')) renderBand(h.slice(4));
  else if (h.startsWith('print-')) renderPrint(h.slice(6));
  else if (h.startsWith('acts-')) renderActivities(h.slice(5));
  else if (h === 'activities') renderActivities(null);
  else (routes[h] || renderHome)();
  if (h !== 'children') store.set('bf.editing', null);
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h || (h.startsWith('age-') && a.getAttribute('href') === '#ages') || (h.startsWith('acts-') && a.getAttribute('href') === '#activities')));
  $('#agesel').value = h.startsWith('age-') ? h.slice(4) : '';
  if (pendingJump) { const el = document.getElementById('sec-' + pendingJump); pendingJump = null; if (el) { el.scrollIntoView(); return; } }
  window.scrollTo(0, 0);
  updatePlayer();
}
addEventListener('hashchange', route);

/* ---------- citation popover ---------- */
const pop = $('#pop');
function openPop(id, anchor) {
  const r = BF.refs[id]; if (!r) return;
  pop.innerHTML = `<button class="x" aria-label="Close">×</button><span class="kind">${esc(BF.kindLabel[r.k])}</span>
    <p><b>${esc(r.a)} (${r.y}).</b> ${esc(r.t)}. <i>${esc(r.s)}</i>.</p><p class="found"><b>What it found:</b> ${esc(r.f)}</p>
    <a href="${scholar(r)}" target="_blank" rel="noopener">Find it on Google Scholar ↗</a>`;
  pop.hidden = false;
  const a = anchor.getBoundingClientRect(), w = Math.min(380, innerWidth - 24);
  pop.style.width = w + 'px';
  pop.style.left = Math.max(12, Math.min(a.left + scrollX - w / 2, scrollX + innerWidth - w - 12)) + 'px';
  const below = a.bottom + 8 + pop.offsetHeight < innerHeight - 90;
  pop.style.top = (below ? a.bottom + scrollY + 8 : a.top + scrollY - pop.offsetHeight - 8) + 'px';
  pop.querySelector('.x').focus();
}
function closePop() { pop.hidden = true; }

/* ---------- printing ---------- */
function printNow(html) {
  const pr = $('#print-root');
  if (html) { pr.innerHTML = html; document.body.classList.add('printing'); }
  else document.querySelectorAll('#view details').forEach(d => d.open = true); // print the research lists too
  const clean = () => { document.body.classList.remove('printing'); pr.innerHTML = ''; };
  addEventListener('afterprint', clean, {once: true});
  try { window.print(); } catch (e) {}
  if (framed) { setTimeout(clean, 500); toast('Printing is blocked in this viewer. Open index.html in your browser to print.'); }
}
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 5000); }

/* ---------- global clicks ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const ref = t.closest('[data-ref]'); if (ref) { e.preventDefault(); openPop(ref.dataset.ref, ref); return; }
  if (!pop.hidden && !t.closest('#pop')) closePop();
  if (t.closest('#pop .x')) { closePop(); return; }
  const kid = t.closest('[data-kid]'); if (kid) store.set('bf.active', kid.dataset.kid);
  const ed = t.closest('[data-edit]'); if (ed) { store.set('bf.editing', ed.dataset.edit); if (location.hash === '#children') route(); else location.hash = 'children'; return; }
  const jump = t.closest('[data-jump]');
  if (jump) {
    const el = document.getElementById('sec-' + jump.dataset.jump);
    if (el && !jump.getAttribute('href')) { e.preventDefault(); el.scrollIntoView({behavior: 'smooth'}); return; }
    pendingJump = jump.dataset.jump;
  }
  const pa = t.closest('[data-printact]');
  if (pa) { const a = BF.activities.find(x => x.id === pa.dataset.printact); if (a) printNow(actSheet(a)); return; }
  const li = t.closest('[data-listen]');
  if (li) { const c = li.dataset.listen === 'view' ? view : document.getElementById(li.dataset.listen); if (c) TTS.readElement(c); return; }
  if (t.closest('a,button,input,label,select,summary,textarea')) return;
  const s = t.closest('#view .s');
  if (s) { const sel = getSelection(); if (sel && !sel.isCollapsed) return; TTS.clickSentence(s); updatePlayer(); }
});
document.addEventListener('change', e => {
  const c = e.target.closest('[data-done]'); if (!c) return;
  const d = done(); if (c.checked) d[c.dataset.done] = true; else delete d[c.dataset.done]; store.set('bf.done', d);
  const chip = document.querySelector(`.toc [data-jump="${c.dataset.done.split('/')[1]}"]`); if (chip) chip.classList.toggle('ok', c.checked);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePop(); });

/* ---------- player bar ---------- */
const pPlay = $('#p-play'), pLabel = $('#p-label'), pRate = $('#p-rate'), pVoice = $('#p-voice');
function updatePlayer() {
  const s = TTS.status();
  pPlay.innerHTML = s.playing ? icon.pause : icon.play;
  pPlay.setAttribute('aria-label', s.playing ? 'Pause' : 'Play');
  pLabel.textContent = !s.ok ? 'Read-aloud is not supported in this browser.' : s.error ? s.error : s.playing ? 'Reading: ' + s.label + '…' : s.label ? 'Start from: ' + s.label + '…' : 'Click any sentence or select text, then press play.';
}
function fillVoices() {
  const vs = TTS.voices(); if (!vs.length) return;
  const cur = TTS.status().voiceName || TTS.pickVoice()?.name;
  const sorted = [...vs].sort((a, b) => (/^en/i.test(b.lang) - /^en/i.test(a.lang)) || a.lang.localeCompare(b.lang) || a.name.localeCompare(b.name));
  pVoice.innerHTML = sorted.map(v => `<option value="${esc(v.name)}" ${v.name === cur ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('');
}
$('#p-prev').innerHTML = icon.prev; $('#p-next').innerHTML = icon.next; $('#p-stop').innerHTML = icon.stop;
document.querySelectorAll('.player button').forEach(b => b.addEventListener('mousedown', e => e.preventDefault())); // keep text selection
pPlay.addEventListener('click', () => { TTS.toggle(); });
$('#p-stop').addEventListener('click', () => TTS.stop());
$('#p-prev').addEventListener('click', () => TTS.step(-1));
$('#p-next').addEventListener('click', () => TTS.step(1));
pRate.value = String(TTS.status().rate);
pRate.addEventListener('change', () => TTS.setRate(+pRate.value));
pVoice.addEventListener('change', () => TTS.setVoice(pVoice.value));
$('#p-follow').addEventListener('change', e => TTS.setFollow(e.target.checked));
TTS.onChange(updatePlayer);
if (TTS.ok) { fillVoices(); speechSynthesis.addEventListener?.('voiceschanged', fillVoices); } else { document.querySelector('.player').classList.add('off'); }

/* ---------- header age selector ---------- */
$('#agesel').innerHTML = '<option value="">Age guides…</option>' + BF.bands.map(b => `<option value="${b.id}">${esc(b.range)} · ${esc(b.name)}</option>`).join('');
$('#agesel').addEventListener('change', e => { if (e.target.value) location.hash = 'age-' + e.target.value; });

/* ---------- installable app (PWA): offline cache + install button ---------- */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !framed) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (location.hash === '#about') route(); });
addEventListener('appinstalled', () => { installEvt = null; toast('Installed. Find Best Friend 4 U on your home screen.'); });
document.addEventListener('click', async e => {
  if (!e.target.closest('#install-btn') || !installEvt) return;
  const ev = installEvt; installEvt = null;
  ev.prompt(); await ev.userChoice.catch(() => {}); if (location.hash === '#about') route();
});

route();
}
