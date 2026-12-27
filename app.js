'use strict';
{
const I = {
  insta: '<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.800 7.200h.01" stroke-width="2.600"/>', gift: '<path d="M4 11h16v9H4zM3 7.500h18V11H3zM12 7.500V20"/>', key: '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8"/>', in: '<path d="M12 6v12M6 12h12"/>', out: '<path d="M6 12h12"/>', all: '<path d="M4 9V5.500A1.500 1.500 0 0 1 5.500 4H9M15 4h3.500A1.500 1.500 0 0 1 20 5.500V9M20 15v3.500a1.500 1.500 0 0 1-1.500 1.500H15M9 20H5.500A1.500 1.500 0 0 1 4 18.500V15"/>', vol: '<path d="M4 10v4h4l5 4V6L8 10zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>', work: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.500 12 2.500 2.500 4.500-5"/>', plan: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8.500 3v4M15.500 3v4"/>',
  team: '<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-4 2.500-6 6-6s6 2 6 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2 1 3 3 3 5.500"/>', back: '<path d="m15 5-7 7 7 7"/>', next: '<path d="m9 5 7 7-7 7"/>', send: '<path d="M12 19V6M6 11l6-6 6 6"/>',
  stop: '<rect x="7" y="7" width="10" height="10" rx="2"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 18v3"/>', photo: '<rect x="3.500" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.500"/><path d="m4 18 6-5 4 3 2.500-2 4 3.500"/>',
  orbit: '<circle cx="12" cy="12" r="3"/><path d="M20 8c-2-3-5-4.500-8.500-4.500A8.500 8.500 0 0 0 3 12M4 16c2 3 5 4.500 8.500 4.500A8.500 8.500 0 0 0 21 12M20.500 3.500V8H16M3.500 20.500V16H8"/>', eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>', folder: '<path d="M3.500 6h6l2 2.500h9V19h-17z"/>', cam: '<rect x="3" y="7" width="12" height="10" rx="3"/><path d="m15 11 6-3v8l-6-3z"/>'
};
const ic = (n, s = 24) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const $ = q => document.querySelector(q), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nice = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]).toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric', month: 'long' }) : 'Без даты'; };
const A = Object.fromEntries(TEAM.map(a => [a.name, a])), F = (d, k = '') => `<svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="0" stroke-linecap="round" stroke-linejoin="round" ${k}>${d}</svg>`, L = d => F(d, 'style="fill:none;stroke-width:2"');
// 15 человек. Один человек может вести несколько ролей: роль выбирается по проекту
const CREW = [
  ['dir', 'Фаррух', 'Директор', 'direktor', 'direktor', 'Говорит с вами, раздаёт задачи и проверяет работу', ['kontroler']],
  ['script', 'Парвиз', 'Сценарист', 'blog-scenarist', 'klient-scenarist', 'Придумывает идеи, пишет сценарий и план съёмки', ['blog-rezhisser', 'blog-raskadrovshchik']],
  ['design', 'Ситора', 'Дизайнер', 'blog-dizayner', 'klient-dizayner', 'Посты, карусели, логотипы, хайлайты, обложки и моушн', ['dizayn-artdirektor', 'dizayn-motion']],
  ['edit', 'Тимур', 'Монтажёр', 'blog-montazher', 'klient-montazher', 'Монтажный лист и сборка рилсов', []],
  ['copy', 'Нигина', 'Копирайтер', 'kopirayter', 'kopirayter', 'Подписи, биография и имя после ника', []],
  ['stories', 'Мадина', 'Сторисмейкер', 'storismeyker', 'storismeyker', 'Сторис, которые чувствуют, а не читают', []],
  ['prompt', 'Алишер', 'Промтмейкер', 'promtmeker', 'promtmeker', 'Точные промты для Nano Banana, ChatGPT и видео', ['dizayn-ii-hudozhnik']],
  ['ads', 'Умед', 'Таргетолог', 'klient-targetolog', 'klient-targetolog', 'Meta Ads: запуск, тесты, разбор цифр', []],
  ['data', 'Анвар', 'Аналитик', 'konkurenty', 'konkurenty', 'Разбирает топовых конкурентов в мире и тренды', ['blog-analitik', 'klient-strateg', 'razbor-referensa']],
  ['plan', 'Малика', 'Планировщик', 'blog-kontent-plan', 'klient-menedzher', 'Ведёт вашу таблицу и красит готовое синим', []],
  ['arch', 'Камол', 'Архивщик', 'arhivshchik', 'arhivshchik', 'Сохраняет готовое на Google Диск', []],
  ['insta', 'Сорбон', 'Глава Instagram', 'blog-glava-instagram', 'klient-publikator', 'Собирает пакет публикации и ведёт Instagram', ['blog-publikator']],
  ['tt', 'Рамиз', 'Глава TikTok', 'blog-glava-tiktok', 'blog-glava-tiktok', 'Переделывает ролик под TikTok', []],
  ['tg', 'Искандар', 'Глава Telegram', 'blog-glava-telegram', 'blog-glava-telegram', 'Посты и связка с Instagram', []],
  ['yt', 'Джамшед', 'Глава YouTube', 'blog-glava-youtube', 'blog-glava-youtube', 'Shorts и длинные видео', []]
];
const MAN = { nasim: ['nasim', 'Насим', 'Глава'] }; for (const [k, n, r, b, c, , x] of CREW) for (const a of [b, c, ...x]) MAN[a] ||= [k, n, r];
const face = (k, pr) => { const c = CREW.find(x => x[0] === k); return isBlog(pr) ? c[3] : c[4]; };
const man = a => MAN[a] || MAN.direktor, nm = a => man(a)[1], rl = a => man(a)[2], slot = a => man(a)[0], full = a => `${nm(a)}, ${rl(a)[0].toLowerCase() + rl(a).slice(1)}`;
const COL = [['#4d86ff', '#1746c9'], ['#6fb0ff', '#2563d8'], ['#7f8cff', '#3d3fc4'], ['#39b6e8', '#0f6fb0'], ['#8fa9ff', '#3456c8'], ['#5fa3ff', '#1c4f9e']];
const plogo = id => { const p = P(id), c = COL[(p.order ?? 0) % 6]; return p.logo ? `<span class="app lg"><img src="${esc(p.logo)}" alt=""></span>` : `<span class="app" style="--x:${c[0]};--y:${c[1]};font-size:calc(var(--s)*.45);font-weight:700">${esc((p.name || '?')[0])}</span>`; };
const pic = n => `<span class="app av"><img src="crew-${slot(n)}.webp" alt=""></span>`;

// ---------- данные
const S = { projects: {}, works: {}, plan: {}, chats: {}, designs: {}, reports: {} }, ready = {}, chain = {};
let tts = null, talk = false, saying = null; try { talk = localStorage.talk === '1'; } catch { }
const DRIVE = KN.drive, DRIVE_URL = 'https://drive.google.com/drive/folders/';
let mcp = null, dl = null, desk = null, deskState = '';
let db = null, sample = null, assets = null, dict = null, state = 'load', canImg = false, canWeb = false;
let v = { s: 'home', project: 'blog', kind: 'reel' }, draft = {}, dirty = false;
const save = (c, id, data) => {
  data = JSON.parse(JSON.stringify(data)); S[c][id] = data; const p = c + '/' + id;
  if (db) chain[p] = (chain[p] || Promise.resolve()).then(() => db.doc(p).set(data)).catch(() => toast('Не сохранилось. Проверьте интернет'));
  return data;
};
const drop = (c, id) => { const old = S[c][id]; delete S[c][id]; const p = c + '/' + id; if (db) chain[p] = (chain[p] || Promise.resolve()).then(() => db.doc(p).delete()).catch(() => toast('Не удалилось. Проверьте интернет')); draw(); toast('Удалено', 'Вернуть', () => { save(c, id, old); draw(); }); };
const all = c => Object.entries(S[c]).map(([id, x]) => ({ ...x, id }));
const projects = () => all('projects').sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
const P = id => S.projects[id] || { name: id === 'blog' ? 'Мой блог' : 'Проект', kind: id === 'blog' ? 'blog' : 'client', passport: '' };
const isBlog = id => P(id).kind === 'blog';

// ---------- работа команды
const KIND = { reel: 'Рилс', carousel: 'Карусель', post: 'Пост', story: 'Сторис' };
const STAGE = { prep: 'Команда готовит', shoot: 'Снимаете вы', edit: 'Монтаж', approve: 'Принять работу', done: 'Готово' };
const flow = w => {
  const b = isBlog(w.project), scr = w.kind === 'story' ? 'storismeyker' : b ? 'blog-scenarist' : 'klient-scenarist', pub = b ? 'blog-publikator' : 'klient-publikator', end = w.cr ? [['copy', 'kopirayter', 'Подпись'], ['post', pub, 'Пакет публикации']] : [['post', pub, 'Подпись']];
  if (w.kind === 'carousel' || w.kind === 'post') return [['design', b ? 'blog-dizayner' : 'klient-dizayner', 'Тексты и дизайн'], ['check', 'kontroler', 'Проверка'], ...end];
  return [...(b && w.kind !== 'story' ? [['idea', 'blog-rezhisser', 'Идея']] : []), ['script', scr, w.kind === 'story' ? 'Серия сторис' : 'Сценарий'], ['check', 'kontroler', 'Проверка'], ['shots', 'blog-raskadrovshchik', 'План съёмки'], ...end];
};
const ASK = {
  story: 'Сделай серию из 4–6 сторис с одним чувством. Начни с «## Чувство» (одно слово и две детали, которые его дают). Потом «## Экран 1» и так далее: кадр и свет, звук, текст крупно, текст мелко, стикер, секунды. Затем «## Текст для озвучки» (только слова вслух; если серия без речи, напиши: без слов) и «## Как снять за 10 минут». До 420 слов.',
  idea: 'Придумай три разные идеи по одной-две строки, выбери лучшую и распиши её: конфликт, образ, поворот, финал. До 220 слов.',
  script: 'Напиши сценарий. Разделы строго такие: «## Хук» (лучший и два запасных с переводом), «## Сценарий» (по секундам: что в кадре, что говорим, текст на экране), «## Текст для озвучки» (только слова, которые человек произносит вслух, каждая фраза с новой строки, без времени, перевода и пояснений), «## Перевод», «## Проверить Насиму» (спорные слова и вопросы). До 420 слов.',
  design: 'Дай готовые тексты и композицию каждого слайда или макета, цвета из паспорта и подсказку по фото. До 350 слов.',
  check: 'Проверь работу ниже. Первая строка строго «ВЕРДИКТ: ПРОПУСТИТЬ» или «ВЕРДИКТ: ВЕРНУТЬ». Возвращай только из-за блокеров: выдуманный факт, неподтверждённое обещание, закончившаяся акция, повтор урока, непонятный хук, текст не влезает во время. Затем замечания списком и вопросы Насиму. До 200 слов.',
  shots: 'Сделай план съёмки, по которому один человек снимет всё на телефон. Разделы: «## Подготовить», «## Снимаем по порядку» (нумерованный список: план, ракурс, действие, фраза, сколько дублей), «## Запасные кадры». До 330 слов.',
  copy: 'Напиши подпись к этой публикации, 3 разных по смыслу варианта. Формат строго: «### Вариант 1», ниже сам текст подписи на языке проекта, затем отдельная строка «Перевод: …». Так же варианты 2 и 3. В конце «## Лучший»: номер и причина одной строкой. Первая строка подписи до 60 знаков, важное в первых 125 знаках, вся подпись до 700. Без хэштегов. Знаки не считай, их посчитает приложение.',
  pack: 'Собери пакет публикации. «## Подпись»: возьми вариант, который Копирайтер назвал лучшим, дословно. «## Хэштеги»: 3–5. «## Обложка»: 2–4 слова. «## Закреплённый комментарий». «## Перед публикацией»: короткий чек-лист. До 300 слов.',
  post: 'Дай «## Подпись», «## Хэштеги», «## Обложка» (2–4 слова), «## Закреплённый комментарий». До 180 слов.'
};
const system = (agent, project, web) => `${A[agent].body}
Тебя зовут ${nm(agent)}, должность: ${rl(agent)}.${know(agent, project)}${(CREW.find(c => c[0] === slot(agent))?.[6] || []).filter(a => a !== agent && A[a]).map(a => `\n\n### Ты умеешь и это: ${A[a].title}\n${A[a].body.slice(0, 1500)}`).join('')}

ВАЖНО. Сейчас ты работаешь внутри мобильного приложения Насима. Файлов и программ у тебя нет. Где в инструкции сказано «прочитай» или «запиши файл», используй данные ниже и выдай результат сразу в ответ. Пиши по-русски; тексты роликов на языке проекта. Без вступлений, без таблиц: короткие разделы «## », списки, жирное. Факты, цены, сроки и телефоны бери только из паспорта и слов Насима, иначе пиши «нет данных». Видео ты не монтируешь и ничего не публикуешь.
Сегодня ${day()}.
${web ? (typeof web === 'string' ? web : 'Проект: блог о SMM, таргете, монтаже и работе с ИИ, аудитория Таджикистан.') + ' Ищи в интернете, приводи источники со ссылками.' : `Проект: ${P(project).name}.\n<паспорт>\n${P(project).passport || 'нет данных'}\n</паспорт>`}`;
const fail = e => ({ not_granted: 'Ключ Gemini не подошёл. Замените его', rate_limited: 'Бесплатный лимит Gemini на сейчас закончился. Продолжите позже, готовое сохранено' }[e?.code] || 'Не получилось получить ответ. Попробуйте ещё раз');
const live = {}; let busy = null; const queue = [];
async function ask(agent, project, prompt, o = {}) {
  if (!sample) throw { code: 'off' };
  const opt = { cache: false, modelTier: 'default', onText: o.onText, signal: o.signal }; if (o.images?.length) opt.images = o.images; if (o.web) opt.webSearch = true;
  const r = await sample(system(agent, project, o.web) + '\n\n' + prompt, opt);
  return r.text + (r.truncated ? '\n\n**Ответ оборвался.** Попросите исправить или продолжить.' : '') + (r.sources?.length ? '\n\n## Источники\n' + r.sources.map(s => `- ${s.title}: ${s.url}`).join('\n') : '');
}
const done = w => flow(w).filter(([k]) => w.steps?.[k]).length;
// честный счётчик: считает приложение, а не ИИ
const len = t => [...String(t)].length;
const count = (t, max) => t.replace(/(###\s*Вариант\s*\d+[^\n]*\n)([\s\S]*?)(?=\n\s*\**Перевод|\n#{2,3}\s|$)/gi, (m, h, b) => `${h}${b.trim()}\n\n**Знаков: ${len(b.trim())} из ${max}**\n`);
async function go(id, quiet) {
  if (!sample) return toast('Команда отвечает, когда приложение открыто в Claude');
  if (busy) { if (busy !== id && !queue.includes(id)) { queue.push(id); if (!quiet) toast('Поставлено в очередь'); } return; }
  busy = id;
  try {
    for (let guard = 0; guard < 9; guard++) {
      const w = S.works[id]; if (!w) break;
      const nx = flow(w).find(([k]) => !w.steps?.[k]); if (!nx) break;
      const [k, agent] = nx, ctl = new AbortController(); live[id] = { k, text: '', ctl }; draw();
      const ready = flow(w).filter(([x]) => w.steps?.[x]).map(([x, , t]) => `<${t}>\n${w.steps[x]}\n</${t}>`).join('\n');
      const fix = w.fix?.[k] ? `\nИсправь прошлую версию. Замечания:\n${w.fix[k].note}\n<прошлая версия>\n${w.fix[k].old}\n</прошлая версия>\n` : '';
      let text = await ask(agent, w.project, `Задача Насима: ${w.title}\nФормат: ${KIND[w.kind]}.\n${ready}${fix}\n${k === 'script' && w.kind === 'story' ? ASK.story : k === 'post' && w.cr ? ASK.pack : ASK[k]}`, { signal: ctl.signal, onText: ({ text }) => { if (live[id]) { live[id].text = text; paint(id); } } });
      if (k === 'copy') text = count(text, 2200); const n = S.works[id]; if (!n) break;
      const c = JSON.parse(JSON.stringify(n)); c.steps = { ...c.steps, [k]: text }; c.updated = Date.now(); if (c.fix) delete c.fix[k];
      const src = c.steps.script ? 'script' : 'design';
      if (k === 'check' && /ВЕРНУТЬ/.test(text.slice(0, 120)) && !c.auto) { c.auto = true; c.fix = { ...c.fix, [src]: { note: text, old: c.steps[src] } }; delete c.steps[src]; delete c.steps.check; }
      if (done(c) === flow(c).length && c.stage === 'prep') c.stage = c.kind === 'reel' || c.kind === 'story' ? 'shoot' : 'edit';
      delete live[id]; save('works', id, c); if (c.stage !== 'prep') toast('Готово: ' + c.title.slice(0, 28), 'Открыть', () => act.work(id)); if (c.stage === 'edit') side = side.then(() => drawFor(id));
    }
  } catch (e) { const w = S.works[id]; if (w && e?.code !== 'aborted' && e?.name !== 'AbortError') { toast(fail(e)); } queue.length = 0; }
  delete live[id]; busy = null; draw(); if (queue.length) go(queue.shift());
}
const create = (title, project, kind) => { const id = nid(); save('works', id, { title, project, kind, cr: 1, stage: 'prep', steps: {}, files: [], created: Date.now(), updated: Date.now() }); return id; };
function revise(id, k, note) {
  const w = JSON.parse(JSON.stringify(S.works[id])), ks = flow(w).map(x => x[0]);
  w.fix = { ...w.fix, [k]: { note, old: w.steps[k] } }; delete w.steps[k];
  if (k === 'script' || k === 'idea' || k === 'design' || k === 'copy') ks.slice(ks.indexOf(k) + 1).forEach(x => delete w.steps[x]);
  w.stage = 'prep'; w.auto = true; save('works', id, w);
  const p = S.projects[w.project]; if (p) save('projects', w.project, { ...p, passport: p.passport.trimEnd() + `\n- ${day()}: ${note.replace(/\s+/g, ' ')}\n` });
  draw(); go(id);
}

// ---------- текст
function md(t) {
  let out = '', li = ''; const end = () => { if (li) { out += `</${li}>`; li = ''; } }, inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|\s)\*([^*]+)\*(?=\s|$|[.,!?])/g, '$1<i>$2</i>').replace(/`([^`]+)`/g, '$1').replace(/https:\/\/[^\s<)\]]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u.replace(/^https:\/\/(www\.)?/, '').slice(0, 38)}</a>`);
  for (const raw of String(t).split('\n')) {
    const s = raw.trim(); let m;
    if (!s || /^([-*_]\s*){3,}$/.test(s) || /^\|?[\s:|-]+\|[\s:|-]*$/.test(s)) { end(); continue; }
    if (m = /^#{1,5}\s+(.*)/.exec(s)) { end(); out += `<h4>${inl(m[1])}</h4>`; }
    else if (m = /^[-*•]\s+(.*)/.exec(s)) { if (li !== 'ul') { end(); out += '<ul>'; li = 'ul'; } out += `<li>${inl(m[1])}</li>`; }
    else if (m = /^(\d+)[.)]\s+(.*)/.exec(s)) { if (li !== 'ol') { end(); out += `<ol start="${m[1]}">`; li = 'ol'; } out += `<li>${inl(m[2])}</li>`; }
    else if (s[0] === '|') { end(); out += `<p>${s.split('|').map(c => c.trim()).filter(Boolean).map(inl).join(' · ')}</p>`; }
    else if (li && /^\s{2,}/.test(raw)) out = out.replace(/<\/li>$/, `<br>${inl(s)}</li>`);
    else { end(); out += `<p>${inl(s)}</p>`; }
  } end(); return out;
}
const voice = t => { const m = /##[^\n]*озвучк[^\n]*\n([\s\S]*?)(?=\n##|$)/i.exec(t || ''); return (m ? m[1] : t || '').replace(/\*\*|^[-*•]\s+/gm, '').trim(); };
let tt; function toast(t, b, fn) { const e = $('#toast'); e.textContent = t; if (b) { const x = document.createElement('button'); x.textContent = b; x.onclick = () => { e.hidden = true; fn(); }; e.append(x); } e.hidden = false; clearTimeout(tt); tt = setTimeout(() => e.hidden = true, b ? 6000 : 3200); }
const copy = t => navigator.clipboard.writeText(t).then(() => toast('Скопировано'), () => toast('Не скопировалось. Выделите текст вручную'));

// ---------- голос
const VOICE = ['rounded', 'airy', 'buttery', 'glassy'], vo = n => VOICE[Math.max(0, TEAM.findIndex(a => a.name === n)) % 4];
const plain = t => t.split(/\n## Источники/)[0].replace(/https?:\/\/\S+/g, '').replace(/^#+\s*/gm, '').replace(/[*`_|]/g, '').replace(/^[-•]\s+/gm, '').trim();
const parts = t => { const o = []; for (const p of plain(t).split(/\n+/)) for (const x of p.match(/[\s\S]{1,1500}(?=\s|$)|[\s\S]{1,1500}/g) || []) if (x.trim()) o.push(x.trim()); return o; };
const hush = () => { saying = null; try { tts ? tts.stop() : speechSynthesis.cancel(); } catch { } };
const canTalk = () => tts || 'speechSynthesis' in window;
async function speak(t, agent, key) {
  hush(); const L = parts(t); if (!L.length) return; saying = key; draw();
  try {
    if (tts) await tts.speak(L.map(text => ({ text, voice: vo(agent) })));
    else await new Promise((ok, no) => { const rv = speechSynthesis.getVoices().find(x => /^ru/i.test(x.lang)); L.forEach((x, i) => { const u = new SpeechSynthesisUtterance(x); u.lang = 'ru-RU'; if (rv) u.voice = rv; u.onerror = no; if (i === L.length - 1) u.onend = ok; speechSynthesis.speak(u); }); });
  } catch (e) { if (saying === key && !['interrupted', 'canceled'].includes(e?.error) && !/stop|replac|interrupt|abort/i.test(e?.code || '')) toast(e?.code === 'rate_limited' ? 'Голос отдохнёт немного, ответ на экране' : 'Не удалось озвучить, ответ на экране'); }
  if (saying === key) { saying = null; draw(); }
}

