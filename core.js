/* Dados, memória (FSRS), pronúncia, voz e sincronização. Sem interface. */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const pad = n => String(n).padStart(2, '0');
const iso = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const dn = (s = iso()) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
const addD = (s, n) => new Date((dn(s) + n) * 864e5).toISOString().slice(0, 10); // conta em UTC sobre a data local
const wd = s => (dn(s) + 4) % 7; // 0 = domingo

/* ---------- idioma ativo: conteúdo e progresso separados ---------- */
let LG = 'pl', LESSONS, UNITS, CASEQ, PAIRQ, SOUNDQ, GUIDE, IMMERSE, SCENES, PRON, LN, DICT, PIL;
/* ---------- registros: DB[balde][chave] = {u: quando mudou, v: valor} ou {u, x: 1} se apagado ---------- */
const KEY = 'mowie1';
const lsKey = l => l === 'pl' ? KEY : KEY + l, DBS = {}; let DB;
for (const l of Object.keys(LANGS)) { DBS[l] = {}; try { DBS[l] = JSON.parse(localStorage.getItem(lsKey(l))) || {}; } catch { } }
function setLang(l) {
  LG = LANGS[l] ? l : 'pl'; DB = DBS[LG]; ({ LESSONS, UNITS, CASEQ, PAIRQ, SOUNDQ, GUIDE, IMMERSE, SCENES, PRON, LN, PIL = [] } = LANGS[LG]);
  DICT = new Map(); for (const x of LESSONS) for (const i of x.items) if (!DICT.has(cid(i.pl))) DICT.set(cid(i.pl), i.pt);
  try { localStorage.setItem(KEY + 'l', LG); } catch { }
}
let cloud = null, onSync = () => { }, lsT; const dirty = new Set(), busy = new Set();
const flushLocal = () => { for (const l in DBS) try { localStorage.setItem(lsKey(l), JSON.stringify(DBS[l])); } catch { } };
addEventListener('pagehide', flushLocal);
/* no banco da conta, os baldes do inglês levam o prefixo en- */
const full = (b, l = LG) => l === 'pl' ? b : l + '-' + b, part = f => { const m = f.match(/^(\w\w)-(.+)$/); return m && LANGS[m[1]] ? [m[1], m[2]] : ['pl', f]; };
const touch = b => { dirty.add(full(b)); clearTimeout(lsT); lsT = setTimeout(() => { flushLocal(); push(); }, 400); };
const put = (b, k, v) => { (DB[b] ||= {})[k] = { u: Date.now(), v }; touch(b); return v; };
const del = (b, k) => { if (DB[b]?.[k]) { DB[b][k] = { u: Date.now(), x: 1 }; touch(b); } };
const get = (b, k) => DB[b]?.[k]?.v;
const all = b => Object.entries(DB[b] || {}).filter(([, r]) => !r.x).map(([k, r]) => [k, r.v]);
const merge = (f, remote) => { const [l, b] = part(f), L = DBS[l][b] ||= {}; let ch = false, ahead = false; for (const k in remote) if (!L[k] || remote[k].u > L[k].u) { L[k] = structuredClone(remote[k]); ch = true; } for (const k in L) if (!remote[k] || L[k].u > remote[k].u) ahead = true; if (ahead) dirty.add(f); return ch; };
async function push() {
  if (!cloud) return;
  for (const b of [...dirty]) {
    if (busy.has(b)) continue; dirty.delete(b); busy.add(b);
    try { await cloud.doc(b).set({ b, j: JSON.stringify(DBS[part(b)[0]][part(b)[1]]) }); } catch { dirty.add(b); } finally { busy.delete(b); }
  }
}
setInterval(push, 20000);
async function initCloud() {
  if (!self.claude?.use) return;
  const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
  const id = await user.id(); if (!id) return;
  const base = 'data/users/' + id;
  db.collection(base).onSnapshot(s => {
    if (s.metadata?.fromCache) return;
    let ch = false; const seen = new Set();
    for (const d of s.docs) { const b = d.data().b; if (!b) continue; seen.add(b); try { ch = merge(b, JSON.parse(d.data().j)) || ch; } catch { } }
    for (const l in DBS) for (const b in DBS[l]) if (!seen.has(full(b, l))) dirty.add(full(b, l));
    cloud ||= { doc: b => db.doc(base + '/' + b) };
    if (ch) { flushLocal(); onSync(); } push();
  }, () => { });
}

