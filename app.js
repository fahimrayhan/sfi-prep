(() => {
'use strict';

const D = window.SFI;
const $ = id => document.getElementById(id);

/* ---------- State ---------- */

const KEY = 'sfi-prep';
const defaults = () => ({
  level: 'both', pace: 'standard', theme: null, rate: 1, voiceA: '', voiceB: '',
  cards: {}, stars: [], mine: [], log: {}, stats: {}, done: {}, drafts: {}, mock: null, mockLog: []
});
const state = defaults();
try { Object.assign(state, JSON.parse(localStorage.getItem(KEY))); } catch {}

let saveFailed = false;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
  catch { if (!saveFailed) toast('Progress cannot be saved in this browser.'); saveFailed = true; return false; }
}

const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const log = () => state.log[today()] ||= {};
const inLevel = x => state.level === 'both' || !x.lv || x.lv === state.level;
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const norm = s => s.normalize('NFC').toLowerCase().replace(/[’']/g, '').replace(/[.,!?;"”]+(?=\s|$)/g, '').replace(/\s+/g, ' ').trim();

/* ---------- Areas, pace and daily plan ---------- */

const AREAS = {
  vocab: { sv: 'Ord', en: 'Vocabulary', unit: 'cards' },
  grammar: { sv: 'Grammatik', en: 'Grammar', unit: 'questions' },
  read: { sv: 'Läsa', en: 'Reading', unit: 'text' },
  listen: { sv: 'Höra', en: 'Listening', unit: 'recording' },
  write: { sv: 'Skriva', en: 'Writing', unit: 'text' },
  speak: { sv: 'Tala', en: 'Speaking', unit: 'task' }
};

// plan rows: [area, target, estimated minutes]
const PACE = {
  relaxed: { label: 'Relaxed', min: 15, fresh: 5, drill: 6, plan: d => [['vocab', 15, 5], ['grammar', 6, 4], [['read', 'listen', 'speak', 'write'][d % 4], 1, 6]] },
  standard: { label: 'Standard', min: 30, fresh: 10, drill: 10, plan: d => [['vocab', 25, 8], ['grammar', 10, 7], [d % 2 ? 'read' : 'listen', 1, 6], [d % 4 < 2 ? 'write' : 'speak', 1, 9]] },
  intensive: { label: 'Intensive', min: 60, fresh: 20, drill: 20, plan: () => [['vocab', 40, 12], ['grammar', 20, 12], ['read', 1, 8], ['listen', 1, 8], ['write', 1, 12], ['speak', 1, 8]] }
};

function dailyPlan() {
  const done = log();
  const items = PACE[state.pace].plan(today()).map(([area, goal, min]) => {
    const n = done[area] || 0;
    const target = area === 'vocab' ? Math.min(goal, n + dueCards().length) : goal;
    return { area, target, min, n: Math.min(n, target) };
  }).filter(i => i.target > 0);
  const total = items.reduce((s, i) => s + i.min, 0);
  const minutes = items.reduce((s, i) => s + i.min * i.n / i.target, 0);
  return { items, total, minutes, pct: total ? minutes / total : 0 };
}

function count(area) {
  const l = log();
  l[area] = (l[area] || 0) + 1;
  if (!l.goal && dailyPlan().pct >= .999) { l.goal = true; toast('Dagens mål klart! Daily goal reached.'); }
  save();
}

function stat(tag, value) {
  (state.stats[tag] ||= []).push(value);
  state.stats[tag] = state.stats[tag].slice(-30);
}
const accuracy = tag => { const s = state.stats[tag]; return s?.length ? s.reduce((a, b) => a + b, 0) / s.length : null; };
const pctText = v => v === null || v === undefined ? 'New' : Math.round(v * 100) + '%';

function streak(days = state.log) {
  let d = today(), n = 0;
  if (!days[d]?.goal) d--;
  while (days[d]?.goal) { n++; d--; }
  return n;
}

/* ---------- Vocabulary and SM-2 ---------- */

const themes = () => D.vocab;
const deck = () => [
  ...Object.entries(D.vocab).flatMap(([theme, t]) => t.words.map(w => ({ ...w, id: w.sv, theme }))),
  ...state.mine.map(w => ({ ...w, id: 'my:' + w.sv, theme: 'mine' }))
].filter(inLevel);
const isSaved = w => w.theme === 'mine' || state.stars.includes(w.id);

function dueCards(filter) {
  const t = today(), all = filter ? deck().filter(filter) : deck();
  const due = all.filter(w => state.cards[w.id]?.due <= t);
  let fresh = all.filter(w => !state.cards[w.id]);
  if (!filter) fresh = fresh.slice(0, Math.max(0, PACE[state.pace].fresh - (log().fresh || 0)));
  return [...shuffle(due), ...fresh];
}

// rating: 0 Again, 1 Hard, 2 Good, 3 Easy
function schedule(card, rating) {
  let { ef = 2.5, iv = 0, reps = 0 } = card || {};
  if (rating === 0) return { ef: Math.max(1.3, ef - .2), iv: 0, reps: 0 };
  const miss = 3 - rating;
  ef = Math.max(1.3, ef + .1 - miss * (.08 + miss * .02));
  if (reps === 0) iv = [0, 1, 1, 4][rating];
  else if (reps === 1) iv = Math.max(iv + 1, [0, 3, 6, 8][rating]);
  else iv = Math.max(iv + 1, Math.round(iv * [0, 1.2, ef, ef * 1.3][rating]));
  return { ef, iv, reps: reps + 1 };
}
const ivText = iv => iv === 0 ? 'soon' : iv < 30 ? `${iv} d` : iv < 365 ? `${Math.round(iv / 30)} mo` : `${(iv / 365).toFixed(1)} y`;

/* ---------- DOM helpers ---------- */

function el(sel, props, ...kids) {
  const [tag, ...cls] = sel.split('.');
  const n = document.createElement(tag || 'div');
  if (cls.length) n.className = cls.join(' ');
  for (const [k, v] of Object.entries(props || {})) {
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k in n) n[k] = v;
    else if (v !== null && v !== undefined) n.setAttribute(k, v);
  }
  n.append(...kids.flat(Infinity).filter(x => x !== null && x !== undefined && x !== false));
  return n;
}
const sv = (sel, ...kids) => el(sel, { lang: 'sv' }, ...kids);
const btn = (label, onclick, cls = '', props = {}) => el('button.btn' + cls, { type: 'button', onclick, ...props }, label);
const link = (label, href, cls = '') => el('a.btn' + cls, { href }, label);
const rich = s => s.split('*').map((p, i) => i % 2 ? el('strong', {}, p) : p);
const levelTag = lv => lv && el('span.lv', { title: 'SFI ' + lv }, lv);
const bar = (v, cls = '') => el('div.bar' + cls, { role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(v * 100), 'aria-label': 'Progress' }, el('i', { style: `width:${v * 100}%` }));
const accBar = v => bar(v ?? 0, v !== null && v < .6 ? '.low' : '');

function seg(label, options, value, onpick) {
  const box = el('div.seg', { role: 'group', 'aria-label': label });
  box.append(...options.map(([v, text]) => el('button', {
    type: 'button', 'aria-pressed': String(v === value),
    onclick: e => {
      [...box.children].forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
      onpick(v);
    }
  }, text)));
  return box;
}

function toast(text) {
  const t = $('toast');
  t.textContent = text;
  t.classList.add('on');
  clearTimeout(toast.id);
  toast.id = setTimeout(() => t.classList.remove('on'), 3000);
}

function insertAt(input, text) {
  input.focus();
  input.setRangeText(text, input.selectionStart, input.selectionEnd, 'end');
  input.dispatchEvent(new Event('input', { bubbles: true }));
}
const keys = input => el('div.keys', { 'aria-label': 'Swedish letters', role: 'group' }, ['å', 'ä', 'ö'].map(c =>
  el('button', { type: 'button', lang: 'sv', onclick: () => { if (!input.disabled) insertAt(input, c); } }, c)));

const table = rows => el('div.table', {}, sv('table', el('thead', {}, el('tr', {}, rows[0].map(c => el('th', {}, c)))),
  el('tbody', {}, rows.slice(1).map(row => el('tr', {}, row.map(c => el('td', {}, rich(c))))))));

// The first tap asks, a second tap within four seconds confirms.
function confirmBtn(label, question, onyes, cls = '') {
  let armed = null;
  const b = btn(label, () => {
    if (armed) { clearTimeout(armed); onyes(); return; }
    b.textContent = question;
    armed = setTimeout(() => { armed = null; b.textContent = label; }, 4000);
  }, cls);
  return b;
}

const page = (title, lead, ...kids) => [
  el('div.stack', { style: 'gap:.35rem' }, sv('h1', title), lead && el('p.muted', {}, lead)), ...kids
];
const back = (href, text) => el('a.back', { href }, '← ' + text);

function itemList(items, base, meta) {
  return el('ul.list', {}, items.map(x => el('li', {}, el('a', { href: `#/${base}/${x.id}` },
    levelTag(x.lv),
    el('div', {}, sv('h3', x.title), el('p.small.muted', {}, meta(x))),
    el('span.score', {}, x.id in state.done ? pctText(state.done[x.id]) : 'New')))));
}

/* ---------- Speech ---------- */

const synth = window.speechSynthesis;
const isSwedish = v => /^sv\b/i.test(v.lang.replace('_', '-'));
const voiceRank = v => (/^sv.SE$/i.test(v.lang) ? 0 : 10) + (/premium|natural|neural/i.test(v.name) ? 0 : /enhanced/i.test(v.name) ? 1 : 2);
const svVoices = () => synth ? synth.getVoices().filter(isSwedish).sort((a, b) => voiceRank(a) - voiceRank(b)) : [];
const person = v => v.name.replace(/\s*\(.*/, '');

// Automatic B is a different person from A if one is installed, otherwise the same voice.
function autoVoice(slot) {
  const voices = svVoices();
  if (slot === 'A') return voices[0];
  const a = voiceFor('A');
  return voices.find(v => person(v) !== person(a)) || a;
}
const voiceFor = slot => svVoices().find(v => v.voiceURI === state['voice' + slot]) || autoVoice(slot);
let playToken = 0, utterance;

function stopSpeech() { playToken++; synth?.cancel(); }

function play(lines, { rate = state.rate, cast = [...new Set(lines.map(l => l[0]))], online, onend } = {}) {
  if (!synth) { toast('This browser has no speech audio.'); onend?.(true); return; }
  stopSpeech();
  const token = playToken, voices = [voiceFor('A'), voiceFor('B')];
  const next = i => {
    if (token !== playToken) return;
    if (i >= lines.length) { online?.(-1); onend?.(); return; }
    utterance = new SpeechSynthesisUtterance(lines[i][1]);
    utterance.lang = 'sv-SE';
    utterance.rate = rate;
    utterance.voice = voices[cast.indexOf(lines[i][0]) % 2] || null;
    let started = false;
    const fail = text => { if (token === playToken) { toast(text); online?.(-1); onend?.(true); } };
    utterance.onstart = () => { started = true; };
    utterance.onend = () => started ? setTimeout(next, 250, i + 1) : fail('This browser is not playing speech. Try Chrome, Edge or Safari.');
    utterance.onerror = e => fail(`Audio could not play (${e.error}).`);
    online?.(i);
    synth.speak(utterance);
  };
  next(0);
}
const say = text => play([['', text]]);
const audioBtn = (text, label = 'Listen') => btn('▶ ' + label, () => say(text), '.small', { 'aria-label': `${label}: ${text}` });

function voiceNote() {
  const note = el('p.fb.info.small', { hidden: true },
    synth ? 'No Swedish voice was found on this device, so audio may sound wrong. Add a Swedish (sv-SE) voice in your system’s speech settings, then reload.'
      : 'This browser does not support speech audio. Open the transcript to practise instead.');
  setTimeout(() => { note.hidden = svVoices().length > 0; }, 700);
  return note;
}

function voicePicker(cast, onchange) {
  const slots = cast ? ['A', 'B'].slice(0, cast.length) : ['A', 'B'];
  const note = el('p.small.muted');
  const selects = slots.map(slot => el('select', {
    onchange: e => {
      state['voice' + slot] = e.target.value;
      save();
      fill();
      if (!onchange?.()) play([['', 'Hej! Så här låter min röst.']], { cast: slot === 'A' ? [''] : [null, ''] });
    }
  }));
  const fill = () => {
    const voices = svVoices();
    box.hidden = !voices.length;
    if (!voices.length) return;
    selects.forEach((select, i) => {
      const saved = state['voice' + slots[i]];
      select.replaceChildren(
        el('option', { value: '' }, `Automatic: ${autoVoice(slots[i]).name}`),
        ...voices.map(v => el('option', { value: v.voiceURI }, v.name)));
      select.value = voices.some(v => v.voiceURI === saved) ? saved : '';
    });
    note.hidden = slots.length < 2 || voiceFor('A') !== voiceFor('B');
    note.textContent = voices.length > 1
      ? 'Both speakers use the same voice. Pick another one for Speaker B to tell them apart.'
      : 'Both speakers use the same voice. Install another Swedish voice to tell them apart.';
  };
  const box = el('div.stack', {}, el('div.voices', {}, slots.map((slot, i) =>
    el('label.small', {}, `Speaker ${slot}`, cast && [' (', sv('span', cast[i]), ')'], selects[i]))), note);
  fill();
  synth?.addEventListener?.('voiceschanged', fill);
  cleanup.push(() => synth?.removeEventListener?.('voiceschanged', fill));
  return box;
}

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

/* ---------- Quiz (reading and listening) ---------- */

function checkShort(q, answer) {
  const a = norm(answer);
  return q.keys.every(group => group.some(k => a.includes(k)));
}

function quiz(item, area, listHref) {
  const results = new Array(item.questions.length).fill(null);
  const foot = el('div.stack');
  const setResult = (i, ok) => {
    results[i] = ok;
    if (results.some(r => r === null)) return;
    foot.replaceChildren(btn('Finish and save score', () => {
      results.forEach(r => stat(area, r ? 1 : 0));
      const score = results.filter(Boolean).length / results.length;
      state.done[item.id] = score;
      count(area);
      foot.replaceChildren(
        el('p.fb.' + (score >= .7 ? 'ok' : 'info'), {}, `${results.filter(Boolean).length} of ${results.length} correct. ${score >= .7 ? 'Well done.' : 'Go back to the text and find where each answer is.'}`),
        link('Choose another', listHref, '.primary'));
      box.querySelectorAll('.override').forEach(b => b.remove());
    }, '.primary'));
  };

  const box = el('div.quiz', {}, item.questions.map((q, i) => {
    const fb = el('div', { 'aria-live': 'polite' });
    const show = (ok, extra) => {
      fb.className = 'fb ' + (ok ? 'ok' : 'no');
      fb.replaceChildren(el('strong', {}, ok ? 'Rätt!' : 'Inte rätt'), sv('span', q.type === 'short' ? 'Exempelsvar: ' + q.model : q.why), ...(extra || []));
      setResult(i, ok);
    };
    const head = sv('h3', `${i + 1}. ${q.q}`);

    if (q.type === 'mc') {
      const opts = el('div.opts', {}, shuffle(q.options).map(o => btn(o, e => {
        const ok = o === q.options[0];
        [...opts.children].forEach(b => { b.disabled = true; if (b.textContent === q.options[0]) b.classList.add('right'); });
        if (!ok) e.currentTarget.classList.add('wrong');
        show(ok);
      }, '', { lang: 'sv' })));
      return el('div.q', {}, head, opts, fb);
    }

    const input = el('input', { type: 'text', lang: 'sv', autocomplete: 'off', placeholder: 'Skriv ett kort svar', 'aria-label': q.q });
    const submit = el('button.btn', { type: 'submit' }, 'Check');
    const form = el('form.answer', {
      onsubmit: e => {
        e.preventDefault();
        if (!input.value.trim()) return;
        input.disabled = submit.disabled = true;
        const ok = checkShort(q, input.value);
        show(ok, ok ? [] : [btn('My answer means the same', () => show(true), '.small.override')]);
      }
    }, input, submit);
    return el('div.q', {}, head, form, keys(input), fb);
  }));
  return el('div.stack', { style: 'gap:1.6rem' }, box, foot);
}

/* ---------- Dashboard ---------- */

const nextItem = list => {
  const items = list.filter(inLevel);
  return items.find(x => !(x.id in state.done)) || [...items].sort((a, b) => state.done[a.id] - state.done[b.id])[0];
};
const startHref = area => ({
  vocab: () => '#/vocab/today',
  grammar: () => '#/grammar/mix',
  read: () => '#/read/' + nextItem(D.reading).id,
  listen: () => '#/listen/' + nextItem(D.listening).id,
  write: () => '#/write/' + nextItem(D.writing.tasks).id,
  speak: () => '#/speak/' + nextItem([...D.speaking.individual, ...D.speaking.paired]).id
})[area]();

function weakSpots() {
  const tags = [
    ...D.grammar.map(t => ({ tag: 'g:' + t.id, title: t.title, kind: 'Grammar', href: '#/grammar/' + t.id })),
    ...Object.entries(D.vocab).map(([id, t]) => ({ tag: 'v:' + id, title: t.title, kind: 'Vocabulary', href: '#/vocab/' + id }))
  ];
  return tags.map(t => ({ ...t, acc: accuracy(t.tag) }))
    .filter(t => state.stats[t.tag]?.length >= 4 && t.acc < .8)
    .sort((a, b) => a.acc - b.acc).slice(0, 4);
}

function dashboard() {
  const plan = dailyPlan(), t = today(), weak = weakSpots(), days = streak();
  const complete = plan.pct >= .999;
  const names = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return [
    el('div.cols', {},
      el('section.panel.stack', {},
        el('div.between', {}, el('h2', {}, 'Today'),
          seg('Pace', Object.entries(PACE).map(([k, p]) => [k, `${p.label} ${p.min}`]), state.pace, v => { state.pace = v; save(); route(); })),
        el('p', {}, el('span.big-num', {}, Math.round(plan.minutes)), el('span.muted', {}, ` of about ${plan.total} minutes`)),
        bar(plan.pct, '.big' + (complete ? '.full' : '')),
        el('ul.queue', {}, plan.items.map(i => el('li', {},
          el('div', {}, sv('h3', AREAS[i.area].sv), el('p.small.muted', {}, `${i.n} of ${i.target} ${AREAS[i.area].unit}`)),
          i.n >= i.target ? el('span.done', {}, '✓ Done') : link(i.n ? 'Continue' : 'Start', startHref(i.area), '.small.primary'))))),
      el('section.panel.stack', {},
        el('h2', {}, 'Streak'),
        el('p', {}, el('span.big-num', {}, days), el('span.muted', {}, days === 1 ? ' day' : ' days')),
        el('div.week', {}, Array.from({ length: 7 }, (_, i) => {
          const d = t - 6 + i, l = state.log[d], some = l && Object.keys(AREAS).some(a => l[a]);
          return el('div', { title: l?.goal ? 'Goal reached' : some ? 'Some practice' : 'No practice' }, el('i' + (l?.goal ? '.goal' : some ? '.some' : '')), names[(d + 4) % 7]);
        })),
        el('p.small.muted', {}, 'A day counts when you finish the daily goal.'))),

    el('section.panel.between', {},
      el('div', {}, el('h2', {}, 'Mock exam'), el('p.muted', {}, state.mock ? 'You have an exam in progress.' : 'Läsa, Höra, Skriva and Tala in one timed run.')),
      link(state.mock ? 'Resume' : 'Mock exam', '#/mock', '.primary')),

    el('h2', {}, 'All six areas'),
    el('div.areas', {}, Object.entries(AREAS).map(([k, a]) => {
      const acc = accuracy(k);
      return el('a.area', { href: '#/' + k },
        el('div.between', {}, el('div', {}, sv('b', a.sv), el('div.small.muted', {}, a.en)), el('span.small', {}, pctText(acc))),
        accBar(acc));
    })),

    el('section.panel.stack', {},
      el('h2', {}, 'Weak spots'),
      weak.length
        ? el('ul.queue', {}, weak.map(w => el('li', {},
          el('div', {}, sv('h3', w.title), el('p.small.muted', {}, `${w.kind}, ${pctText(w.acc)} right recently`)),
          link('Practise', w.href, '.small'))))
        : el('p.muted', {}, 'Nothing stands out yet. Topics where you score under 80% will show up here once you have answered at least four questions.')),

    syncPanel()
  ];
}

/* ---------- Vocabulary views ---------- */

const formLabels = {
  noun: ['Bestämd', 'Plural', 'Bestämd plural'],
  verb: ['Presens', 'Preteritum', 'Supinum'],
  adj: ['Ett-form', 'Plural/bestämd']
};
const wordLabel = w => w.g ? [sv(`span.gender.${w.g}`, w.g), ' ', sv(`span.t-${w.g}`, w.sv)] : sv('span', w.sv);

function starBtn(w) {
  const label = () => state.stars.includes(w.id) ? '★ Saved' : '☆ Save';
  const b = btn(label(), () => {
    state.stars = state.stars.includes(w.id) ? state.stars.filter(x => x !== w.id) : [...state.stars, w.id];
    save();
    b.textContent = label();
  }, '.small');
  return b;
}

function vocabHome() {
  const due = dueCards().length, all = deck();
  const row = (id, title, en, words) => {
    const learned = words.filter(w => state.cards[w.id]?.reps > 0).length;
    return el('li', {}, el('a', { href: '#/vocab/' + id },
      el('div', {}, sv('h3', title), el('p.small.muted', {}, en)),
      el('span.score', {}, id === 'mine' ? words.length : `${learned} / ${words.length}`)));
  };
  return page('Ord', 'Say the meaning and the article out loud before you turn the card.',
    el('section.panel.between', {},
      el('div', {}, el('h2', {}, due ? `${due} cards ready` : 'No cards due right now'),
        el('p.muted', {}, due ? 'Reviews first, then new words.' : 'Come back tomorrow, or pick a theme to learn more new words.')),
      due > 0 && link('Start', '#/vocab/today', '.primary')),
    el('section.panel', {}, el('ul.list', {},
      Object.entries(themes()).map(([id, t]) => row(id, t.title, t.en, all.filter(w => w.theme === id))),
      row('mine', 'Mina ord', 'Words you saved', all.filter(isSaved)))));
}

function saveWordForm(onsave, getSelection) {
  const word = el('input', { type: 'text', lang: 'sv', placeholder: 'Svenskt ord', 'aria-label': 'Swedish word', required: true });
  const meaning = el('input', { type: 'text', placeholder: 'Meaning', 'aria-label': 'Meaning', required: true });
  const gender = el('select', { 'aria-label': 'Article' }, el('option', { value: '' }, 'no article'), el('option', { value: 'en' }, 'en'), el('option', { value: 'ett' }, 'ett'));
  if (getSelection) {
    const pick = () => {
      const s = document.getSelection();
      const text = String(s).trim();
      if (text && text.length < 40 && getSelection().contains(s.anchorNode)) word.value = text;
    };
    document.addEventListener('selectionchange', pick);
    cleanup.push(() => document.removeEventListener('selectionchange', pick));
  }
  return el('form.save-word', {
    onsubmit: e => {
      e.preventDefault();
      const entry = { sv: word.value.trim(), en: meaning.value.trim() };
      if (!entry.sv || !entry.en) return;
      if (gender.value) entry.g = gender.value;
      state.mine = [...state.mine.filter(w => w.sv !== entry.sv), entry];
      save();
      toast(`"${entry.sv}" saved to Mina ord.`);
      e.target.reset();
      onsave?.();
    }
  }, word, meaning, gender, el('button.btn', { type: 'submit' }, 'Save word'));
}

function vocabTheme(id) {
  const mine = id === 'mine';
  if (!mine && !D.vocab[id]) return null;
  const filter = mine ? isSaved : w => w.theme === id;
  const words = deck().filter(filter), ready = dueCards(filter).length;
  return [back('#/vocab', 'Ord'), ...page(mine ? 'Mina ord' : D.vocab[id].title, mine ? 'Starred words and words you added yourself.' : D.vocab[id].en,
    mine && el('section.panel.stack', {}, el('h2', {}, 'Add a word'), saveWordForm(route)),
    el('div.row', {}, ready ? link(`Practise ${ready} cards`, `#/vocab/${id}/practise`, '.primary') : el('p.muted', {}, words.length ? 'All caught up. These cards come back when they are due.' : mine ? 'No saved words yet.' : 'No words at this level.')),
    words.length > 0 && el('section.panel.table', {}, el('table', {},
      el('thead', {}, el('tr', {}, ['Ord', 'Meaning', 'Forms', ''].map(h => el('th', {}, h)))),
      el('tbody', {}, words.map(w => el('tr', {},
        el('td', {}, wordLabel(w)), el('td', {}, w.en), sv('td', (w.forms || []).join(', ')),
        el('td', {}, el('div.row', { style: 'flex-wrap:nowrap' }, audioBtn(w.sv, ''),
          w.theme === 'mine' && btn('Remove', () => {
            state.mine = state.mine.filter(x => x.sv !== w.sv);
            delete state.cards[w.id];
            save(); route();
          }, '.small')))))))))];
}

function flashcards(cards, backHref) {
  const queue = [...cards], card = el('section.panel.card'), rates = el('div'), left = el('p.small.muted');
  let done = 0;

  const show = () => {
    const w = queue[0];
    if (!w) {
      left.textContent = '';
      card.replaceChildren(el('h2', {}, done ? `Done. You reviewed ${done} ${done === 1 ? 'card' : 'cards'}.` : 'No cards due right now.'), link('Back', backHref, '.primary'));
      rates.replaceChildren();
      return;
    }
    left.textContent = `${queue.length} left`;
    const flip = btn('Show answer', () => reveal(w), '.primary');
    card.replaceChildren(
      sv('p.word', w.sv),
      el('p.muted', {}, w.g ? 'en or ett? What does it mean?' : 'What does it mean?'),
      audioBtn(w.sv));
    rates.replaceChildren(el('div.stack', {}, flip));
    flip.focus({ preventScroll: true });
  };

  const reveal = w => {
    const labels = formLabels[w.g ? 'noun' : w.pos] || [];
    card.replaceChildren(...[
      el('p.word', {}, wordLabel(w)),
      el('p.meaning', {}, w.en),
      w.forms && el('div.forms', {}, w.forms.map((f, i) => sv('div', el('span', {}, labels[i]), sv('b' + (w.g ? `.t-${w.g}` : ''), f)))),
      w.note && el('p.small.muted', {}, w.note),
      w.ex && el('div', {}, sv('p', w.ex), el('p.small.muted', {}, w.exEn)),
      el('div.row', {}, audioBtn(w.sv, 'Word'), w.ex && audioBtn(w.ex, 'Sentence'), w.theme !== 'mine' && starBtn(w))
    ].filter(Boolean));
    const buttons = ['Again', 'Hard', 'Good', 'Easy'].map((label, r) =>
      btn([label, el('small', {}, ivText(schedule(state.cards[w.id], r).iv))], () => rate(w, r), r === 2 ? '.primary' : ''));
    buttons[2].querySelector('small').style.color = 'inherit';
    rates.replaceChildren(el('div.rate', {}, buttons));
    buttons[2].focus({ preventScroll: true });
  };

  const rate = (w, r) => {
    if (!state.cards[w.id]) log().fresh = (log().fresh || 0) + 1;
    const next = schedule(state.cards[w.id], r);
    state.cards[w.id] = { ...next, due: today() + next.iv };
    const value = [0, .5, 1, 1][r];
    stat('vocab', value);
    if (w.theme !== 'mine') stat('v:' + w.theme, value);
    queue.shift();
    if (r === 0) { queue.push(w); save(); } else { done++; count('vocab'); }
    show();
  };

  const onkey = e => {
    if (e.target.closest?.('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
    const b = rates.querySelectorAll('.rate .btn')[+e.key - 1];
    if (b) b.click();
  };
  document.addEventListener('keydown', onkey);
  cleanup.push(() => document.removeEventListener('keydown', onkey));
  setTimeout(show);
  return [el('div.between', {}, back(backHref, 'Ord'), left), card, rates, el('p.small.muted', {}, 'Keyboard: Space shows the answer, 1–4 rates it.')];
}

/* ---------- Grammar views ---------- */

const grammarItems = t => t.items.filter(inLevel).map(i => ({ ...i, topic: t }));

function grammarHome() {
  return page('Grammatik', 'Read the rule, then drill it. Mixed practice picks your weaker topics more often.',
    el('div.row', {}, link('Start mixed practice', '#/grammar/mix', '.primary')),
    [...new Set(Object.values(D.lessons).map(x => x.group))].map(group => {
      const topics = Object.keys(D.lessons).filter(id => D.lessons[id].group === group).map(id => D.grammar.find(t => t.id === id)).filter(t => grammarItems(t).length);
      return topics.length > 0 && el('section.panel.stack', {}, sv('h2', group), el('ul.list', {}, topics.map(t =>
        el('li', {}, el('a', { href: '#/grammar/' + t.id },
          el('div', {}, sv('h3', t.title), el('p.small.muted', {}, t.en)),
          el('span.score', {}, pctText(accuracy('g:' + t.id))))))));
    }));
}

const ROLES = { s: 'Subjekt', v: 'Verb', a: 'Adverb', o: 'Objekt', t: 'Tid', c: 'Inledare' };

function orderVisual(x) {
  const lead = sv('span.order-lead'), row = sv('ol.order' + (x.numbered ? '.numbered' : '')), note = el('p.small'), audio = el('span');
  const blocks = {};
  const show = i => {
    const step = x.steps[i], before = {};
    for (const [role, b] of Object.entries(blocks)) if (b.isConnected) before[role] = b.getBoundingClientRect();
    lead.textContent = step.lead || '';
    row.replaceChildren(...step.words.map(([role, text, label]) => {
      const b = blocks[role] ||= el('li.' + role);
      b.replaceChildren(el('strong', {}, text), el('small', {}, label || ROLES[role]));
      return b;
    }));
    note.textContent = step.note;
    audio.replaceChildren(audioBtn([step.lead, ...step.words.map(w => w[1])].filter(Boolean).join(' ') + (step.end || '.')));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const [role] of step.words) {
      const b = blocks[role], from = before[role], to = b.getBoundingClientRect();
      if (from) b.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: 'none' }], { duration: 450, easing: 'ease-in-out' });
      else if (Object.keys(before).length) b.animate([{ opacity: 0 }, { opacity: 1 }], 450);
    }
  };
  show(0);
  return [el('div.row', { lang: 'sv' }, seg(x.title, x.steps.map((s, i) => [i, s.name]), 0, show)), el('div', {}, lead, row), el('div.between', { 'aria-live': 'polite' }, note, audio)];
}

const timelineVisual = x => el('div.timeline', {}, x.rows.map(r => el('div', {},
  el('div', {}, sv('h3', r.name), sv('p', rich(r.ex)), el('p.small.muted', {}, r.note)),
  sv('div.track', el('span.now', {}, 'nu'), r.marks.map(([type, at, width, label]) =>
    el('span.mark.' + type, { style: `left:${at}%;width:${width || 0}%` }, label && el('small', {}, label)))))));

const plain = s => s.replace(/~[^~]*~|\*/g, '').trim();
const parts = s => s.split(/(\*[^*]+\*|~[^~]+~)/).filter(Boolean).map(p =>
  p[0] === '*' ? el('span.ending', {}, p.slice(1, -1)) : p[0] === '~' ? el('del', {}, p.slice(1, -1)) : p);

const sceneVisual = x => [
  el('p.small.muted', {}, 'Tap a picture to hear the sentence.'),
  el('div.scenes', {}, x.scenes.map(s => el('button.scene', { type: 'button', onclick: () => say(plain(s.text)) },
    el('span', { 'aria-hidden': 'true', innerHTML: `<svg viewBox="0 -4 130 102">${s.svg}</svg>` }),
    sv('span', rich(s.text)), el('span.small.muted', {}, s.en))))
];

const buildVisual = x => [
  el('div.build', { lang: 'sv' }, x.rows.map(([label, from, ...forms]) => el('div', {},
    el('span.gender' + (label === 'en' || label === 'ett' ? '.' + label : ''), {}, label), el('span', {}, parts(from)),
    forms.map(f => [el('span.muted', { 'aria-hidden': 'true' }, '→'), el('strong', {}, parts(f))])))),
  x.note && el('p.small.muted', {}, x.note)
];

const scaleVisual = x => el('div.scale', {}, x.rows.map(([text, en, v]) => el('div', {},
  el('div', {}, sv('p', rich(text)), el('p.small.muted', {}, en)), el('div.meter', { 'aria-hidden': 'true' }, el('i', { style: `width:${v}%` })))));

const VISUALS = { order: orderVisual, timeline: timelineVisual, scenes: sceneVisual, build: buildVisual, scale: scaleVisual };
const visual = (id, tag = 'h2') => [].concat(D.visuals[id] || []).map(x => el('div.stack.visual', {}, sv(tag, x.title), VISUALS[x.type](x)));

function exampleList(examples) {
  const list = el('ul.examples');
  let testing = false;
  const draw = () => list.replaceChildren(...examples.map(([text, en]) => {
    const line = sv('strong', text);
    line.hidden = testing;
    const b = btn(testing ? 'Show' : '▶', () => { line.hidden = false; b.textContent = '▶'; say(text); }, '.small', { 'aria-label': testing ? `Show the Swedish for: ${en}` : `Listen: ${text}` });
    return el('li', {}, b, el('div', {}, line, el('p.small.muted', {}, en)));
  }));
  const toggle = btn('Test yourself', () => { testing = !testing; toggle.textContent = testing ? 'Show all' : 'Test yourself'; draw(); }, '.small');
  draw();
  return el('section.panel.stack', {}, el('div.between', {}, el('h2', {}, 'Examples'), toggle),
    el('p.small.muted', {}, 'Test yourself hides the Swedish. Say each sentence out loud before you show it.'), list);
}

function grammarTopic(id) {
  const t = D.grammar.find(x => x.id === id);
  if (!t) return null;
  const x = D.lessons[id], total = grammarItems(t).length, n = Math.min(total, PACE[state.pace].drill);
  const practise = () => n ? el('div.row', {}, link(`Practise ${n} questions`, `#/grammar/${id}/drill`, '.primary'), el('span.small.muted', {}, `Picked at random from ${total}`)) : el('p.muted', {}, 'No questions at this level yet.');
  return [back('#/grammar', 'Grammatik'), ...page(t.title, t.en,
    practise(),
    el('section.panel.stack', {}, el('h2', {}, 'In short'), el('p.idea', {}, x.idea), el('div.fb.info', {}, el('p', {}, el('strong', {}, 'Remember: '), rich(x.tip)))),
    visual(id).map(v => el('section.panel', {}, v)),
    exampleList(x.examples),
    el('section.panel.stack', {}, el('h2', {}, 'The rules'),
      el('ul.rules', {}, t.rules.map(r => el('li', {}, rich(r)))),
      t.table && table(t.table)),
    el('section.panel.stack', {}, el('h2', {}, 'Common mistakes'),
      el('ul.mistakes', {}, x.mistakes.map(([wrong, right]) => el('li', {},
        el('p', {}, el('span.no', { 'aria-label': 'Wrong' }, '✗ '), sv('span', wrong)), el('p', {}, el('span.ok', { 'aria-label': 'Right' }, '✓ '), sv('strong', right)))))),
    practise())];
}

function mixItems() {
  const weight = i => 1 + 3 * (1 - (accuracy('g:' + i.topic.id) ?? .5));
  return D.grammar.flatMap(grammarItems)
    .map(i => [Math.random() ** (1 / weight(i)), i])
    .sort((a, b) => b[0] - a[0]).slice(0, PACE[state.pace].drill).map(x => x[1]);
}

function drill(items, backHref) {
  const box = el('section.panel.stack'), pos = el('p.small.muted');
  let i = 0, right = 0;

  const show = () => {
    const it = items[i];
    if (!it) {
      pos.textContent = '';
      box.replaceChildren(el('h2', {}, `${right} of ${items.length} correct`), el('div.row', {}, btn('Practise again', route, '.primary'), link('Back', backHref)));
      return;
    }
    pos.textContent = `Question ${i + 1} of ${items.length}`;
    const fb = el('div', { 'aria-live': 'polite' });
    const answer = (ok, solution) => {
      stat('grammar', ok ? 1 : 0);
      stat('g:' + it.topic.id, ok ? 1 : 0);
      count('grammar');
      if (ok) right++;
      i++;
      const next = btn(i < items.length ? 'Next' : 'See result', show, '.primary');
      fb.className = 'fb ' + (ok ? 'ok' : 'no');
      fb.replaceChildren(el('strong', {}, ok ? 'Rätt!' : 'Inte rätt'), sv('p', solution), el('p', {}, it.why), el('div.row', {}, next, audioBtn(solution.replace(/ – /g, ', '))));
      next.focus({ preventScroll: true });
    };
    box.replaceChildren(sv('p.small.muted', it.topic.title), ...(it.type === 'order' ? orderQuestion(it, answer) : fillQuestion(it, answer)), fb);
    box.querySelector('input')?.focus({ preventScroll: true });
  };
  show();
  return [el('div.between', {}, back(backHref, 'Grammatik'), pos), box];
}

function fillQuestion(it, answer) {
  const solve = () => {
    const filled = it.q.replace('___', it.a[0]);
    return filled[0].toUpperCase() + filled.slice(1);
  };
  const q = sv('p.question', it.q.replace('___', '______'));
  const hint = it.hint && el('p.muted', {}, '(', sv('span', it.hint), ')');
  if (it.options) {
    const opts = el('div.opts', {}, shuffle(it.options).map(o => btn(o, e => {
      const ok = it.a.includes(o);
      [...opts.children].forEach(b => { b.disabled = true; if (it.a.includes(b.textContent)) b.classList.add('right'); });
      if (!ok) e.currentTarget.classList.add('wrong');
      answer(ok, solve());
    }, '', { lang: 'sv' })));
    return [q, ...(hint ? [hint] : []), opts];
  }
  const input = el('input', { type: 'text', lang: 'sv', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, 'aria-label': 'Your answer' });
  const submit = el('button.btn.primary', { type: 'submit' }, 'Check');
  return [q, ...(hint ? [hint] : []), el('form.answer', {
    onsubmit: e => {
      e.preventDefault();
      if (!input.value.trim() || input.disabled) return;
      input.disabled = submit.disabled = true;
      answer(it.a.some(a => norm(a) === norm(input.value)), solve());
    }
  }, input, submit), keys(input)];
}

function orderQuestion(it, answer) {
  const correct = [it.a, ...(it.alt || [])].map(a => a.split('|').join(' '));
  const chunks = it.a.split('|');
  let mixed = shuffle(chunks);
  while (chunks.length > 2 && mixed.join() === chunks.join()) mixed = shuffle(chunks);

  const line = el('div.tiles.line', { role: 'group', 'aria-label': 'Your sentence' });
  const bank = el('div.tiles.bank', { role: 'group', 'aria-label': 'Words to use' });
  let dragged = false;
  const check = btn('Check', () => {
    const said = [...line.children].map(t => t.textContent).join(' ');
    check.disabled = true;
    line.querySelectorAll('button').forEach(b => { b.disabled = true; });
    const s = correct[0] + (it.end || '.');
    answer(correct.includes(said), s[0].toUpperCase() + s.slice(1));
  }, '.primary', { disabled: true });
  const refresh = () => { check.disabled = bank.children.length > 0; };

  const place = (tile, x, y) => {
    const zone = document.elementFromPoint(x, y)?.closest('.tiles');
    if (zone !== line && zone !== bank) return;
    const after = [...zone.children].find(t => {
      const r = t.getBoundingClientRect();
      return t !== tile && y < r.bottom && x < r.left + r.width / 2;
    });
    if (tile.parentNode !== zone || tile.nextSibling !== (after || null)) zone.insertBefore(tile, after || null);
  };
  const grab = e => {
    const tile = e.currentTarget, x0 = e.clientX, y0 = e.clientY;
    if (tile.disabled || e.button) return;
    dragged = false;
    const move = m => {
      if (!dragged && Math.hypot(m.clientX - x0, m.clientY - y0) < 6) return;
      dragged = true;
      tile.classList.add('drag');
      place(tile, m.clientX, m.clientY);
    };
    const end = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', end);
      document.removeEventListener('pointercancel', end);
      tile.classList.remove('drag');
      refresh();
      setTimeout(() => { dragged = false; });
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', end);
    document.addEventListener('pointercancel', end);
  };
  bank.append(...mixed.map(text => el('button.tile', {
    type: 'button', lang: 'sv', onpointerdown: grab,
    onclick: e => {
      if (dragged) return;
      const t = e.currentTarget;
      (t.parentNode === bank ? line : bank).append(t);
      refresh();
      t.focus();
    }
  }, text)));
  return [el('p.question', {}, it.en), el('p.muted', {}, it.q + ' Tap or drag the words into place.'), line, bank, el('div.row', {}, check)];
}

/* ---------- Reading and listening views ---------- */

function readingHome() {
  const items = D.reading.filter(inLevel);
  const part = (n, title, lead) => el('section.panel.stack', {}, el('div', {}, sv('h2', title), el('p.small.muted', {}, lead)),
    itemList(items.filter(x => x.part === n), 'read', x => `${x.kind}, ${x.questions.length} questions`));
  return page('Läsa', 'Two parts, like the booklets in the exam. Read the questions first, then look for the answers.',
    part(1, 'Häfte 1: korta texter', 'Notices, messages and ads. Aim for about 5 minutes each.'),
    part(2, 'Häfte 2: längre texter', 'Articles. Aim for about 12 minutes each.'));
}

function readingItem(id) {
  const x = D.reading.find(r => r.id === id);
  if (!x) return null;
  const text = sv('div.text', x.text.map(p => el('p', {}, p)));
  return [back('#/read', 'Läsa'), ...page(x.title, `${x.kind}, SFI ${x.lv}`,
    el('section.panel.stack', {}, text,
      el('details', {}, el('summary', {}, 'Save a word from this text'),
        el('div.stack', {}, el('p.small.muted', {}, 'Select a word in the text to fill it in here.'), saveWordForm(null, () => text)))),
    el('section.panel', {}, quiz(x, 'read', '#/read')))];
}

function listeningHome() {
  return page('Höra', 'Listen twice before you open the transcript. In the exam you only get the audio.', voiceNote(),
    el('details.panel', {}, el('summary', {}, 'Voices'), voicePicker()),
    el('section.panel', {}, itemList(D.listening.filter(inLevel), 'listen', x => `${x.kind}, ${x.questions.length} questions`)));
}

function listeningItem(id) {
  const x = D.listening.find(r => r.id === id);
  if (!x) return null;
  let playing = false;
  const cast = [...new Set(x.lines.map(l => l[0]))];
  const mark = i => [...lines.children].forEach((li, n) => li.classList.toggle('now', n === i));
  const stop = () => { playing = false; mark(-1); toggle.textContent = '▶ Play'; };
  const start = (from = x.lines, offset = 0) => {
    playing = true;
    toggle.textContent = '■ Stop';
    play(from, { cast, online: i => mark(i < 0 ? -1 : i + offset), onend: stop });
  };
  const toggle = btn('▶ Play', () => { if (playing) { stopSpeech(); stop(); } else start(); }, '.primary');
  const lines = sv('ol.lines', x.lines.map((l, i) => el('li', {}, el('button', { type: 'button', title: 'Play this line', onclick: () => start([l], i) }, el('span', {}, l[0]), el('span', {}, l[1])))));
  lines.hidden = true;
  const reveal = btn('Show transcript', () => {
    lines.hidden = !lines.hidden;
    reveal.textContent = lines.hidden ? 'Show transcript' : 'Hide transcript';
  });
  return [back('#/listen', 'Höra'), ...page(x.title, `${x.kind}, SFI ${x.lv}`, voiceNote(),
    el('section.panel.stack', {}, sv('p', x.intro),
      el('div.row', {}, toggle,
        seg('Speed', [[.8, '0.8x'], [1, '1.0x'], [1.15, '1.15x']], state.rate, v => { state.rate = v; save(); if (playing) start(); }), reveal),
      voicePicker(cast, () => { if (playing) start(); return playing; }), lines),
    el('section.panel', {}, quiz(x, 'listen', '#/listen')))];
}

/* ---------- Self-assessment, writing, speaking ---------- */

function checklist(groups, area, ids, { href, onsave } = {}) {
  const boxes = [];
  const foot = el('div.stack', {}, btn('Save self-assessment', () => {
    const score = boxes.filter(b => b.checked).length / boxes.length;
    stat(area, score);
    ids.forEach(id => { state.done[id] = score; });
    count(area);
    onsave?.();
    foot.replaceChildren(el('p.fb.info', {}, `Saved: ${boxes.filter(b => b.checked).length} of ${boxes.length} points. ${score < 1 ? 'Pick one unticked point to work on next time.' : 'Try a harder task next.'}`), href ? link('Choose another', href, '.primary') : '');
  }, '.primary'));
  return el('section.panel.stack', {}, el('div', {}, el('h2', {}, 'Assess yourself'), el('p.small.muted', {}, 'Simplified from the Skolverket criteria. Tick what is true.')),
    groups.map(g => el('div', {}, sv('h3', g.title), g.items.map(text => {
      const b = el('input', { type: 'checkbox' });
      boxes.push(b);
      return el('label.check', {}, b, text);
    }))), foot);
}

function writingHome() {
  const items = D.writing.tasks.filter(inLevel);
  const group = (title, lead, list) => list.length > 0 && el('section.panel.stack', {}, el('div', {}, sv('h2', title), el('p.small.muted', {}, lead)),
    itemList(list, 'write', x => `${x.type}, ${x.min}–${x.max} words`));
  return page('Skriva', 'Write first, then check the list, and only then open the model answer.',
    group('Kurs C', 'One informal message or email.', items.filter(x => x.lv === 'C')),
    group('Kurs D', 'Practise one informal and one formal or opinion text.', items.filter(x => x.lv === 'D')));
}

const wordCount = text => (text.match(/[\p{L}\p{N}]+(?:[-'’:][\p{L}\p{N}]+)*/gu) || []).length;
const taskPanel = x => el('section.panel.stack', {}, sv('p', x.prompt), sv('ul.rules', x.points.map(p => el('li', {}, p))));

function editor(x, value, oninput) {
  const words = el('strong'), range = el('span.muted.small');
  const area = el('textarea', { lang: 'sv', value, placeholder: 'Skriv din text här …', 'aria-label': 'Your text' });
  const update = () => {
    const n = wordCount(area.value);
    words.textContent = `${n} words`;
    range.textContent = n < x.min ? `${x.min - n} more to reach ${x.min}` : n > x.max ? `over the suggested ${x.max}` : `within ${x.min}–${x.max}`;
  };
  area.addEventListener('input', () => { oninput(area.value); save(); update(); });
  update();
  return [area, el('div.between', {}, el('div.row', {}, words, range), keys(area))];
}

function writingItem(id) {
  const x = D.writing.tasks.find(t => t.id === id);
  if (!x) return null;
  const [area, counter] = editor(x, state.drafts[id] || '', v => { state.drafts[id] = v; });
  return [back('#/write', 'Skriva'), ...page(x.title, `${x.type}, SFI ${x.lv}`,
    taskPanel(x),
    el('section.panel.stack', {}, area, counter,
      el('p.small.muted', {}, 'Your draft is saved in this browser as you type.'),
      el('details', {}, el('summary', {}, 'Phrase bank'), el('div.phrases', {}, [...(x.phrases ? [{ title: 'För den här uppgiften', items: x.phrases }] : []), ...D.writing.phrases].map(g =>
        el('div', {}, sv('h3', g.title), el('div.chips', {}, g.items.map(([p, note]) =>
          el('button.chip', { type: 'button', title: 'Insert', onclick: () => insertAt(area, p.replace(/ …$/, ' ')) }, sv('span', p), el('span.muted', {}, ' ' + note))))))))),
    checklist([...(x.checks ? [{ title: 'Den här uppgiften', items: x.checks }] : []), ...D.writing.rubric], 'write', [id], { href: '#/write' }),
    el('section.panel', {}, el('details', {}, el('summary', {}, 'Show model answer'), sv('p.model', x.model))))];
}

function timer(secs) {
  let left = secs, id = null;
  const face = el('div.timer', { role: 'timer' });
  const draw = () => {
    const s = Math.abs(left);
    face.textContent = `${left < 0 ? '+' : ''}${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    face.classList.toggle('over', left < 0);
  };
  const stop = () => { clearInterval(id); id = null; go.textContent = 'Start timer'; };
  const go = btn('Start timer', () => {
    if (id) return stop();
    go.textContent = 'Pause';
    id = setInterval(() => { left--; draw(); }, 1000);
  }, '.primary');
  cleanup.push(() => clearInterval(id));
  draw();
  return el('div.row', {}, face, go, btn('Reset', () => { stop(); left = secs; draw(); }));
}

const starters = () => el('section.panel.stack', {}, el('h2', {}, 'Useful phrases'), el('div.phrases', {}, D.speaking.starters.map(g =>
  el('div', {}, sv('h3', g.title), el('div.chips', {}, g.items.map(p => el('button.chip', { type: 'button', lang: 'sv', title: 'Listen', onclick: () => say(p.replace(/ …/g, '')) }, p)))))));

function speakingHome() {
  const S = D.speaking;
  return page('Tala', 'Speak out loud, even when you are alone. Recording yourself on your phone helps.',
    el('section.panel.stack', {}, el('div', {}, el('h2', {}, 'On your own'), el('p.small.muted', {}, 'Talk about a topic, then answer follow-up questions.')),
      itemList(S.individual.filter(inLevel), 'speak', x => `About ${x.secs / 60} minutes`)),
    el('section.panel.stack', {}, el('div', {}, el('h2', {}, 'In pairs'), el('p.small.muted', {}, 'The app plays your partner. Keep the conversation going.')),
      itemList(S.paired.filter(inLevel), 'speak', x => `${x.turns.length} turns`)),
    el('section.panel.between', {}, el('div', {}, el('h2', {}, 'Pronunciation'), el('p.small.muted', {}, 'Repeat short sentences and see which words were understood.')), link('Start', '#/speak/drill')));
}

function speakingItem(id) {
  const S = D.speaking;
  if (id === 'drill') return pronunciation();
  const solo = S.individual.find(x => x.id === id), pair = S.paired.find(x => x.id === id);
  if (!solo && !pair) return null;
  const x = solo || pair;
  const wrap = (lead, ...kids) => [back('#/speak', 'Tala'), ...page(x.title, lead, ...kids), starters(), checklist(S.checklist, 'speak', [id], { href: '#/speak' })];

  return solo ? wrap(`Individual task, SFI ${x.lv}`, soloTask(x)) : wrap(`Paired task, SFI ${x.lv}`, voiceNote(), pairTask(x));
}

const soloTask = x => [
  el('section.panel.stack', {}, sv('p.partner', x.prompt), sv('ul.rules', x.points.map(p => el('li', {}, p))),
    el('p.small.muted', {}, 'Take a minute to think. Then start the timer and talk.'), timer(x.secs)),
  el('section.panel', {}, el('details', {}, el('summary', {}, 'Follow-up questions'),
    sv('ul.list', x.follow.map(f => el('li.between', { style: 'padding:.5rem 0' }, f, audioBtn(f))))))
];

function pairTask(x) {
  let i = 0;
  const box = el('section.panel.stack');
  const show = focus => {
    if (i >= x.turns.length) {
      box.replaceChildren(el('h2', {}, 'End of the conversation'), el('p.muted', {}, 'Run it again with different answers, or move on.'), btn('Start again', () => { i = 0; show(true); }));
      return;
    }
    const [line, task] = x.turns[i];
    const next = btn(i < x.turns.length - 1 ? 'I answered, next' : 'Finish', () => { i++; show(true); }, '.primary');
    const written = sv('p.partner', line);
    written.hidden = true;
    const showText = btn('Show text', () => { written.hidden = false; showText.remove(); }, '.small');
    box.replaceChildren(
      el('p.small.muted', {}, `Turn ${i + 1} of ${x.turns.length}`),
      el('div.row', {}, audioBtn(line, 'Hear your partner'), showText), written,
      el('div.fb.info', {}, el('strong', {}, 'Your turn'), sv('p', task)),
      el('div.row', {}, next));
    if (focus) next.focus({ preventScroll: true });
    if (focus) say(line);
  };
  show();
  return [el('section.panel', {}, sv('p', x.situation)), box];
}

function pronunciation() {
  const items = shuffle(D.speaking.drills.filter(inLevel)).slice(0, 5);
  const box = el('section.panel.stack');
  let i = 0, canListen = !!Recognition, rec = null;
  const scores = [];
  cleanup.push(() => rec?.abort());

  const finish = () => {
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    stat('speak', avg);
    count('speak');
    box.replaceChildren(el('h2', {}, `Set finished: ${pctText(avg)}`), el('div.row', {}, btn('Another set', route, '.primary'), link('Back', '#/speak')));
  };
  const next = score => { rec?.abort(); scores.push(score); i++; i < items.length ? show() : finish(); };

  const show = () => {
    const it = items[i], out = el('div.stack', { 'aria-live': 'polite' });
    const selfCheck = msg => out.replaceChildren(
      el('p.fb.info', {}, msg),
      el('div.row', {}, el('span', {}, 'How did it go?'), btn('Not yet', () => next(0)), btn('Almost', () => next(.5)), btn('Good', () => next(1))));

    const listen = () => {
      stopSpeech();
      rec?.abort();
      let handled = false;
      const r = rec = new Recognition();
      r.lang = 'sv-SE';
      r.onresult = e => { handled = true; result(e.results[0][0].transcript); };
      r.onerror = e => {
        if (handled || r !== rec) return;
        handled = true;
        if (e.error === 'aborted') return;
        if (e.error === 'no-speech') { out.replaceChildren(el('p.fb.info', {}, 'I heard nothing. Check your microphone and try again.')); return; }
        canListen = false;
        mic.remove();
        selfCheck(e.error === 'not-allowed' ? 'The microphone is blocked, so compare yourself with the audio instead.' : 'Speech recognition is not available here, so compare yourself with the audio instead.');
      };
      r.onend = () => { mic.disabled = false; mic.textContent = 'Speak'; if (!handled && r === rec) out.replaceChildren(el('p.fb.info', {}, 'I heard nothing. Try again.')); };
      try { r.start(); mic.disabled = true; mic.textContent = 'Listening …'; }
      catch { canListen = false; mic.remove(); selfCheck('Speech recognition could not start, so compare yourself with the audio instead.'); }
    };

    const result = heard => {
      const pool = norm(heard).split(' '), target = it.sv.split(' ');
      const hits = target.map(w => { const p = pool.indexOf(norm(w)); if (p < 0) return false; pool.splice(p, 1); return true; });
      const score = hits.filter(Boolean).length / target.length;
      out.replaceChildren(
        el('div.fb.info', {}, el('strong', {}, `${pctText(score)} understood`),
          sv('p.heard', target.map((w, n) => [sv('span.' + (hits[n] ? 'hit' : 'miss'), w), ' '])),
          el('p.small.muted', {}, 'Heard: ', sv('span', heard))),
        el('div.row', {}, btn('Next', () => next(score), '.primary')));
    };

    const mic = btn('Speak', listen, '.primary');
    box.replaceChildren(...[
      el('p.small.muted', {}, `Sentence ${i + 1} of ${items.length}`),
      sv('p.partner', it.sv), el('p.muted', {}, it.en),
      el('div.row', {}, audioBtn(it.sv), canListen && mic), out
    ]);
    if (!canListen) selfCheck('Listen, repeat out loud, then rate yourself.');
  };

  if (items.length) show();
  return [back('#/speak', 'Tala'), ...page('Uttal', 'Listen, then say the sentence.', voiceNote(), box,
    canListen && el('p.small.muted', {}, 'Your browser may send microphone audio to its own speech service to recognise it.'))];
}

/* ---------- Progress sync ---------- */

const isText = v => typeof v === 'string';
const isObject = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const listOf = ok => v => Array.isArray(v) && v.every(ok);
const mapOf = ok => v => isObject(v) && Object.values(v).every(ok);

const VALID = {
  level: v => ['C', 'D', 'both'].includes(v),
  pace: v => Object.hasOwn(PACE, v),
  theme: v => [null, 'light', 'dark'].includes(v),
  rate: v => [.8, 1, 1.15].includes(v),
  voiceA: isText,
  voiceB: isText,
  cards: mapOf(c => ['ef', 'iv', 'reps', 'due'].every(k => Number.isFinite(c?.[k]))),
  stars: listOf(isText),
  mine: listOf(w => isText(w?.sv) && isText(w.en) && [undefined, 'en', 'ett'].includes(w.g)),
  log: mapOf(isObject),
  stats: mapOf(listOf(Number.isFinite)),
  done: mapOf(Number.isFinite),
  drafts: mapOf(isText),
  mock: v => v === null || (Object.hasOwn(MOCK, v.lv) && v.step >= 0 && v.step <= 4 && Number.isInteger(v.step) && Number.isFinite(v.endsAt)
    && MOCK_PARTS.every(p => listOf(isText)(v.parts?.[p])) && ['answers', 'marks', 'plays', 'texts', 'assessed'].every(k => isObject(v[k]))),
  mockLog: listOf(m => Number.isFinite(m?.day) && ['read', 'listen'].every(k => listOf(Number.isFinite)(m[k])) && Object.hasOwn(MOCK, m.lv))
};

function readBackup(text) {
  let file;
  try { file = JSON.parse(text); } catch { throw new Error('This is not a valid JSON file.'); }
  if (file?.app !== KEY || !isObject(file.data)) throw new Error('This file was not exported from this app.');
  const data = defaults();
  for (const key of Object.keys(data)) {
    if (!Object.hasOwn(file.data, key)) continue;
    if (!VALID[key](file.data[key])) throw new Error(`The file is damaged (${key}).`);
    data[key] = file.data[key];
  }
  return { data, exported: new Date(file.exported) };
}

async function exportProgress() {
  const now = new Date(), day = new Date(now - now.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const file = new File([JSON.stringify({ app: KEY, exported: now.toISOString(), data: state })], `sfi-progress-${day}.json`, { type: 'application/json' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = el('a', { href: URL.createObjectURL(file), download: file.name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  toast('Progress exported.');
}

function syncPanel() {
  const out = el('div', { 'aria-live': 'polite' });
  const summary = s => `${Object.keys(s.cards).length} cards studied, ${streak(s.log)}-day streak, ${s.mine.length + s.stars.length} saved words`;
  const input = el('input', {
    type: 'file', accept: '.json,application/json', hidden: true, 'aria-label': 'Progress file',
    onchange: async () => {
      const file = input.files[0];
      if (!file) return;
      try {
        const { data, exported } = readBackup(await file.text());
        const when = isNaN(exported) ? '' : ` from ${exported.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}`;
        out.replaceChildren(el('div.fb.info', {},
          el('strong', {}, 'Replace the progress on this device?'),
          el('p', {}, `File${when}: ${summary(data)}.`),
          el('p', {}, `This device: ${summary(state)}.`),
          el('div.row', {}, btn('Replace', () => {
            Object.assign(state, data);
            const saved = save();
            controls();
            route();
            if (saved) toast('Progress imported.');
          }, '.primary'), btn('Cancel', () => out.replaceChildren()))));
      } catch (e) {
        out.replaceChildren(el('p.fb.no', {}, `${e.message} Nothing was changed.`));
      }
      input.value = '';
    }
  });
  return el('section.panel.stack', {},
    el('div.between', {},
      el('div', {}, el('h2', {}, 'Sync progress'), el('p.small.muted', {}, 'Export a file here, then import it on your other device.')),
      el('div.row', {}, btn('Export', exportProgress), btn('Import', () => input.click()), input)),
    out);
}

/* ---------- Cheat sheet ---------- */

function cheatSheet() {
  const panels = D.cheatsheet.map(s => el('section.panel.stack', {},
    el('div', {}, sv('h2', s.title), el('p.small.muted', {}, s.en)),
    s.visuals?.map(id => visual(id, 'h3')),
    s.tables.map(t => [t.title && sv('h3', t.title), table(t.rows)])));
  return page('Fuskblad', 'The patterns worth knowing by heart, on one page.',
    el('div.chips', {}, D.cheatsheet.map((s, i) => el('button.chip', { type: 'button', lang: 'sv', onclick: () => panels[i].scrollIntoView() }, s.title))),
    el('div.sheet', {}, panels));
}

/* ---------- Mock exam ---------- */

const MOCK_PARTS = ['read', 'listen', 'write', 'speak'];
const MOCK = {
  C: { read: 30, listen: 15, write: 30, speak: 10 },
  D: { read: 40, listen: 20, write: 60, speak: 15 }
};
const MOCK_SOURCE = { read: D.reading, listen: D.listening, write: D.writing.tasks, speak: [...D.speaking.individual, ...D.speaking.paired] };
const mockItems = part => state.mock.parts[part].map(id => MOCK_SOURCE[part].find(x => x.id === id));
const isRight = (q, a = '') => q.type === 'mc' ? a === q.options[0] : a.trim() !== '' && checkShort(q, a);

function newMock(lv) {
  const pick = (list, n, ok = () => true) => shuffle(list.filter(x => x.lv === lv && ok(x)))
    .sort((a, b) => (state.done[a.id] ?? -1) - (state.done[b.id] ?? -1)).slice(0, n).map(x => x.id);
  const isLong = x => x.part === 2, isInformal = x => x.type === 'Informell';
  state.mock = {
    lv, step: 0, endsAt: 0, answers: {}, marks: {}, plays: {}, texts: {}, assessed: {},
    parts: {
      read: [...pick(D.reading, lv === 'C' ? 3 : 1, x => !isLong(x)), ...pick(D.reading, lv === 'C' ? 1 : 2, isLong)],
      listen: pick(D.listening, 3),
      write: [...pick(D.writing.tasks, 1, isInformal), ...(lv === 'D' ? pick(D.writing.tasks, 1, x => !isInformal(x)) : [])],
      speak: [...pick(D.speaking.individual, 1), ...pick(D.speaking.paired, 1)]
    }
  };
  save();
}

function endMock() { state.mock = null; save(); route(); window.scrollTo(0, 0); }

const partScore = part => {
  const all = mockItems(part).flatMap(x => x.questions.map((q, i) => state.mock.marks[`${x.id}:${i}`]));
  return [all.filter(Boolean).length, all.length];
};

function finishPart() {
  const m = state.mock, part = MOCK_PARTS[m.step];
  m.step++;
  m.endsAt = 0;
  if (part === 'read' || part === 'listen') {
    for (const x of mockItems(part)) {
      const marks = x.questions.map((q, i) => m.marks[`${x.id}:${i}`] = isRight(q, m.answers[`${x.id}:${i}`]));
      marks.forEach(ok => stat(part, ok ? 1 : 0));
      state.done[x.id] = marks.filter(Boolean).length / marks.length;
      count(part);
    }
  }
  if (m.step === MOCK_PARTS.length) state.mockLog = [...state.mockLog, { day: today(), lv: m.lv, read: partScore('read'), listen: partScore('listen') }].slice(-20);
  save();
}

function mockView() {
  const m = state.mock;
  if (m && MOCK_PARTS.some(p => mockItems(p).some(x => !x))) { state.mock = null; save(); }
  if (!state.mock) return mockSetup();
  if (m.endsAt && Date.now() >= m.endsAt) { finishPart(); toast('Tiden är slut! The part was handed in.'); }
  if (m.step >= MOCK_PARTS.length) return mockResults();
  return m.endsAt ? mockPart() : mockBreak();
}

function mockSetup() {
  const total = lv => MOCK_PARTS.reduce((sum, p) => sum + MOCK[lv][p], 0);
  const content = {
    C: ['3 short texts and 1 article', '3 recordings', '1 informal text', '1 solo and 1 paired task'],
    D: ['1 short text and 2 articles', '3 recordings', '1 informal and 1 formal or opinion text', '1 solo and 1 paired task']
  };
  return page('Provträning', 'No hints or feedback until the end. Times are for practice and can differ from the real exam.',
    el('div.halves', {}, ['C', 'D'].map(lv => el('section.panel.stack', {},
      el('h2', {}, `SFI ${lv}`),
      el('ul.list', {}, MOCK_PARTS.map((p, i) => el('li.between', { style: 'padding:.5rem 0' },
        el('div', {}, sv('h3', AREAS[p].sv), el('p.small.muted', {}, content[lv][i])), el('span', {}, `${MOCK[lv][p]} min`)))),
      btn(`Start SFI ${lv}, ${total(lv)} min`, () => { newMock(lv); route(); window.scrollTo(0, 0); }, '.primary')))),
    state.mockLog.length > 0 && el('section.panel.stack', {}, el('h2', {}, 'Earlier results'),
      table([['Datum', 'Kurs', 'Läsa', 'Höra'], ...state.mockLog.slice(-8).reverse().map(r =>
        [new Date(r.day * 864e5).toLocaleDateString([], { timeZone: 'UTC' }), r.lv, r.read.join(' / '), r.listen.join(' / ')])])));
}

function mockBreak() {
  const m = state.mock, part = MOCK_PARTS[m.step], tips = {
    read: 'Read the questions first. You can go back and change answers until you hand in.',
    listen: 'You can play each recording twice. Check that your sound is on.',
    write: 'Leave five minutes at the end to check verbs, en/ett and word order.',
    speak: 'Find a place where you can talk out loud.'
  };
  return page(AREAS[part].sv, `SFI ${m.lv} mock exam, part ${m.step + 1} of ${MOCK_PARTS.length}`,
    el('section.panel.stack', {}, el('p', {}, el('span.big-num', {}, MOCK[m.lv][part]), el('span.muted', {}, ' minutes')),
      el('p', {}, tips[part]),
      el('p.muted', {}, 'The clock starts when you press Start and keeps running if you leave the page. You can take a break before each part.'),
      el('div.row', {}, btn('Start', () => { m.endsAt = Date.now() + MOCK[m.lv][part] * 6e4; save(); route(); window.scrollTo(0, 0); }, '.primary'),
        confirmBtn('Quit exam', 'Quit and lose this exam?', endMock))));
}

function examQuestions(x, onanswer) {
  const m = state.mock;
  return el('div.quiz', {}, x.questions.map((q, i) => {
    const key = `${x.id}:${i}`;
    const set = v => { m.answers[key] = v; save(); onanswer(); };
    if (q.type === 'mc') return el('div.q', { role: 'radiogroup', 'aria-label': q.q }, sv('h3', `${i + 1}. ${q.q}`),
      el('div', {}, [...q.options].sort().map(o => el('label.check', { lang: 'sv' },
        el('input', { type: 'radio', name: key, checked: m.answers[key] === o, onchange: () => set(o) }), o))));
    const input = el('input', { type: 'text', lang: 'sv', autocomplete: 'off', value: m.answers[key] || '', placeholder: 'Skriv ett kort svar', 'aria-label': q.q, oninput: () => set(input.value) });
    return el('div.q', {}, sv('h3', `${i + 1}. ${q.q}`), input, keys(input));
  }));
}

function examPlayers(items) {
  const m = state.mock;
  let playing = null;
  const players = items.map(x => {
    const text = sv('div', x.lines.map(l => el('p', {}, `${l[0]}: ${l[1]}`)));
    text.hidden = true;
    const b = btn('', () => {
      if (playing === x) { stopSpeech(); playing = null; refresh(); return; }
      m.plays[x.id] = (m.plays[x.id] || 0) + 1;
      playing = x;
      save();
      refresh();
      play(x.lines, { rate: 1, onend: failed => {
        playing = null;
        if (failed) { m.plays[x.id]--; save(); text.hidden = false; }
        refresh();
      } });
    }, '.primary');
    return { x, b, text };
  });
  const refresh = () => players.forEach(({ x, b }) => {
    const left = 2 - (m.plays[x.id] || 0);
    b.textContent = playing === x ? '■ Stop' : `▶ Play (${left} left)`;
    b.disabled = left <= 0 && playing !== x;
  });
  refresh();
  return players;
}

function mockPart() {
  const m = state.mock, part = MOCK_PARTS[m.step], items = mockItems(part);
  const face = el('span.exam-time', { role: 'timer' }), left = el('span.small.muted');
  const handIn = () => { finishPart(); route(); window.scrollTo(0, 0); };
  const tick = () => {
    const s = Math.max(0, Math.ceil((m.endsAt - Date.now()) / 1000));
    face.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    face.classList.toggle('low', s <= 300);
    if (s === 0) { route(); window.scrollTo(0, 0); }
  };
  const open = () => {
    const n = items.flatMap(x => (x.questions || []).filter((q, i) => !m.answers[`${x.id}:${i}`]?.trim())).length;
    left.textContent = part === 'read' || part === 'listen' ? `${n} unanswered` : '';
  };
  const id = setInterval(tick, 500);
  cleanup.push(() => clearInterval(id));
  tick();
  open();

  const heading = (x, i) => el('div', {}, sv('h2', `${i + 1}. ${x.title}`), sv('p.small.muted', x.kind || x.type || ''));
  const body = {
    read: () => items.map((x, i) => el('section.panel.stack', {}, heading(x, i), sv('div.text', x.text.map(p => el('p', {}, p))), examQuestions(x, open))),
    listen: () => [voiceNote(), examPlayers(items).map(({ x, b, text }, i) => el('section.panel.stack', {}, heading(x, i), sv('p', x.intro), el('div.row', {}, b), text, examQuestions(x, open)))],
    write: () => items.map((x, i) => [heading(x, i), taskPanel(x), el('section.panel.stack', {}, editor(x, m.texts[x.id] || '', v => { m.texts[x.id] = v; }))]),
    speak: () => [voiceNote(), items.map((x, i) => [heading(x, i), x.turns ? pairTask(x) : soloTask(x)])]
  }[part]();

  return [
    el('div.exam-bar', {}, el('div', {}, sv('strong', AREAS[part].sv), ' ', el('span.small.muted', {}, `${m.step + 1}/${MOCK_PARTS.length}`)), face, left,
      confirmBtn('Hand in', 'Hand in now?', handIn, '.small')),
    body
  ];
}

function mockResults() {
  const m = state.mock;
  const review = part => mockItems(part).map(x => {
    const marks = x.questions.map((q, i) => m.marks[`${x.id}:${i}`]);
    return el('details', { open: marks.includes(false) }, el('summary', {}, sv('span', x.title), ` ${marks.filter(Boolean).length} / ${marks.length}`),
      el('div.stack', {}, x.questions.map((q, i) => {
        const key = `${x.id}:${i}`, ok = marks[i];
        return el('div.fb.' + (ok ? 'ok' : 'no'), {}, sv('strong', q.q),
          el('p', {}, 'Your answer: ', sv('span', m.answers[key]?.trim() || '–')),
          !ok && el('p', {}, 'Correct: ', sv('span', q.type === 'mc' ? q.options[0] : q.model)),
          q.why && sv('p.small', q.why),
          !ok && q.type === 'short' && m.answers[key]?.trim() && btn('My answer means the same', () => {
            m.marks[key] = true;
            state.done[x.id] = x.questions.filter((_, n) => m.marks[`${x.id}:${n}`]).length / x.questions.length;
            Object.assign(state.mockLog.at(-1), { read: partScore('read'), listen: partScore('listen') });
            save();
            route();
          }, '.small'));
      }), x.lines && el('details', {}, el('summary', {}, 'Transcript'), sv('div', x.lines.map(l => el('p', {}, `${l[0]}: ${l[1]}`))))));
  });
  const assess = (key, groups, area, ids) => m.assessed[key]
    ? el('p.fb.info', {}, 'Self-assessment saved.')
    : checklist(groups, area, ids, { onsave: () => { m.assessed[key] = true; save(); } });
  const score = part => { const [ok, all] = partScore(part); return el('div', {}, sv('h3', AREAS[part].sv), el('p', {}, el('span.big-num', {}, ok), el('span.muted', {}, ` / ${all}`))); };

  return page('Resultat', `SFI ${m.lv} mock exam. Practice scores, not an official grade.`,
    el('section.panel.halves', {}, score('read'), score('listen')),
    el('section.panel.stack', {}, sv('h2', 'Läsa'), review('read')),
    el('section.panel.stack', {}, sv('h2', 'Höra'), review('listen')),
    mockItems('write').map(x => [
      el('section.panel.stack', {}, sv('h2', `Skriva: ${x.title}`), el('p.small.muted', {}, `${wordCount(m.texts[x.id] || '')} words, suggested ${x.min}–${x.max}`),
        sv('p.model', m.texts[x.id] || '–'), el('details', {}, el('summary', {}, 'Show model answer'), sv('p.model', x.model))),
      assess(x.id, [...(x.checks ? [{ title: 'Den här uppgiften', items: x.checks }] : []), ...D.writing.rubric], 'write', [x.id])
    ]),
    sv('h2', 'Tala'),
    assess('speak', D.speaking.checklist, 'speak', m.parts.speak),
    el('div.row', {}, confirmBtn('Finish and close', 'Close? Your texts are removed.', endMock, '.primary')));
}

/* ---------- Router and shell ---------- */

const homeTitle = document.title;
let cleanup = [];

const ROUTES = {
  '': dashboard,
  vocab: (id, sub) => !id ? vocabHome() : id === 'today' ? flashcards(dueCards().slice(0, 40), '#/vocab')
    : sub === 'practise' ? flashcards(dueCards(id === 'mine' ? isSaved : w => w.theme === id), '#/vocab/' + id) : vocabTheme(id),
  grammar: (id, sub) => {
    if (!id) return grammarHome();
    if (id === 'mix') return drill(mixItems(), '#/grammar');
    const t = sub === 'drill' && D.grammar.find(x => x.id === id);
    return t ? drill(shuffle(grammarItems(t)).slice(0, PACE[state.pace].drill), '#/grammar/' + id) : grammarTopic(id);
  },
  read: id => id ? readingItem(id) : readingHome(),
  listen: id => id ? listeningItem(id) : listeningHome(),
  write: id => id ? writingItem(id) : writingHome(),
  speak: id => id ? speakingItem(id) : speakingHome(),
  fusk: cheatSheet,
  mock: mockView
};

function route() {
  cleanup.forEach(f => f());
  cleanup = [];
  stopSpeech();
  const [area = '', id, sub] = location.hash.replace(/^#\/?/, '').split('/');
  const view = Object.hasOwn(ROUTES, area) && ROUTES[area](id, sub);
  $('main').replaceChildren(...[].concat(view || page('Hittades inte', 'That page does not exist.', link('Go to the start page', '#/', '.primary'))).flat(Infinity).filter(Boolean));
  const name = { ...AREAS, fusk: { sv: 'Fuskblad' }, mock: { sv: 'Provträning' } }[area]?.sv;
  document.title = name ? `${name} – SFI C + D` : homeTitle;
  $('nav').querySelectorAll('a').forEach(a => a.dataset.area === area ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
}

function shell() {
  $('nav').append(...[['', { sv: 'Hem' }], ...Object.entries(AREAS), ['fusk', { sv: 'Fuskblad' }]].map(([k, a]) => el('a', { href: '#/' + k, lang: 'sv', 'data-area': k }, a.sv)));
  controls();
}

function controls() {
  const root = document.documentElement;
  if (state.theme) root.dataset.theme = state.theme;
  const themeLabel = () => root.dataset.theme === 'dark' ? 'Light' : 'Dark';
  const theme = btn(themeLabel(), () => {
    state.theme = root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    theme.textContent = themeLabel();
    save();
  }, '.small', { title: 'Switch colour theme' });
  $('controls').replaceChildren(seg('Level', [['C', 'SFI C'], ['D', 'SFI D'], ['both', 'Both']], state.level, v => { state.level = v; save(); route(); }), theme);
}

shell();
route();
synth?.getVoices();
window.addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); $('main').focus({ preventScroll: true }); });
})();