// ---------- экраны
const thumb = w => { const f = flow(w), n = f.find(([k]) => !w.steps?.[k]); return w.stage === 'prep' && n ? n[1] : w.stage === 'shoot' ? 'blog-raskadrovshchik' : w.stage === 'edit' ? 'klient-montazher' : w.stage === 'done' ? 'kontroler' : 'direktor'; };
const card = w => {
  const f = flow(w), n = done(w), L = live[w.id], cur = L ? f.find(x => x[0] === L.k) : null, wait = queue.includes(w.id);
  const st = w.stage === 'prep' ? (cur ? `${nm(cur[1])}: ${cur[2].toLowerCase()}` : wait ? 'В очереди' : 'Остановлено, нажмите, чтобы продолжить') : STAGE[w.stage];
  return `<button class="cell" data-a="work" data-id="${w.id}"><span class="two">${pic(thumb(w))}${plogo(w.project)}</span><span class="tx"><h3>${esc(w.title)}</h3><span class="mut">${esc(P(w.project).name)}, ${KIND[w.kind].toLowerCase()}</span><br><span class="tag ${w.stage === 'done' ? 'ok' : ''}">${st}</span>${w.stage === 'prep' ? `<span class="bar"><i style="width:${Math.max(6, n / f.length * 100)}%"></i></span>` : ''}</span>${ic('next', 20)}</button>`;
};
const works = () => all('works').sort((a, b) => b.updated - a.updated);
const pick = (id, sel, name = 'project') => `<select class="chip" id="${id}" data-c="${name}" aria-label="Проект">${projects().map(p => `<option value="${esc(p.id)}" ${p.id === sel ? 'selected' : ''}>${esc(p.name)}</option>`).join('') || '<option value="blog">Мой блог</option>'}</select>`;
const banner = () => state === 'off' ? '<p class="note" style="margin-top:14px"><b>Память недоступна.</b> Проверьте интернет и откройте приложение ещё раз.</p>' : state === 'load' ? '<p class="mut" style="margin-top:14px" role="status">Загружаю ваши работы…</p>' : '';
const V = {
  home() {
    const ws = works(), mine = ws.filter(w => w.stage === 'shoot' || w.stage === 'approve'), run = ws.filter(w => w.stage === 'prep' || w.stage === 'edit').slice(0, 4), n = busyNow(), w = busy && S.works[busy], f = w ? flow(w) : [], tot = f.length || 5, dn = w ? done(w) : 0;
    return `<div class="w home"><header><a class="ava" href="https://www.instagram.com/mahmadiev.smm/" target="_blank" rel="noopener" aria-label="Instagram mahmadiev.smm"><img src="nasim.webp" alt=""></a><div class="sp"><b>Насим</b><span class="mut">${new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })}</span></div><button class="ib" data-a="boss" aria-label="Написать Фарруху">${ic('key')}</button></header>
    <section class="hero"><button class="orb ${n.length ? 'run' : ''}" data-a="ear" aria-label="Дать поручение голосом"><svg viewBox="0 0 200 200" aria-hidden="true">${Array.from({ length: tot }, (_, i) => { const g = 360 / tot, a = (-90 + i * g + 7) * Math.PI / 180, b = (-90 + (i + 1) * g - 7) * Math.PI / 180, p = t => (100 + 92 * Math.cos(t)).toFixed(1) + ' ' + (100 + 92 * Math.sin(t)).toFixed(1); return `<path class="${w ? i < dn ? 'd' : i === dn ? 'n' : '' : i < 2 ? 'd' : ''}" d="M${p(a)}A92 92 0 0 1 ${p(b)}"/>`; }).join('')}</svg><span>${w ? `<b>${dn}</b>` : ic('mic', 44)}</span></button><h1>${n.length ? `${nm(Object.keys(MAN).find(a => slot(a) === n[0].k) || 'direktor')} <b>работает</b>` : 'дайте <b>задачу</b>'}</h1><i class="ln"></i><p class="mut">${n.length ? esc(n[0].line) + (queue.length ? `, в очереди ещё ${queue.length}` : '') : 'Скажите голосом, Фаррух раздаст команде'}</p></section>${banner()}
    ${mine.length ? `<section><h2>Ждёт <b>вас</b></h2><div class="group">${mine.map(card).join('')}</div></section>` : ''}${run.length ? `<section><h2>В <b>работе</b></h2><div class="group">${run.map(card).join('')}</div></section>` : ''}${hints()}
    <button class="live" data-a="go" data-id="office"><img src="office-preview.webp" alt=""><span><em>LIVE</em><b>Офис</b><small>Камеры и вся команда</small></span>${ic('next', 26)}</button>
    <section><h2>Ваша <b>команда</b></h2><div class="strip">${CREW.map(c => `<button data-a="${c[0] === 'dir' ? 'boss' : 'chat'}" data-id="${face(c[0], v.project)}" class="${n.some(x => x.k === c[0]) ? 'on' : ''}">${pic(c[3])}<b>${c[1]}</b><small>${c[2]}</small></button>`).join('')}</div></section>
    <section><h2>Быстрые <b>действия</b></h2><div class="tools">${[['studio', 'design', 'Дизайн', 'Пост, логотип, хайлайт'], ['prompt', 'prompt', 'Промты', 'Nano Banana, ChatGPT'], ['copy', 'copy', 'Тексты', 'Имя, био, подпись'], ['comp', 'data', 'Аналитика', 'Топ конкуренты мира'], ['ads', 'ads', 'Реклама', 'Meta Ads'], ['arch', 'arch', 'Архив', 'Google Диск'], ['learn', 'dir', 'Обучение', 'Научить команду']].map(([k, p, t, d]) => `<button class="tool" data-a="${k === 'ads' ? 'chat' : 'go'}" data-id="${k === 'ads' ? 'klient-targetolog' : k}">${pic(CREW.find(c => c[0] === p)[3])}<span><b>${t}</b><small>${d}</small></span></button>`).join('')}</div></section>
    ${v.manual ? `<section><h2>Задача <b>текстом</b></h2><form class="ask" data-f="new"><textarea id="t" rows="2" aria-label="Задача" placeholder="Что сделать?">${esc(draft.t)}</textarea>
      <div class="seg">${Object.entries(KIND).map(([k, x]) => `<button type="button" data-a="kind" data-id="${k}" aria-pressed="${v.kind === k}">${x}</button>`).join('')}</div>
      <div class="logos" role="group" aria-label="Проект">${projects().map(p => `<button type="button" data-a="proj1" data-id="${esc(p.id)}" aria-pressed="${p.id === v.project}" aria-label="${esc(p.name)}">${plogo(p.id)}</button>`).join('')}</div><b class="pn">${esc(P(v.project).name)}</b><button class="btn full">Отдать команде</button></form></section>` : `<button class="btn g full" data-a="manual" style="margin-top:18px">Выбрать задачу вручную</button>`}</div>`;
  },
  office() { return `<div class="of3"><div id="o3"></div><div id="ol"></div><div class="cambar"><button class="ib" data-a="go" data-id="home" aria-label="Закрыть офис">${ic('x')}</button><span class="rec"><i></i><b id="cn">Весь офис</b><small id="ct"></small></span><button class="ib" data-a="tour" id="tr" aria-pressed="false" aria-label="Облёт камеры">${ic('orbit')}</button></div><p id="oload" role="status">Включаю камеры…</p><div class="ofoot"><div class="ofbar"><span class="dot"></span><span id="oft"></span><button class="demo" data-a="demo">Показать работу</button></div><div class="cams"></div></div></div>`; },
  prompt() {
    const rs = all('reports').filter(x => x.type === 'prompt').sort((a, b) => b.at - a.at), L = live.prompt, k = v.ai || 'nano';
    return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="home" aria-label="Назад">${ic('back')}</button><h1>Промты</h1>${pic('promtmeker')}</div>
    ${L ? `<div class="next making"><h2>Алишер пишет промт</h2><button class="btn g" data-a="haltprompt">Остановить</button></div>` : `<form class="ask flat" data-f="prompt"><div class="tabs in">${Object.entries(AIS).map(([a, x]) => `<button type="button" class="chip" data-a="aik" data-id="${a}" aria-pressed="${k === a}">${x[0]}</button>`).join('')}</div><p class="mut">${AIS[k][2]}</p>${pick('prp', v.project)}<textarea class="f" id="pt" aria-label="Что создать" placeholder="Что создать? Например: белая дверь в светлой комнате, утренний свет">${esc(draft.pt)}</textarea><button class="btn full">Написать промт</button></form>`}
    ${rs.length ? `<p class="cap">Готовые промты</p><div class="group">${rs.map(x => `<button class="cell" data-a="jump" data-id="ptext:${x.id}">${plogo(x.project)}<span class="tx"><h3>${esc(x.title)}</h3><span class="mut">${esc(AIS[x.ai]?.[0])}, ${esc(nice(x.day))}</span></span>${ic('next', 20)}</button>`).join('')}</div>` : ''}${banner()}</div>`;
  },
  ptext() {
    const x = S.reports[v.id]; if (!x) return V.prompt(); const a = AIS[x.ai] || AIS.nano;
    return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="prompt" aria-label="Назад">${ic('back')}</button><h1>${esc(a[0])}</h1></div><div class="pc"><p class="say mono">${esc(x.prompt)}</p><div class="acts"><button class="btn ${x.ai === 'manus' ? 'g' : ''}" data-a="cpprompt">Скопировать промт</button><a class="btn g" href="${a[1]}" target="_blank" rel="noopener">Открыть ${esc(a[0])}</a></div></div>${x.ai === 'manus' ? manusBox(x) : ''}${x.ru ? `<h2 class="fh">По-русски</h2><div class="pc"><p>${esc(x.ru)}</p></div>` : ''}${x.set ? `<h2 class="fh">Настройки</h2><div class="pc"><p>${esc(x.set)}</p></div>` : ''}${x.ai === 'manus' && window.KN ? '' : `<p class="mut" style="margin:14px 4px">Скопируйте, откройте нейросеть и вставьте.${x.ai === 'manus' ? '' : ' Готовую картинку пришлите Ситоре в чат: она поставит её в макет.'}</p>`}<div class="acts"><button class="btn t" data-a="delprompt">Удалить</button></div></div>`;
  },
  arch() {
    const it = archive(), wait = it.filter(x => !x.ok);
    return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="home" aria-label="Назад">${ic('back')}</button><h1>Архив</h1>${pic('arhivshchik')}</div><div class="next"><h2>${it.length ? `Сохранено <b>${it.length - wait.length}</b> из ${it.length}` : 'Готового пока нет'}</h2><span class="bar"><i style="width:${it.length ? (it.length - wait.length) / it.length * 100 : 0}%"></i></span><p class="mut">Сюда попадает только то, что вы приняли. Картинки и тексты уходят на Google Диск.</p>${wait.length ? `<button class="btn" data-a="archsync" ${live.arch ? 'disabled' : ''}>${live.arch ? 'Сохраняю…' : `Сохранить всё (${wait.length})`}</button>` : ''}<a class="btn g" href="${DRIVE_URL}${DRIVE}" target="_blank" rel="noopener">Открыть Google Диск</a></div>${it.length ? `<div class="group">${it.map(x => `<button class="cell" data-a="${x.c === 'designs' ? 'design' : 'work'}" data-id="${x.id}">${x.svg ? `<img class="th" src="${x.svg}" alt="">` : pic(x.who)}<span class="tx"><h3>${esc(x.title)}</h3><span class="mut">${esc(P(x.project).name)}, ${esc(x.sub)}</span><br><span class="tag ${x.ok ? 'ok' : ''}">${x.ok ? 'На Диске' : 'Ещё не сохранено'}</span></span>${ic('next', 20)}</button>`).join('')}</div>` : ''}${banner()}</div>`;
  },
  boss() {
    const ms = S.chats['direktor--office']?.msgs || [], L = live.boss;
    return `<div class="chat"><div class="top"><button class="ib" data-a="go" data-id="home" aria-label="Назад">${ic('back')}</button>${pic('direktor')}<div class="sp"><h3>Фаррух</h3><span class="mut">Директор, управляет командой</span></div>${canTalk() ? `<button class="ib ${talk ? 'on' : ''}" data-a="talk" aria-pressed="${talk}" aria-label="Отвечать голосом">${ic('vol')}</button>` : ''}</div>
    <div class="msgs" id="ms">${ms.length || L ? '' : `<div class="hi">${pic('direktor')}<h2>Что делаем сегодня?</h2><p class="mut">Скажите всё подряд, как человеку. Я разложу на задачи, выберу, кто делает, и сразу запущу.</p><div class="acts">${['Сделай рилс для моего блога про ошибки в таргете', 'Составь план на неделю для блога', 'Что сейчас в работе и что ждёт меня?'].map(q => `<button class="chip" data-a="tell" data-id="${esc(q)}">${esc(q)}</button>`).join('')}<button class="chip" data-a="teach">Научить команду</button></div></div>`}${ms.map(m => m.r === 'me' ? `<div class="me">${esc(m.t)}</div>` : `<div class="ai wide"><div class="md">${md(m.t)}</div>${m.tasks?.length ? `<div class="group">${m.tasks.map(job).join('')}</div>` : ''}${m.lessons?.length ? `<div class="group">${lessonCard(m.lessons)}</div>` : ''}</div>`).join('')}${L ? `<div class="ai"><div class="md live">Слушаю и записываю…</div></div>` : ''}</div>
    <form class="comp" data-f="boss">${canEar() ? `<button type="button" class="ib big" data-a="ear" aria-label="Сказать голосом">${ic('mic')}</button>` : ''}<textarea id="bq" rows="1" aria-label="Поручение" placeholder="${canEar() ? 'Скажите или напишите' : 'Пишите или нажмите микрофон на клавиатуре'}">${esc(draft.bq)}</textarea>${L ? `<button type="button" class="send" data-a="haltboss" aria-label="Остановить">${ic('stop')}</button>` : `<button class="send" aria-label="Отправить">${ic('send')}</button>`}</form></div>`;
  },
  copy() {
    const rs = all('reports').filter(x => x.type === 'copy').sort((a, b) => b.at - a.at), L = live.copy;
    return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="home" aria-label="Назад">${ic('back')}</button><h1>Тексты профиля</h1>${pic('kopirayter')}</div>
    ${L ? `<div class="next making"><h2>Нигина пишет варианты</h2><p class="mut">Обычно меньше минуты.</p><button class="btn g" data-a="haltcopy">Остановить</button></div>` : `<form class="ask flat" data-f="copy"><div class="seg">${Object.entries(CP).map(([k, x]) => `<button type="button" data-a="cpk" data-id="${k}" aria-pressed="${(v.cp || 'profile') === k}">${x}</button>`).join('')}</div>
      <p class="mut">${(v.cp || 'profile') === 'caption' ? 'Текст под постом или рилсом. До 2200 знаков, до слова «ещё» видно около 125.' : 'Имя стоит сразу после ника: по нему вас находят в поиске. Биография: до 150 знаков.'}</p>
      ${pick('cpp', v.project)}<textarea class="f" id="ct" aria-label="Что важно сказать" placeholder="${(v.cp || 'profile') === 'caption' ? 'О чём публикация?' : 'Что важно сказать? Город, услуга, чем отличаетесь'}">${esc(draft.ct)}</textarea><button class="btn full">Написать 3 варианта</button></form>`}
    ${rs.length ? `<p class="cap">Готовые тексты</p><div class="group">${rs.map(x => `<button class="cell" data-a="ctext" data-id="${x.id}">${plogo(x.project)}<span class="tx"><h3>${esc(x.title)}</h3><span class="mut">${esc(P(x.project).name)}, ${esc(nice(x.day))}</span></span>${ic('next', 20)}</button>`).join('')}</div>` : ''}${banner()}</div>`;
  },
  ctext() {
    const x = S.reports[v.id]; if (!x) return V.copy(); const T = { name: 'Имя после ника', bio: 'Биография', caption: 'Подпись' };
    return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="copy" aria-label="Назад">${ic('back')}</button><h1>${esc(P(x.project).name)}</h1></div>${Object.entries(x.fields).map(([k, l]) => `<h2 class="fh">${T[k]}</h2><div class="list">${l.map((o, i) => `<div class="pc"><div class="row"><span class="tag">Вариант ${i + 1}${o.best ? ', лучший' : ''}</span><span class="sp"></span><span class="tag ${len(o.text) > LIM[k] ? 'no' : 'ok'}">${len(o.text)} из ${LIM[k]}</span></div><p class="say">${esc(o.text)}</p>${o.ru ? `<p class="mut">${esc(o.ru)}</p>` : ''}${o.why ? `<p class="mut">${esc(o.why)}</p>` : ''}<div class="acts"><button class="btn" data-a="cpvar" data-id="${k}:${i}">Скопировать</button></div></div>`).join('')}</div>`).join('')}${x.ask ? `<div class="note" style="margin-top:14px"><b>Нужно уточнить.</b> ${esc(x.ask)}</div>` : ''}${x.fields.name ? '<p class="mut" style="margin:14px 4px">Имя в Instagram можно менять два раза за 14 дней. Источники называют лимит 30 или 64 знака, поэтому пишем до 30.</p>' : ''}<div class="acts"><button class="btn t" data-a="delcopy">Удалить</button></div></div>`;
  },
  works() {
    const f = v.f || 'all', ws = works().filter(w => f === 'all' ? w.stage !== 'done' : w.stage === f);
    return `<div class="w"><div class="head"><h1>Работы</h1></div><div class="tabs">${[['all', 'Все активные'], ...Object.entries(STAGE)].map(([k, n]) => `<button class="chip" data-a="filter" data-id="${k}" aria-pressed="${f === k}">${n}</button>`).join('')}</div>${ws.length ? `<div class="group">${ws.map(card).join('')}</div>` : `<p class="note"><b>Здесь пусто.</b> Дайте команде задачу, и работа появится тут.</p><br><button class="btn" data-a="go" data-id="home">Дать задачу</button>`}${banner()}</div>`;
  },
  work() {
    const w = S.works[v.id] && { id: v.id, ...S.works[v.id] }; if (!w) return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="works" aria-label="Назад">${ic('back')}</button><h1>Работа не найдена</h1></div></div>`;
    const f = flow(w), L = live[w.id], shot = w.kind === 'reel' || w.kind === 'story', ord = ['prep', 'shoot', 'edit', 'done'], at = w.stage === 'approve' ? 3 : ord.indexOf(w.stage);
    const files = (w.files || []).map((x, i) => `<div class="file"><span>${esc(x.name)}</span>${Math.round(x.size / 1048576 * 10) / 10} МБ<button class="ib" data-a="unfile" data-id="${i}" aria-label="Убрать файл">${ic('x', 18)}</button></div>`).join('');
    const next = {
      prep: L ? `<div class="crew">${f.map(([k, a]) => `<span class="${k === L.k ? 'now' : w.steps?.[k] ? 'ok' : ''}">${pic(a)}</span>`).join('')}</div><h2>${full(f.find(x => x[0] === L.k)[1])}</h2><p class="mut">Не закрывайте приложение, пока команда готовит. Уже сделанное сохраняется.</p><button class="btn g" data-a="halt">${ic('stop', 20)}Остановить</button>` : queue.includes(w.id) ? '<h2>В очереди</h2><p class="mut">Команда начнёт, когда закончит предыдущую работу.</p>' : `<h2>Работа остановлена</h2><p class="mut">Готово шагов: ${done(w)} из ${f.length}. Продолжим с того же места.</p><button class="btn" data-a="run">Продолжить</button>`,
      shoot: `<h2>Ваш ход: снимайте</h2><p class="mut">Прочитайте сценарий и план съёмки ниже, включите суфлёр и снимайте.</p><button class="btn" data-a="prompter">Открыть суфлёр</button>`,
      edit: `<h2>${shot ? 'Съёмки у команды' : 'Тексты готовы'}</h2>${shot ? `<p class="mut">Видео собирается на компьютере: откройте Claude на Mac и напишите /smena.</p><button class="btn g" data-a="cp" data-id="/smena">Скопировать /smena</button>` : live.studio ? '<p class="mut">Ситора рисует макет, обычно одна-две минуты.</p>' : '<p class="mut">Теперь Ситора нарисует макет.</p><button class="btn" data-a="paintit">Нарисовать макет</button>'}<button class="btn g" data-a="stage" data-id="done">Уже готово</button>`,
      approve: `<h2>Посмотрите результат</h2>${S.designs[w.design] ? `<button data-a="design" data-id="${w.design}" aria-label="Открыть макет"><img class="big" src="${svgUrl({ ...S.designs[w.design], id: w.design })}" alt=""></button>` : ''}<p class="mut">${esc(w.result || 'Команда закончила работу.')}</p><button class="btn" data-a="stage" data-id="done">Принять</button><button class="btn g" data-a="rework">Нужны правки</button><p class="mut">Без вашего «да» ничего не публикуется.</p>`,
      done: `<h2>${w.pub ? 'Опубликовано' : 'Готово'}</h2><p class="mut">${w.arc ? 'Работа принята и лежит в архиве на Google Диске.' : 'Работа принята.'}${w.pub ? ' В таблице стоит зелёный.' : ''}</p>${w.slot && !w.pub ? '<button class="btn" data-a="pubwork">Опубликовано, поставить зелёный</button>' : ''}${w.arc ? '' : '<button class="btn g" data-a="archsync">Сохранить в архив</button>'}${S.designs[w.design] ? `<button class="btn g" data-a="design" data-id="${w.design}">Открыть макет</button>` : ''}<button class="btn g" data-a="dlwork">Скачать тексты</button>`
    }[w.stage];
    const up = shot && w.stage !== 'prep' && w.stage !== 'done' ? `<div class="list" style="gap:8px">${files}<label class="btn g full" style="color:inherit;font-size:16px">${ic('cam', 20)}${up$ ? 'Загружаю…' : 'Добавить съёмки'}<input type="file" id="fu" accept="video/*,image/*" multiple hidden ${up$ || !assets ? 'disabled' : ''}></label>${w.stage === 'shoot' ? `<button class="btn full ${w.files?.length ? '' : 'g'}" data-a="stage" data-id="edit">Снял, отдать в монтаж</button>` : ''}<p class="mut">Файл до 32 МБ. Большие положите на компьютере в папку «ПРИЁМ СЪЁМОК».</p></div>` : '';
    return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="works" aria-label="Назад">${ic('back')}</button><span class="sp mut">${esc(P(w.project).name)}, ${KIND[w.kind].toLowerCase()}</span><button class="chip" data-a="delwork">Удалить</button></div><h1 style="margin:2px 4px 18px;font-size:28px">${esc(w.title)}</h1>
    <div class="way">${[['Подготовка'], [shot ? 'Съёмка' : 'Тексты'], [shot ? 'Монтаж' : 'Дизайн'], ['Готово']].map(([n], i) => `<div class="${i < at || w.stage === 'done' ? 'd' : i === at ? 'c' : ''}">${n}</div>`).join('')}</div>
    <div class="next">${next}${up}</div>
    <div class="group">${f.map(([k, a, n]) => { const has = w.steps?.[k], on = L?.k === k, open = on || v.open === k; const bad = k === 'check' && has && /ВЕРНУТЬ/.test(has.slice(0, 120)); return `<div class="step ${has || on ? '' : 'wait'}"><button data-a="open" data-id="${k}" aria-expanded="${open}" ${has ? '' : 'disabled'}>${pic(a)}<span class="sp"><h3>${n}</h3><span class="${bad ? 'tag no' : 'mut'}">${on ? nm(a) + ' пишет сейчас' : bad ? 'Есть замечания' : has ? full(a) : full(a) + ', ждёт очереди'}</span></span>${has ? ic('next', 20) : ''}</button>${open ? `<div class="bd"><div class="md ${on ? 'live' : ''}" ${on ? 'id="live"' : ''}>${md(on ? L.text || 'Думаю…' : has)}</div>${has ? `<div class="acts"><button class="chip" data-a="cpstep" data-id="${k}">Скопировать</button>${k === 'check' ? '' : `<button class="chip" data-a="fix" data-id="${k}">Исправить</button>`}</div>` : ''}</div>` : ''}</div>`; }).join('')}</div></div>`;
  },
  plan() {
    const pr = v.project, pl = all('plan').filter(x => x.project === pr).sort((a, b) => (a.date || '9').localeCompare(b.date || '9')), t = tid(pr), tb = TB[pr], td = day(), L = (tb?.cells || []).filter(c => c.date >= td), todo = L.filter(c => c.st === 'todo'), rd = L.filter(c => c.st === 'ready').length;
    return `<div class="w"><div class="head"><h1>Контент <b>план</b></h1></div><div class="row" style="margin-bottom:16px">${pick('pl', pr)}${t ? `<a class="chip" style="text-decoration:none" href="https://docs.google.com/spreadsheets/d/${esc(t)}/edit" target="_blank" rel="noopener">Моя таблица</a><button class="chip" data-a="tbload">Обновить</button>` : `<button class="chip" data-a="settable">Подключить таблицу</button>`}</div>
    ${t ? `<section><h2>По <b>таблице</b></h2>${tb?.err ? `<p class="note"><b>Таблица не открылась.</b> ${esc(tb.err)}</p>` : !tb || tb.load ? `<p class="mut" role="status">${mcp ? 'Малика читает таблицу…' : 'Таблица откроется, когда приложение открыто в Claude.'}</p>` : `<p class="mut" style="margin:0 4px 12px">Осталось сделать: ${todo.length}. Готово: ${rd}. Пустые дни Малика не трогает.</p><div class="group">${L.filter(c => c.st !== 'done').slice(0, v.more ? 99 : 8).map(c => { const w = works().find(w => w.slot && w.slot.r === c.r && w.slot.c === c.c && w.slot.t === t); return `<div class="cell slot"><i class="sw ${c.st}"></i><span class="tx"><h3>${esc(c.text)}</h3><span class="mut">${esc(c.date.slice(8) + '.' + c.date.slice(5, 7))}, ${c.col}</span></span>${c.st === 'ready' ? `<button class="chip" data-a="slotpub" data-id="${c.r}:${c.c}">Опубликовано</button>` : w ? `<button class="chip" data-a="work" data-id="${w.id}">Открыть</button>` : `<button class="chip" data-a="slotgo" data-id="${c.r}:${c.c}">Сделать</button>`}${c.st === 'todo' ? `<button class="ib" data-a="slotok" data-id="${c.r}:${c.c}" aria-label="Уже готово, закрасить синим">${ic('work')}</button>` : ''}</div>`; }).join('') || '<div class="cell"><span class="mut">Впереди нет незакрытых задач.</span></div>'}</div>${L.filter(c => c.st !== 'done').length > 8 && !v.more ? '<button class="btn g full" data-a="more" style="margin-top:12px">Показать всё</button>' : ''}`}</section>` : ''}
    <section><h2>Идеи <b>команды</b></h2><div class="row" style="margin-bottom:14px"><button class="btn" data-a="mkplan" ${v.wait ? 'disabled' : ''}>${v.wait ? 'Малика думает…' : 'Предложить на неделю'}</button><button class="chip" data-a="addplan">${ic('plus', 18)}Своя тема</button>${pl.some(x => !x.ok) ? `<button class="chip" data-a="okall">Одобрить все (${pl.filter(x => !x.ok).length})</button>` : ''}${!t && pl.some(x => x.ok && !x.sent) ? `<button class="chip" data-a="sendplan" ${v.send ? 'disabled' : ''}>${v.send ? 'Отправляю…' : 'Отправить в таблицу'}</button>` : ''}${!t && P(pr).sheetId ? `<a class="chip" style="text-decoration:none" href="https://docs.google.com/spreadsheets/d/${esc(P(pr).sheetId)}/edit" target="_blank" rel="noopener">Открыть таблицу</a>` : ''}</div>
    ${pl.length ? `<div class="list two">${pl.map(x => `<div class="pc"><div><span class="tag">${esc(nice(x.date))}, ${esc(KIND[x.kind] || 'Рилс').toLowerCase()}</span> <span class="tag ${x.ok ? 'ok' : 'dr'}">${x.slot ? 'Место в таблице: ' + esc(nice(x.slot.date)) : x.sent ? 'В таблице' : x.ok ? 'Одобрено' : 'Черновик'}</span><h3>${esc(x.topic)}</h3>${x.hook ? `<p>${esc(x.hook)}</p>` : ''}<p class="mut">${esc(x.goal || '')}</p><div class="acts">${x.work && S.works[x.work] ? `<button class="chip" data-a="work" data-id="${x.work}">Открыть работу</button>` : x.ok ? `<button class="btn" data-a="fromplan" data-id="${x.id}">Отдать команде</button>` : `<button class="btn" data-a="okplan" data-id="${x.id}">Одобрить</button>`}<button class="chip" data-a="editplan" data-id="${x.id}">Изменить</button></div></div></div>`).join('')}</div>` : `<p class="note">Команда предложит темы, вы одобрите нужные.${t ? ' Одобренная тема займёт место, где в таблице уже стоит такая задача.' : ''}</p>`}</section>${banner()}</div>`;
  },
  team() {
    const ch = all('chats').filter(c => c.msgs?.length && c.project !== 'office').sort((a, b) => b.updated - a.updated).slice(0, 4);
    return `<div class="w"><div class="head"><h1>Команда</h1></div><div class="row" style="margin-bottom:16px">${pick('pt', v.project)}<button class="chip" data-a="go" data-id="projects">${ic('folder', 18)}Проекты</button><button class="chip" data-a="go" data-id="learn">Обучение</button><button class="chip" data-a="install">Установить</button></div>${ch.length ? `<div class="group" style="margin-bottom:14px">${ch.filter(c => A[c.agent]).map(c => `<button class="cell" data-a="chat" data-id="${c.agent}" data-p="${esc(c.project)}">${pic(c.agent)}<span class="tx"><h3>${nm(c.agent)}</h3><span class="mut">${esc(P(c.project).name)}: ${esc(c.msgs[c.msgs.length - 1].t.replace(/[#*]/g, '').slice(0, 60))}</span></span></button>`).join('')}</div>` : ''}<div class="group">${CREW.map(c => { const a = face(c[0], v.project); return `<button class="cell" data-a="chat" data-id="${a}">${pic(a)}<span class="tx"><h3>${c[1]}</h3><span class="tag">${c[2]}</span><span class="mut two">${c[5]}</span></span>${ic('next', 20)}</button>`; }).join('')}</div></div>`;
  },
  projects() {
    return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="team" aria-label="Назад">${ic('back')}</button><h1>Проекты</h1><button class="btn" data-a="addproj">${ic('plus', 20)}Новый</button></div><p class="mut" style="margin:0 4px 14px">Команда читает паспорт проекта перед каждой задачей. Данные разных проектов не смешиваются.</p><div class="group">${projects().map(p => `<button class="cell" data-a="proj" data-id="${esc(p.id)}">${plogo(p.id)}<span class="tx"><h3>${esc(p.name)}</h3><span class="mut">${{ blog: 'Личный блог', client: 'Клиент', once: 'Разовый заказ' }[p.kind] || 'Клиент'}</span></span>${ic('next', 20)}</button>`).join('')}</div>${banner()}</div>`;
  },
  proj() {
    const p = S.projects[v.id]; if (!p) return V.projects(); const t = draft.pass ?? p.passport;
    return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="projects" aria-label="Назад">${ic('back')}</button><h1>${esc(p.name)}</h1></div><div class="plg">${plogo(v.id)}<label class="chip">Сменить логотип<input type="file" id="lg" accept="image/*" hidden></label></div>${v.edit ? `<textarea class="f" id="pass" style="min-height:55vh" aria-label="Паспорт проекта">${esc(t)}</textarea><div class="acts"><button class="btn" data-a="savepass">Сохранить</button><button class="btn g" data-a="nopass">Отмена</button></div>` : `<div class="acts" style="margin:0 0 16px"><button class="btn" data-a="usep">Дать задачу</button><button class="btn g" data-a="editpass">Изменить паспорт</button>${((m) => m ? `<a class="btn g" href="https://www.instagram.com/${m[1]}/" target="_blank" rel="noopener">${ic('insta', 20)}@${m[1]}</a>` : '')(/@([a-z0-9_.]*[a-z0-9_])/i.exec(p.passport || ''))}</div><button class="cell pcell" data-a="settable">${pic('blog-kontent-plan')}<span class="tx"><h3>Таблица плана</h3><span class="mut">${tid(v.id) ? 'Подключена, нажмите, чтобы сменить' : 'Не подключена'}</span></span>${ic('next', 20)}</button><p class="cap">Готовые файлы</p><div class="group" style="margin-bottom:14px">${['Сторис', 'Рилс', 'Публикации'].map((n, i) => `<a class="cell" href="${DRIVE_URL}${esc(p.sub?.[n] || p.drive || DRIVE)}" target="_blank" rel="noopener">${pic(['storismeyker', 'blog-raskadrovshchik', 'blog-dizayner'][i])}<span class="tx"><h3>${n}</h3><span class="mut">${p.sub?.[n] ? 'Папка на Google Диске' : 'Папка появится с первым файлом'}</span></span>${ic('next', 20)}</a>`).join('')}</div><div class="md box">${md(p.passport || 'Паспорт пуст. Нажмите «Изменить паспорт» и напишите, что это за проект.')}</div>`}</div>`;
  },
  studio() {
    const ds = all('designs').sort((a, b) => b.at - a.at), L = live.studio;
    return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="home" aria-label="Назад">${ic('back')}</button><h1>Дизайн</h1>${plogo(v.project)}</div>
    ${L ? `<div class="next making"><div class="crew"><span class="now">${pic('blog-dizayner')}</span></div><h2 id="lst">Ситора рисует</h2><p class="mut">Обычно это одна-две минуты. Не закрывайте приложение.</p><span class="bar"><i id="lbar" style="width:4%"></i></span><button class="btn g" data-a="haltd">Остановить</button></div>`
    : `<form class="ask flat" data-f="design"><textarea id="dt" rows="2" aria-label="Что нарисовать" placeholder="Например: утро в офисе, запах кофе. Текст: Кофе остыл">${esc(draft.dt)}</textarea><div class="seg">${Object.entries(SIZE).map(([k, x]) => `<button type="button" data-a="dsize" data-id="${k}" aria-pressed="${v.size === k || (!v.size && k === 'post')}">${x[2]}</button>`).join('')}</div>
      <div class="tabs in">${MOOD.map(m => `<button type="button" class="chip" data-a="mood" data-id="${m}" aria-pressed="${v.mood === m}">${m}</button>`).join('')}</div>
      <div class="row">${pick('dp', v.project)}<label class="chip">${ic('photo', 18)}${draft.dimg ? 'Фото добавлено' : 'Своё фото'}<input type="file" id="di" accept="image/*" hidden></label></div><button class="btn full">Создать дизайн</button></form>`}
    ${ds.length ? `<p class="cap">Ваши работы</p><div class="gal">${ds.map(d => `<button data-a="design" data-id="${d.id}"><img src="${svgUrl(d)}" alt="${esc(d.title)}" style="aspect-ratio:${d.w}/${d.h}"><span>${esc(d.title)}</span></button>`).join('')}</div>` : ''}${banner()}</div>`;
  },
  design() {
    const d = S.designs[v.id]; if (!d) return V.studio();
    return `<div class="w dz"><div class="top"><button class="ib" data-a="go" data-id="studio" aria-label="Назад">${ic('back')}</button><h1>${esc(d.title)}</h1></div><img class="big" src="${svgUrl({ ...d, id: v.id })}" alt="${esc(d.title)}" style="aspect-ratio:${d.w}/${d.h}"><div class="acts" style="justify-content:center">${d.drive ? `<a class="btn" href="${DRIVE_URL}${esc(P(d.project).sub?.[SUB[d.kind]] || P(d.project).drive || DRIVE)}" target="_blank" rel="noopener">Открыть папку</a>` : `<button class="btn" data-a="keep" ${v.send ? 'disabled' : ''}>${v.send ? 'Сохраняю…' : 'Одобрить и сохранить'}</button>`}<button class="btn g" data-a="png">Скачать</button><button class="btn g" data-a="redo">Изменить</button><button class="btn t" data-a="deld">Удалить</button></div><p class="mut" style="text-align:center;margin-top:12px">${d.drive ? `Сохранено: Google Диск, ${esc(P(d.project).name)}, ${SUB[d.kind]}.` : `После одобрения попадёт в Google Диск: ${esc(P(d.project).name)}, ${SUB[d.kind]}.`} Сохраняется картинка, движение видно только здесь.</p></div>`;
  },
  comp() {
    const rs = all('reports').filter(x => !x.type).sort((a, b) => b.at - a.at), L = live.comp;
    return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="home" aria-label="Назад">${ic('back')}</button><h1>Аналитика</h1></div>
    ${L ? `<div class="next making"><div class="crew"><span class="now">${pic('konkurenty')}</span></div><h2>Ищем и сравниваем</h2><button class="btn g" data-a="haltc">Остановить</button><div class="md live" id="live">${md(L.text || 'Открываю источники…')}</div></div>`
    : `<form class="ask flat" data-f="comp"><input class="f" id="cn" aria-label="Ниша" placeholder="Ниша: двери, кафе, таргетолог" value="${esc(draft.cn)}"><input class="f" id="cc" aria-label="Город" placeholder="Страны: топ в мире, США, Турция" value="${esc(draft.cc ?? 'Топ в мире')}"><input class="f" id="ca" aria-label="Аккаунты" placeholder="Аккаунты, если знаете: @…, @…" value="${esc(draft.ca)}"><button class="btn full">Разобрать конкурентов</button><p class="mut">${canWeb ? 'Поиск по открытым источникам. Instagram без входа часто закрыт, поэтому цифры профилей лучше присылать скриншотом Аналитику.' : 'Поиск включится, когда приложение открыто в Claude.'}</p></form>`}
    ${rs.length ? `<p class="cap">Готовые разборы</p><div class="group">${rs.map(x => `<button class="cell" data-a="report" data-id="${x.id}">${pic('konkurenty')}<span class="tx"><h3>${esc(x.title)}</h3><span class="mut">${esc(nice(x.day))}</span></span>${ic('next', 20)}</button>`).join('')}</div>` : ''}${banner()}</div>`;
  },
  report() {
    const x = S.reports[v.id]; if (!x) return V.comp();
    return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="comp" aria-label="Назад">${ic('back')}</button><h1>${esc(x.title)}</h1></div><div class="md box">${md(x.text)}</div><div class="acts"><button class="btn" data-a="cprep">Скопировать</button><button class="btn t" data-a="delrep">Удалить</button></div></div>`;
  },
  chat() {
    const a = A[v.id], c = S.chats[v.id + '--' + v.project]?.msgs || [], L = live.chat;
    return `<div class="chat"><div class="top"><button class="ib" data-a="go" data-id="team" aria-label="Назад">${ic('back')}</button>${pic(v.id)}<div class="sp"><h3>${nm(v.id)}</h3><span class="mut">${esc(rl(v.id))}, ${esc(P(v.project).name)}</span></div>${canTalk() ? `<button class="ib ${talk ? 'on' : ''}" data-a="talk" aria-pressed="${talk}" aria-label="Отвечать голосом">${ic('vol')}</button>` : ''}${c.length ? `<button class="ib" data-a="clear" aria-label="Новый чат">${ic('plus')}</button>` : ''}</div>
    <div class="msgs" id="ms">${c.length || L ? '' : `<div class="hi">${pic(v.id)}<h2>${nm(v.id)}</h2><span class="tag">${esc(rl(v.id))}</span><p class="mut">${esc(CREW.find(c => c[0] === slot(v.id))?.[5] || a.when)}</p><div class="acts">${a.ask.map(q => `<button class="chip" data-a="quick" data-id="${esc(q)}">${esc(q)}</button>`).join('')}</div></div>`}${c.map((m, i) => m.r === 'me' ? `<div class="me">${esc(m.t)}</div>` : `<div class="ai"><div class="md">${md(m.t)}</div><div class="acts">${canTalk() ? `<button class="chip" data-a="hear" data-id="${i}">${ic(saying === i ? 'stop' : 'vol', 18)}${saying === i ? 'Стоп' : 'Послушать'}</button>` : ''}<button class="chip" data-a="cpmsg" data-id="${i}">Скопировать</button><button class="chip" data-a="tojob" data-id="${i}">Сделать работой</button></div></div>`).join('')}${L ? `<div class="ai"><div class="md live" id="live">${md(L.text || 'Думаю…')}</div></div>` : ''}</div>
    ${draft.img ? `<div style="padding:8px 12px 0"><div class="file"><span>${esc(draft.img.name)}</span><button class="ib" data-a="noimg" aria-label="Убрать картинку">${ic('x', 18)}</button></div></div>` : ''}
    <form class="comp" data-f="msg">${canImg ? `<label class="ib" aria-label="Добавить картинку">${ic('photo')}<input type="file" id="im" accept="image/*" hidden></label>` : ''}${canEar() ? `<button type="button" class="ib" data-a="mic" data-id="q" aria-label="Сказать голосом">${ic('mic')}</button>` : ''}<textarea id="q" rows="1" aria-label="Сообщение" placeholder="Напишите задачу">${esc(draft.q)}</textarea>${L ? `<button type="button" class="send" data-a="haltchat" aria-label="Остановить">${ic('stop')}</button>` : `<button class="send" aria-label="Отправить">${ic('send')}</button>`}</form></div>`;
  }
};
let up$ = false;
function draw(force) {
  const e = document.activeElement; if (!force && e && $('#m').contains(e) && /^(TEXTAREA|SELECT)$/.test(e.tagName)) { dirty = true; return; }
  dirty = false; if (document.body.dataset.s !== v.s) { document.body.dataset.in = v.s; clearTimeout(draw.t); draw.t = setTimeout(() => delete document.body.dataset.in, 1300); } document.body.dataset.s = v.s; const m = $('#m'), y = m.scrollTop;
  const st = $('.strip')?.scrollLeft || 0; if (v.s === 'office') { if (!$('#o3')) { m.innerHTML = V.office(); mount(); } } else { if (of) { of.o?.dispose(); of = null; } m.innerHTML = V[v.s](); } if ($('.strip')) $('.strip').scrollLeft = st; if (v.s === 'plan' || v.s === 'ready') loadTable(v.project);
  m.scrollTop = v.y0 ? 0 : y; v.y0 = 0; sync();
  const n = works().filter(w => w.stage === 'shoot' || w.stage === 'approve').length, cur = { work: 'works', proj: 'team', projects: 'team', chat: 'team', studio: 'home', design: 'home', comp: 'home', report: 'home', boss: 'home', copy: 'home', ctext: 'home', prompt: 'home', ptext: 'home', arch: 'home', office: 'home', learn: 'team' }[v.s] || v.s;
  $('#n').innerHTML = [['home', 'Главная', 'home'], ['works', 'Работы', 'work'], ['ready', 'Готовое', 'folder'], ['plan', 'План', 'plan'], ['team', 'Команда', 'team']].map(([k, t, i]) => `<button data-a="go" data-id="${k}" ${cur === k ? 'aria-current="page"' : ''}>${ic(i)}${t}${k === 'works' && n ? `<em>${n}</em>` : ''}</button>`).join('');
  const lg = $('.logos'), on = lg?.querySelector('[aria-pressed=true]'); if (on && !lg.scrollLeft) lg.scrollLeft = Math.max(0, on.offsetLeft - lg.clientWidth / 2);
  if (v.s === 'chat' || v.s === 'boss') { const b = $('#ms'); b.scrollTop = b.scrollHeight; }
}
const paint = id => { sync(); const e = $('#live'); if (!e || !live[id] || (id === 'chat' ? v.s !== 'chat' : v.s !== 'work' || v.id !== id)) return; e.innerHTML = md(live[id].text); if (id === 'chat') { const b = $('#ms'); if (b.scrollHeight - b.scrollTop - b.clientHeight < 160) b.scrollTop = b.scrollHeight; } };
const nav = (s, o = {}) => { hush(); v = { project: v.project, kind: v.kind, f: v.f, s, ...o, y0: 1 }; delete draft.pass; draw(true); };

// ---------- офис: карта и живые люди
const SAY = { idea: 'Ищу идею', script: 'Пишу сценарий', check: 'Проверяю', shots: 'План съёмки', copy: 'Пишу подпись', post: 'Собираю пакет', design: 'Собираю макет' };
let of = null, demo = 0, mod3 = null; const calmMotion = matchMedia('(prefers-reduced-motion:reduce)');
async function mount() {
  const me = of = { key: '', at: '' }; const fail3 = t => { const e = $('#oload'); if (e) { e.hidden = false; e.textContent = t; } };
  try { mod3 ||= await import('./office3d.js?v=261227-2056'); } catch { return fail3('Офис не загрузился. Проверьте интернет и откройте ещё раз'); }
  if (of !== me || !$('#o3')) return; const lay = $('#ol'), who = {}, names = Object.fromEntries([['nasim', 'Насим', 'Глава', 'nasim'], ...CREW.map(c => [c[0], c[1], c[2], c[3]])].map(c => [c[0], c]));
  lay.innerHTML = Object.keys(mod3.SEAT).map(k => `<button class="who" data-k="${k}" data-a="see" data-id="${k}" aria-label="${names[k][1]}, ${names[k][2]}"><b>${names[k][1]}</b><i>${names[k][2]}</i><u></u></button>`).join(''); lay.querySelectorAll('.who').forEach(e => who[e.dataset.k] = e);
  $('.cams').innerHTML = Object.entries(mod3.CAMS).map(([k, c]) => `<button class="chip" data-a="cam" data-id="${k}" aria-pressed="${k === 'all'}">${c[0]}</button>`).join('');
  const tick = o => { const far = o.h / o.v.d < 42 && o.w < 700; if (me.far !== far) { me.far = far; lay.classList.toggle('far', far); for (const k in who) who[k]._w = who[k]._h = 0; } // подписи над людьми, без наложений
    const L = []; for (const k in who) { const p = o.scr(k), e = who[k]; if (!p || p[1] > o.h - 128 || p[1] < 96) { e.style.opacity = 0; e.style.pointerEvents = 'none'; continue; } L.push({ e, x: p[0], y: p[1], z: p[2], w: e._w ||= e.offsetWidth || 80, h: e._h ||= e.offsetHeight || 34 }); }
    L.sort((a, b) => b.y - a.y); const done = []; for (const l of L) { let y = l.y; for (let n = 0; n < 6; n++) { const c = done.find(d => Math.abs(d.x - l.x) < (d.w + l.w) / 2 && y > d.Y - d.h && y - l.h < d.Y); if (!c) break; y = c.Y - c.h - 2; } l.Y = y; done.push(l); l.e._y = l.e._y === undefined ? y : l.e._y + (y - l.e._y) * .25; l.e.style.transform = `translate(${l.x.toFixed(1)}px,${l.e._y.toFixed(1)}px) translate(-50%,-100%)`; l.e.style.opacity = 1; l.e.style.pointerEvents = ''; l.e.style.zIndex = 1000 - l.z * 900 | 0; }
    const t = new Date().toLocaleTimeString('ru-RU'); if (me.t !== t) { me.t = t; const c = $('#ct'); if (c) c.textContent = t; }
  };
  try { me.o = new mod3.Office($('#o3'), { tick, tap: k => act.see(k), moved: () => $('#tr')?.setAttribute('aria-pressed', 'false') }); } catch { return fail3('Телефон не смог включить 3D. Остальное приложение работает как обычно'); }
  me.who = who; me.names = names; $('#oload').hidden = true; sync();
}
// кто сейчас правда занят: только настоящие запросы к ИИ
function busyNow() {
  if (demo) return demo.now ? [demo.now] : []; const o = [];
  if (busy && live[busy]) { const w = S.works[busy]; if (w) { const a = flow(w).find(x => x[0] === live[busy].k)[1]; o.push({ k: slot(a), t: SAY[live[busy].k], line: w.title, id: busy }); } }
  if (live.boss) o.push({ k: 'dir', t: 'Раздаю задачи', line: 'Фаррух разбирает поручение', go: 'boss' });
  if (live.studio) { const i = Math.min(2, live.studio.text.length / 3500 | 0); o.push({ k: 'design', t: ['Ищу идею', 'Рисую сцену', 'Добавляю движение'][i], line: 'Студия рисует макет', go: 'studio' }); }
  if (live.comp) o.push({ k: 'data', t: 'Изучаю конкурентов', line: 'Разбор конкурентов', go: 'comp' });
  if (live.copy) o.push({ k: 'copy', t: 'Пишу варианты', line: 'Тексты профиля', go: 'copy' });
  if (v.wait || live.plan) o.push({ k: 'plan', t: 'Составляю план', line: 'Контент-план на неделю', go: 'plan' });
  if (live.chat) o.push({ k: slot(live.chat.agent || 'direktor'), t: 'Отвечаю вам', line: nm(live.chat.agent) + ' отвечает в чате' });
  if (live.prompt) o.push({ k: 'prompt', t: 'Пишу промт', line: 'Промт для нейросети', go: 'prompt' });
  if (live.arch) o.push({ k: 'arch', t: 'Сохраняю на Диск', line: 'Архив сохраняет готовое', go: 'arch' });
  if (live.table) o.push({ k: 'plan', t: 'Смотрю таблицу', line: 'Планировщик читает таблицу', go: 'plan' });
  if (live.one) o.push({ k: slot(live.one.agent), t: 'Готовлю ответ', line: nm(live.one.agent) + ' выполняет поручение' });
  return o.filter((x, i) => o.findIndex(y => y.k === x.k) === i);
}
function sync() {
  if (!of?.o || v.s !== 'office') return; const L = busyNow(), n = L[0], wait = works().filter(w => w.stage === 'shoot' || w.stage === 'approve').length, w = busy && S.works[busy], ok = demo ? demo.ok : w ? flow(w).filter(([k]) => w.steps?.[k]).map(x => slot(x[1])) : [];
  of.o.state(L, ok); for (const k in of.who) { const e = of.who[k], x = L.find(y => y.k === k), t = x ? x.t : k === 'nasim' && wait ? 'Ждут вас: ' + wait : ''; e.classList.toggle('now', !!x); e.classList.toggle('note', k === 'nasim' && !!wait); e.classList.toggle('ok', ok.includes(k) && !x); const u = e.querySelector('u'); if (u.textContent !== t) { u.textContent = t; e._w = e._h = 0; } }
  const key = n ? n.k + (n.id || n.line) : ''; if (key !== of.key) { const was = of.at; of.key = key; of.at = n?.k || ''; if (n && was && was !== n.k) of.o.hand(was, n.k); }
  const tx = n ? n.line + (queue.length ? `, в очереди ещё ${queue.length}` : '') : wait ? 'Команда свободна, ждёт вас' : 'Команда свободна'; $('#oft').textContent = tx; $('.dot').classList.toggle('on', !!n); $('.demo').hidden = !!n;
}
const camOn = (k, name) => { $('#cn').textContent = name; document.querySelectorAll('.cams .chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === k)); };
async function showDemo() {
  if (demo || busy || !of?.o) return; const f = flow({ project: v.project, kind: 'reel', cr: 1 }), z = ms => new Promise(ok => setTimeout(ok, ms)), line = 'Это показ, не настоящая работа', o = of.o;
  demo = { now: { k: 'dir', t: 'Раздаю задачу', line }, ok: [] }; o.view('all'); camOn('all', 'Весь офис'); sync(); await z(2600);
  for (let i = 0; i < f.length && of?.o === o; i++) { demo = { now: { k: slot(f[i][1]), t: SAY[f[i][0]], line, id: i }, ok: f.slice(0, i).map(x => slot(x[1])) }; sync(); await z(4200); }
  demo = 0; if (of) { of.key = ''; of.at = ''; } sync();
}

// ---------- Планировщик: таблицы Насима. Красит только ячейку с готовой задачей, текст и места не меняет
const TABLES = KN.tables;
const TB = {}, tid = p => S.projects[p]?.table || TABLES[p] || '', COLS = { сторис: ['story', 'Сторис'], reels: ['reel', 'Reels'], рилс: ['reel', 'Reels'], публикация: ['post', 'Публикация'], тикток: ['reel', 'ТикТок'] };
const load1 = x => { const p = typeof x.payload === 'string' ? JSON.parse(x.payload) : x.payload || x; return p.content?.sheets ? p.content : p; };
const tone = c => { if (!c) return 'todo'; const [r, g, b] = [c.red || 0, c.green || 0, c.blue || 0]; return g > .6 && r < .45 && b < .45 ? 'done' : b > .6 && r < .45 ? 'ready' : 'todo'; };
const dt = s => { const m = /(\d{1,2})\D(\d{1,2})\D(\d{2,4})/.exec(s || ''); return m ? `${m[3].length === 2 ? '20' + m[3] : m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}` : ''; };
const FLD = ['sheets.properties.sheetId', 'sheets.properties.title', 'sheets.data.rowData.values.formattedValue', 'sheets.data.rowData.values.effectiveFormat.backgroundColor'];
async function loadTable(pr, force) {
  const id = tid(pr); if (!id || !mcp || TB[pr]?.load || (!force && TB[pr]?.id === id && Date.now() - TB[pr].at < 120000)) return; const old = TB[pr]; TB[pr] = { ...old, load: !old?.cells, id, at: Date.now() }; live.table = 1;
  try {
    const x = load1(await mcp.callTool('Google Sheets', 'get_spreadsheet', { spreadsheetId: id, ranges: ['A1:H120'], includeGridData: true, fields: FLD })), sh = x.sheets.find(q => q.data?.[0]?.rowData?.[0]?.values?.some(c => /дата/i.test(c.formattedValue || ''))) || x.sheets[0], rows = sh.data[0].rowData || [], hd = (rows[0]?.values || []).map(c => COLS[(c.formattedValue || '').trim().toLowerCase()]), cells = [];
    rows.forEach((q, r) => { const d = dt(q.values?.[0]?.formattedValue); if (!r || !d) return; hd.forEach((h, c) => { const y = q.values[c], text = (y?.formattedValue || '').trim(); if (h && text) cells.push({ r, c, kind: /карусел/i.test(text) ? 'carousel' : h[0], col: h[1], date: d, text, st: tone(y.effectiveFormat?.backgroundColor) }); }); });
    TB[pr] = { id, tab: sh.properties.sheetId, name: sh.properties.title, cells: cells.sort((a, b) => a.date.localeCompare(b.date)), at: Date.now() }; setFlag('mcp');
  } catch (e) { TB[pr] = { id, at: Date.now(), err: e?.code === 'server_not_connected' ? 'Google не ответил.' : 'Google не ответил, нажмите «Обновить».' }; }
  delete live.table; if (['plan', 'ready', 'home'].includes(v.s)) draw(); else sync();
}
const cellName = (r, c) => String.fromCharCode(65 + c) + (r + 1);
async function paintCell(pr, q, on = true, back) { // q: место задачи. Перед покраской сверяем, что в ячейке та же задача
  const id = tid(pr); if (!mcp || !id) return false; live.table = 1; sync();
  try {
    const x = load1(await mcp.callTool('Google Sheets', 'get_spreadsheet', { spreadsheetId: id, ranges: [`'${(TB[pr]?.name || q.name || 'Лист1').replace(/'/g, "''")}'!${cellName(q.r, q.c)}`], includeGridData: true, fields: FLD })), y = x.sheets[0].data[0].rowData?.[0]?.values?.[0]; if ((y?.formattedValue || '').trim() !== q.text) throw { code: 'moved' }; if (!back && tone(y.effectiveFormat?.backgroundColor) === 'done') { const g = TB[pr]?.cells?.find(c => c.r === q.r && c.c === q.c); if (g) g.st = 'done'; return true; }
    await mcp.callTool('Google Sheets', 'update_spreadsheet', { spreadsheetId: id, requests: [{ repeatCell: { range: { sheetId: x.sheets[0].properties.sheetId, startRowIndex: q.r, endRowIndex: q.r + 1, startColumnIndex: q.c, endColumnIndex: q.c + 1 }, cell: { userEnteredFormat: { backgroundColor: on === 'done' ? { red: 0, green: 1, blue: 0 } : on ? { red: 0, green: 1, blue: 1 } : { red: 1, green: 1, blue: 1 } } }, fields: 'userEnteredFormat.backgroundColor' } }] });
    const c = TB[pr]?.cells?.find(c => c.r === q.r && c.c === q.c); if (c) c.st = on === 'done' ? 'done' : on ? 'ready' : 'todo'; toast(on ? `В таблице ${on === 'done' ? 'зелёным' : 'синим'}: ${q.text}, ${nice(q.date)}` : 'Цвет убран', on && !back ? 'Вернуть' : '', () => on === 'done' ? unpub(pr, q) : paintCell(pr, q, false)); return true;
  } catch (e) { toast(e?.code === 'moved' ? 'В таблице на этом месте уже другая задача. Нажмите «Обновить»' : 'Таблица не ответила, цвет не поставлен'); return false; } finally { delete live.table; draw(); }
}
const pubOf = q => works().filter(w => w.slot && w.slot.t === q.t && w.slot.r === q.r && w.slot.c === q.c && w.stage === 'done');
const unpub = async (pr, q) => { if (await paintCell(pr, q, true, 1)) { pubOf(q).forEach(w => save('works', w.id, { ...S.works[w.id], pub: 0 })); draw(true); } };
// зелёный: только после «Да, опубликовано» от Насима
const publish = (pr, q) => form('Уже опубликовано?', [], 'Да, закрасить зелёным', async () => { if (await paintCell(pr, q, 'done')) { pubOf(q).forEach(w => save('works', w.id, { ...S.works[w.id], pub: Date.now() })); draw(true); } });
const slotOf = (pr, key) => { const [r, c] = key.split(':').map(Number), x = TB[pr]?.cells?.find(x => x.r === r && x.c === c); return x && { ...x, t: tid(pr), name: TB[pr].name }; };
const freeSlot = (pr, kind, from) => { const used = [...works(), ...all('plan')].filter(x => x.slot?.t === tid(pr)).map(x => x.slot.r + ':' + x.slot.c), L = (TB[pr]?.cells || []).filter(c => c.st === 'todo' && c.date >= day() && !used.includes(c.r + ':' + c.c) && (c.kind === kind || (kind === 'post' && c.kind === 'carousel') || (kind === 'carousel' && c.kind === 'post'))); return L.find(c => c.date >= (from || '')) || L[0]; };
// ---------- Архивщик: всё принятое на Google Диск
const archive = () => [...all('designs').filter(d => d.ok || d.drive).map(d => ({ c: 'designs', id: d.id, title: d.title, project: d.project, sub: SUB[d.kind] || 'Публикации', ok: !!d.drive, at: d.at, svg: svgUrl(d) })), ...works().filter(w => w.stage === 'done').map(w => ({ c: 'works', id: w.id, title: w.title.split('\n')[0], project: w.project, sub: SUB[w.kind], ok: !!w.arc, at: w.updated, who: 'arhivshchik' }))].sort((a, b) => b.at - a.at);
const b64 = t => { const u = new TextEncoder().encode(t); let o = ''; u.forEach(c => o += String.fromCharCode(c)); return btoa(o); };
async function archSync(only) {
  if (!mcp) return toast('Архив работает, когда приложение открыто в Claude'); if (live.arch) return; const L = archive().filter(x => !x.ok && (!only || x.id === only)); if (!L.length) return; live.arch = 1; draw(true); let n = 0;
  for (const x of L) try {
    if (x.c === 'designs') { const d = S.designs[x.id], f = await upDesign(d); save('designs', x.id, { ...S.designs[x.id], ok: 1, drive: f.id }); }
    else { const w = S.works[x.id], f = await gfile({ title: `${day()} ${x.title.slice(0, 60).replace(/[\\/:*?"<>|]/g, '').trim()}.txt`, contentMimeType: 'text/plain', base64Content: b64(`${w.title}\n${P(w.project).name}, ${KIND[w.kind]}\n\n` + flow(w).filter(([k]) => w.steps?.[k]).map(([k, , t]) => `===== ${t} =====\n${w.steps[k]}`).join('\n\n') + (w.result ? `\n\n===== Файл =====\n${w.result}` : '')), parentId: await folder(w.project, SUB[w.kind]), disableConversionToGoogleType: true }); save('works', x.id, { ...S.works[x.id], arc: f.id }); } n++;
  } catch (e) { toast(gerr(e).replace('Одобрение сохранено, отправьте позже', 'Попробуйте ещё раз')); break; }
  delete live.arch; draw(true); if (n) toast('Архив: сохранено ' + n);
}
// ---------- Промтмейкер
const AIS = { nano: ['Nano Banana', 'https://gemini.google.com/app', 'Картинки и правка фото.'], gpt: ['ChatGPT', 'https://chatgpt.com/', 'Картинки с текстом и идеи.'], mj: ['Midjourney', 'https://www.midjourney.com/', 'Атмосферные фоны и сцены.'], veo: ['Veo', 'https://gemini.google.com/app', 'Короткое видео до 8 секунд.'], kling: ['Kling', 'https://klingai.com/', 'Оживить фото, видео из картинки.'], manus: ['Manus', 'https://manus.im/app', 'Сам выполняет большое задание: исследование с интернетом, таблица, презентация, сайт.'] };
// Manus: задание уходит только по кнопке, потому что тратит кредиты Насима. Работает в версии для GitHub
const manusOn = () => !!window.KN?.manus, MST = { running: 'Manus работает', waiting: 'Manus ждёт вас', stopped: 'Готово', error: 'Не получилось' };
const manusUp = (id, o) => { if (S.reports[id]) save('reports', id, { ...S.reports[id], mt: { ...S.reports[id].mt, ...o } }); if (v.s === 'ptext' && v.id === id && document.activeElement?.id !== 'mq') draw(true); };
async function manusPoll(id) {
  const m = S.reports[id]?.mt; if (!m || live['m' + id]) return; live['m' + id] = 1; manusPoll.at = Date.now();
  try { const r = await KN.call('manus_get', { id: m.id }); if (r.st !== m.st || r.text !== m.text || r.files.length !== (m.files || []).length || r.ask !== m.ask) manusUp(id, r); } catch { } delete live['m' + id];
  if (v.s === 'ptext' && v.id === id && S.reports[id]?.mt?.st === 'running') { clearTimeout(manusPoll.t); manusPoll.t = setTimeout(() => manusPoll(id), 10000); }
}
const manusErr = e => toast(/unauth|permission/.test(e?.message) ? 'Ключ Manus не подошёл. Замените его' : /credit|quota|insufficient/i.test(e?.message) ? 'В Manus закончились кредиты' : /rate/.test(e?.message) ? 'Manus просит подождать минуту' : 'Manus не ответил. Проверьте задание в самом Manus, прежде чем отправлять снова');
async function manusRun(id) {
  const x = S.reports[id]; if (!x || live.manus) return; live.manus = 1; draw(true);
  try { const r = await KN.call('manus_run', { text: x.prompt, title: x.title }); manusUp(id, { id: r.id, url: r.url, st: 'running', text: '', files: [], ask: '' }); } catch (e) { manusErr(e); } delete live.manus; draw(true); manusPoll(id);
}
async function manusSay(id, t) { if (!t || live.manus) return; live.manus = 1; try { await KN.call('manus_say', { id: S.reports[id].mt.id, text: t }); $('#mq')?.blur(); manusUp(id, { st: 'running', ask: '' }); } catch (e) { manusErr(e); } delete live.manus; setTimeout(() => manusPoll(id), 4000); }
const manusBox = x => { const m = x.mt; if (m?.st === 'running' && manusOn() && Date.now() - (manusPoll.at || 0) > 9000) setTimeout(() => manusPoll(v.id)); if (!m) return manusOn() ? `<div class="acts"><button class="btn" data-a="manusrun" ${live.manus ? 'disabled' : ''}>${live.manus ? 'Отправляю…' : 'Отправить в Manus'}</button></div><p class="mut" style="margin:10px 4px">Manus выполнит задание сам. Это тратит кредиты вашего аккаунта.</p>` : window.KN ? '<div class="acts"><button class="btn" data-a="manuskey">Подключить Manus</button></div>' : '';
  return `<h2 class="fh">${MST[m.st] || 'Manus работает'}</h2><div class="pc">${m.text ? `<div class="md">${md(m.text)}</div>` : `<p class="mut">${m.st === 'running' ? 'Большое задание может занять долго. Можно закрыть приложение, результат появится здесь.' : 'Откройте задание в Manus, чтобы посмотреть подробности.'}</p>`}${(m.files || []).map(f => `<a class="btn g full" style="margin-top:10px" href="${/^https:/.test(f.url) ? esc(f.url) : '#'}" target="_blank" rel="noopener">${esc(f.name)}</a>`).join('')}<div class="acts"><a class="btn g" href="${/^https:/.test(m.url) ? esc(m.url) : AIS.manus[1]}" target="_blank" rel="noopener">Открыть в Manus</a></div></div>${m.st !== 'running' && manusOn() ? `<form class="ask flat" data-f="manus" style="margin-top:14px"><textarea class="f" id="mq" aria-label="Ответ для Manus" placeholder="${m.ask ? 'Ответьте Manus' : 'Что исправить или продолжить'}"></textarea><button class="btn full">Отправить</button></form>` : ''}`; };
async function makePrompt(ai, project, about, bg) {
  if (!sample) return toast('Алишер пишет, когда приложение открыто в Claude'); if (live.prompt) return; const ctl = new AbortController(); live.prompt = { ctl }; draw(true);
  try {
    const x = await sample.json(system('promtmeker', project) + `\n\nНейросеть: ${AIS[ai][0]} (${AIS[ai][2]})\nНасим просит: ${about}\n\nНапиши один сильный промт. Верни только JSON: {"prompt":"готовый промт, для картинок и видео на английском","ru":"коротко по-русски, что получится","set":"формат, размер и настройки, что приложить"}`, { cache: false, modelTier: 'default', signal: ctl.signal }); if (!x?.prompt) throw { code: 'bad' };
    delete live.prompt; const id = nid(); save('reports', id, { type: 'prompt', ai, project, title: about.split('\n')[0].slice(0, 70), prompt: String(x.prompt), ru: String(x.ru || ''), set: String(x.set || ''), text: String(x.prompt), day: day(), at: Date.now() }); draft.pt = ''; if (bg) draw(); else nav('ptext', { id }); return id;
  } catch (e) { delete live.prompt; draw(true); if (bg) throw e; if (!ctl.signal.aborted) toast(fail(e)); }
}

// ---------- Фаррух: голосовое поручение превращается в задачи
const WHAT = { work: 'Работа', design: 'Дизайн', copy: 'Тексты', comp: 'Конкуренты', plan: 'Контент-план', ask: 'Вопрос', prompt: 'Промт' };
const job = t => {
  const w = t.what === 'work' && S.works[t.ref], f = w ? flow(w) : null, c = f?.find(([k]) => !w.steps?.[k]), who = w ? (c ? c[1] : 'kontroler') : t.agent || 'direktor';
  const st = t.what === 'work' ? !w ? 'Удалено' : w.stage !== 'prep' ? STAGE[w.stage] : live[t.ref] ? nm(who) + ' делает' : queue.includes(t.ref) ? 'В очереди' : 'Остановлено' : t.err ? 'Не получилось' : t.done ? 'Готово' : 'В работе';
  return `<button class="cell" ${t.what === 'work' ? `data-a="work" data-id="${esc(t.ref)}"` : t.done && t.open ? `data-a="jump" data-id="${esc(t.open)}"` : 'data-a="none"'}><span class="two">${pic(who)}${P(t.project).logo ? plogo(t.project) : ''}</span><span class="tx"><h3>${esc(t.title)}</h3><span class="mut">${esc(P(t.project).name)}, ${esc(t.what === 'work' ? KIND[t.kind] : WHAT[t.what]).toLowerCase()}</span><br><span class="mut">${w ? f.map(x => nm(x[1])).filter((x, i, a) => a.indexOf(x) === i).join(', ') : full(who)}</span><br><span class="tag ${t.done || w?.stage === 'done' ? 'ok' : t.err ? 'no' : ''}">${st}</span></span>${ic('next', 20)}</button>`;
};
const OKEY = 'direktor--office', office = list => save('chats', OKEY, { agent: 'direktor', project: 'office', msgs: list.slice(-40), updated: Date.now() }), omsgs = () => S.chats[OKEY]?.msgs || [];
const mark = (id, o) => { office(omsgs().map(m => m.tasks ? { ...m, tasks: m.tasks.map(t => t.id === id ? { ...t, ...o } : t) } : m)); draw(); };
async function order(text, spoken) {
  text = text.trim(); if (!text || live.boss) return; if (!sample) { draft.bq = text; draw(true); return knClaude(); }
  const old = omsgs(), ctl = new AbortController(); draft.bq = ''; office([...old, { r: 'me', t: text }]); live.boss = { ctl }; if (v.s !== 'boss') nav('boss'); else draw(true);
  const ps = projects().map(p => `${p.id} = ${p.name}${p.kind === 'blog' ? ' (личный блог Насима)' : ''}`).join('\n'), ws = works().filter(w => w.stage !== 'done').slice(0, 15).map(w => `- ${w.title.split('\n')[0].slice(0, 80)} | ${P(w.project).name} | ${STAGE[w.stage]}`).join('\n') || 'нет';
  const prompt = `${know('direktor').trim()}\nТы Фаррух, Директор AI-команды Насима. Он SMM-специалист и говорит голосом: возможны ошибки распознавания, смесь русского и таджикского, мысли вперемешку. Пойми смысл, запиши задачи и реши, кто что делает. Сегодня ${day()}.
Проекты (id = название):\n${ps}
Сейчас в работе:\n${ws}
<прошлый разговор>\n${old.slice(-6).map(m => (m.r === 'me' ? 'Насим: ' : 'Ты: ') + m.t.slice(0, 1500)).join('\n')}\n</прошлый разговор>
<поручение>\n${text}\n</поручение>
Виды задач (what):
- work: контент под ключ, kind: reel, carousel, post или story. Дальше цепочка сама: идея, сценарий, проверка, план съёмки, подпись, пакет.
- design: картинка сейчас, kind: post, story, cover, logo или high (хайлайт).
- copy: только тексты, kind: profile (имя после ника и биография) или caption (подпись).
- comp: разбор конкурентов, поля title (ниша) и city.
- plan: контент-план на неделю.
- prompt: промт для нейросети, kind: nano (Nano Banana, картинки), gpt, mj, veo или kling (видео), manus (если Насим называет Manus или нужно большое исследование с таблицей, презентация, сайт).
- ask: один сотрудник отвечает на вопрос или делает маленький кусок, поле agent из списка: ${CREW.slice(1).map(c => c[3] === c[4] ? c[3] : `${c[3]} (блог) или ${c[4]} (клиент)`).join(', ')}.
Правила. Одна мысль = одна задача, не больше 6. В title пиши полное задание со всеми деталями Насима: сотрудник поручение не слышал. Ничего не добавляй от себя: цены, акции, сроки только из его слов. Проекты не смешивай. Если проект в словах не назван и из разговора не ясен, не создавай эту задачу, а задай один вопрос в question. Если он просто спрашивает (что готово, что ждёт), ответь в say, задач не создавай. Публиковать, отправлять клиентам, платить и удалять ты не можешь: скажи, что для публикации нужно его «да» в чате Claude на компьютере, а материал команда подготовит.${window.KN ? '' : ' Вся команда уже думает через Claude: ключи и другие нейросети подключать не нужно, не проси об этом и не предлагай.'} ОБУЧЕНИЕ. Если Насим учит, объясняет, как надо работать, или говорит «запомни», «всегда», «никогда», это уроки, а не задачи. Разбери его рассказ на короткие ясные правила его словами, ничего не добавляя, и положи в lessons: who = список ключей тех, кому это нужно в работе (${CREW.map(c => `${c[0]} = ${c[1]}, ${c[2]}`).join('; ')}; all = всем; съёмка и сценарий = script), project = id, если урок только про один проект, иначе пусто, rule = правило, replaces = код старого урока, если новый его меняет. Задач из обучения не создавай, в say скажи, кого чему научил, и задай один уточняющий вопрос, если чего-то не хватает. Уже выучено:\n${lessonList() || 'пока ничего'}\nЕсли просит открыть раздел, поле open: works, plan, office, ready, learn, studio, prompt, copy, comp, arch, team, projects.
say: живая короткая речь по-русски на «вы», 1–3 фразы, назови, кто за что взялся. Команда: ${CREW.map(c => `${c[1]} (${c[2]}: ${c[5].toLowerCase()})`).join('; ')}.
Верни только JSON: {"say":"","question":"","open":"","tasks":[{"what":"","kind":"","project":"id","title":"","agent":"","city":""}],"lessons":[{"who":[],"project":"","rule":"","replaces":""}]}`;
  try {
    const x = await sample.json(prompt, { cache: false, modelTier: 'default', signal: ctl.signal }); delete live.boss; const lost = [];
    const ts = (Array.isArray(x?.tasks) ? x.tasks : []).slice(0, 6).map(t => { const o = { id: nid(), what: WHAT[t.what] ? t.what : 'work', kind: String(t.kind || ''), project: String(t.project || ''), title: String(t.title || '').trim(), agent: String(t.agent || ''), city: String(t.city || '') }; if (!o.title && o.what === 'plan') o.title = 'План на неделю'; return o; }).filter(o => { if (o.what === 'comp' && !S.projects[o.project]) o.project = 'blog'; if (o.title && S.projects[o.project]) return true; lost.push(o.title); return false; });
    ts.forEach(o => { const b = isBlog(o.project); if (o.what === 'work') { if (!KIND[o.kind]) o.kind = 'reel'; o.ref = create(o.title, o.project, o.kind); } else if (o.what === 'ask') { if (!A[o.agent] || o.agent === 'direktor' || (/^blog-/.test(o.agent) && !b) || (/^klient-/.test(o.agent) && b && A[o.agent].team === 'klient')) o.agent = b ? 'blog-scenarist' : 'klient-strateg'; } else o.agent = { design: 'blog-dizayner', copy: 'kopirayter', comp: 'konkurenty', prompt: 'promtmeker', plan: b ? 'blog-kontent-plan' : 'klient-menedzher' }[o.what]; });
    const say = [x?.say, x?.question || (lost.length ? 'Для какого проекта: ' + lost.filter(Boolean).join('; ') + '?' : '')].filter(Boolean).map(String).join('\n\n') || 'Не понял поручение. Скажите ещё раз, пожалуйста.';
    const ls = learn(x?.lessons); office([...omsgs(), { r: 'ai', t: say, tasks: ts, lessons: ls }]); draw(true);
    if (spoken || talk) speak(say, 'direktor', 'boss');
    ts.filter(o => o.what === 'work').forEach(o => go(o.ref, 1)); ts.filter(o => o.what !== 'work').forEach(o => side = side.then(() => run1(o)));
    if (!ts.length && V[x?.open] && ['ready', 'learn', 'works', 'plan', 'office', 'studio', 'prompt', 'copy', 'comp', 'arch', 'team', 'projects'].includes(x.open)) nav(x.open);
  } catch (e) { delete live.boss; if (!ctl.signal.aborted) { draft.bq = text; toast(fail(e)); } draw(true); }
}
let side = Promise.resolve();
async function run1(o) {
  try {
    let open = '';
    if (o.what === 'design') { const id = await makeDesign(o.title, null, { project: o.project, kind: SIZE[o.kind] ? o.kind : 'post' }); open = id && 'design:' + id; }
    if (o.what === 'comp') { const id = await makeComp(o.title, o.city || 'топ в мире', '', 1); open = id && 'report:' + id; }
    if (o.what === 'copy') { const id = await makeCopy(o.kind === 'caption' ? 'caption' : 'profile', o.project, o.title, 1); open = id && 'ctext:' + id; }
    if (o.what === 'prompt') { const id = await makePrompt(AIS[o.kind] ? o.kind : 'nano', o.project, o.title, 1); open = id && 'ptext:' + id; }
    if (o.what === 'plan') open = await makePlan(o.project, o.title) && 'plan:' + o.project;
    if (o.what === 'ask') { live.one = { agent: o.agent }; draw(); const key = o.agent + '--' + o.project; const t = await ask(o.agent, o.project, `Насим просит: ${o.title}\n\nСделай сразу, до 350 слов.`, { web: canWeb && (o.agent === 'blog-analitik' || o.agent === 'konkurenty') }); save('chats', key, { agent: o.agent, project: o.project, msgs: [...(S.chats[key]?.msgs || []), { r: 'me', t: o.title }, { r: 'ai', t }].slice(-30), updated: Date.now() }); open = 'chat:' + o.agent + ':' + o.project; }
    delete live.one; mark(o.id, open ? { done: 1, open } : { err: 1 }); if (open) toast('Готово: ' + o.title.slice(0, 28), 'Открыть', () => act.jump(open));
  } catch (e) { delete live.one; mark(o.id, { err: 1 }); toast(fail(e)); }
}

// ---------- микрофон: диктовка Claude, иначе распознавание браузера
let SR = window.SpeechRecognition || window.webkitSpeechRecognition || null, mic = null, rec = null;
const canEar = () => !!(dict || SR);
const heard = { part: t => mic?.part(t), fin: t => mic?.fin(t), idle: () => { const m = mic; mic = null; m?.end(); } };
function micOn(m) {
  mic = m;
  if (dict) return dict.start().catch(e => { mic = null; m.end(1); if (e?.code === 'not_granted') { dict = null; draw(); toast('Микрофон не разрешён. Напишите текстом'); } });
  if (!SR) { mic = null; return m.end(1); }
  rec = new SR; rec.lang = 'ru-RU'; rec.interimResults = true; rec.continuous = true;
  rec.onresult = e => { let p = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) heard.fin(t); else p += t; } if (p) heard.part(p); };
  rec.onerror = e => { if (/not-allowed|service|audio-capture/.test(e.error)) { SR = null; toast('Здесь голос недоступен. Нажмите микрофон на клавиатуре телефона'); setTimeout(() => { if (v.s !== 'boss') nav('boss'); else draw(true); $('#bq')?.focus(); }, 50); } }; rec.onend = () => { rec = null; heard.idle(); };
  try { rec.start(); } catch { rec = null; heard.idle(); }
}
const micOff = () => { if (dict) dict.stop().catch(() => {}); else try { rec?.stop(); } catch { } };
function ear() {
  if (!canEar()) { nav('boss'); $('#bq').focus(); return toast('Нажмите микрофон на клавиатуре телефона и говорите'); }
  hush(); const e = $('#ear'); let done = '', part = '', quiet = 0, closed = false; e.hidden = false;
  e.innerHTML = `<div class="rings"><i></i><i></i><i></i><span class="app av"><img src="crew-dir.webp" alt=""></span></div><h2 role="status">Слушаю вас</h2><p class="said"></p><div class="row"><button class="btn" id="e1">Готово</button><button class="btn g" id="e2">Отмена</button></div>`;
  const show = () => { const b = e.querySelector('.said'); b.textContent = (done + ' ' + part).trim(); b.scrollTop = 1e6; clearTimeout(quiet); if (b.textContent) quiet = setTimeout(finish, 6000); };
  const close = () => { closed = true; clearTimeout(quiet); e.hidden = true; }, finish = () => { if (closed) return; clearTimeout(quiet); e.querySelector('h2').textContent = 'Записываю'; micOff(); setTimeout(() => send(), 1800); };
  const send = () => { if (closed) return; close(); const t = (done + ' ' + part).trim(); if (t) order(t, 1); else toast('Ничего не расслышал. Попробуйте ещё раз'); };
  $('#e1').onclick = finish; $('#e2').onclick = () => { close(); mic = null; micOff(); }; $('#e1').focus();
  micOn({ part: t => { part = t; show(); }, fin: t => { done = (done + ' ' + t.trim()).trim(); part = ''; show(); }, end: bad => bad ? close() : setTimeout(send, 250) });
}

// ---------- Копирайтер: имя, биография, подпись
const LIM = { name: 30, bio: 150, caption: 2200 }, CP = { profile: 'Имя и био', caption: 'Подпись' };
async function makeCopy(kind, project, about, bg) {
  if (!sample) return toast('Нигина пишет, когда приложение открыто в Claude'); if (live.copy) return; const ctl = new AbortController(); live.copy = { ctl }; draw(true); const ks = kind === 'caption' ? ['caption'] : ['name', 'bio'];
  const RU = { name: 'name: поле «Имя» в профиле, строка после ника, до 30 знаков. Формула: кто вы, ниша, город. Слова, которые люди набирают в поиске. Без эмодзи и лозунгов, ник не повторять', bio: 'bio: биография до 150 знаков вместе с пробелами, 3–4 короткие строки через \\n: польза и для кого, доказательство только из паспорта, город или условия, одно действие. Слова из name не повторять', caption: 'caption: подпись под публикацией до 700 знаков, строки через \\n. Первая строка до 60 знаков, важное в первых 125, один призыв, без хэштегов' };
  const p = `${about ? 'Насим говорит: ' + about + '\n' : ''}Напиши по 3 разных по смыслу варианта для каждого поля.\n- ${ks.map(k => RU[k]).join('\n- ')}\nТекст на языке проекта, ru: перевод на русский (пусто, если текст уже русский), why: чем этот вариант силён, одной короткой фразой. Ровно у одного варианта в поле best: true. Факты только из паспорта и слов Насима. Чего не хватает, спроси в ask одной фразой.\nВерни только JSON: {${ks.map(k => `"${k}":[{"text":"","ru":"","why":"","best":false}]`).join(',')},"ask":""}`;
  try {
    const one = async extra => { const x = await sample.json(system('kopirayter', project) + '\n\n' + p + extra, { cache: false, modelTier: 'default', signal: ctl.signal }), o = {}; for (const k of ks) { o[k] = (Array.isArray(x?.[k]) ? x[k] : []).filter(y => y?.text).slice(0, 3).map(y => ({ text: String(y.text).trim(), ru: String(y.ru || ''), why: String(y.why || ''), best: y.best ? 1 : 0 })); if (!o[k].length) throw { code: 'bad' }; } return { o, ask: String(x.ask || '') }; };
    let g = await one(''); const over = ks.flatMap(k => g.o[k].filter(y => len(y.text) > LIM[k]).map(y => `«${y.text}» это ${len(y.text)} знаков, а можно ${LIM[k]}`));
    if (over.length) try { const h = await one('\nПрошлая попытка длиннее лимита: ' + over.join('; ') + '. Напиши короче, с запасом.'); g = h; } catch (e) { if (ctl.signal.aborted) throw e; }
    delete live.copy; const id = nid(); save('reports', id, { type: 'copy', project, title: (kind === 'caption' ? 'Подпись: ' + (about || '') : 'Имя и биография').slice(0, 70), fields: g.o, ask: g.ask, text: ks.map(k => `## ${k}\n` + g.o[k].map(y => '- ' + y.text.replace(/\n/g, ' / ')).join('\n')).join('\n'), day: day(), at: Date.now() }); draft.ct = '';
    if (bg) draw(); else nav('ctext', { id }); return id;
  } catch (e) { delete live.copy; draw(true); if (bg) throw e; if (!ctl.signal.aborted) toast(fail(e)); }
}

// ---------- Google Диск и таблица
const SUB = { story: 'Сторис', post: 'Публикации', cover: 'Рилс', logo: 'Публикации', high: 'Публикации', reel: 'Рилс', carousel: 'Публикации' };
async function gfile(a) { const x = await mcp.callTool('Google Drive', 'create_file', a), p = typeof x.payload === 'string' ? JSON.parse(x.payload) : x.payload; if (!p?.id) throw { code: 'bad' }; return p; }
async function folder(pid, sub) {
  let p = S.projects[pid]; const mime = 'application/vnd.google-apps.folder';
  if (!p.drive) { const f = await gfile({ title: p.name, contentMimeType: mime, parentId: DRIVE }); save('projects', pid, { ...S.projects[pid], drive: f.id }); }
  p = S.projects[pid]; if (!sub) return p.drive; if (p.sub?.[sub]) return p.sub[sub];
  const f = await gfile({ title: sub, contentMimeType: mime, parentId: p.drive }); save('projects', pid, { ...S.projects[pid], sub: { ...S.projects[pid].sub, [sub]: f.id } }); return f.id;
}
const gerr = e => e?.code === 'server_not_connected' ? 'Google не ответил' : 'Google сейчас не ответил. Одобрение сохранено, отправьте позже';
async function sendPlan(pid) {
  const L = all('plan').filter(x => x.project === pid && x.ok && !x.sent).sort((a, b) => (a.date || '').localeCompare(b.date || '')); if (!L.length) return;
  if (!mcp) return toast('Одобрено. В таблицу уйдёт, когда приложение открыто в Claude'); if (v.send) return; v.send = 1; draw(true);
  try {
    if (!S.projects[pid].sheetId) { const f = await gfile({ title: 'Контент-план: ' + P(pid).name, contentMimeType: 'application/vnd.google-apps.spreadsheet', parentId: await folder(pid) }); await mcp.callTool('Google Sheets', 'append_values', { spreadsheetId: f.id, range: 'A1', values: [['Дата', 'День', 'Формат', 'Тема', 'Первая фраза', 'Цель', 'Статус', 'Ссылка']] }); save('projects', pid, { ...S.projects[pid], sheetId: f.id }); }
    await mcp.callTool('Google Sheets', 'append_values', { spreadsheetId: S.projects[pid].sheetId, range: 'A1', values: L.map(x => [(x.date || '').split('-').reverse().join('.'), x.date ? new Date(x.date + 'T12:00').toLocaleDateString('ru-RU', { weekday: 'short' }) : '', KIND[x.kind] || '', x.topic, x.hook || '', x.goal || '', 'Одобрено', '']) });
    L.forEach(({ id }) => save('plan', id, { ...S.plan[id], sent: 1 })); toast('В таблице проекта: ' + L.length);
  } catch (e) { toast(gerr(e)); } v.send = 0; draw(true);
}
async function upDesign(d) { const b = await picture(d, 'image/jpeg'), x = await new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.onerror = no; f.readAsDataURL(b); }); return gfile({ title: `${day()} ${d.title.replace(/[\\/:*?"<>|]/g, '').replace(/[.\s]+$/, '')}.jpg`, contentMimeType: 'image/jpeg', base64Content: x, parentId: await folder(d.project, SUB[d.kind] || 'Публикации'), disableConversionToGoogleType: true }); }
async function keepDesign() {
  const id = v.id, d = S.designs[id]; if (!mcp) return toast('Сохранение на Google Диск работает, когда приложение открыто в Claude'); if (v.send) return; v.send = 1; draw(true);
  try {
    const f = await upDesign(d);
    save('designs', id, { ...S.designs[id], ok: 1, drive: f.id }); toast('Сохранено в папку проекта'); party();
  } catch (e) { toast(gerr(e).replace('Одобрение сохранено, отправьте позже', 'Попробуйте ещё раз')); } v.send = 0; draw(true);
}