/* ---------- ajustes, dias, diário ---------- */
const DEF = { goal: 25, fresh: 12, rate: .9, voice: 'auto', start: 0, hour: '19:00' };
const cfg = () => ({ ...DEF, ...get('core', 'set') });
const setCfg = o => put('core', 'set', { ...get('core', 'set'), ...o });
const mb = d => 'd' + d.slice(0, 7);
const day = d => ({ min: 0, rv: 0, nw: 0, sk: {}, ck: {}, st: {}, ...get(mb(d), 'd:' + d) });
const upDay = (f, d = iso()) => { const o = structuredClone(day(d)); f(o); put(mb(d), 'd:' + d, o); };
const entries = () => Object.keys(DB).filter(b => /^d\d/.test(b)).flatMap(b => all(b).filter(([k]) => k[0] === 'e').map(([k, v]) => ({ k, b, ...v }))).sort((a, b) => b.d.localeCompare(a.d) || b.k.localeCompare(a.k));
const streak = () => { let d = iso(), n = 0; const on = x => day(x).min >= 1; if (!on(d)) d = addD(d, -1); while (on(d)) { n++; d = addD(d, -1); } return n; };
const LAB = { mem: 'Memória', ouv: 'Ouvido', esc: 'Escrita', fra: 'Frases', cas: 'Gramática', con: 'Conversa', fal: 'Fala' };
const skill = (k, ok) => upDay(o => { const s = o.sk[k] ||= [0, 0]; s[1]++; if (ok) s[0]++; });
const skills = (n = 14) => { const r = {}; for (const k in LAB) r[k] = [0, 0]; for (let i = 0; i < n; i++) { const s = day(addD(iso(), -i)).sk; for (const k in s) if (r[k]) { r[k][0] += s[k][0]; r[k][1] += s[k][1]; } } return r; };

/* ---------- cartões ---------- */
const cid = pl => pl.trim().toLowerCase().replace(/’/g, "'").replace(/\s+/g, ' ').replace(/[.!…]+$/, '');
const bk = id => { let h = 0; for (const c of id) h = (h * 31 + c.codePointAt(0)) >>> 0; return 'c' + h % 8; };
const card = id => get(bk(id), id);
const setCard = (id, c) => put(bk(id), id, c);
const cards = () => [0, 1, 2, 3, 4, 5, 6, 7].flatMap(i => all('c' + i).map(([id, c]) => ({ id, ...c })));
const addCard = (pl, pt, src, extra) => { const id = cid(pl); if (!id || !pt) return false; const o = card(id); if (o) { if (src === 'dia') setCard(id, { ...o, dia: dn() }); return false; } setCard(id, { pl: pl.trim(), pt: pt.trim(), src, add: dn(), n: 0, err: 0, ...(src === 'dia' ? { dia: dn() } : {}), ...extra }); upDay(d => { d.nw++; }); return true; };

