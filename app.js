(() => {
'use strict';
const Q = window.QURAN, app = document.getElementById('app'), $ = (s, r = document) => r.querySelector(s);
const WORD = 'https://audio.qurancdn.com/', AYAH = 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/';
const PLACE = { throat: 'தொண்டை', tongue: 'நாக்கு', lips: 'உதடு' };

// letter, Tamil name, where the sound is made, how to say it
const LETTERS = [
 ['ا','அலிஃப்','throat','ஹம்ஸா (ء) இருந்தால், தொண்டையின் அடியிலிருந்து ‘அ’. ஹம்ஸா இல்லாமல் வந்தால், முன் எழுத்தின் ஒலியை நீட்டும்.'],
 ['ب','பா','lips','இரண்டு உதடுகளையும் சேர்த்துத் திறங்கள். ‘அன்பு’ என்பதில் வரும் ‘பு’ போல மென்மையாக.'],
 ['ت','தா','tongue','நாக்கு நுனி மேல் பற்களின் அடியைத் தொடும். ‘தம்பி’ என்பதில் வரும் ‘த’ போல.'],
 ['ث','ஸா (நுனி நாக்கு)','tongue','நாக்கு நுனியை மேல் பற்களின் ஓரத்தில் வைத்து, காற்றை மெதுவாக விடுங்கள். ஆங்கில ‘think’ போல.'],
 ['ج','ஜீம்','tongue','நடு நாக்கு மேல் அண்ணத்தைத் தொடும். ‘ஜன்னல்’ என்பதில் வரும் ‘ஜ’ போல.'],
 ['ح','ஹா (நடுத் தொண்டை)','throat','நடுத் தொண்டையிலிருந்து காற்று மட்டும் வரும். கண்ணாடியில் ஊதுவது போல, கரகரப்பு இல்லாமல்.'],
 ['خ','கா (மேல் தொண்டை)','throat','தொண்டையின் மேல் பகுதியிலிருந்து, கரகரப்பான காற்றோடு வரும்.'],
 ['د','தால்','tongue','நாக்கு நுனி மேல் பற்களின் அடியைத் தொடும். ‘பந்து’ என்பதில் வரும் ‘து’ போல அழுத்தமாக.'],
 ['ذ','தால் (நுனி நாக்கு)','tongue','நாக்கு நுனியை மேல் பற்களின் ஓரத்தில் வைத்து, குரலோடு சொல்லுங்கள். ஆங்கில ‘this’ போல.'],
 ['ر','ரா','tongue','நாக்கு நுனி மேல் ஈறின் அருகே லேசாகத் தட்டும். ‘ரயில்’ என்பதில் வரும் ‘ர’ போல.'],
 ['ز','ஸா (ரீங்காரம்)','tongue','தேனீயின் ரீங்காரம் போன்ற ஒலி. ஆங்கில ‘zoo’ போல.'],
 ['س','ஸீன்','tongue','மெல்லிய ‘ஸ்’ ஒலி. நாக்கு நுனி கீழ்ப் பற்களின் அருகே இருக்கும்.'],
 ['ش','ஷீன்','tongue','நடு நாக்கிலிருந்து காற்று பரவி வரும். ‘விஷயம்’ என்பதில் வரும் ‘ஷ’ போல.'],
 ['ص','ஸாத்','tongue','ஸீன் போன்றது, ஆனால் கனமான ஒலி. நாக்கின் பின்பகுதியை மேலே உயர்த்துங்கள்.'],
 ['ض','ளாத்','tongue','நாக்கின் பக்கவாட்டை மேல் கடைவாய்ப் பற்களில் அழுத்தி, கனமாகச் சொல்லுங்கள். இதை உஸ்தாதிடம் கேட்டுப் பழகுவது நல்லது.'],
 ['ط','தா (கனமானது)','tongue','தா (ت) வரும் இடமே. நாக்கின் பின்பகுதியை உயர்த்தி, கனமாகச் சொல்லுங்கள்.'],
 ['ظ','ளா (கனமானது)','tongue','ذ வரும் இடமே. நாக்கின் பின்பகுதியை உயர்த்தி, கனமாகச் சொல்லுங்கள்.'],
 ['ع','அய்ன்','throat','நடுத் தொண்டையை லேசாக இறுக்கி, குரலோடு சொல்லுங்கள். தமிழில் இதற்கு இணையான ஒலி இல்லை.'],
 ['غ','கைன்','throat','தொண்டையின் மேல் பகுதியிலிருந்து, வாய் கொப்பளிப்பது போன்ற குரலோடு வரும்.'],
 ['ف','ஃபா','lips','மேல் பற்களின் நுனி கீழ் உதட்டின் உட்புறத்தைத் தொடும். ஆங்கில ‘f’ போல.'],
 ['ق','காஃப் (அடி நாக்கு)','tongue','நாக்கின் அடிப்பகுதி உள்நாக்கின் அருகே தொடும். ஆழமான, கனமான ‘க’.'],
 ['ك','காஃப் (மெல்லியது)','tongue','ق வரும் இடத்திற்குச் சற்று முன்னால். ‘கடல்’ என்பதில் வரும் ‘க’ போல.'],
 ['ل','லாம்','tongue','நாக்கு நுனி மேல் ஈறைத் தொடும். ‘லாபம்’ என்பதில் வரும் ‘ல’ போல.'],
 ['م','மீம்','lips','இரண்டு உதடுகளும் சேர்ந்து, மூக்கில் ஒலிக்கும். ‘மரம்’ என்பதில் வரும் ‘ம’ போல.'],
 ['ن','நூன்','tongue','நாக்கு நுனி மேல் ஈறைத் தொட, மூக்கில் ஒலிக்கும். ‘நான்’ என்பதில் வரும் ‘ந’ போல.'],
 ['ه','ஹா (அடித் தொண்டை)','throat','தொண்டையின் அடியிலிருந்து வரும் மெல்லிய மூச்சு ஒலி.'],
 ['و','வாவ்','lips','இரண்டு உதடுகளையும் குவித்துச் சொல்லுங்கள். ஆங்கில ‘w’ போல.'],
 ['ي','யா','tongue','நடு நாக்கு மேல் அண்ணத்தை நோக்கி உயரும். ‘யானை’ என்பதில் வரும் ‘யா’ போல.'],
].map(([g, name, place, tip]) => ({ g, name, place, tip, ex: Q.letters[g], ask: `“${name}” எந்த எழுத்து?` }));
const NOJOIN = 'ادذرزو', Z = '\u200d';

const MARKS = [
 ['fatha','بَ','ஃபத்ஹா','எழுத்தின் மேலே ஒரு சிறு கோடு. ‘அ’ ஒலி தரும்: ப.','‘அ’ ஒலி தரும் குறி எது?'],
 ['kasra','بِ','கஸ்ரா','எழுத்தின் கீழே ஒரு சிறு கோடு. ‘இ’ ஒலி தரும்: பி.','‘இ’ ஒலி தரும் குறி எது?'],
 ['damma','بُ','ளம்மா','எழுத்தின் மேலே சிறிய வாவ் போன்ற குறி. ‘உ’ ஒலி தரும்: பு.','‘உ’ ஒலி தரும் குறி எது?'],
 ['sukun','بْ','ஸுகூன்','உயிர் ஒலி இல்லை. எழுத்தில் அப்படியே நிறுத்துங்கள்: ப்.','உயிர் ஒலி இல்லாமல் நிறுத்தும் குறி எது?'],
 ['shadda','بَّ','ஷத்தா','எழுத்தை இரண்டு முறை, அழுத்திச் சொல்லுங்கள்: ப்ப.','எழுத்தை இரட்டித்து அழுத்தும் குறி எது?'],
 ['tanwin','بٌ','தன்வீன்','இரட்டைக் குறி. கடைசியில் ‘ன்’ ஒலி சேரும்: புன்.','கடைசியில் ‘ன்’ ஒலி சேர்க்கும் குறி எது?'],
 ['madd','بَا','மத்து','ஃபத்ஹாவுக்குப் பின் அலிஃப் வந்தால், ஒலியை நீட்டுங்கள்: பா.','ஒலியை நீட்டுவது எது?'],
].map(([k, g, name, tip, ask]) => ({ g, name, tip, ask, ex: Q.marks[k] }));

const WORDS = Q.words.map(w => ({ g: w.t, name: 'நீங்களே வாசியுங்கள்', long: true, ex: w, isWord: true,
  tip: 'வலமிருந்து இடமாக, ஒவ்வொரு எழுத்தையும் அதன் குறியோடு சேர்த்துச் சொல்லுங்கள். பிறகு கேட்டுச் சரிபாருங்கள்.', ask: 'நீங்கள் கேட்கும் சொல் எது?' }));

const SURAHS = { 1:'அல்ஃபாத்திஹா', 112:'அல்இக்லாஸ்', 113:'அல்ஃபலக்', 114:'அந்நாஸ்', 108:'அல்கவ்ஸர்', 103:'அல்அஸ்ர்', 110:'அந்நஸ்ர்', 105:'அல்ஃபீல்', 106:'குறைஷ்' };
const ORDER = [1, 112, 113, 114, 108, 103, 110, 105, 106];

const LESSONS = [];
for (let i = 0; i < 28; i += 4) { const items = LETTERS.slice(i, i + 4); LESSONS.push({ id: 'l' + i / 4, group: 'எழுத்துக்கள்', name: items.map(x => x.name.split(' ')[0]).join(', '), show: items.map(x => x.g).join(' '), items }); }
LESSONS.push({ id: 'm0', group: 'உயிர்க் குறிகள்', name: 'அ, இ, உ ஒலிகள்', show: 'بَ بِ بُ', items: MARKS.slice(0, 3) });
LESSONS.push({ id: 'm1', group: 'உயிர்க் குறிகள்', name: 'நிறுத்தல், அழுத்தம், நீட்டல்', show: 'بْ بَّ بٌ بَا', items: MARKS.slice(3) });
LESSONS.push({ id: 'w0', group: 'சொற்கள்', name: 'முதல் ஆறு சொற்கள்', show: Q.words[0].t, items: WORDS });
ORDER.slice(0, 4).forEach(n => LESSONS.push({ id: 's' + n, group: 'சூராக்கள்', name: SURAHS[n], show: Q.surahs[n][0].w.slice(0, 2).map(w => w[0]).join(' '), surah: n }));

// Saved progress
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('odhuvom.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('odhuvom.' + k, JSON.stringify(v)); } catch {} } };
let done = store.get('done', []);
let seen = store.get('seen', {});
const day = (d = new Date()) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const touch = () => { const a = store.get('days', []), t = day(); if (!a.includes(t)) store.set('days', [...a, t].slice(-400)); };
const streak = () => { const a = store.get('days', []), d = new Date(); let n = 0; if (!a.includes(day(d))) d.setDate(d.getDate() - 1); while (a.includes(day(d))) { n++; d.setDate(d.getDate() - 1); } return n; };
const markSeen = (id, i) => { const x = seen[id] || (seen[id] = []); if (!x.includes(i)) { x.push(i); store.set('seen', seen); } touch(); };
const markDone = id => { if (!done.includes(id)) { done.push(id); store.set('done', done); } touch();  };
const href = l => l.surah ? `#/surah/${l.surah}` : `#/lesson/${l.id}`;

// Sound
const player = new Audio(); let cur = null, left = 0, run = 0;
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z"/></svg>', STOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>';
function stop() { run++; player.pause(); window.speechSynthesis?.cancel(); if (cur) { delete cur.dataset.on; if (cur.dataset.label) cur.innerHTML = PLAY + cur.dataset.label; } cur = null; }
function play(b) {
  if (cur === b) return stop();
  stop(); cur = b; b.dataset.on = ''; if (b.dataset.label) b.innerHTML = STOP + 'நிறுத்து';
  left = +(b.dataset.times || 1); player.src = b.dataset.play; player.playbackRate = player.defaultPlaybackRate = +(b.dataset.rate || 1);
  const mine = run;
  player.play().catch(e => { if (mine !== run || e.name === 'AbortError') return; stop(); toast(e.name === 'NotAllowedError' ? 'ஒலியைக் கேட்க பட்டனை அழுத்துங்கள்.' : 'ஒலி வரவில்லை. இணைய இணைப்பைப் பார்த்து மீண்டும் அழுத்துங்கள்.'); });
}
player.addEventListener('ended', () => { if (--left > 0) { player.currentTime = 0; player.play().catch(stop); } else stop(); });
const pb = (url, label, o = {}) => `<button type="button" class="btn ${o.cls || ''}" data-play="${url}" data-label="${label}" data-rate="${o.rate || 1}" data-times="${o.times || 1}">${PLAY}${label}</button>`;
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.dataset.show = ''; clearTimeout(tt); tt = setTimeout(() => delete t.dataset.show, 5000); }

const ICON = {
  target: '<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4"/><path d="M11 13L20 4M16.5 4.500V7.500H19.500"/>',
  book: '<path d="M12 6C9.500 4 6 3.500 3 4v13c3-.5 6.500 0 9 2 2.500-2 6-2.500 9-2V4c-3-.5-6.500 0-9 2zM12 6v13"/>',
  head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3M4 15a2 2 0 0 1 4 0v3a2 2 0 0 1-4 0zM16 15a2 2 0 0 1 4 0v3a2 2 0 0 1-4 0z"/>',
  back: '<path d="M14.500 5.500L8 12l6.500 6.500"/>', go: '<path d="M9.500 5.500L16 12l-6.500 6.500"/>', tick: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  text: '<path d="M3 18L8 6l5 12M4.800 14h6.400M15 18l3-7.500 3 7.500M16 15.500h4"/>', home: '<path d="M4 11l8-7 8 7v9H4zM9.500 16h5"/>', list: '<path d="M6 4h12v16H6zM6 16h12"/>',
  ai: '<path d="M10 5l1.800 5.200L17 12l-5.200 1.800L10 19l-1.800-5.200L3 12l5.200-1.800zM18.500 3.500v4M16.500 5.500h4M19 16v3M17.500 17.500h3"/>', send: '<path d="M20 4L4 10.500l6.500 3L13.500 20z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>',
  mark: '<path d="M5 15c3 3 11 3 14 0M9 7l6-2.500M12 20v.1"/>',
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const SKY = (() => { let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; let o = ''; for (let i = 0; i < 46; i++) o += `<circle cx="${(r() * 380 + 5).toFixed()}" cy="${(r() ** 1.3 * 180).toFixed()}" r="${[.8, 1, 1.4, 1.8][i % 4]}" opacity="${[.25, .4, .6][i % 3]}"/>`; for (const [x, y] of [[338, 104], [362, 78], [24, 122], [300, 40], [150, 26]]) o += `<path transform="translate(${x} ${y})" d="M0-5L1-1 5 0 1 1 0 5-1 1-5 0-1-1z" opacity=".7"/>`; return `<svg class="sky" viewBox="0 0 390 200" aria-hidden="true">${o}</svg>`; })();

function draw(html, tab, focus) {
  stop(); app.onclick = app.onsubmit = null; app.innerHTML = SKY + html;
  focus ? document.body.dataset.focus = '' : delete document.body.dataset.focus;
  document.querySelectorAll('[data-tab]').forEach(a => a.dataset.tab === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  centre(); const h = $('h1', app); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } scrollTo(0, 0);
}
// Arabic letters sit at very different heights, so each one is centred by its own ink
const pen = document.createElement('canvas').getContext('2d');
function centre() {
  pen.font = '100px "Amiri Quran"';
  app.querySelectorAll('.stage .ar, .choice .ar').forEach(e => { const m = pen.measureText(e.textContent);
    e.style.transform = `translateY(${((m.actualBoundingBoxAscent - m.actualBoundingBoxDescent - m.fontBoundingBoxAscent + m.fontBoundingBoxDescent) / 200).toFixed(3)}em)`; });
}
document.fonts?.load('40px "Amiri Quran"', 'ب').then(centre, () => {});
const ar = (t, c = '') => `<span class="ar ${c}" lang="ar">${t}</span>`;
const stage = inner => `<div class="stage"><div></div><div></div><div class="face">${inner}</div></div>`;
const show = L => /^[lm]/.test(L.id) ? `<div class="set">${L.show.split(' ').map(t => ar(t)).join('')}</div>` : ar(L.show, 'phrase');
const bar = (title, to, right = '') => `<div class="bar"><a class="rnd" href="${to}" aria-label="திரும்பிப் போக">${ic('back')}</a><b>${title}</b><span class="cnt">${right}</span></div>`;
const orb = n => `<span class="orb">${ic(n)}</span>`;
const canSpeak = () => 'speechSynthesis' in window && speechSynthesis.getVoices().some(v => v.lang.startsWith('ta'));
const say = t => `<button type="button" class="say" data-say="${t.replace(/[\u0600-\u06ff()]/g, '')}" ${canSpeak() ? '' : 'hidden'}>தமிழில் வாசித்துக் காட்டுங்கள்</button>`;
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => app.querySelectorAll('.say').forEach(b => b.hidden = !canSpeak());
const both = url => `<div class="pair">${pb(url, 'கேளுங்கள்')}${pb(url, 'மெதுவாக', { rate: 0.65 })}</div>`;
const esc = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const lessonRow = (x, next) => `<li><a class="card row ${done.includes(x.id) ? 'done' : ''} ${x === next ? 'now' : ''}" href="${href(x)}"><span class="orb">${ar(x.surah ? 'ق' : x.show[0])}</span><span><b>${x.name}</b><small>${done.includes(x.id) ? 'முடிந்தது' : x === next ? 'அடுத்த பாடம்' : x.group}</small></span>${done.includes(x.id) ? ic('tick', 'tick') : ic('go')}</a></li>`;

function home() {
  const next = LESSONS.find(l => !done.includes(l.id)), l = next || LESSONS[0], total = l.items ? l.items.length : 1;
  const have = next ? Math.min((seen[l.id] || []).length, total) : total, days = streak(), unit = l.surah ? 'சூரா' : l.group === 'எழுத்துக்கள்' ? 'எழுத்துக்கள்' : l.group === 'சொற்கள்' ? 'சொற்கள்' : 'குறிகள்';
  const s = ORDER.find(n => !done.includes('s' + n)) || 1, last = LESSONS.find(x => x.id === done[done.length - 1]);
  const f = (i, t, d, to, b) => `<div class="card f"><div class="fh">${orb(i)}<div><b>${t}</b><small>${d}</small></div></div><a class="btn" href="${to}">${b}</a></div>`;
  draw(`<div class="hi"><span class="orb">${ar('ب')}</span><div><small>அஸ்ஸலாமு அலைக்கும்</small><b>ஓதுவோம்</b></div><button class="rnd" type="button" data-size-btn aria-label="எழுத்து அளவை மாற்ற">${ic('text')}</button></div>
  <section class="goal"><div class="gh"><span class="o">${ic('target')}</span><div><b>${next ? 'இன்றைய இலக்கு' : 'எல்லாப் பாடங்களும் முடிந்தன'}</b><small>${l.name}</small></div></div>
  <div class="pr" style="--p:${have ? Math.max(14, have / total * 100) : 0}%" role="img" aria-label="${total}-ல் ${have} முடிந்தது"><i></i></div>
  <div class="st"><div><small>கற்ற ${unit}</small><b>${have}/${total}</b></div><div><small>தொடர்ச்சி</small><b>${days ? days + (days === 1 ? ' நாள்' : ' நாட்கள்') : 'இன்று முதல்'}</b></div></div>
  <a class="btn" href="${href(l)}${have && have < total ? '/' + have : ''}">${ic('book')}${!next ? 'மீண்டும் பாருங்கள்' : have ? 'பாடத்தைத் தொடருங்கள்' : 'பாடத்தைத் தொடங்குங்கள்'}</a></section>
  <h2>தொடர்ந்து கற்க</h2><div class="fs">${f('head', 'கேட்டுப் பழக', SURAHS[s], '#/surah/' + s, 'சூராவைத் திறக்க')}${f('list', 'எழுத்துக்கள்', '28 அரபி எழுத்துக்கள்', '#/letters', 'எழுத்துக்களைப் பார்க்க')}${f('ai', 'ஆசிரியர்', 'எழுத்து, சூரா பற்றிக் கேட்க', '#/teacher', 'கேள்வி கேட்க')}</div>
  <section class="card rem"><div class="fh">${orb('sun')}<b>இன்றைய நினைவூட்டல்</b></div><p>${last ? `ஏற்கனவே கற்ற ‘${last.name}’ பாடத்தை ஒருமுறை ஓதிப் பாருங்கள்.` : 'தினமும் ஒரு சிறிய பாடம் போதும். அவசரம் வேண்டாம்.'}</p></section>
  <h2>எல்லாப் பாடங்களும்</h2><ul class="rows">${LESSONS.map(x => lessonRow(x, next)).join('')}</ul><p class="credit">சோதனைப் பதிப்பு. உச்சரிப்பு விளக்கங்களை உஸ்தாத் இன்னும் சரிபார்க்கவில்லை.</p>`, 'home');
  app.onclick = e => { if (e.target.closest('[data-size-btn]')) resize(); };
}

function lesson(id, i = 0) {
  const L = LESSONS.find(l => l.id === id); if (!L || !L.items) return location.replace('#/');
  i = Math.max(0, Math.min(i, L.items.length - 1)); markSeen(id, i);
  const x = L.items[i], letter = !!x.place, last = i === L.items.length - 1, url = WORD + x.ex.a, nj = NOJOIN.includes(x.g);
  draw(`${bar(L.group, '#/', `${i + 1}/${L.items.length}`)}
  ${letter ? `<div class="rail" dir="rtl">${L.items.map((y, n) => `<button type="button" class="key-tile" data-go="${n}" aria-label="${y.name}" ${n === i ? 'aria-current="true"' : ''}>${ar(y.g)}</button>`).join('')}</div>` : ''}
  ${stage(ar(x.g, x.long ? 'long' : ''))}
  <div class="msg">${orb('ai')}<div class="ai"><h1>${x.name}</h1><p>${x.tip}</p>${say(x.name + '. ' + x.tip)}</div></div>${both(url)}
  <div class="more">${x.isWord ? '' : `<div class="card example"><span>குர்ஆனில் இந்தச் சொல்லில்<small>வசனம் ${x.ex.ref}</small></span>${ar(x.ex.t)}</div>`}
  ${letter ? `<dl class="card forms">${(nj ? [x.g, Z + x.g, Z + x.g] : [x.g + Z, Z + x.g + Z, Z + x.g]).map((f, n) => `<div><dt>${['முதலில்', 'நடுவில்', 'கடைசியில்'][n]}</dt><dd class="ar" lang="ar">${f}</dd></div>`).join('')}</dl>${nj ? '<p class="note">இந்த எழுத்து, அடுத்து வரும் எழுத்தோடு சேராது.</p>' : ''}<p class="key"><span data-place="${x.place}">ஒலி பிறக்கும் இடம்: ${PLACE[x.place]}</span></p>` : ''}</div>
  <div class="foot step"><button class="btn" type="button" data-go="${i - 1}" ${i ? '' : 'disabled'}>முந்தையது</button><button class="btn main" type="button" ${last ? 'data-quiz' : `data-go="${i + 1}"`}>${last ? 'பயிற்சி செய்யலாம்' : 'அடுத்தது'}</button></div>`, 'home', true);
  app.onclick = e => { const g = e.target.closest('[data-go]'); if (g) return lesson(id, +g.dataset.go); if (e.target.closest('[data-quiz]')) quiz(L, shuffle(L.items)); };
}
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// A missed item goes to the back of the queue until it is answered at the first try
function quiz(L, queue) {
  if (!queue.length) return finish(L);
  const x = queue[0]; let missed = false;
  const opts = shuffle([x, ...shuffle(L.items.filter(y => y !== x)).slice(0, 3)]);
  draw(`${bar('பயிற்சி', '#/', 'மீதம் ' + queue.length)}<div class="msg">${orb('ai')}<div class="ai"><h1>${x.ask}</h1>${x.place ? `<p>${x.tip}</p>` : ''}</div></div>
  ${pb(WORD + x.ex.a, x.isWord ? 'சொல்லைக் கேளுங்கள்' : 'உதாரணச் சொல்லைக் கேளுங்கள்')}
  <div class="choices">${opts.map((o, n) => `<button type="button" class="card choice" data-pick="${n}">${ar(o.g, x.long ? 'long' : '')}</button>`).join('')}</div>
  <p class="reply" role="status"></p><div class="foot" data-foot hidden><button type="button" class="btn main" data-next>தொடருங்கள்</button></div>`, 'home', true);
  app.onclick = e => {
    const b = e.target.closest('[data-pick]');
    if (e.target.closest('[data-next]')) return quiz(L, missed ? [...queue.slice(1), x] : queue.slice(1));
    if (!b || b.disabled) return;
    if (opts[+b.dataset.pick] === x) {
      b.dataset.r = 'yes'; app.querySelectorAll('[data-pick]').forEach(c => c.disabled = true);
      $('.reply', app).textContent = missed ? 'சரியான விடை இதுதான். இதை இன்னொரு முறை பார்ப்போம்.' : 'சரி.';
      $('[data-foot]', app).hidden = false; $('[data-next]', app).focus({ preventScroll: true });
    } else { missed = true; b.dataset.r = 'no'; b.disabled = true; $('.reply', app).textContent = 'இது இல்லை. அவசரம் வேண்டாம், மீண்டும் பாருங்கள்.'; }
  };
}
function finish(L) {
  markDone(L.id); const n = LESSONS.find(l => !done.includes(l.id));
  draw(`${bar('பாடம் முடிந்தது', '#/')}${stage(show(L))}<div class="msg">${orb('ai')}<div class="ai"><h1>அல்ஹம்துலில்லாஹ்</h1><p>இந்தப் பாடம் முடிந்தது. இன்றைக்கு இது போதும், விரும்பினால் தொடரலாம்.</p></div></div>
  <div class="stack">${n ? `<a class="btn main" href="${href(n)}">அடுத்த பாடம்: ${n.name}</a>` : ''}<a class="btn" href="#/">முகப்புக்குத் திரும்ப</a></div>`, 'home', true);
}

function letters() {
  draw(`${bar('எழுத்துக்கள்', '#/')}<h1>அரபி எழுத்துக்கள்</h1><p class="sub">வலமிருந்து இடமாகப் படியுங்கள். கீழே உள்ள கோட்டின் நிறம், ஒலி பிறக்கும் இடம்.</p><p class="key">${Object.entries(PLACE).map(([k, v]) => `<span data-place="${k}">${v}</span>`).join('')}</p>
  <div class="wall">${LETTERS.map((x, n) => `<a class="key-tile" data-place="${x.place}" href="#/lesson/l${n >> 2}/${n % 4}">${ar(x.g)}<b>${x.name.split(' ')[0]}</b></a>`).join('')}</div>`, 'letters');
}
function surahs() {
  draw(`${bar('சூராக்கள்', '#/')}<h1>சிறிய சூராக்கள்</h1><p class="sub">தொழுகையில் அடிக்கடி ஓதுபவை.</p><ul class="rows" style="margin-top:18px">${ORDER.map(n => `<li><a class="card row" href="#/surah/${n}">${orb(done.includes('s' + n) ? 'tick' : 'book')}<span><b>${SURAHS[n]}</b><small>${Q.surahs[n].length} வசனங்கள்</small></span>${ar(Q.surahs[n][0].w.slice(0, 2).map(w => w[0]).join(' '), 'show')}</a></li>`).join('')}</ul>`, 'surahs');
}
function surah(n) {
  const S = Q.surahs[n]; if (!S) return location.replace('#/surahs'); markSeen('s' + n, 0);
  draw(`${bar('சூரா', '#/surahs')}<h1>${SURAHS[n]}</h1><p class="sub">ஒரு சொல்லைத் தொட்டால், அதை மட்டும் கேட்கலாம்.</p>
  <p class="ar bism" lang="ar" ${n === 1 ? 'hidden' : ''}>${Q.surahs[1][0].w.map(w => w[0]).join(' ')}</p><div style="height:${n === 1 ? 16 : 0}px"></div>
  ${S.map((v, i) => `<section class="card ayah" aria-label="வசனம் ${i + 1}"><p class="ar verse" lang="ar">${v.w.map(w => !w[1] ? w[0] : `<button type="button" class="word" data-play="${WORD + w[1]}">${w[0]}</button>`).join(' ')}</p>
  <p><span>${i + 1}. </span><span data-tr="${i}"><span class="skeleton"></span></span></p>
  <div class="pair">${pb(AYAH + v.id + '.mp3', 'கேளுங்கள்')}${pb(AYAH + v.id + '.mp3', '3 முறை', { times: 3 })}</div></section>`).join('')}
  <button type="button" class="btn main" data-done>${done.includes('s' + n) ? 'முடிந்தது' : 'இந்த சூராவை முடித்தேன்'}</button>
  <p class="credit">அரபி உரை, சொல் ஒலி: Quran.com. வசன ஒலி: மிஷாரி அல்அஃபாஸி. தமிழ் மொழிபெயர்ப்பு: ஜான் டிரஸ்ட், AlQuran.cloud வழியாக.</p>`, 'surahs');
  app.onclick = e => { if (e.target.closest('[data-done]')) { markDone('s' + n); location.hash = '#/'; } if (e.target.closest('[data-retry]')) meaning(n); };
  meaning(n);
}
async function meaning(n) {
  const slots = [...app.querySelectorAll('[data-tr]')]; let t = store.get('tr' + n, null);
  if (!t) try {
    const r = await fetch(`https://api.alquran.cloud/v1/surah/${n}/ta.tamil`); if (!r.ok) throw 0;
    t = (await r.json()).data.ayahs.map(a => a.text); store.set('tr' + n, t);
  } catch { slots.forEach((s, i) => { s.innerHTML = i ? 'அர்த்தம் கிடைக்கவில்லை.' : 'அர்த்தத்தைக் கொண்டுவர முடியவில்லை. இணைய இணைப்பைப் பாருங்கள். <button type="button" class="btn" data-retry>மீண்டும் முயலுங்கள்</button>'; }); return; }
  slots.forEach((s, i) => s.textContent = t[i] || '');
}

// The teacher answers only from the app's own lessons; no outside AI service is connected
let chat = [];
const plain = t => t.toLowerCase().replace(/[\s‘’'"“”?.,!()-]/g, '');
function answer(q) {
  const p = plain(q), words = q.split(/[\s‘’'"“”?.,!()-]+/).filter(Boolean), hit = nm => words.some(w => w === nm || (nm.length > 2 && w.startsWith(nm)));
  const card = x => ({ t: `${x.name}. ${x.tip}`, g: x.g, url: WORD + x.ex.a });
  const s = ORDER.find(n => p.includes(plain(SURAHS[n])) || p.includes(plain(SURAHS[n]).replace(/^அ(ல்|ந்)/, '')));
  if (s) return [{ t: `${SURAHS[s]} சூராவில் ${Q.surahs[s].length} வசனங்கள். ஒவ்வொரு வசனத்தையும் கேட்டு, தமிழ் அர்த்தத்தோடு பழகலாம்.`, to: '#/surah/' + s, b: 'சூராவைத் திறக்க' }];
  const m = MARKS.filter(x => p.includes(plain(x.name))); if (m.length) return m.map(card);
  const l = LETTERS.filter(x => q.includes(x.g) || hit(x.name.split(' ')[0])); if (l.length) return l.slice(0, 3).map(card);
  if (/அடுத்த|பாடம்|தொடங்க|என்னபடி/.test(p)) { const n = LESSONS.find(x => !done.includes(x.id)); return [n ? { t: `அடுத்து ‘${n.name}’ பாடத்தைப் பார்க்கலாம்.`, to: href(n), b: 'பாடத்தைத் திறக்க' } : { t: 'எல்லாப் பாடங்களையும் முடித்துவிட்டீர்கள்.', to: '#/', b: 'முகப்புக்குத் திரும்ப' }]; }
  return [{ t: 'இதற்கு என்னிடம் பதில் இல்லை. ஒரு எழுத்து, குறி அல்லது சூராவின் பெயரை எழுதுங்கள். உதாரணம்: பா, ஷத்தா, அல்இக்லாஸ். மார்க்கக் கேள்விகளை ஒரு ஆலிமிடம் கேளுங்கள்.' }];
}
function teacher() {
  const T = [['list', 'எழுத்துக்கள்', '#/letters'], ['mark', 'உயிர்க் குறிகள்', '#/lesson/m0'], ['book', 'சூராக்கள்', '#/surahs'], ['target', 'அடுத்த பாடம்', '']];
  draw(`${bar('ஆசிரியர்', '#/')}${chat.length ? chat.map(c => c.me ? `<p class="me">${esc(c.me)}</p>` : `${c.g ? stage(ar(c.g)) : ''}<div class="msg">${orb('ai')}<div class="ai"><p>${c.t}</p>${say(c.t)}</div></div>${c.url ? both(c.url) + '<div style="height:20px"></div>' : ''}${c.to ? `<a class="btn" style="margin-bottom:20px" href="${c.to}">${c.b}</a>` : ''}`).join('') : `<h1>அஸ்ஸலாமு அலைக்கும்</h1><p class="sub">இன்று எதைக் கற்கலாம்? எழுத்து, குறி, சூரா பெயரை எழுதினால் விளக்குவேன்.</p>
  <div class="grid2" style="margin-top:26px">${T.map(([i, t, to]) => to ? `<a class="card topic" href="${to}"><span class="o">${ic(i)}</span>${t}</a>` : `<button type="button" class="card topic" data-q="${t}"><span class="o">${ic(i)}</span>${t}</button>`).join('')}</div>`}
  <form class="foot ask"><input name="q" aria-label="உங்கள் கேள்வி" placeholder="உதாரணம்: பா" autocomplete="off" maxlength="200"><button aria-label="அனுப்பு">${ic('send')}</button></form>`, 'teacher', true);
  const put = q => { q = q.trim(); if (!q) return; chat.push({ me: q }, ...answer(q)); chat = chat.slice(-30); teacher(); const m = [...app.querySelectorAll('.me')].pop(); m && m.scrollIntoView({ block: 'start' }); };
  app.onclick = e => { const b = e.target.closest('[data-q]'); if (b) put(b.dataset.q); };
  app.onsubmit = e => { e.preventDefault(); put(e.target.q.value); };
}

document.addEventListener('click', e => { const b = e.target.closest('[data-play]'); if (b) play(b);
  const t = e.target.closest('[data-say]'); if (t) { stop(); const u = new SpeechSynthesisUtterance(t.dataset.say); u.lang = 'ta-IN'; u.voice = speechSynthesis.getVoices().find(v => v.lang.startsWith('ta')); u.rate = 0.85; speechSynthesis.speak(u); } });
const sizes = ['சாதாரணம்', 'பெரியது', 'மிகப் பெரியது'], root = document.documentElement;
let sz = store.get('size', 0); root.dataset.size = sz;
function resize() { sz = (sz + 1) % 3; root.dataset.size = sz; store.set('size', sz); toast('எழுத்து அளவு: ' + sizes[sz]); }

const NAV = document.createElement('nav'); NAV.className = 'nav'; NAV.setAttribute('aria-label', 'முதன்மைப் பக்கங்கள்');
NAV.innerHTML = `<div><a href="#/" data-tab="home" aria-label="முகப்பு">${ic('home')}</a><a href="#/letters" data-tab="letters" aria-label="எழுத்துக்கள்">${ic('list')}</a><a href="#/surahs" data-tab="surahs" aria-label="சூராக்கள்">${ic('book')}</a></div><a href="#/teacher" data-tab="teacher" aria-label="ஆசிரியர்">${ic('ai')}</a>`;
app.after(NAV);
function route() {
  const [, a, b, c] = location.hash.split('/');
  if (a === 'lesson') lesson(b, +c || 0); else if (a === 'letters') letters(); else if (a === 'surahs') surahs(); else if (a === 'surah') surah(+b); else if (a === 'teacher') teacher(); else home();
}
addEventListener('hashchange', route); route();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