// ---------- студия
const SIZE = { post: [1080, 1350, 'Пост'], story: [1080, 1920, 'Сторис'], cover: [1080, 1920, 'Обложка'], logo: [1080, 1080, 'Логотип'], high: [1080, 1080, 'Хайлайт'] };
const MOOD = ['Кофе и офис', 'Утро', 'Энергия', 'Премиум', 'Уют', 'Минимализм', 'Праздник'];
const urls = {};
const inject = d => d.svg.replaceAll('{{PHOTO}}', d.photo || 'data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=');
const svgUrl = d => { const k = d.id + ':' + d.at; return urls[k] ||= URL.createObjectURL(new Blob([inject(d)], { type: 'image/svg+xml' })); };
function cleanSvg(t) {
  const m = /<svg[\s\S]*<\/svg>/i.exec(t); if (!m) throw { code: 'bad' };
  const doc = new DOMParser().parseFromString(m[0].replace(/&(?!#?\w+;)/g, '&amp;'), 'image/svg+xml'); if (doc.querySelector('parsererror')) throw { code: 'bad' };
  doc.querySelectorAll('script,foreignObject,iframe').forEach(x => x.remove());
  doc.querySelectorAll('*').forEach(x => [...x.attributes].forEach(a => { if (/^on/i.test(a.name) || (/href$/i.test(a.name) && !/^(#|data:image|\{\{PHOTO)/.test(a.value))) x.removeAttribute(a.name); }));
  doc.documentElement.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); return new XMLSerializer().serializeToString(doc.documentElement);
}
const shrink = (f, max, type = 'image/jpeg', q = .82) => new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(f); i.onload = () => { const k = Math.min(1, max / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * k; c.height = i.height * k; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL(type, q)); }; i.onerror = no; i.src = u; });
async function makeDesign(text, old, bg) {
  if (!sample) return toast('Студия работает, когда приложение открыто в Claude'); if (live.studio) return;
  const size = old ? [old.w, old.h] : SIZE[bg?.kind || v.size || 'post'], project = old?.project || bg?.project || v.project, photo = old ? old.photo : bg ? '' : draft.dimg, ctl = new AbortController(), kind = old?.kind || bg?.kind || v.size || 'post';
  live.studio = { text: '', ctl }; if (old) nav('studio'); else draw(true);
  const p = `Сделай готовый макет: ${{ post: 'пост', cover: 'обложка Reels', logo: 'логотип (знак и название, чистый фон, читается в маленьком размере, 2–3 цвета, без сцены и мелких деталей)', high: 'обложка хайлайта Instagram (один простой символ в центре круга, без текста)' }[kind] || 'сторис'} ${size[0]}×${size[1]}.
Задача: ${text}${!old && !bg && v.mood ? '\nНастроение: ' + v.mood : ''}
${old ? `Это правка. Прошлый макет:\n${old.svg}\nСохрани удачное, исправь по задаче.` : ''}
${kind === 'logo' || kind === 'high' ? 'ВАЖНО: это знак, а не сцена. Правила про планы глубины и предмет у края не действуют, композиция по центру.\n' : ''}КАК ДУМАТЬ. Сначала про себя выбери одно чувство и один предмет, который его передаёт. Предмет крупный, режется краем кадра, его узнают за секунду. Текст короткий: до 7 слов крупно, до 8 мелко. Если текст дан, бери его дословно.
КАРТИНКА. Одна сцена, 4–6 планов глубины, свет с одной стороны. У каждой формы основа, тень и блик. Кривые, а не одни прямоугольники. 3–5 цветов ${isBlog(project) ? 'под настроение' : 'из паспорта проекта'}. Без людей и лиц, без чужих логотипов, без снежинок и блёсток.
${photo ? 'ФОТО. Есть фото Насима, вставь его главным: <image href="{{PHOTO}}" x="0" y="0" width="…" height="…" preserveAspectRatio="xMidYMid slice"/>, под текстом мягкое затемнение градиентом.' : ''}
ДВИЖЕНИЕ. В <style> 2–4 спокойные @keyframes: пар, свет, лёгкое покачивание, появление текста. Без анимации всё должно быть видно и стоять на месте.
ТЕХНИКА. Один <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size[0]} ${size[1]}">. Без script, foreignObject и внешних ссылок. Шрифты только: "SF Pro Display",-apple-system,"Segoe UI",Arial,sans-serif или Georgia,serif. Строки переноси сам отдельными <text>; ширина буквы около 0,6 размера шрифта, поля слева и справа от 84. ${kind === 'logo' || kind === 'high' ? 'Всё важное внутри круга радиусом 400 от центра.' : `Текст не выше 250 и не ниже ${size[1] - 380}`}${kind === 'post' ? ' (для поста поля 90 со всех сторон)' : ''}. До 9000 знаков.
Верни ТОЛЬКО код SVG.`;
  const onText = ({ text }) => { if (!live.studio) return; live.studio.text = text; const b = $('#lbar'), h = $('#lst'); if (b) b.style.width = Math.min(96, 6 + text.length / 95) + '%'; if (h) h.textContent = text.length < 1200 ? 'Ищем идею и цвет' : text.length < 5000 ? 'Рисуем сцену' : 'Ставим текст и движение'; };
  try {
    const go1 = async extra => { const r = await sample(system('dizayn-artdirektor', project) + '\n\n' + p + extra, { cache: false, modelTier: 'complex', signal: ctl.signal, onText }); return cleanSvg(r.text); };
    let svg; try { svg = await go1(''); } catch (e) { if (e?.code !== 'bad') throw e; live.studio.text = ''; svg = await go1('\nПрошлая попытка не открылась. Сделай проще: до 6000 знаков, проверь закрытые теги.'); }
    const id = nid(); delete live.studio; if (!old && !bg) { draft.dt = ''; draft.dimg = null; }
    save('designs', id, { title: text.split('\n')[0].slice(0, 60), svg, photo: photo || '', w: size[0], h: size[1], kind, project, at: Date.now() }); if (bg) draw(); else nav('design', { id, size: v.size, mood: v.mood }); return id;
  } catch (e) { delete live.studio; draw(true); if (bg) throw e; if (!ctl.signal.aborted) toast(e?.code === 'bad' ? 'Макет получился с ошибкой. Попробуйте описать проще' : fail(e)); }
}
async function picture(d, type) {
  const still = inject(d).replace(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '').replace(/animation[\w-]*\s*:[^;}"]*;?/g, '').replace(/<animate[\s\S]*?(?:\/>|<\/animate\w*>)/g, '');
  const u = URL.createObjectURL(new Blob([still], { type: 'image/svg+xml' })), i = new Image();
  try {
    await new Promise((ok, no) => { i.onload = ok; i.onerror = no; i.width = d.w; i.height = d.h; i.src = u; });
    const c = document.createElement('canvas'); c.width = d.w; c.height = d.h; c.getContext('2d').drawImage(i, 0, 0, d.w, d.h); return await new Promise(ok => c.toBlob(ok, type, .93));
  } finally { URL.revokeObjectURL(u); }
}
async function savePng() {
  const d = S.designs[v.id]; if (!dl) return toast('Скачивание здесь недоступно. Откройте приложение в браузере');
  try { await dl.save({ filename: 'nasim-' + d.kind + '-' + v.id + '.png', data: await picture(d, 'image/png') }); toast('Картинка сохранена'); } catch (e) { if (!/declin|cancel|dismiss/.test(e?.code || '')) toast('Не удалось сохранить картинку'); }
}
async function makeComp(n, c, a, bg) {
  if (!sample) return toast('Поиск работает, когда приложение открыто в Claude'); if (live.comp) return;
  const ctl = new AbortController(); live.comp = { text: '', ctl }; draw(true);
  try {
    const t = await ask('konkurenty', 'blog', `Ниша: ${n}. Где искать: ${c || 'топ в мире'}.${/мир|топ/i.test(c || 'топ') ? ' Возьми 5–7 самых сильных в мире из разных стран (США, Европа, Турция, ОАЭ, Россия, Азия), для каждого назови страну и приём, который можно повторить в Таджикистане.' : ''}${a ? ' Аккаунты: ' + a + '.' : ''}\nРазбери конкурентов. Разделы: «## Вывод» (3 строки), «## Конкуренты» (каждый отдельным списком: что продают, цена, оффер, чем доказывают, куда ведут, ссылка), «## Что делают все», «## Чего не делает никто», «## 3 шага на две недели», «## Чего не удалось узнать». До 600 слов.`, { signal: ctl.signal, web: canWeb ? `Ниша: ${n}, ${c}.` : false, onText: ({ text }) => { if (live.comp) { live.comp.text = text; const e = $('#live'); if (e && v.s === 'comp') e.innerHTML = md(text); } } });
    delete live.comp; const id = nid(); save('reports', id, { title: n + (c ? ', ' + c : ''), text: (canWeb ? '' : '**Без поиска в интернете: это предположения, проверьте.**\n\n') + t, day: day(), at: Date.now() }); if (bg) { draw(); return id; } draft.cn = draft.ca = ''; nav('report', { id }); return id;
  } catch (e) { delete live.comp; draw(true); if (bg) throw e; if (!ctl.signal.aborted) toast(fail(e)); }
}
const party = () => { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; const b = document.createElement('div'); b.className = 'party'; b.innerHTML = Array.from({ length: 34 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${['#ffffff', '#8fc4ff', '#4d86ff', '#1c4fe0', '#c9dcff'][i % 5]};animation-delay:${Math.random() * .5}s;--r:${Math.random() * 720 - 360}deg;--d:${Math.random() * 120 - 60}px"></i>`).join(''); document.body.append(b); setTimeout(() => b.remove(), 3200); };
// переходы как на iPhone: иконка раскрывается в экран
function move(fn, from) {
  if (!from || !document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) return fn();
  if (from) from.style.viewTransitionName = 'hero';
  document.startViewTransition(() => { if (from) from.style.viewTransitionName = ''; fn(); const h = from && ($('.hi .app') || $('.chat .top .app')); if (h) { h.style.viewTransitionName = 'hero'; setTimeout(() => h.style.viewTransitionName = '', 700); } });
}

// ---------- окна
function form(title, fields, ok, fn, extra) {
  const d = $('#d'); d.innerHTML = `<form><h2>${title}</h2>${fields.map(f => `<label>${f.l}${f.o ? `<select class="f" id="d-${f.k}">${f.o.map(([a, b]) => `<option value="${esc(a)}" ${a === f.v ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select>` : f.a ? `<textarea class="f" id="d-${f.k}" placeholder="${esc(f.h)}">${esc(f.v)}</textarea>` : `<input class="f" id="d-${f.k}" type="${f.t || 'text'}" value="${esc(f.v)}" placeholder="${esc(f.h)}">`}</label>`).join('')}<div class="row"><button class="btn">${ok}</button><button type="button" class="btn g" id="dx">Отмена</button>${extra ? `<span class="sp"></span><button type="button" class="btn t" id="de">${extra[0]}</button>` : ''}</div></form>`;
  d.querySelector('form').onsubmit = e => { e.preventDefault(); const r = {}; fields.forEach(f => r[f.k] = $('#d-' + f.k).value.trim()); if (fields[0] && !r[fields[0].k]) return $('#d-' + fields[0].k).focus(); d.close(); fn(r); };
  $('#dx').onclick = () => d.close(); if (extra) $('#de').onclick = () => { d.close(); extra[1](); }; d.showModal();
}
function prompter(t) {
  let size = 34, sp = 0, y = 0, raf = 0, last = 0; const e = $('#pr'); e.hidden = false;
  e.innerHTML = `<div class="tx" tabindex="0"></div><div class="ctl"><button class="chip" id="p1" aria-label="Буквы мельче">A−</button><button class="chip" id="p2" aria-label="Буквы крупнее">A+</button><button class="btn" id="p3">Пуск</button><button class="chip" id="p4">Медленнее</button><button class="chip" id="p5">Быстрее</button><button class="chip" id="p6">Закрыть</button></div>`;
  const b = e.querySelector('.tx'); b.textContent = t; b.style.fontSize = size + 'px'; let pace = 42;
  const tick = n => { if (!sp) return; y += pace * Math.min(.1, (n - last) / 1000); last = n; b.scrollTop = y; raf = requestAnimationFrame(tick); };
  const play = on => { sp = on; $('#p3').textContent = on ? 'Пауза' : 'Пуск'; cancelAnimationFrame(raf); if (on) { y = b.scrollTop; last = performance.now(); raf = requestAnimationFrame(tick); } };
  const z = k => { size = Math.max(22, Math.min(72, size + k)); b.style.fontSize = size + 'px'; };
  $('#p1').onclick = () => z(-4); $('#p2').onclick = () => z(4); $('#p3').onclick = () => play(!sp); b.onclick = () => play(!sp);
  $('#p4').onclick = () => { pace = Math.max(12, pace - 10); toast('Скорость ' + pace); }; $('#p5').onclick = () => { pace = Math.min(160, pace + 10); toast('Скорость ' + pace); };
  $('#p6').onclick = () => { play(false); e.hidden = true; }; $('#p3').focus();
}
const planForm = (x, id) => form(id ? 'Изменить тему' : 'Своя тема', [{ k: 'topic', l: 'Тема', v: x.topic, h: 'О чём публикация' }, { k: 'date', l: 'Дата', t: 'date', v: x.date || day() }, { k: 'kind', l: 'Формат', v: x.kind, o: Object.entries(KIND) }, { k: 'hook', l: 'Первая фраза', v: x.hook }, { k: 'goal', l: 'Цель', v: x.goal }], 'Сохранить', r => { save('plan', id || nid(), { ...x, ...r, project: x.project || v.project }); draw(); }, id ? ['Удалить', () => drop('plan', id)] : null);

// ---------- действия
async function say(text) {
  if (!text.trim() || live.chat) return; if (!sample) return knClaude();
  const agent = v.id, project = v.project, key = agent + '--' + project, img = draft.img; let old = S.chats[key]?.msgs || [];
  const mine = { r: 'me', t: text + (img ? '\n[картинка: ' + img.name + ']' : '') }; draft.q = ''; draft.img = null;
  const put = list => save('chats', key, { agent, project, msgs: list.slice(-30), updated: Date.now() });
  put([...old, mine]); const ctl = new AbortController(); live.chat = { text: '', ctl, agent }; draw(true);
  const hist = old.slice(-10).map(m => (m.r === 'me' ? 'Насим: ' : 'Ты: ') + m.t.slice(0, 3000)).join('\n\n'), web = !canWeb || img ? false : agent === 'blog-analitik' ? true : agent === 'konkurenty' ? 'Нишу и город бери из сообщения Насима.' : agent === 'klient-targetolog' && /провер|свеж|сейчас|202\d|найди/i.test(text) ? 'Вопрос о рекламе Meta. Проверяй актуальность по датам.' : false;
  try {
    const t = await ask(agent, project, `${hist ? `<прошлый разговор>\n${hist}\n</прошлый разговор>\n\n` : ''}Насим пишет: ${text}\n\n${talk ? 'Сейчас вы разговариваете голосом: ответь живо, как коллега в разговоре, 2–5 коротких фраз, без заголовков, списков и символов, в конце один вопрос или следующий шаг. Длиннее отвечай, только если просят готовый текст.' : 'Ответь по делу, до 350 слов.'} Если просят сценарий, добавь раздел «## Текст для озвучки».`, { signal: ctl.signal, web, images: img ? [img] : null, onText: ({ text }) => { if (live.chat) { live.chat.text = text; paint('chat'); } } });
    delete live.chat; put([...(S.chats[key]?.msgs || []), { r: 'ai', t }]);
    if (talk && v.s === 'chat' && v.id === agent && v.project === project) speak(t, agent, S.chats[key].msgs.length - 1);
  } catch (e) { const part = live.chat?.text; delete live.chat; if (part) put([...(S.chats[key]?.msgs || []), { r: 'ai', t: part + '\n\n**Остановлено.**' }]); else { draft.q = text; } if (!ctl.signal.aborted) toast(fail(e)); }
  draw();
}
async function makePlan(pr, note) {
  if (!sample) return toast('Команда отвечает, когда приложение открыто в Claude'); if (live.plan) return; live.plan = pr; v.wait = 1; draw(true); let n = 0;
  try {
    const t0 = new Date(), have = [...all('plan').filter(x => x.project === pr).map(x => x.topic), ...all('works').filter(x => x.project === pr).map(x => x.title.slice(0, 80))].join('; ');
    const r = await sample.json(system(isBlog(pr) ? 'blog-kontent-plan' : 'klient-strateg', pr) + `\n\n${note ? 'Насим просит: ' + note + '\n' : ''}Составь план на 7 дней начиная с завтра: 5 публикаций. Уже есть, не повторять: ${have || 'ничего'}. Верни только JSON-массив объектов {"date":"ГГГГ-ММ-ДД","kind":"reel|carousel|post|story","topic":"тема по-русски","hook":"первая фраза на языке проекта","goal":"цель одной короткой фразой"}.`, { cache: false, modelTier: 'default' });
    const L = (Array.isArray(r) ? r : r?.plan || []).filter(x => x && x.topic).slice(0, 7); if (!L.length) throw 0;
    L.forEach((x, i) => { const d = new Date(t0); d.setDate(d.getDate() + i + 1); save('plan', nid() + i, { project: pr, date: /^\d{4}-\d\d-\d\d$/.test(x.date) ? x.date : day(d), kind: KIND[x.kind] ? x.kind : 'reel', topic: String(x.topic), hook: String(x.hook || ''), goal: String(x.goal || '') }); }); toast('План готов'); n = L.length;
  } catch (e) { toast(fail(e)); } live.plan = 0; v.wait = 0; draw(); return n;
}
async function finish(id) {
  const w = S.works[id], pr = w.project; if (S.designs[w.design]) save('designs', w.design, { ...S.designs[w.design], ok: 1 }); if (!mcp) return; if (w.slot && tid(pr) === w.slot.t) await paintCell(pr, w.slot);
  else if (tid(pr)) { await loadTable(pr); const L = (TB[pr]?.cells || []).filter(c => c.st === 'todo' && c.date >= day(new Date(Date.now() - 7 * 864e5)) && (c.kind === w.kind || c.kind === 'carousel' && w.kind === 'post' || c.kind === 'post' && w.kind === 'carousel')).slice(0, 12); if (L.length && !$('#d').open) form('Какую задачу закрыть в таблице?', [{ k: 's', l: 'Малика закрасит её синим', v: L[0].r + ':' + L[0].c, o: [...L.map(c => [c.r + ':' + c.c, `${nice(c.date)}, ${c.col}: ${c.text}`]), ['no', 'Никакую']] }], 'Готово', r => { const q = r.s !== 'no' && L.find(c => c.r + ':' + c.c === r.s); if (q) { const x = { t: tid(pr), r: q.r, c: q.c, text: q.text, date: q.date, name: TB[pr].name }; save('works', id, { ...S.works[id], slot: x }); paintCell(pr, x); } }); }
  await archSync(id); if (w.design) await archSync(w.design);
}
const act = {
  see: k => { if (!of?.o) return; if (of.o.follow === k) return k === 'nasim' ? nav('works') : k === 'dir' ? nav('boss') : nav('chat', { id: face(k, v.project) }); of.o.look(k); camOn('', of.names[k][1] + ', ' + of.names[k][2]); toast(k === 'nasim' ? 'Это вы. Нажмите ещё раз: ваши задачи' : 'Нажмите ещё раз, чтобы написать'); },
  cam: k => { of?.o?.tour(0); of?.o?.view(k, 1500); $('#tr').setAttribute('aria-pressed', 'false'); camOn(k, mod3.CAMS[k][0]); }, tour: (_, b) => { if (!of?.o) return; const on = !of.o.touring; of.o.tour(on); b.setAttribute('aria-pressed', on); if (on) camOn('all', 'Облёт офиса'); },
  tbload: () => { loadTable(v.project, 1); draw(true); }, more: () => { v.more = 1; draw(true); }, archsync: () => archSync(),
  settable: () => { const id = v.s === 'proj' ? v.id : v.project; form('Таблица плана', [{ k: 'u', l: 'Ссылка на Google Таблицу проекта ' + esc(P(id).name), v: tid(id) ? 'https://docs.google.com/spreadsheets/d/' + tid(id) : '', h: 'https://docs.google.com/spreadsheets/d/…' }], 'Подключить', r => { const m = /\/d\/([\w-]{20,})/.exec(r.u); if (!m) return toast('Это не ссылка на Google Таблицу'); save('projects', id, { ...S.projects[id], table: m[1] }); delete TB[id]; loadTable(id, 1); draw(true); }); },
  slotgo: k => { const pr = v.project, q = slotOf(pr, k); if (!q) return; form(esc(`${q.col}, ${nice(q.date)}`), [{ k: 'title', l: 'Что сделать', a: 1, v: /^(reels?|рилс|публикация|карусел.*|отзывы?|каталог|faq|#\d+)\s*$/i.test(q.text) ? '' : q.text, h: 'В таблице стоит «' + q.text + '». О чём сделать?' }], 'Отдать команде', r => { const id = create(r.title, pr, q.kind); save('works', id, { ...S.works[id], slot: { t: q.t, r: q.r, c: q.c, text: q.text, date: q.date, name: q.name } }); act.work(id); }); },
  slotpub: k => { const q = slotOf(v.project, k); if (q) publish(v.project, q); }, pubwork: () => { const w = S.works[v.id]; if (!mcp) return toast('Таблица откроется, когда приложение открыто в Claude'); if (w?.slot) publish(w.project, w.slot); },
  slotok: k => { const pr = v.project, q = slotOf(pr, k); if (q) form('Закрасить синим?', [], 'Да, готово', () => paintCell(pr, q)); },
  manusrun: () => manusRun(v.id), manuskey: () => knManus(),
  aik: k => { v.ai = k; draft.pt = $('#pt').value; const x = $('.tabs.in').scrollLeft; draw(true); $('.tabs.in').scrollLeft = x; }, haltprompt: () => live.prompt?.ctl.abort(), cpprompt: () => copy(S.reports[v.id].prompt), delprompt: () => { const id = v.id; nav('prompt'); drop('reports', id); },
  ear, boss: () => nav('boss'), tell: q => order(q), haltboss: () => live.boss?.ctl.abort(), haltcopy: () => live.copy?.ctl.abort(), none: () => {}, mine: () => { nav('works'); }, manual: () => { v.manual = 1; draw(true); $('#t').focus(); },
  jump: x => { const [s, id, p] = x.split(':'); if (s === 'plan') { v.project = id; nav('plan'); } else { if (p) v.project = p; nav(s, { id }); } },
  cpk: k => { v.cp = k; draft.ct = $('#ct').value; draw(true); }, ctext: id => nav('ctext', { id }), cpvar: x => { const [k, i] = x.split(':'); copy(S.reports[v.id].fields[k][i].text); }, delcopy: () => { const id = v.id; nav('copy'); drop('reports', id); },
  go: id => nav(id),
  proj1: id => { draft.t = $('#t')?.value; v.project = id; const x = $('.logos')?.scrollLeft; draw(true); if ($('.logos')) $('.logos').scrollLeft = x; }, dsize: k => { v.size = k; draft.dt = $('#dt').value; draw(true); }, mood: m => { v.mood = v.mood === m ? '' : m; draft.dt = $('#dt').value; const x = $('.tabs.in').scrollLeft; draw(true); $('.tabs.in').scrollLeft = x; },
  haltd: () => live.studio?.ctl.abort(), haltc: () => live.comp?.ctl.abort(), design: id => nav('design', { id, size: v.size, mood: v.mood }), report: id => nav('report', { id }), png: savePng,
  redo: () => form('Что изменить?', [{ k: 'note', l: 'Студия сделает новую версию, старая останется', a: 1, h: 'Например: темнее, текст крупнее' }], 'Переделать', r => makeDesign(r.note, S.designs[v.id])),
  deld: () => { const id = v.id; nav('studio'); drop('designs', id); }, delrep: () => { const id = v.id; nav('comp'); drop('reports', id); }, cprep: () => copy(S.reports[v.id].text),
  okplan: id => { const x = S.plan[id], q = tid(x.project) && freeSlot(x.project, x.kind, x.date); save('plan', id, { ...x, ok: 1, ...(q ? { slot: { t: tid(x.project), r: q.r, c: q.c, text: q.text, date: q.date, name: TB[x.project].name } } : {}) }); draw(true); if (tid(x.project)) toast(q ? `Место в таблице: ${nice(q.date)}, «${q.text}»` : 'Одобрено. Свободной задачи такого вида в таблице нет'); else sendPlan(x.project); },
  okall: () => { const pr = v.project; if (tid(pr)) return all('plan').filter(x => x.project === pr && !x.ok).forEach(({ id }) => act.okplan(id)); all('plan').filter(x => x.project === pr && !x.ok).forEach(({ id }) => save('plan', id, { ...S.plan[id], ok: 1 })); draw(true); sendPlan(pr); },
  sendplan: () => sendPlan(v.project), keep: keepDesign, demo: showDemo, bub: () => { const n = stateNow(); if (n?.id) act.work(n.id); else if (n?.go) nav(n.go); },
  install: () => { const d = $('#d'), can = deskState === 'available'; d.innerHTML = `<h2>Установить приложение</h2><div class="md" style="margin-top:10px"><h4>На iPhone</h4><ol><li>Откройте ссылку приложения в Safari.</li><li>Нажмите «Поделиться».</li><li>Выберите «На экран Домой».</li></ol><h4>На Android</h4><ol><li>Откройте ссылку в Chrome.</li><li>Меню с тремя точками.</li><li>«Добавить на главный экран».</li></ol><h4>На компьютере</h4><p>${can ? 'Нажмите кнопку ниже.' : deskState === 'installed' ? 'Уже установлено.' : 'Откройте ссылку в Chrome и нажмите значок установки в адресной строке.'}</p></div><div class="acts">${can ? '<button class="btn" id="di1">Установить на компьютер</button>' : ''}<button class="btn" onclick="document.getElementById(\'d\').close();knClaude()">Новое приложение</button><button class="btn g" id="di2">Закрыть</button></div>`; $('#di2').onclick = () => d.close(); if (can) $('#di1').onclick = async () => { d.close(); try { await desk.install.request(); } catch { toast('Установка не началась'); } }; d.showModal(); }, kind: id => { v.kind = id; draft.t = $('#t')?.value; draw(true); }, filter: id => { v.f = id; draw(true); },
  work: id => { const w = S.works[id]; nav('work', { id, open: w?.stage === 'shoot' ? 'script' : '' }); if (w?.stage === 'prep' && sample && !live[id] && !queue.includes(id)) go(id); },
  open: id => { v.open = v.open === id ? '' : id; draw(true); }, run: () => go(v.id), halt: () => live[v.id]?.ctl.abort(), haltchat: () => live.chat?.ctl.abort(),
  chat: (id, el) => { if (id === 'direktor') return nav('boss'); if (el.dataset.p) v.project = el.dataset.p; move(() => nav('chat', { id }), el.querySelector('.app')); },
  talk: () => { talk = !talk; try { localStorage.talk = talk ? '1' : '0'; } catch { } if (!talk) hush(); draw(true); toast(talk ? 'Сотрудники отвечают голосом' : 'Голос выключен'); },
  hear: i => { i = +i; if (saying === i) { hush(); return draw(true); } speak(S.chats[v.id + '--' + v.project].msgs[i].t, v.id, i); },
  quick: q => { draft.q = q; draw(true); $('#q').focus(); }, noimg: () => { draft.img = null; draw(true); },
  cp: copy, cpstep: k => copy(S.works[v.id].steps[k]), cpmsg: i => copy(S.chats[v.id + '--' + v.project].msgs[i].t),
  prompter: () => { const s = S.works[v.id].steps; prompter(voice(s.script)); },
  stage: s => { const w = S.works[v.id]; const f = () => { save('works', v.id, { ...S.works[v.id], stage: s, updated: Date.now() }); draw(true); if (s === 'done') { party(); finish(v.id); } }; if (s === 'edit' && !w.files?.length) form('Съёмки не добавлены', [{ k: 'note', l: 'Где лежат видео?', h: 'Например: в папке ПРИЁМ СЪЁМОК' }], 'Отдать в монтаж', r => { save('works', v.id, { ...w, note: r.note }); f(); }); else f(); },
  rework: () => form('Нужны правки', [{ k: 'note', l: 'Что исправить?', a: 1 }], 'Вернуть команде', r => { const id = v.id, w = S.works[id]; if (S.designs[w.design]) return makeDesign(r.note, { ...S.designs[w.design], id: w.design }).then(d => { if (d) { save('works', id, { ...w, design: d, updated: Date.now() }); toast('Новый макет готов'); } }); save('works', v.id, { ...w, stage: 'edit', note: r.note, updated: Date.now() }); draw(true); }),
  fix: k => form('Что исправить?', [{ k: 'note', l: 'Команда переделает и запомнит правку для этого проекта', a: 1, h: 'Например: короче и проще, без слова «шарҳ»' }], 'Исправить', r => revise(v.id, k, r.note)),
  delwork: () => { const id = v.id; live[id]?.ctl.abort(); nav('works'); drop('works', id); },
  unfile: i => { const w = JSON.parse(JSON.stringify(S.works[v.id])); w.files.splice(i, 1); save('works', v.id, w); draw(true); },
  clear: () => { const k = v.id + '--' + v.project; drop('chats', k); },
  tojob: i => { const t = S.chats[v.id + '--' + v.project].msgs.slice(0, +i).reverse().find(m => m.r === 'me')?.t || '', a = S.chats[v.id + '--' + v.project].msgs[i].t; form('Новая работа', [{ k: 'title', l: 'Задача', a: 1, v: t.split('\n')[0] }, { k: 'kind', l: 'Формат', v: 'reel', o: Object.entries(KIND) }], 'Отдать команде', r => { const id = create(r.title + '\nОснова из чата:\n' + a.slice(0, 2500), v.project, r.kind); act.work(id); }); },
  addplan: () => planForm({ kind: 'reel' }), editplan: id => planForm(S.plan[id], id),
  fromplan: id => { const x = S.plan[id], w = create(x.topic + (x.hook ? '. Первая фраза: ' + x.hook : ''), x.project, x.kind); if (x.slot) save('works', w, { ...S.works[w], slot: x.slot }); save('plan', id, { ...x, work: w }); act.work(w); },
  mkplan: () => makePlan(v.project),
  proj: id => nav('proj', { id }), editpass: () => { v.edit = 1; draw(true); }, nopass: () => { v.edit = 0; delete draft.pass; draw(true); }, usep: () => { v.project = v.id; nav('home', { manual: 1 }); $('#t').focus(); },
  savepass: () => { save('projects', v.id, { ...S.projects[v.id], passport: $('#pass').value }); act.nopass(); toast('Паспорт сохранён'); },
  addproj: () => form('Новый проект', [{ k: 'name', l: 'Название', h: 'Например: Кафе Сафо' }, { k: 'kind', l: 'Тип', v: 'once', o: [['once', 'Разовый заказ'], ['client', 'Постоянный клиент']] }, { k: 'about', l: 'Что это, что сделать, срок, язык, контакты', a: 1 }], 'Создать', r => { const id = 'p' + nid(); save('projects', id, { name: r.name, kind: r.kind, order: 50, passport: `# ${r.name}\n\n## Кто и что нужно\n${r.about || 'нет данных'}\n\n## Референсы проекта\n\n## Уроки\n` }); nav('proj', { id }); }),
  mic(id, el) {
    hush(); if (mic) { const m = mic; mic = null; m.end(); return micOff(); }
    const t = $('#' + id); let base = t.value ? t.value.trimEnd() + ' ' : ''; el.classList.add('on');
    micOn({ part: x => { t.value = base + x; }, fin: x => { base += x.trim() + ' '; t.value = base; t.dispatchEvent(new Event('input', { bubbles: true })); }, end: () => el.classList.remove('on') });
  }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act[b.dataset.a](b.dataset.id, b); });
document.addEventListener('submit', e => {
  const f = e.target.dataset.f; if (!f) return; e.preventDefault();
  if (f === 'new') { const t = $('#t').value.trim(); if (!t) { $('#t').focus(); return toast('Напишите, что сделать'); } if (state === 'load') return toast('Секунду, загружаю данные'); draft.t = ''; const id = create(t, v.project, v.kind); if (!sample) nav('work', { id }); else { document.activeElement?.blur(); v.manual = 0; draw(true); $('#m').scrollTo({ top: 0, behavior: 'smooth' }); } go(id); }
  if (f === 'boss') { document.activeElement?.blur(); order($('#bq').value); }
  if (f === 'prompt') { const t = $('#pt').value.trim(); if (!t) { $('#pt').focus(); return toast('Напишите, что создать'); } makePrompt(v.ai || 'nano', v.project, t); }
  if (f === 'manus') manusSay(v.id, $('#mq').value.trim());
  if (f === 'copy') { const t = $('#ct').value.trim(); if ((v.cp || 'profile') === 'caption' && !t) { $('#ct').focus(); return toast('Напишите, о чём публикация'); } makeCopy(v.cp || 'profile', v.project, t); }
  if (f === 'msg') say($('#q').value);
  if (f === 'design') { const t = $('#dt').value.trim(); if (!t) { $('#dt').focus(); return toast('Напишите, что нарисовать'); } draft.dt = t; makeDesign(t); }
  if (f === 'comp') { const n = $('#cn').value.trim(); if (!n) { $('#cn').focus(); return toast('Напишите нишу'); } makeComp(n, $('#cc').value.trim(), $('#ca').value.trim()); }
});
document.addEventListener('input', e => { const i = e.target.id; if (['t', 'q', 'dt', 'cn', 'cc', 'ca', 'bq', 'ct', 'pt'].includes(i)) draft[i] = e.target.value; if (i === 'pass') draft.pass = e.target.value; if (i === 'q' || i === 'bq') { e.target.style.height = 'auto'; e.target.style.height = Math.min(140, e.target.scrollHeight) + 'px'; } });
document.addEventListener('focusout', () => setTimeout(() => dirty && draw(), 60));
document.addEventListener('keydown', e => { if ((e.target.id === 'q' || e.target.id === 'bq') && e.key === 'Enter' && !e.shiftKey && matchMedia('(pointer:fine)').matches) { e.preventDefault(); if (e.target.id === 'q') say(e.target.value); else { const t = e.target.value; e.target.blur(); order(t); } } });
document.addEventListener('change', async e => {
  const t = e.target; if (t.dataset.c === 'project') { v.project = t.value; if ($('#t')) draft.t = $('#t').value; if ($('#dt')) draft.dt = $('#dt').value; if ($('#ct')) draft.ct = $('#ct').value; if ($('#pt')) draft.pt = $('#pt').value; v.more = 0; t.blur(); draw(true); }
  if (t.id === 'di' && t.files[0]) { try { draft.dt = $('#dt').value; draft.dimg = await shrink(t.files[0], 900, 'image/jpeg', .62); draw(true); } catch { toast('Это фото не открылось. Подойдёт JPG или PNG'); } }
  if (t.id === 'lg' && t.files[0]) { try { const logo = await shrink(t.files[0], 256, 'image/png'); save('projects', v.id, { ...S.projects[v.id], logo }); draw(true); toast('Логотип обновлён'); } catch { toast('Это изображение не открылось'); } }
  if (t.id === 'im' && t.files[0]) { draft.img = t.files[0]; draft.q = $('#q').value; draw(true); }
  if (t.id === 'fu' && t.files.length) {
    const id = v.id, fs = [...t.files]; up$ = true; draw(true);
    for (const f of fs) { if (f.size > 32 * 1048576) { toast(`«${f.name}» больше 32 МБ. Положите его в папку «ПРИЁМ СЪЁМОК» на компьютере`); continue; } try { const r = await assets.upload(f); const w = JSON.parse(JSON.stringify(S.works[id])); w.files = [...(w.files || []), { id: r.id, name: f.name, size: f.size }]; w.updated = Date.now(); save('works', id, w); toast('Загружено: ' + f.name); } catch (x) { toast(x?.message || 'Файл не загрузился'); } }
    up$ = false; draw(true);
  }
});

// ---------- обучение: Насим учит Фарруха, Фаррух раздаёт уроки команде
const WHO = Object.fromEntries([['all', 'Вся команда'], ...CREW.map(c => [c[0], c[1]])]), skill = k => S.reports['skill-' + k]?.rules || [];
const know = (agent, project) => { const L = ['all', slot(agent)].flatMap(k => skill(k)).filter(r => !r.project || r.project === project); return L.length ? `\n\n### Чему тебя научил Насим. Это важнее общей инструкции выше\n${L.map(r => '- ' + r.rule).join('\n')}` : ''; };
const lessonList = () => Object.keys(WHO).flatMap(k => skill(k).map(r => `[${k}:${r.id}] ${WHO[k]}${r.project ? ', ' + P(r.project).name : ''}: ${r.rule}`)).join('\n');
function learn(L) {
  const o = [];
  for (const x of (Array.isArray(L) ? L : []).slice(0, 40)) {
    const rule = String(x?.rule || '').replace(/\s+/g, ' ').trim().slice(0, 500), project = S.projects[x?.project] ? x.project : ''; if (!rule) continue;
    for (const k of [...new Set([].concat(x.who || 'all').map(String))].filter(k => WHO[k])) {
      const rs = [...skill(k)], i = rs.findIndex(r => k + ':' + r.id === x.replaces); if (rs.some(r => r.rule === rule && r.project === project)) continue;
      if (i >= 0) rs[i] = { ...rs[i], rule, project, was: rs[i].rule, at: Date.now() }; else rs.push({ id: nid(), rule, project, at: Date.now() });
      save('reports', 'skill-' + k, { type: 'skill', who: k, rules: rs }); o.push({ k, rule });
    }
  }
  return o;
}
const lessonCard = L => L?.length ? `<button class="cell" data-a="go" data-id="learn">${pic('direktor')}<span class="tx"><h3>Команда выучила: ${L.length}</h3><span class="mut">${[...new Set(L.map(x => WHO[x.k]))].map(esc).join(', ')}</span></span>${ic('next', 20)}</button>` : '';

// ---------- готовое: Stories, Reels, Публикация
const CAT = { story: ['Stories', 'Сторис'], reel: ['Reels', 'Рилс'], post: ['Публикация', 'Публикации'] }, catOf = k => Object.keys(CAT).find(c => CAT[c][1] === SUB[k]) || 'post';
const readyItems = pr => { const own = new Set(works().map(w => w.design).filter(Boolean)); return [...works().filter(w => w.project === pr && (w.stage === 'done' || w.stage === 'approve')).map(w => ({ a: 'work', id: w.id, c: catOf(w.kind), t: w.title.split('\n')[0], at: w.updated, d: S.designs[w.design] && { ...S.designs[w.design], id: w.design }, who: thumb(w), st: w.pub ? 'Опубликовано' : w.stage === 'approve' ? 'Посмотрите и примите' : w.arc ? 'Готово, в архиве' : 'Готово' })), ...all('designs').filter(d => d.project === pr && (d.ok || d.drive) && !own.has(d.id)).map(d => ({ a: 'design', id: d.id, c: catOf(d.kind), t: d.title, at: d.at, d, st: d.drive ? 'Готово, в архиве' : 'Готово' }))].sort((a, b) => b.at - a.at); };
const SLOT = { todo: 'Нет', ready: 'Есть', done: 'Опубликовано' };
const wtext = w => `${w.title}\n${P(w.project).name}, ${KIND[w.kind]}\n\n` + flow(w).filter(([k]) => w.steps?.[k]).map(([k, , t]) => `===== ${t} =====\n${w.steps[k]}`).join('\n\n');
async function saveFile(name, text, type) {
  if (!dl) return toast('Скачивание здесь недоступно. Откройте приложение в браузере');
  try { await dl.save({ filename: name.replace(/[\\/:*?"<>|\n]/g, ' ').trim(), data: new Blob(['\ufeff' + text], { type }) }); toast('Файл сохранён'); } catch (e) { if (!/declin|cancel|dismiss/.test(e?.code || '')) toast('Файл не сохранился. Попробуйте ещё раз'); }
}
Object.assign(V, {
  ready() {
    const pr = v.project, k = v.rk || 'story', it = readyItems(pr), L = it.filter(x => x.c === k), t = tid(pr), tb = TB[pr], td = day(), C = (tb?.cells || []).filter(c => catOf(c.kind) === k), F = C.filter(c => c.date >= td), n = s => F.filter(c => c.st === s).length;
    return `<div class="w"><div class="head"><h1>Готовое</h1></div><div class="logos" role="group" aria-label="Проект">${projects().map(p => `<button type="button" data-a="rproj" data-id="${esc(p.id)}" aria-pressed="${p.id === pr}" aria-label="${esc(p.name)}">${plogo(p.id)}</button>`).join('')}</div><b class="pn">${esc(P(pr).name)}</b>
    <div class="cats">${Object.entries(CAT).map(([c, x]) => `<button data-a="rcat" data-id="${c}" aria-pressed="${c === k}"><b>${it.filter(y => y.c === c).length}</b><span>${x[0]}</span></button>`).join('')}</div>
    ${L.length ? `<div class="group">${L.map(x => `<button class="cell" data-a="${x.a}" data-id="${x.id}">${x.d ? `<img class="th" src="${svgUrl(x.d)}" alt="">` : pic(x.who)}<span class="tx"><h3>${esc(x.t)}</h3><span class="tag ok">${x.st}</span></span>${ic('next', 20)}</button>`).join('')}</div>` : `<p class="note"><b>Здесь пока пусто.</b> Когда вы примете работу, она появится тут.</p>`}
    <section><h2>По <b>таблице</b></h2>${!t ? `<p class="note">У этого проекта нет таблицы.</p><button class="btn g full" data-a="settable" style="margin-top:12px">Подключить таблицу</button>` : tb?.err ? `<p class="note"><b>Таблица не открылась.</b> ${esc(tb.err)}</p><button class="btn g full" data-a="tbload" style="margin-top:12px">Обновить</button>` : !tb?.cells ? `<p class="mut" role="status">${mcp ? 'Малика читает таблицу…' : 'Таблица откроется, когда приложение открыто в Claude.'}</p>` : `<div class="sum"><span><b class="tag no">${n('todo')}</b>Нет</span><span><b class="tag">${n('ready')}</b>Есть</span><span><b class="tag ok">${n('done')}</b>Опубликовано</span></div>${F.length ? `<div class="group">${F.slice(0, v.more ? 99 : 7).map(c => { const w = works().find(w => w.slot && w.slot.t === t && w.slot.r === c.r && w.slot.c === c.c); return `<div class="cell slot"><i class="sw ${c.st}"></i><span class="tx"><h3>${esc(c.text)}</h3><span class="mut">${esc(nice(c.date))}, ${c.col}: ${SLOT[c.st].toLowerCase()}</span></span>${c.st === 'todo' ? w ? `<button class="chip" data-a="work" data-id="${w.id}">Открыть</button>` : `<button class="chip" data-a="slotgo" data-id="${c.r}:${c.c}">Сделать</button>` : ''}</div>`; }).join('')}</div>${F.length > 7 && !v.more ? '<button class="btn g full" data-a="more" style="margin-top:12px">Показать всё</button>' : ''}` : '<p class="note">Впереди в таблице ничего не запланировано.</p>'}<div class="acts"><button class="btn" data-a="dltable">Скачать таблицу</button><a class="btn g" href="https://docs.google.com/spreadsheets/d/${esc(t)}/edit" target="_blank" rel="noopener">Открыть в Google</a><button class="btn g" data-a="tbload">Обновить</button></div>`}</section>${banner()}</div>`;
  },
  learn() {
    const ks = Object.keys(WHO).filter(k => skill(k).length);
    return `<div class="w"><div class="top"><button class="ib" data-a="go" data-id="team" aria-label="Назад">${ic('back')}</button><h1>Обучение</h1>${pic('direktor')}</div><div class="next"><h2>Учите <b>Фарруха</b></h2><p class="mut">Расскажите ему всё подряд: как писать сценарии, как снимать, как монтировать. Он сам разложит уроки по сотрудникам, и они будут помнить их в каждой работе.</p><button class="btn" data-a="teach">Рассказать Фарруху</button></div>${ks.map(k => `<h2 class="fh">${k === 'all' ? 'Вся <b>команда</b>' : `${WHO[k]}, <b>${CREW.find(c => c[0] === k)[2].toLowerCase()}</b>`}</h2><div class="group">${skill(k).map(r => `<div class="cell slot"><span class="tx"><p>${esc(r.rule)}</p>${r.project ? `<span class="mut">Только ${esc(P(r.project).name)}</span>` : ''}</span><button class="ib" data-a="unlearn" data-id="${k}:${r.id}" aria-label="Убрать урок">${ic('x', 18)}</button></div>`).join('')}</div>`).join('') || '<p class="note"><b>Уроков пока нет.</b> Начните с простого: «Сценарий всегда начинай с вопроса».</p>'}${banner()}</div>`;
  }
});
Object.assign(act, {
  rproj: id => { v.project = id; v.more = 0; const x = $('.logos').scrollLeft; draw(true); $('.logos').scrollLeft = x; }, rcat: k => { v.rk = k; v.more = 0; draw(true); },
  toready: x => { const [p, k] = x.split(':'); v.project = p; v.rk = k; nav('ready', { rk: k }); },
  dltable: () => { const pr = v.project, q = s => '"' + String(s).replace(/^[=+@-]/, "'$&").replace(/"/g, '""') + '"', L = TB[pr]?.cells || []; if (!L.length) return toast('Таблица ещё не загрузилась'); saveFile(`Контент-план ${P(pr).name} ${day()}.csv`, [['Дата', 'Раздел', 'Задача', 'Статус'], ...L.map(c => [c.date.split('-').reverse().join('.'), c.col, c.text, SLOT[c.st]])].map(r => r.map(q).join(';')).join('\r\n'), 'text/csv'); },
  dlwork: () => { const w = S.works[v.id]; saveFile(w.title.split('\n')[0].slice(0, 60) + '.txt', wtext(w), 'text/plain'); },
  teach: () => { draft.bq = draft.bq || 'Научи команду: '; nav('boss'); const e = $('#bq'); e.focus(); e.setSelectionRange(e.value.length, e.value.length); },
  unlearn: x => { const [k, id] = x.split(':'), old = S.reports['skill-' + k], put = rules => { save('reports', 'skill-' + k, { ...old, rules }); draw(true); }; put(old.rules.filter(r => r.id !== id)); toast('Урок убран', 'Вернуть', () => put(old.rules)); },
  halt: () => { const id = v.id; live[id]?.ctl.abort(); save('works', id, { ...S.works[id], stop: 1 }); draw(true); }, run: () => { save('works', v.id, { ...S.works[v.id], stop: 0 }); go(v.id); },
  paintit: () => { const id = v.id; side = side.then(() => drawFor(id)); toast('Ситора начинает рисовать'); },
  brief: i => { const id = BR(), b = S.reports[id], x = b?.items[i]; if (!x || live.boss) return; if (!sample) return knClaude(); save('reports', id, { ...b, items: b.items.map((y, j) => j == i ? { ...y, done: 1 } : y) }); order(`Проект ${P(x.project).name}. ${x.task}`); },
  rebrief: () => makeBrief(1)
});

// ---------- Ситора сама рисует макет, когда тексты поста готовы
async function drawFor(id) {
  const w = S.works[id]; if (!w || w.stage !== 'edit' || w.design || !sample) return;
  try {
    const d = await makeDesign(`${w.title.split('\n')[0]}\n${w.kind === 'carousel' ? 'Нарисуй только первый слайд карусели, обложку.' : ''}\nТексты и композиция от дизайнера:\n${(w.steps.design || '').slice(0, 3000)}`, null, { project: w.project, kind: 'post' }), n = S.works[id];
    if (d && n?.stage === 'edit') { save('works', id, { ...n, design: d, stage: 'approve', result: w.kind === 'carousel' ? 'Ситора нарисовала обложку. Тексты остальных слайдов ниже.' : 'Ситора нарисовала макет.', updated: Date.now() }); toast('Макет готов', 'Открыть', () => act.work(id)); draw(); }
  } catch (e) { toast(fail(e)); }
}

// ---------- подсказки: команда сама пишет, что сделать
const BR = () => 'brief-' + day(), flag = k => { try { return localStorage['ok_' + k] === '1'; } catch { return false; } }, setFlag = k => { try { localStorage['ok_' + k] = '1'; } catch { } };
const soon = () => { const a = day(), b = day(new Date(Date.now() + 3 * 864e5)); return projects().flatMap(p => (TB[p.id]?.cells || []).filter(c => c.st === 'todo' && c.date >= a && c.date <= b && !works().some(w => w.slot && w.slot.t === tid(p.id) && w.slot.r === c.r && w.slot.c === c.c)).map(c => ({ ...c, p: p.id }))); };
const hints = () => {
  const by = {}; soon().forEach(c => (by[c.p] ||= []).push(c));
  const T = Object.entries(by).map(([p, L]) => `<button class="cell" data-a="toready" data-id="${esc(p)}:${catOf(L[0].kind)}"><span class="two">${pic('blog-kontent-plan')}${plogo(p)}</span><span class="tx"><h3>${esc(P(p).name)}: не готово ${L.length}</h3><span class="mut">Ближайшее: ${esc(nice(L[0].date))}, ${L[0].col}, «${esc(L[0].text)}»</span></span>${ic('next', 20)}</button>`), B = S.reports[BR()]?.items || [];
  const I = B.map((x, i) => x.done ? '' : `<div class="cell">${pic(face(x.who, x.project))}<span class="tx"><h3>${esc(x.text)}</h3><span class="mut">${esc(WHO[x.who])}, ${esc(P(x.project).name)}</span></span><button class="chip" data-a="brief" data-id="${i}">Сделать</button></div>`).filter(Boolean);
  return T.length || I.length || live.brief ? `<section><h2>Команда <b>подсказывает</b></h2>${live.brief ? '<p class="mut" role="status" style="margin:0 4px 12px">Фаррух собирает подсказки на сегодня…</p>' : ''}${T.length || I.length ? `<div class="group">${T.join('')}${I.join('')}</div>` : ''}</section>` : sample && state === 'ok' ? '<button class="btn g full" data-a="rebrief" style="margin-top:18px">Что мне сделать сегодня?</button>' : '';
};
async function makeBrief(hand) {
  if (!sample || live.brief || state !== 'ok' || (S.reports[BR()] && !hand)) return; live.brief = 1; draw();
  try {
    const x = await sample.json(`Ты Фаррух, Директор AI-команды Насима, SMM-специалиста. Сегодня ${day()}. Насим ещё не дал задач. Пусть сотрудники сами коротко предложат, что сделать сегодня и завтра.
Проекты:\n${projects().map(p => `${p.id} = ${p.name}: ${(p.passport || '').replace(/\s+/g, ' ').slice(0, 500)}`).join('\n')}
В работе:\n${works().filter(w => w.stage !== 'done').slice(0, 15).map(w => `- ${w.title.split('\n')[0].slice(0, 80)} | ${P(w.project).name} | ${STAGE[w.stage]}`).join('\n') || 'нет'}
По таблице ещё не готово:\n${soon().slice(0, 20).map(c => `- ${P(c.p).name}, ${c.date}, ${c.col}: ${c.text}`).join('\n') || 'нет данных'}
Сотрудники (ключ = кто): ${CREW.map(c => `${c[0]} = ${c[1]}, ${c[2]}`).join('; ')}.${know('direktor')}
Дай 3–4 разных полезных шага, без повторов того, что уже в работе. Цены, акции и сроки не выдумывай, об акциях с прошедшей датой не пиши. Верни только JSON: {"items":[{"who":"ключ","project":"id","text":"что сделать, до 70 знаков","task":"полное задание для команды, 1–2 предложения"}]}`, { cache: false, modelTier: 'default' });
    const items = (Array.isArray(x?.items) ? x.items : []).filter(i => i?.text && i.task && S.projects[i.project]).slice(0, 4).map(i => ({ who: CREW.some(c => c[0] === i.who) ? i.who : 'dir', project: i.project, text: String(i.text).slice(0, 110), task: String(i.task).slice(0, 700) }));
    save('reports', BR(), { type: 'brief', items, at: Date.now() }); setFlag('ai'); if (hand && !items.length) toast('Срочного нет');
  } catch (e) { if (hand) toast(fail(e)); } delete live.brief; draw();
}
// один раз после запуска: таблицы, подсказки дня и работы, которые прервались
let woke = 0; async function wake() {
  if (woke || state !== 'ok' || !sample) return; woke = 1; for (let i = 0; i < 12 && !mcp; i++) await new Promise(r => setTimeout(r, 500));
  if (mcp && flag('mcp')) for (const p of projects()) if (tid(p.id)) await loadTable(p.id);
  if (!flag('ai')) return;
  works().filter(w => w.stage === 'prep' && !w.stop && Date.now() - w.updated > 18e4 && Date.now() - w.updated < 2 * 864e5).reverse().forEach(w => go(w.id, 1));
  if (!S.reports[BR()]) makeBrief();
}
// сбой связи: одна спокойная повторная попытка
const steady = s => { if (!s) return s; const again = async (f, o) => { try { const r = await f(); setFlag('ai'); return r; } catch (e) { if (o?.signal?.aborted || e?.name === 'AbortError' || ['aborted', 'not_granted', 'rate_limited'].includes(e?.code)) throw e; await new Promise(r => setTimeout(r, 1500)); if (o?.signal?.aborted) throw e; return f(); } }, g = (p, o) => again(() => s(p, o), o); g.json = (p, o) => again(() => s.json(p, o), o); g.limits = () => s.limits(); return g; };

// ---------- запуск
const boot = async d => {
  if (d?.v && V[d.v.s]) { v = { ...v, ...d.v, wait: 0 }; draft = d.draft || {}; } else { const h = location.hash.slice(1); if (['office', 'plan', 'works', 'team', 'ready', 'learn'].includes(h)) v.s = h; } draw(true);
  const use = n => window.claude?.use ? claude.use(n).catch(() => null) : Promise.resolve(null);
  use('sample').then(async s => { sample = steady(s); wake(); try { const l = await s?.limits(); canImg = !!l?.images; canWeb = !!l?.webSearch; } catch { } draw(); });
  use('tts').then(x => { tts = x; draw(); });
  use('mcp').then(x => { mcp = x; draw(); wake(); }); use('downloads').then(x => { dl = x; draw(); });
  use('desktop').then(async x => { desk = x; try { deskState = await x?.install?.state() || ''; } catch { } });
  use('assets').then(a => { assets = a; draw(); });
  use('dictation').then(x => { dict = x; if (!x) return; x.onPartial(({ text }) => heard.part(text)); x.onFinal(({ text }) => heard.fin(text)); x.onState(({ state }) => { if (state === 'idle') heard.idle(); }); draw(); });
  const t = setTimeout(() => { if (state === 'load') { state = 'off'; draw(); } }, 12000);
  db = await use('db'); if (!db) { clearTimeout(t); state = 'off'; return draw(); }
  for (const c of Object.keys(S)) db.collection(c).onSnapshot(q => { const o = {}; q.docs.forEach(x => o[x.id] = JSON.parse(JSON.stringify(x.data()))); S[c] = o; ready[c] = 1; if (Object.keys(ready).length === Object.keys(S).length) { clearTimeout(t); if (state !== 'ok') { state = 'ok'; setTimeout(wake, 1500); } } draw(); }, () => { state = 'off'; draw(); });
};
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ v, draft: { t: draft.t, q: draft.q, pass: draft.pass, dt: draft.dt, cn: draft.cn, cc: draft.cc, ca: draft.ca, bq: draft.bq, ct: draft.ct, pt: draft.pt } }));
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