/* FSRS-5 com os parâmetros padrão */
const W = [.40255, 1.18385, 3.173, 15.69105, 7.1949, .5345, 1.4604, .0046, 1.54575, .1192, 1.01925, 1.9395, .11, .29605, 2.2698, .2315, 2.9898, .51655, .6621];
const F = 19 / 81, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const recall = (c, now = dn()) => c.S ? (1 + F * Math.max(0, now - c.last) / c.S) ** -.5 : 0;
const ivl = S => clamp(Math.round(S / F * (cfg().rate ** -2 - 1)), 1, 3650);
const d0 = g => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
function fsrs(c, g, now = dn()) {
  let { S, D } = c;
  if (!S) { S = W[g - 1]; D = d0(g); }
  else {
    const R = recall(c, now), same = now - c.last < 1, D1 = D;
    D = clamp(W[7] * d0(4) + (1 - W[7]) * (D - W[6] * (g - 3) * (10 - D) / 9), 1, 10);
    if (same) S = S * Math.exp(W[17] * (g - 3 + W[18]));
    else if (g === 1) S = Math.min(S, W[11] * D1 ** -W[12] * ((S + 1) ** W[13] - 1) * Math.exp(W[14] * (1 - R)));
    else S = S * (1 + Math.exp(W[8]) * (11 - D1) * S ** -W[9] * (Math.exp(W[10] * (1 - R)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
  }
  S = clamp(S, .1, 3650);
  return { ...c, S, D, last: now, due: now + (g === 1 ? 0 : ivl(S)), first: c.first ?? now, n: c.n + 1, err: c.err + (g === 1 ? 1 : 0) };
}
const strip = c => { const { id, ...r } = c; return r; };
const review = (id, g) => { const c = card(id); if (!c) return; setCard(id, fsrs(c, g)); upDay(d => { d.rv++; }); };
/* nos jogos: acerto só conta como revisão se o cartão estava vencido; erro traz a palavra de volta hoje */
const practice = (id, ok) => { const c = card(id); if (!c) return; if (ok) { if (c.S && c.due <= dn()) review(id, 3); } else if (c.S && c.last < dn()) review(id, 1); else setCard(id, { ...c, err: c.err + 1, ...(c.S ? { due: dn() } : {}) }); };
const dueCards = () => { const t = dn(), cs = cards(), old = cs.filter(c => c.S && c.due <= t).sort((a, b) => recall(a) - recall(b)), intro = cs.filter(c => c.n && c.first === t).length; return [...old, ...cs.filter(c => !c.S).sort((a, b) => (b.dia || 0) - (a.dia || 0)).slice(0, Math.max(0, cfg().fresh - intro))]; };

/* ---------- lições e frases ---------- */
const aiL = () => all('ai').map(([id, l]) => ({ id, ai: 1, ...l })).sort((a, b) => b.id.localeCompare(a.id));
const isDone = id => !!get('core', 'l:' + id);
const lesson = id => LESSONS.find(l => l.id === id) || aiL().find(l => l.id === id);
const LEVELS = ['A1', 'A2', 'B1'];
/* pilares: melhor nota do teste final e parte onde parou */
const pilOf = id => PIL.find(p => p.id === id), pilNota = id => get('core', 'p:' + id), pilPos = id => get('core', 'pp:' + id) || 0, pilOk = id => pilNota(id) >= 70;
const pilNext = () => PIL.find(p => !pilOk(p.id)), pilTab = () => PIL.length > 0 && (get('core', 'pv') ?? 1) === 1;
const autoNext = () => LESSONS.slice(cfg().start).find(l => !isDone(l.id)) || LESSONS.find(l => !isDone(l.id));
const LV = () => get('core', 'lv') || autoNext()?.lv || 'B1';
const nextLesson = () => { const a = autoNext(), v = LV(); return a?.lv === v ? a : LESSONS.find(l => l.lv === v && !isDone(l.id)) || a; };
/* o que apareceu há pouco nos jogos vai para o fim da fila */
const seenW = k => { const s = get('core', 'seen') || [], i = s.lastIndexOf(k); return i < 0 ? 1 : s.length - i <= 60 ? .01 : .15; };
const saw = ks => put('core', 'seen', [...(get('core', 'seen') || []).filter(k => !ks.includes(k)), ...ks].slice(-240));
/* próximas lições do nível, para os jogos trazerem coisa nova */
const ahead = n => { const v = LV(), i = Math.max(0, LESSONS.indexOf(nextLesson())); return [...LESSONS.slice(i).filter(l => l.lv === v && !isDone(l.id)), ...LESSONS.filter(l => l.lv === v)].slice(0, n); };
const wordsOf = s => s.toLowerCase().match(/[\p{L}'’]+/gu) || [];
const stem = w => w.slice(0, Math.max(3, w.length - 2));
const freshDays = 10;
const recent = () => cards().filter(c => c.dia && dn() - c.dia <= freshDays);
const weight = c => 1 + (c.dia && dn() - c.dia <= freshDays ? 4 : 0) + 2 * Math.min(c.err || 0, 4) + (c.S ? 4 * (1 - recall(c)) : 2);
const wpick = (a, n, w) => a.map(x => [Math.random() ** (1 / w(x)), x]).sort((p, q) => q[0] - p[0]).slice(0, n).map(x => x[1]);
function pool(n, f = () => true, fresh = .4) {
  const own = cards().filter(f), w = c => weight(c) * seenW(c.id), good = own.filter(c => seenW(c.id) === 1 || c.S && c.due <= dn());
  const r = wpick(own, Math.min(Math.ceil(n * (1 - fresh)), Math.max(good.length, Math.ceil(n * .2))), w), h = new Set(r.map(c => c.id));
  for (const k of [5, 12, 40, 200]) { const x = [...new Map(ahead(k).flatMap(l => l.items).map(i => [cid(i.pl), { id: cid(i.pl), ...i }])).values()].filter(i => f(i) && !h.has(i.id) && !card(i.id) && seenW(i.id) === 1); for (const y of shuf(x)) if (r.length < n) { h.add(y.id); r.push(y); } if (r.length >= n) break; }
  if (r.length < n) for (const y of wpick([...own, ...LESSONS.flatMap(l => l.items).map(i => ({ id: cid(i.pl), ...i })).filter(f)], n * 4, c => seenW(c.id))) if (r.length < n && !h.has(y.id)) { h.add(y.id); r.push(y); }
  saw(r.map(c => c.id)); return shuf(r);
}
function sentences(n, min = 3, max = 8) {
  const base = [...new Set([...[...LESSONS, ...aiL()].filter(l => isDone(l.id)), ...ahead(5)])];
  const st = recent().flatMap(c => wordsOf(c.pl)).filter(w => w.length > 3).map(stem), hits = s => st.some(k => wordsOf(s).some(w => w.startsWith(k)));
  const m = new Map(), add = (x, w) => { const k = wordsOf(x.pl).length; if (k >= min && k <= max && !/\.\.\./.test(x.pl) && !m.has(cid(x.pl))) m.set(cid(x.pl), { pl: x.pl, pt: x.pt, w }); };
  for (const c of cards()) add(c, weight(c) + 1);
  for (const l of base) for (const x of [...l.dlg, ...l.items, ...(l.ex || [])]) add(x, hits(x.pl) ? 5 : 2);
  for (const l of LESSONS) for (const x of l.dlg) if (hits(x.pl)) add(x, 3);
  if ([...m.keys()].filter(k => seenW('s' + k) === 1).length < n * 2) for (const l of [...ahead(40), ...LESSONS]) { for (const x of l.dlg) add(x, .1); if (m.size > n * 12) break; }
  const o = wpick([...m.values()], n, x => x.w * seenW('s' + cid(x.pl))); saw(o.map(x => 's' + cid(x.pl))); return o;
}

/* ---------- comparação de respostas ---------- */
/* em inglês, forma cheia e abreviada valem o mesmo: I'm = I am, don't = do not */
const expand = s => s.toLowerCase().replace(/[’`´]/g, "'").replace(/\bcan'?t\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/\b(do|does|did|is|are|was|were|have|has|had|could|should|would|must)n'?t\b/g, '$1 not').replace(/\bim\b|\bi'm\b/g, 'i am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/'d\b/g, ' would').replace(/'s\b/g, ' is').replace(/\bok\b/g, 'okay');
const norm = s => ((LG === 'en' ? expand(s) : s.toLowerCase()).match(/[\p{L}\p{N}]+/gu) || []).join(' ');
const flat = s => norm(s).replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function lev(a, b) { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length]; }
const judge = (a, b) => { const x = norm(a), y = norm(b); if (!x) return 0; if (x === y) return 3; if (flat(a) === flat(b)) return 2; if (LG === 'en' && (/ /.test(y) || x + 's' === y || y + 's' === x)) return 0; return y.length >= 6 && lev(flat(a), flat(b)) <= 1 ? 1 : 0; };

/* ---------- pronúncia aproximada para brasileiros ---------- */
function toBR(txt) {
  if (LG !== 'pl') return PRON?.get(cid(txt)) || '';
  const V = 'aeiouyóąę', dev = { b: 'p', d: 't', g: 'k', v: 'f', z: 's', j: 'ch', dj: 'tch', dz: 'ts' }, vl = ['p', 't', 'k', 'f', 's', 'ch', 'tch', 'ts', 'rr'];
  const one = w => {
    const P = []; let i = 0; const C = (s, g) => P.push({ s, g }), Vw = s => P.push({ s, v: 1 });
    while (i < w.length) {
      const c = w[i], c2 = w.slice(i, i + 2), isV = x => x && V.includes(x);
      if (w.startsWith('dzi', i)) { C('dj'); if (isV(w[i + 3])) i += 3; else i += 2; continue; }
      const two = { 'dź': 'dj', 'dż': 'dj', dz: 'dz', ch: 'rr', cz: 'tch', sz: 'ch', rz: 'j' }[c2]; if (two) { C(two); i += 2; continue; }
      const soft = { c: 'tch', s: 'ch', z: 'j', n: 'nh' }[c]; if (soft && w[i + 1] === 'i') { if (isV(w[i + 2])) { C(soft); i += 2; } else { C(c === 'n' ? 'n' : soft); i++; } continue; }
      if (c === 'i' && isV(w[i + 1])) { C('i', 1); i++; continue; }
      if (isV(c)) { Vw(c === 'ó' ? 'u' : c === 'ą' ? 'on' : c === 'ę' ? (i === w.length - 1 ? 'e' : 'en') : c); i++; continue; }
      if (c === 'j' || c === 'ł') { C(c === 'j' ? 'i' : 'u', 1); i++; continue; }
      C({ 'ć': 'tch', 'ś': 'ch', 'ź': 'j', 'ż': 'j', 'ń': 'nh', w: 'v', c: 'ts', h: 'rr' }[c] || c); i++;
    }
    for (let k = P.length - 1; k >= 0; k--) { const p = P[k], n = P[k + 1], b = P[k - 1]; if (p.v || p.g || !dev[p.s]) continue; if (!n && P.length > 1 || n && !n.v && !n.g && vl.includes(n.s) || (p.s === 'v' || p.s === 'j') && b && !b.v && !b.g && vl.includes(b.s)) p.s = dev[p.s]; }
    const vs = P.map((p, k) => p.v ? k : -1).filter(k => k >= 0); if (!vs.length) return P.map(p => p.s).join('');
    const cuts = [0]; for (let k = 1; k < vs.length; k++) { const a = vs[k - 1] + 1, m = vs[k] - a; const q = P[vs[k] - 1]; cuts.push(m <= 1 ? a : q.g || q.s === 'r' || q.s === 'l' ? vs[k] - 2 : a + 1); }
    const syl = cuts.map((a, k) => P.slice(a, cuts[k + 1] ?? P.length).map((p, j, r) => p.s === 'g' && 'ei'.includes(r[j + 1]?.s[0] || '-') ? 'gu' : p.s === 's' && a + j > 0 && P[a + j - 1].v && P[a + j + 1]?.v ? 'ss' : p.s).join(''));
    if (syl.length > 1) syl[syl.length - 2] = syl[syl.length - 2].toUpperCase(); return syl.join('-');
  };
  return (txt.toLowerCase().match(/\p{L}+/gu) || []).map(one).join(' ');
}

/* ---------- voz ---------- */
let TTS = null, playing = 0; const SS = self.speechSynthesis;
const plVoice = () => { const v = SS?.getVoices().filter(x => LN.re.test(x.lang)) || []; v.sort((a, b) => (b.lang.replace('_', '-') === LN.tts) - (a.lang.replace('_', '-') === LN.tts)); return v.find(x => /premium|enhanced|siri/i.test(x.name)) || v[0]; };
try { SS?.getVoices(); } catch { }
const stopVoice = () => { playing++; try { SS?.cancel(); } catch { } try { TTS?.stop(); } catch { } };
const viaClaude = async (t, r) => { try { await TTS.speak(t, { language: LN.cl, rate: clamp(r, .7, 1.5) }); return true; } catch { return false; } };
function viaPhone(t, r) {
  return new Promise(res => {
    if (!SS) return res(false); const u = new SpeechSynthesisUtterance(t), v = plVoice(); u.lang = LN.tts; if (v) u.voice = v; u.rate = r; let st = false;
    u.onstart = () => { st = true; }; u.onend = () => res(true); u.onerror = () => res(st); speak.u = u; SS.speak(u);
    setTimeout(() => { if (!st) { SS.cancel(); res(false); } }, 2500); setTimeout(() => res(st), 12000);
  });
}
async function speak(text, slow) {
  stopVoice(); const me = playing, t = text.replace(/\.\.\./g, '').replace(/\s*\/.*$/, ''), r = slow ? .7 : .95, m = cfg().voice;
  const noPl = SS && SS.getVoices().length && !plVoice(), claudeFirst = TTS && (m === 'claude' || m === 'auto' && (noPl || !SS));
  let ok = claudeFirst ? await viaClaude(t, r) : await viaPhone(t, r); if (me !== playing) return false;
  if (!ok && TTS && !claudeFirst) ok = await viaClaude(t, r); else if (!ok && claudeFirst) ok = await viaPhone(t, r);
  if (!ok && me === playing) speak.fail?.(); return ok && me === playing;
}

{ let l = 'pl'; try { l = localStorage.getItem(KEY + 'l') || 'pl'; } catch { } setLang(l); }
