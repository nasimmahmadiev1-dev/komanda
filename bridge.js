// Мост: вместо Claude даёт приложению память (Google), ИИ (Gemini), голос и файлы
(() => {
  const L = { get: k => { try { return JSON.parse(localStorage['kn_' + k] ?? 'null'); } catch { return null; } }, set: (k, x) => { try { localStorage['kn_' + k] = JSON.stringify(x); return true; } catch { return false; } } };
  const cfg = window.KN = Object.assign({ drive: '', tables: {}, key: '', web: false }, L.get('cfg'), { call: (m, a) => api(m, a) });
  let code = L.get('code') || '';
  const api = async (m, a) => {
    const r = await fetch(APP_URL, { method: 'POST', body: JSON.stringify({ code, m, a }) }), x = await r.json();
    if (x.err) throw Object.assign(new Error(x.msg || x.err), { code: x.err }); return x.ok;
  };
  const note = t => { let e = document.getElementById('kn-net'); if (!e) { e = document.createElement('div'); e.id = 'kn-net'; e.setAttribute('role', 'status'); document.body.append(e); } e.textContent = t; e.hidden = !t; };

  // ---------- память: сначала на телефоне, потом в Google
  const D = L.get('db') || {}, out = L.get('out') || {}, subs = {}; let rev = L.get('rev') || 0, busy = null, loaded = rev > 0;
  const snap = c => ({ docs: Object.entries(D[c] || {}).map(([id, x]) => ({ id, data: () => x })) });
  const fire = c => { if (loaded) (subs[c] || []).forEach(f => f(snap(c))); };
  const put = (p, d) => { const i = p.indexOf('/'), c = p.slice(0, i), id = p.slice(i + 1); D[c] ??= {}; if (d == null) delete D[c][id]; else D[c][id] = d; return c; };
  const keep = () => { const a = L.set('db', D), b = L.set('out', out); if (a) L.set('rev', rev); return b; };
  const sync = () => busy ||= (async () => {
    try {
      let ks; while ((ks = Object.keys(out)).length) {
        const part = [], sent = {}; let n = 0; for (const p of ks) { const s = JSON.stringify(out[p]); if (part.length && n + s.length > 1.5e6) break; n += s.length; sent[p] = s; part.push({ p, d: out[p].d }); }
        await api('push', { items: part }); for (const p in sent) if (JSON.stringify(out[p]) === sent[p]) delete out[p]; L.set('out', out);
      }
      const x = await api('pull', { rev }), ch = new Set(); x.items.forEach(q => { if (!(q.p in out)) ch.add(put(q.p, q.d)); }); rev = x.rev;
      if (x.items.length || !loaded) { keep(); const first = !loaded; loaded = true; (first ? Object.keys(subs) : [...ch]).forEach(fire); } note('');
    } catch (e) { if (e.code === 'code') login('Код больше не подходит. Введите новый.'); else note(Object.keys(out).length ? 'Нет связи. Сохранено на телефоне, отправлю позже' : 'Нет связи с Google'); throw e; }
  })().finally(() => busy = null);
  const write = (p, d) => { out[p] = { d, n: Date.now() + Math.random() }; const c = put(p, d); const ok = keep(); setTimeout(() => fire(c)); const s = sync(); s.catch(() => {}); return ok ? Promise.resolve() : s; };
  const db = { doc: p => ({ set: d => write(p, JSON.parse(JSON.stringify(d))), delete: () => write(p, null) }), collection: c => ({ onSnapshot: f => { (subs[c] ??= []).push(f); if (loaded) setTimeout(() => f(snap(c))); } }) };
  const tick = () => { if (!document.hidden && code) sync().catch(() => {}); };

  // ---------- Gemini
  const MODELS = ['gemini-helium', 'gemini-3.8-flash', 'gemini-3.5-flash-lite'], URL0 = 'https://generativelanguage.googleapis.com/v1beta/models/';
  const b64 = b => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.onerror = no; f.readAsDataURL(b); });
  const pic = async x => { if (typeof x === 'string') x = await (await fetch(x)).blob(); x = x.data instanceof Blob ? x.data : x; const m = await createImageBitmap(x), k = Math.min(1, 1600 / Math.max(m.width, m.height)), c = document.createElement('canvas'); c.width = m.width * k; c.height = m.height * k; c.getContext('2d').drawImage(m, 0, 0, c.width, c.height); return { inlineData: { mimeType: 'image/jpeg', data: c.toDataURL('image/jpeg', .85).split(',')[1] } }; };
  async function call(parts, o = {}, key = cfg.key) {
    let last;
    for (const m of o.models || MODELS) for (const think of [o.think || 'medium', '']) {
      const g = { maxOutputTokens: 32768 }; if (o.json) g.responseMimeType = 'application/json'; if (think) g.thinkingConfig = { thinkingLevel: think };
      const body = { contents: [{ role: 'user', parts }], generationConfig: g }; if (o.web) body.tools = [{ google_search: {} }];
      let r; try { r = await fetch(URL0 + m + ':streamGenerateContent?alt=sse', { method: 'POST', signal: o.signal, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body) }); } catch (e) { throw { code: o.signal?.aborted ? 'aborted' : 'net' }; }
      if (!r.ok) {
        const t = await r.text(); last = { status: r.status, text: t };
        if (/API.?key|API_KEY/i.test(t) && [400, 401, 403].includes(r.status)) throw { code: 'not_granted', ...last };
        if (r.status === 400 && think) continue; break; // лимит, перегрузка или нет модели: берём следующую
      }
      let text = '', buf = '', end = '', src = []; const rd = r.body.getReader(), td = new TextDecoder();
      const eat = s => { if (!s.startsWith('data:')) return; let x; try { x = JSON.parse(s.slice(5)); } catch { return; } const c = x.candidates?.[0]; if (!c) return; for (const p of c.content?.parts || []) if (p.text && !p.thought) text += p.text; end = c.finishReason || end; for (const q of c.groundingMetadata?.groundingChunks || []) if (q.web && !src.some(z => z.url === q.web.uri)) src.push({ title: q.web.title, url: q.web.uri }); o.onText?.({ text }); };
      try { for (;;) { const { done, value } = await rd.read(); buf += done ? td.decode() + '\n' : td.decode(value, { stream: true }); const q = buf.split(/\r?\n/); buf = q.pop(); q.forEach(eat); if (done) break; } } catch { throw { code: o.signal?.aborted ? 'aborted' : 'net' }; }
      if (!text) { last = { status: 0, text: 'пусто ' + end }; break; }
      return { text, truncated: end === 'MAX_TOKENS', sources: src };
    }
    throw { code: last?.status === 429 ? 'rate_limited' : 'fail', ...last };
  }
  const opt = o => ({ signal: o.signal, onText: o.onText, web: o.webSearch && cfg.web, think: o.modelTier === 'complex' ? 'high' : 'medium' });
  const sample = async (p, o = {}) => call([{ text: p }, ...await Promise.all((o.images || []).map(pic))], opt(o));
  sample.limits = async () => ({ images: true, webSearch: !!cfg.web });
  sample.json = async (p, o = {}) => { for (let i = 0; ; i++) { const r = await call([{ text: p }], { ...opt(o), onText: null, json: true }); try { return JSON.parse(r.text.replace(/^\s*```(?:json)?|```\s*$/g, '')); } catch { if (i) throw { code: 'fail' }; } } };

  // ---------- голос: запись с микрофона, текст пишет Gemini
  const cb = {}; let rec = null;
  const wav = (ch, rate) => { const n = ch.reduce((s, c) => s + c.length, 0), all = new Float32Array(n); let i = 0; ch.forEach(c => { all.set(c, i); i += c.length; }); const k = rate / 16000, m = n / k | 0, v = new DataView(new ArrayBuffer(44 + m * 2)), w = (o, s) => [...s].forEach((c, j) => v.setUint8(o + j, c.charCodeAt(0))); w(0, 'RIFF'); v.setUint32(4, 36 + m * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, m * 2, true); for (let j = 0; j < m; j++) { const a = j * k | 0, b = Math.min(n, Math.max(a + 1, (j + 1) * k | 0)); let s = 0; for (let q = a; q < b; q++) s += all[q]; v.setInt16(44 + j * 2, Math.max(-1, Math.min(1, s / (b - a))) * 32767, true); } return new Blob([v], { type: 'audio/wav' }); };
  const dictation = {
    start: async () => {
      if (rec) return; const ctx = new (window.AudioContext || webkitAudioContext)(), me = rec = { ctx, ch: [], heard: 0, quiet: 0, t: Date.now() }; ctx.resume();
      try { me.st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch (e) { rec = null; ctx.close(); throw { code: 'not_granted' }; }
      if (rec !== me) { me.st.getTracks().forEach(t => t.stop()); ctx.close(); return; }
      const src = ctx.createMediaStreamSource(me.st), sp = me.sp = ctx.createScriptProcessor(4096, 1, 1);
      sp.onaudioprocess = e => { const d = e.inputBuffer.getChannelData(0); me.ch.push(new Float32Array(d)); let s = 0; for (const x of d) s += x * x; const sec = d.length / ctx.sampleRate; if (Math.sqrt(s / d.length) > .012) { me.heard += sec; me.quiet = 0; } else me.quiet += sec; if ((me.heard > .4 && me.quiet > 2.2) || Date.now() - me.t > 90000 || (me.heard < .1 && me.quiet > 9)) dictation.stop(); };
      src.connect(sp); sp.connect(ctx.destination); cb.st?.({ state: 'listening' });
    },
    stop: async () => {
      const me = rec; if (!me) return; rec = null; if (!me.sp) return cb.st?.({ state: 'idle' }); me.sp.onaudioprocess = null; me.sp.disconnect(); me.st.getTracks().forEach(t => t.stop()); const rate = me.ctx.sampleRate; me.ctx.close();
      try { if (me.heard > .2) { note('Записываю ваши слова…'); const r = await call([{ inlineData: { mimeType: 'audio/wav', data: await b64(wav(me.ch, rate)) } }, { text: 'Запиши дословно, что сказал человек. Он говорит по-русски или по-таджикски. Верни только его слова, без пояснений и без перевода. Если речи нет, верни один знак -.' }], { models: ['gemini-3.5-flash-lite', 'gemini-3.8-flash', 'gemini-helium'], think: 'low' }); note(''); const t = r.text.trim(); if (t && t !== '-') cb.fin?.({ text: t }); } }
      catch (e) { note(e.code === 'rate_limited' ? 'Бесплатный лимит на сейчас закончился' : 'Не расслышал. Попробуйте ещё раз'); setTimeout(() => note(''), 4000); } cb.st?.({ state: 'idle' });
    },
    onPartial: () => {}, onFinal: f => cb.fin = f, onState: f => cb.st = f
  };
  const need = { sample: () => cfg.key && sample, db: () => db, dictation: () => cfg.key && navigator.mediaDevices?.getUserMedia ? dictation : null,
    mcp: () => ({ callTool: async (s, m, a) => { const q = a.requests?.[0]?.repeatCell?.cell.userEnteredFormat.backgroundColor; if (q && q.green && !q.blue) throw { code: "old" }; return ({ payload: await api(m, a) }); } }),
    assets: () => ({ upload: async f => api('file', { name: f.name, mime: f.type, b64: await b64(f) }) }),
    downloads: () => ({ save: async ({ filename, data }) => { const f = new File([data], filename, { type: data.type || 'image/png' }); if (/iPhone|iPad|Android/.test(navigator.userAgent) && navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] }).catch(e => { throw { code: e.name === 'AbortError' ? 'cancelled' : 'fail' }; }); const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); } }) };
  window.claude = { use: async n => need[n]?.() || null };

  // ---------- окна: вход, ключ, обновление
  const box = (html, on) => { let e = document.getElementById('kn'); if (!e) { e = document.createElement('div'); e.id = 'kn'; e.setAttribute('role', 'dialog'); document.body.append(e); } e.innerHTML = `<form>${html}</form>`; const f = e.firstChild; f.onsubmit = async q => { q.preventDefault(); const b = f.querySelector('.btn'), m = f.querySelector('.er'); if (b.disabled) return; b.disabled = true; m.textContent = 'Проверяю…'; try { await on(f.querySelector('input').value.trim()); } catch (x) { m.textContent = x.say || 'Нет связи. Проверьте интернет и попробуйте ещё раз.'; b.disabled = false; } }; return e; };
  const hello = async () => { const old = L.get('team'), x = await api('hello', { teamHash: old?.h }); Object.assign(cfg, { drive: x.drive, tables: x.tables, key: x.key, web: x.web, manus: x.manus }); L.set('cfg', cfg); if (x.team) L.set('team', { h: x.teamHash, t: x.team }); return x.team || old.t; };
  let started = 0;
  const js = t => { const s = document.createElement('script'); s.textContent = t; document.head.append(s); };
  const start = team => { if (started) return; started = 1; document.getElementById('kn')?.remove(); js(team); const s = document.createElement('script'); s.src = 'app.js?v=' + VERSION; document.body.append(s); tick(); setInterval(tick, 30000); setInterval(fresh, 600000); addEventListener('online', tick); document.addEventListener('visibilitychange', () => { tick(); if (!document.hidden) fresh(); }); };
  function login(say = '') {
    if (document.getElementById('kn')) return;
    box(`<h1>AI-команда <b>NASIM</b></h1><p>Введите код для входа. На этом телефоне он нужен один раз.</p><input class="f" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="Код для входа" placeholder="XXXX-XXXX-XXXX"><p class="er" role="alert">${say}</p><button class="btn">Войти</button>`, async t => {
      code = t.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/(.{4})(?=.)/g, '$1-'); let team; try { team = await hello(); } catch (e) { throw e.code === 'code' ? { say: 'Код не подошёл. Проверьте буквы и цифры.' } : e; }
      L.set('code', code); if (started) location.reload(); else start(team);
    });
  }
  // Без ключа команда думает только в версии Claude: туда и ведём
  window.knClaude = () => {
    const e = box(`<h1>Приложение <b>переехало</b></h1><p>В новом Фаррух отвечает, и там всё сразу: задачи, готовое, план и архив. Нужно один раз:</p><ol><li>Откройте его кнопкой ниже.</li><li>В Safari нажмите «Поделиться», затем «На экран Домой».</li><li>Этот старый значок уберите.</li></ol><a class="btn" style="text-align:center;text-decoration:none;color:#fff" href="https://claude.ai/artifact/AvtmFjC3M1pmmDYEuSu4mQ" target="_blank" rel="noopener">Открыть новое приложение</a><button type="button" class="btn g">Закрыть</button>`, async () => {});
    e.querySelector('.g').onclick = () => e.remove();
  };
  window.knKey = () => {
    const e = box(`<h1>Подключить <b>ИИ</b></h1><p>Команда думает через Gemini от Google. Ключ бесплатный, карта не нужна.</p><ol><li><a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Откройте Google AI Studio</a></li><li>Нажмите «Create API key» и скопируйте ключ.</li><li>Вставьте его сюда.</li></ol><input class="f" type="password" autocomplete="off" aria-label="Ключ Gemini" placeholder="${cfg.key ? 'Ключ уже есть, можно заменить' : 'Ключ Gemini'}"><p class="er" role="alert"></p><button class="btn">Подключить</button><button type="button" class="btn g">Позже</button>`, async k => {
      if (!k) throw { say: 'Вставьте ключ.' };
      try { await call([{ text: 'Ответь одним словом: да' }], { think: 'low' }, k); } catch (x) { throw { say: x.code === 'not_granted' ? 'Ключ не подошёл. Скопируйте его целиком.' : x.code === 'rate_limited' ? 'Google говорит, что лимит этого ключа закончился. Попробуйте позже.' : x.code === 'net' ? 'Нет связи. Проверьте интернет.' : 'Gemini не ответил. Попробуйте через минуту.' }; }
      let web = false; try { web = (await call([{ text: 'Найди в интернете, какой сегодня курс доллара. Одна строка.' }], { web: true, think: 'low', models: MODELS.slice(0, 2) }, k)).sources.length > 0; } catch { }
      await api('key', { key: k, web }); Object.assign(cfg, { key: k, web }); L.set('cfg', cfg); location.reload();
    }); e.querySelector('.g').onclick = () => e.remove();
  };
  window.knManus = () => {
    const e = box(`<h1>Подключить <b>Manus</b></h1><p>Нужен ваш аккаунт Manus. Каждое задание тратит кредиты этого аккаунта.</p><ol><li><a href="https://manus.im/app" target="_blank" rel="noopener">Откройте Manus</a></li><li>Настройки, раздел «API Integration».</li><li>Нажмите «Create API Key», скопируйте ключ и вставьте сюда.</li></ol><input class="f" type="password" autocomplete="off" aria-label="Ключ Manus" placeholder="Ключ Manus"><p class="er" role="alert"></p><button class="btn">Подключить</button><button type="button" class="btn g">Позже</button>`, async k => {
      if (!k) throw { say: 'Вставьте ключ.' }; try { await api('manus_key', { key: k }); } catch (x) { throw x.code === 'fail' ? { say: 'Ключ не подошёл. Скопируйте его целиком.' } : x; }
      cfg.manus = true; L.set('cfg', cfg); location.reload();
    }); e.querySelector('.g').onclick = () => e.remove();
  };
  const fresh = async () => { try { const x = await (await fetch('version.json?t=' + Date.now(), { cache: 'no-store' })).json(); if (x.v === VERSION || document.getElementById('kn-up')) return; const b = document.createElement('button'); b.id = 'kn-up'; b.textContent = 'Вышло обновление. Нажмите'; b.onclick = () => location.reload(); document.body.append(b); } catch { } };
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  addEventListener('DOMContentLoaded', async () => {
    if (!code) return login(); const old = L.get('team')?.t;
    if (old) { start(old); hello().catch(e => { if (e.code === 'code') login('Код больше не подходит. Введите новый.'); }); }
    else try { start(await hello()); } catch (e) { login(e.code === 'code' ? 'Введите новый код.' : ''); }
  });
})();
