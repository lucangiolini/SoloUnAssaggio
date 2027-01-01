/* Solo un assaggio — schermate in HTML sopra il canvas: iniziale, sfida, fine partita, case, schede, pausa, medaglie, opzioni, ricetta. Qui vive anche il salvataggio. */
const Schermate = (() => {
  const $ = id => document.getElementById(id), TUTTE = Serate.TUTTE, CASE = Serate.CASE, N = TUTTE.length;
  const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.'), dec = n => (Math.round(n * 10) / 10).toLocaleString('it-IT', { minimumFractionDigits: 1 });
  const pl = (n, a, b) => fmt(n) + ' ' + (n === 1 ? a : b), pick = a => a[Math.random() * a.length | 0];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const oggi = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

  /* ---------- salvataggio ---------- */
  const CHIAVE = 'assaggio.v1';
  const vuoto = () => ({ v: 1, stelle: {}, abb: { paioli: 0, punti: 0 }, giorno: {}, tot: { grammi: 0, bocconi: 0, sulFilo: 0, bluff: 0, beccato: 0, filoMax: 0, fontina: 0, partite: 0 }, med: {}, aiuti: {}, opz: { musica: true, effetti: true },
    colpo: { record: 0, partite: 0, filo: 0, sfide: 0, vinte: 0, guardie: {} }, fz: '', chiesto: 0, duelli: 0, installa: 0 });
  let S = vuoto(), scritto = true;
  const leggi = () => { try {
    const r = JSON.parse(localStorage.getItem(CHIAVE));
    if (r && r.v === 1) for (const k in S) if (S[k] && typeof S[k] === 'object' && r[k] && typeof r[k] === 'object') for (const i in r[k]) {
      const x = r[k][i]; if (k === 'opz') { if (typeof x === 'boolean') S.opz[i] = x; continue; } if (k === 'med') { if (x) S.med[i] = x; continue; }
      if (!Number.isFinite(x) || x < 0 || (k === 'stelle' ? !(/^\d+$/.test(i) && i < N) : k === 'giorno' ? !/^\d{4}-\d\d-\d\d$/.test(i) : k !== 'aiuti' && !(i in S[k]))) continue; // solo chiavi nostre
      S[k][i] = k === 'stelle' ? x & 7 : k === 'abb' ? Math.floor(x) : x;
    }
    if (!r || r.v !== 1) return;
    if (r.colpo && r.colpo.guardie) for (const c of CASE) if (r.colpo.guardie[c.id]) S.colpo.guardie[c.id] = 1;
    if (typeof r.fz === 'string' && /^[tfo]$/.test(r.fz)) S.fz = r.fz; for (const k of ['chiesto', 'duelli', 'installa']) if (Number.isFinite(r[k]) && r[k] > 0) S[k] = r[k];
    if (!r.colpo) delete S.giorno[oggi()]; // fino alla 1.2 il Colpo del giorno era a punti: la prova di oggi si può ancora fare
  } catch (e) {} }; leggi();
  const salva = () => { S.aiuti = { ...Gioco.aiuti }; try { localStorage.setItem(CHIAVE, JSON.stringify(S)); scritto = true; } catch (e) { scritto = false; } };
  const rileggi = () => { if (!scritto) return; try { if (!localStorage.getItem(CHIAVE)) return; } catch (e) { return; } S = vuoto(); leggi(); Object.assign(Gioco.aiuti, S.aiuti); suoni(); }; // mai buttare progressi che non si è riusciti a scrivere
  const bit = m => (m & 1) + (m >> 1 & 1) + (m >> 2 & 1), stelleDi = i => bit(S.stelle[i] || 0), totale = () => TUTTE.reduce((s, _, i) => s + stelleDi(i), 0), fatta = i => !!(S.stelle[i] & 1);
  const aperta = c => c < CASE.length && (c === 0 || [0, 1, 2].filter(k => fatta((c - 1) * 3 + k)).length >= 2);
  const giocabile = i => i >= 0 && i < N && aperta(i / 3 | 0);
  // la prossima: quella dopo la più avanzata; se è chiusa, la prima rimasta indietro; finito tutto, la prima senza tre stelle
  function prossima() {
    let m = -1; for (let i = 0; i < N; i++) if (fatta(i)) m = i; if (giocabile(m + 1)) return m + 1;
    for (let i = 0; i < N; i++) if (giocabile(i) && !fatta(i)) return i; for (let i = 0; i < N; i++) if (stelleDi(i) < 3) return i; return N - 1;
  }

  /* ---------- testi, con ripieghi ---------- */
  const T = k => typeof Testi !== 'undefined' && Testi[k] || null;
  const guardia = id => (T('GUARDIE') || {})[id] || { nome: id, casa: id, regola: '', frase: '' };
  const OB = { filo: n => `Tira un filo di ${dec(n)} metri`, sulFilo: n => `Mangia ${pl(n, 'boccone', 'bocconi')} sul filo`, bluff: n => `Fingi di mescolare ${pl(n, 'volta', 'volte')}`, boccone: n => `Un boccone da ${Math.round(n * Nucleo.GRAMMI)} grammi`, fontina: n => `Mangia ${pl(n, 'boccone', 'bocconi')} di fontina`, svelto: n => `Finisci con ${n} secondi d’avanzo` };
  const obiettivo = o => { try { const f = (T('OBIETTIVI') || {})[o.tipo]; if (f) return f(o.n); } catch (e) {} return OB[o.tipo](o.n); };
  const FINE = { vinta: ['«Qui mancava già prima.»'], cucchiai: ['«Il cucchiaio lo tengo io.»'], tempo: ['«È pronto. Lavati le mani.»'] };
  const frase = (k, g, st, ctx) => { try { const f = T('CHIUSA'); if (f) return f(st, ctx); } catch (e) {} const f = (T('FINE') || {})[k]; return Array.isArray(f) && f.length ? pick(f) : g.frase || pick(FINE[k]); };
  const MEDR = [
    { id: 'primo', nome: 'Solo un assaggio', come: 'Finisci la prima serata', prova: s => s.stelle[0] },
    { id: 'filo2', nome: 'Filo diretto', come: 'Tira un filo di due metri', prova: s => s.tot.filoMax >= 2 },
    { id: 'tosta', nome: 'Faccia tosta', come: 'Fingi di mescolare 25 volte', prova: s => s.tot.bluff >= 25 },
    { id: 'chili', nome: 'Dieci chili', come: 'Ruba dieci chili in tutto', prova: s => s.tot.grammi >= 10000 },
    { id: 'tutto', nome: 'Paiolo lucido', come: 'Prendi tutte le 72 stelle', prova: s => Object.values(s.stelle).filter(x => x === 7).length >= 24 }
  ];
  const medaglie = () => T('MEDAGLIE') || MEDR;
  function premia() { const n = medaglie().filter(m => { try { return !S.med[m.id] && m.prova(S); } catch (e) { return false; } }); for (const m of n) S.med[m.id] = oggi(); salva(); return n; }

  /* ---------- schermate e schede ---------- */
  let ritorno = null, indietro = null, armato = true, armT = 0, nuova = false, aperto = false;
  const schermo = () => document.body.dataset.schermo, tutti = () => [...document.querySelectorAll('.schermo'), $('cv')];
  for (const id of ['velo', 'fine']) { // il dito che pescava non deve scegliere
    $(id).addEventListener('pointerdown', () => { if (performance.now() >= armT) armato = true; }, true);
    $(id).addEventListener('click', e => { if (!armato && e.detail) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
  $('velo').addEventListener('click', e => { if (e.target === $('velo') && indietro) indietro(); });
  function scheda(html, back, cls = '') {
    const v = $('velo'), s = $('scheda'); if (!aperto) ritorno = document.activeElement; aperto = true; s.className = cls; s.innerHTML = html; s.style.animation = 'none'; void s.offsetWidth; s.style.animation = '';
    const h = s.querySelector('h2'); if (h) h.id = 'scheda-t'; v.classList.add('on'); v.scrollTop = 0; armato = false; armT = performance.now() + 300; indietro = back || null;
    for (const e of tutti()) e.inert = true; for (const c of s.querySelectorAll('canvas[data-g]')) ritratto(c, c.dataset.g); s.focus({ preventScroll: true });
  }
  function chiudi() {
    armato = true; aperto = false; $('velo').classList.remove('on'); for (const e of tutti()) e.inert = false; if (ritorno && ritorno.isConnected) ritorno.focus({ preventScroll: true }); ritorno = indietro = null;
    if (schermo() === 'home') nuova ? location.reload() : home(); // se nel frattempo è passata la mezzanotte, il record di oggi cambia
  }
  // chi ha ingrandito un menu entrerebbe in partita con la Pausa fuori vista e il pizzico spento: si torna a 1, e fuori dal gioco lo zoom resta permesso
  const zoom = via => { const m = document.querySelector('meta[name=viewport]'); m.content = m.content.replace(/,maximum-scale=1$/, '') + (via ? ',maximum-scale=1' : ''); };
  function mostra(n, zitto) {
    if (n === 'home' && nuova) return location.reload(); document.body.dataset.schermo = n; zoom(n === 'gioco'); chiudi(); $('cv').tabIndex = n === 'gioco' ? 0 : -1;
    if (n !== 'sfida') pulisci(); if (n !== 'gioco') Gioco.chiudi(); if (n !== 'duello' && inDue) { inDue = false; Duello.chiudi(); } if (Suono.menu) Suono.menu(n !== 'gioco' && n !== 'duello'); if (n === 'home') home(); if (n === 'case') leCase(); misura();
    const f = n === 'home' ? $('b-via') : n === 'sfida' ? $('b-sfida') : n === 'fine' ? $('b-ancora') : n === 'duello' ? null : n === 'case' ? document.querySelector('.sera.ora') || $('b-indietro') : $('cv'); if (f && !zitto) f.focus({ preventScroll: true });
  }
  const su = (id, fn) => { $(id).onclick = () => { Suono.init(); Suono.tocco(); fn(); }; };
  function misura() { // il pulsante Pausa sta nell'angolo che l'HUD del canvas lascia libero (x 335-385, y 10-60)
    Gioco.misura(); const g = Gioco.geo, r = $('cv').getBoundingClientRect(), d = $('cv').width / (r.width || 1), b = $('b-pausa').style, k = g.S / d;
    if (schermo() === 'home') { const m = document.querySelector('#home .menu').getBoundingClientRect(); giu = innerWidth > innerHeight ? 760 : (m.top * d - g.OY) / g.S; }
    b.left = Math.min(r.left + g.OX / d + 335 * k, innerWidth - 50) + 'px'; b.top = Math.max(4, g.OY / d + 36 * k - 23) + 'px';
  }

  /* ---------- ritratti delle guardie ---------- */
  const FONDI = { ida: '#F2C66B', pina: '#8FC1B5', gino: '#E39A62', geometra: '#B9CFE0', berta: '#C9D48A', sposi: '#F0B7AE', fulvio: '#6FB2C4', suprema: '#F3D98C' };
  function ritratto(c, id, ombra) {
    c.rifai = () => ritratto(c, id, ombra);
    const d = Math.min(3, devicePixelRatio || 1), w = c.clientWidth || 84, h = c.clientHeight || 96, prima = D.g, g = c.getContext('2d'); c.width = w * d; c.height = h * d;
    try {
      const st = Nucleo.crea({ guardia: id }); Object.assign(st, { turn: 1, nt: 0, pieno: 0, duck: 0, shock: 0, chi: 0 }); D.g = g; const due = id === 'sposi', k = Math.min(w / (due ? 205 : 138), h / 150) * d;
      g.lineJoin = 'round'; for (const i of due ? [0, 1] : [0]) { const x = due ? (i ? 52 : -52) : 0, su = { suprema: 62, sposi: 34, pina: -10 }[id] || 0; g.setTransform(k, 0, 0, k, c.width / 2 + x * k, c.height * (due ? .56 : .57) + (180 - su) * k); st.chi = i; g.save(); (ArteGuardie[id] || ArteGuardie.ida)(st, i, 195); g.restore(); }
      if (ombra) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#6D564D'; g.fillRect(0, 0, c.width, c.height); }
    } catch (e) {} finally { D.g = prima; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'destination-over'; g.fillStyle = ombra ? '#DCCBA6' : FONDI[id] || '#F2C66B'; g.fillRect(0, 0, c.width, c.height);
  }
  const dice = (id, html) => `<div class="dice"><canvas data-g="${id}" aria-hidden="true"></canvas><div>${html}</div></div>`;

  /* ---------- iniziale ---------- */
  const finta = { st: null }; let giu = 520; // giu: fin dove si vede lo sfondo prima del menu, in coordinate logiche
  function sfondo(g) {
    if (typeof Copertina !== 'undefined' && Copertina.disegna) { // sugli schermi corti si stringe ancora, o del furto non si vede niente
      const k = D.cl((giu - 112) / 316, .6, 1); if (k === 1) return Copertina.disegna(g, giu);
      g.save(); g.fillStyle = '#FFD978'; g.fillRect(-300, -300, 990, 1400); g.translate(195, 112); g.scale(k, k); g.translate(-195, -112); Copertina.disegna(g, 428); g.restore(); return; }
    const st = finta.st || (finta.st = Nucleo.crea({ guardia: 'ida', pezzi: ['toma', 'fontina'], nPezzi: 3 })); Object.assign(st, { pieno: 0, duck: 0, shock: 0 }); st.nt = D.calm ? 0 : D.T % 4; // ripiego: la scena di gioco, ferma
    const k = D.cl((giu - 70) / 534, .5, .84); g.save(); g.translate(195 * (1 - k), 70); g.scale(k, k); Ambienti.ida(st); g.save(); g.translate(222, 400); ArteGuardie.ida(st, 0, 222); g.restore(); Scena.paiolo(st); Scena.ladro(st); g.restore();
  }
  const fatto = d => Object.prototype.hasOwnProperty.call(S.giorno, d), NUM = n => fmt(n) + ' g';
  function home() {
    const k = oggi(); let n = ''; try { n = T('HOME') ? T('HOME')(new Date(), S) : ''; } catch (e) {}
    $('nonna-t').textContent = String(n || 'La polenta è sul fuoco. Non toccare niente.');
    $('via-s').textContent = S.colpo.record ? `Record: ${NUM(S.colpo.record)}` : 'Solo un assaggio, poi basta';
    $('giorno-s').textContent = fatto(k) ? `Fatto: ${NUM(S.giorno[k])}` : 'Da fare'; $('b-giorno').classList.toggle('fatto', fatto(k)); $('b-duello').hidden = $('b-duello2').hidden = typeof Duello === 'undefined';
    const nuovo = !S.tot.partite && !S.colpo.partite && !totale(); for (const b of ['b-giorno', 'b-case', 'b-med']) $(b).hidden = nuovo; // alla prima apertura c'è una cosa sola da fare
    $('installa').hidden = !(S.colpo.partite >= 3 && !S.installa && iosSafari());
  }
  // solo dove il consiglio serve davvero: Safari su iPhone o iPad, non già installata, non dentro un'altra app
  function iosSafari() { const u = navigator.userAgent, ios = /iP(hone|ad|od)/.test(u) || /Macintosh/.test(u) && navigator.maxTouchPoints > 1; let sola = true; try { sola = self === top; } catch (e) { sola = false; }
    return ios && sola && /Version\/[\d.]+.*Safari\//.test(u) && !/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|GSA|DuckDuckGo|Instagram|FBA[NV]|Line\//.test(u) && !navigator.standalone && !matchMedia('(display-mode: standalone)').matches; }

  /* ---------- apertura da un link di sfida ---------- */
  let sfida = null, inDue = false;
  const C = () => typeof Condividi !== 'undefined' ? Condividi : null;
  const SUO = { t: 'Chi ti sfida sta con la toma.', f: 'Chi ti sfida sta con la fontina.', o: 'Chi ti sfida usa quello che c’è in frigo.' };
  const pulisci = () => { try { if (location.hash) history.replaceState(null, '', location.pathname + location.search); } catch (e) {} };
  /* vero se l'indirizzo portava una sfida buona; link rotti o scaduti: indirizzo ripulito e home normale */
  function daLink() {
    if (!/^#s/i.test(location.hash)) return false; let q = null; try { q = C() && C().leggi(location.hash); } catch (e) {}
    if (!q || !Number.isFinite(q.seme) || !(q.g > 0)) { pulisci(); return false; } if (sfida && sfida.seme === q.seme && sfida.g === Math.round(q.g)) return true; /* stesso link riaperto: stessa sfida, si conta una volta */ sfida = { g: Math.round(q.g), seme: q.seme, traccia: Array.isArray(q.traccia) ? q.traccia : [], fz: q.fz }; return true;
  }
  const MIE = 'assaggio.mie', mie = () => { try { return JSON.parse(localStorage.getItem(MIE)) || {}; } catch (e) { return {}; } }; // i paioli che ho mandato in giro, e con quanto
  const ricorda = (seme, g) => { try { const m = mie(), k = '_' + seme, v = Math.max(g, +m[k] || 0); delete m[k]; m[k] = v; for (const x of Object.keys(m).slice(0, -30)) delete m[x]; localStorage.setItem(MIE, JSON.stringify(m)); } catch (e) {} };
  function laSfida() {
    $('sfida-g').textContent = NUM(sfida.g); const f = (T('FAZIONI') || {})[sfida.fz], s = $('sfida-fz'); s.hidden = !SUO[sfida.fz]; s.innerHTML = SUO[sfida.fz] ? esc(SUO[sfida.fz]) : '';
    const io = +mie()['_' + sfida.seme] || 0; if (io) { s.hidden = false; s.textContent = `Su questo paiolo tu avevi fatto ${NUM(io)}${io > sfida.g ? ': sei ancora davanti.' : io < sfida.g ? ': ti ha superato.' : '. Pari al grammo.'}`; }
    mostra('sfida', true); ritratto($('sfida-c'), 'ida'); $('b-sfida').focus({ preventScroll: true });
  }

  /* ---------- le case ---------- */
  const stelline = i => `<span class="st" aria-hidden="true">${[0, 1, 2].map(k => stelleDi(i) > k ? '★' : '☆').join('')}</span>`;
  function leCase() {
    const ora = prossima(); $('case-stelle').textContent = `★ ${totale()}/${N * 3}`; $('case-stelle').setAttribute('aria-label', `${pl(totale(), 'stella', 'stelle')} su ${N * 3}`);
    $('lista').innerHTML = CASE.map((c, i) => { const g = guardia(c.id), ok = aperta(i), man = i ? 2 - [0, 1, 2].filter(k => fatta((i - 1) * 3 + k)).length : 0;
      return `<li class="casa${ok ? '' : ' chiusa'}"><canvas aria-hidden="true"></canvas><div><h3>${esc(g.casa)}</h3><p>${ok ? esc(g.nome) : 'Porta chiusa'}</p></div>` + (ok ? `<div class="sere">${[0, 1, 2].map(k => { const n = i * 3 + k; return `<button class="sera${n === ora ? ' ora' : ''}" data-i="${n}" aria-label="${esc(g.casa)}, serata ${k + 1}, ${pl(stelleDi(n), 'stella', 'stelle')} su 3">${k + 1}${stelline(n)}</button>`; }).join('')}</div>` : `<div class="sere"><div class="chiave">${aperta(i - 1) ? `Si apre con ${man === 1 ? 'un’altra serata riuscita' : 'due serate riuscite'} nella casa prima.` : 'Si apre con due serate riuscite nella casa prima.'}</div></div>`) + '</li>'; }).join('');
    [...$('lista').querySelectorAll('canvas')].forEach((c, i) => ritratto(c, CASE[i].id, !aperta(i)));
    for (const b of $('lista').querySelectorAll('.sera')) b.onclick = () => { Suono.init(); Suono.tocco(); serata(+b.dataset.i); };
    const o = $('lista').children[ora / 3 | 0]; $('case').scrollTop = 0; if (o && o.offsetTop + o.offsetHeight > innerHeight * .8) $('case').scrollTop = o.offsetTop - $('lista').offsetTop - 16;
  }
  function mete(i, m, st) {
    const q = TUTTE[i], v = st ? Serate.valore(st, q.ob) : 0, manca = st && st.fine === 'vinta' && !(m & 4) && /^(filo|boccone)$/.test(q.ob.tipo) ? `: stavolta ${q.ob.tipo === 'filo' ? dec(v) + ' m' : Math.round(v * Nucleo.GRAMMI) + ' g'}` : '';
    return `<ul class="mete">${[`Ruba ${fmt(q.grammi)} grammi in ${q.durata} secondi`, 'Non farti beccare' + (st && st.tot.beccato ? `: è successo ${pl(st.tot.beccato, 'volta', 'volte')}` : ''), obiettivo(q.ob) + manca].map((t, k) => `<li class="${m >> k & 1 ? 'on' : ''}"><span>${esc(t)}<span class="sr">${m >> k & 1 ? ', stella presa' : ', stella da prendere'}</span></span></li>`).join('')}</ul>`;
  }
  function serata(i) {
    const q = TUTTE[i], g = guardia(q.guardia);
    scheda(`<p class="sub">${esc(g.casa)}, serata ${q.num + 1}</p><h2>${esc(g.nome)}</h2>${dice(q.guardia, `<p class="regola">${esc(g.regola)}</p><p>${esc((g.serate || [])[q.num] || g.frase)}</p>`)}${mete(i, S.stelle[i] || 0)}<button class="big" id="go">Si ruba</button><button class="link" id="no">Indietro</button>`, chiudi);
    su('go', () => gioca('serata', i)); su('no', chiudi);
  }

  /* ---------- partita ---------- */
  function gioca(modo, i) { // modo 'sfida': un Colpo sul paiolo di un altro
    const d = new Date(), k = oggi(d), seme = Math.random() * 1679616 | 0, prima = S.colpo.partite ? {} : { vite: 2 }; let x; // la primissima volta la Nonna perdona
    if (modo === 'serata') x = { modo, serata: i, cfg: { ...TUTTE[i], modo, seme } };
    else if (modo === 'giorno') x = { modo, data: k, ufficiale: !fatto(k), record: S.giorno[k] || 0, cfg: Serate.colpoDelGiorno(d) };
    else if (modo === 'sfida' && sfida) x = { modo: 'colpo', record: S.colpo.record, sfida, cfg: Serate.colpo(sfida.seme, prima) };
    else x = { modo: 'colpo', record: S.colpo.record, cfg: Serate.colpo(seme, prima) };
    x.prima = S.colpo.record; S.tot.partite++; Suono.init(); pulisci(); mostra('gioco'); Gioco.avvia(x); misura(); salva();
  }
  const ancora = ctx => { if (ctx.modo === 'giorno' && ctx.data !== oggi()) { mostra('home'); giorno(); } else gioca(ctx.sfida && !ctx.vinto ? 'sfida' : ctx.modo, ctx.serata); };
  const COLPO = ctx => ctx.modo === 'colpo' || ctx.modo === 'giorno';
  /* si può richiamare quante volte si vuole: conta solo la differenza dall'ultima volta */
  function registra(st, ctx) {
    if (!st || !ctx) return 0; const t = { grammi: st.grammi, bocconi: st.tot.bocconi, sulFilo: st.tot.sulFilo, bluff: st.tot.bluff, beccato: st.tot.beccato, fontina: st.tot.fontina }, o = ctx.contato || {};
    for (const k in t) S.tot[k] += t[k] - (o[k] || 0); ctx.contato = t; S.tot.filoMax = Math.max(S.tot.filoMax, st.tot.filoMax); let m = 0;
    if (ctx.modo === 'serata') { m = Serate.stelle(st, TUTTE[ctx.serata]); if (m) S.stelle[ctx.serata] = (S.stelle[ctx.serata] || 0) | m; }
    if (COLPO(ctx)) { const c = S.colpo; c.record = Math.max(c.record, st.grammi); c.filo = Math.max(c.filo, st.tot.filoMax); for (const g of Object.keys(ctx.viste || {})) c.guardie[g] = 1; }
    if (ctx.ufficiale && (st.grammi > 0 || st.preso || ctx.chiusa)) { S.giorno[ctx.data] = st.grammi; for (const k of Object.keys(S.giorno).sort().slice(0, -40)) delete S.giorno[k]; } // chi esce a metà si tiene quello che ha rubato
    salva(); return m;
  }
  const metti = () => registra(Gioco.st, Gioco.ctx);
  const righe = a => `<dl class="righe">${a.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const consiglio = st => { try { const f = T('SUGGERISCI'); if (f) return `<p class="consiglio">${esc(f(st))}</p>`; } catch (e) {} return ''; };
  function fine(st, ctx) {
    if (Gioco.st !== st) return; if (COLPO(ctx)) return fineColpo(st, ctx); const m = registra(st, ctx), med = premia(), vinta = st.fine === 'vinta', come = vinta ? 'vinta' : st.vite <= 0 ? 'cucchiai' : 'tempo', g = guardia(st.guardia), t = st.tot; Gioco.pausa(true);
    const premi = med.length ? `<div class="nuova"><b>${med.length > 1 ? 'Nuove medaglie' : 'Nuova medaglia'}</b>${med.map(x => esc(x.nome)).join(', ')}</div>` : '', parla = dice(st.guardia, `<p>${esc(frase(come, g, st, ctx))}</p>`);
    const conto = [['Filo più lungo', dec(t.filoMax) + ' m'], ['Bocconi sul filo', t.sulFilo]];
    {
      const i = ctx.serata, q = TUTTE[i], n = bit(m), dopo = giocabile(i + 1), casa = () => mostra('case');
      const ult = i === N - 1, big = vinta ? ult || !dopo ? 'Torna alle case' : 'Prossima serata' : 'Riprova';
      scheda(`<p class="sub">Verbale del furto: ${esc(g.casa)}, serata ${q.num + 1}</p><h2 class="timbro${vinta ? '' : ' no'}">${vinta ? ult ? 'Hai finito il paiolo' : n === 3 ? 'Delitto perfetto' : 'Colpo riuscito' : come === 'cucchiai' ? 'Beccato' : 'Tempo scaduto'}</h2>${vinta ? `<div class="stelle" role="img" aria-label="${pl(n, 'stella', 'stelle')} su 3">${[0, 1, 2].map(k => `<span class="${n > k ? 'on' : ''}" style="animation-delay:${.2 + k * .22}s">★</span>`).join('')}</div>` : ''}${parla}${righe([['Grammi rubati', fmt(st.grammi) + (vinta ? '' : ' su ' + fmt(q.grammi))], ...conto])}${vinta ? mete(i, m, st) : consiglio(st)}${premi}<button class="big" id="go">${big}</button><div class="due">${vinta ? '<button class="alt" id="re">Riprova</button>' : dopo ? '<button class="alt" id="oltre">Vai oltre</button>' : '<button class="alt" id="ob">Obiettivi</button>'}<button class="alt" id="no">Le case</button></div>`, null, 'verb');
      su('go', vinta ? ult || !dopo ? casa : () => { casa(); serata(i + 1); } : () => ancora(ctx)); su('no', casa); if ($('re')) su('re', () => ancora(ctx)); if ($('oltre')) su('oltre', () => { casa(); serata(i + 1); }); if ($('ob')) su('ob', () => { casa(); serata(i); });
    }
  }

  /* ---------- fine del Colpo: la cartolina è la schermata ---------- */
  let ult = null, cart = null; // ult: {st, ctx, hash, testo}; cart: la cartolina, pronta prima del tocco
  const FZ = { t: 'Toma', f: 'Fontina', o: 'Quello che c’è in frigo' };
  const perche = (st, ctx) => ctx.k || (ctx.k = st.preso || Object.keys(st.come || {}).pop() || 'mano');
  function prepara(st, ctx) { // si chiama già alla cattura, mentre arriva il mestolo
    if (cart && cart.st === st && cart.fz === S.fz) return cart; perche(st, ctx); const q = { st, fz: S.fz, canvas: null }, d = ctx.sfida ? st.grammi - ctx.sfida.g : 0;
    const extra = { fz: S.fz || 'n', k: ctx.k, sfida: ctx.sfida || null, battuto: d > 0, giorno: ctx.modo === 'giorno', record: st.grammi > ctx.prima };
    q.pronta = Promise.resolve().then(() => C() && C().cartolina ? C().cartolina(st, ctx, extra) : ripiego(st)).catch(() => ripiego(st)).then(c => q.canvas = c); return cart = q;
  }
  function ripiego(st) { const c = document.createElement('canvas'); c.style.cssText = 'position:fixed;left:-9999px;width:540px;height:560px'; document.body.append(c); ritratto(c, st.guardia); c.remove(); c.style.cssText = ''; const g = c.getContext('2d'), w = c.width; g.textAlign = 'center'; g.font = w * .13 + 'px Capra'; g.fillStyle = '#A93826'; g.strokeStyle = '#FFF3D6'; g.lineWidth = w * .03; g.lineJoin = 'round'; g.strokeText(NUM(st.grammi), w / 2, c.height * .95); g.fillText(NUM(st.grammi), w / 2, c.height * .95); return c; }
  function appendi(q) { q.pronta.then(c => { if (cart !== q || !c || schermo() !== 'fine') return; const f = $('fine-foto'), v = document.createElement('canvas'), k = Math.min(1, Math.min(f.clientWidth / c.width, f.clientHeight / c.height) * Math.min(3, devicePixelRatio || 1)), g = v.getContext('2d'); // copia a misura di schermo: rimpicciolita dal browser verrebbe seghettata
    v.width = Math.round(c.width * k); v.height = Math.round(c.height * k); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, v.width, v.height); v.style.aspectRatio = c.width + '/' + c.height; v.setAttribute('role', 'img'); v.setAttribute('aria-label', `Cartolina: beccato da ${guardia(q.st.guardia).nome} con ${NUM(q.st.grammi)}`); f.replaceChildren(v); }); }
  const dico = (k, n, r) => { try { const f = T(k); if (f) return String(f(n)); } catch (e) {} return r; };
  function esito(st, ctx) {
    const g = st.grammi, r = ctx.prima, manca = n => dico('VICINO', n, `Ti mancavano ${NUM(n)}`);
    const taglia = (x, poi) => { const m = /^(.*?\d g)(?:[:.,]\s*(.+))?$/.exec(x); return m ? [m[1], m[2] ? m[2][0].toUpperCase() + m[2].slice(1) : poi] : [x, poi]; }; // «Ti mancavano 90 g» grande, il commento sotto
    if (ctx.sfida) { const d = g - ctx.sfida.g, da = `Da battere: ${NUM(ctx.sfida.g)}`; return d > 0 ? taglia(dico('BATTUTO', d, `Battuto di ${NUM(d)}`), 'Sfida vinta.') : d ? taglia(manca(-d), da) : ['Pari al grammo', 'Il paiolo non prende posizione.']; }
    if (ctx.modo === 'giorno') return ctx.ufficiale ? ['Prova ufficiale', `${NUM(g)}, agli atti. Domani un altro paiolo.`] : ['Allenamento', `Non conta. Agli atti resta ${NUM(S.giorno[ctx.data] || 0)}.`];
    if (g > r) return r ? ['Nuovo record', `Prima era ${NUM(r)}.`] : ['Primo record', 'Da battere la prossima volta.'];
    return g === r ? g ? ['Record pareggiato', 'Un grammo in più non guastava.'] : ['A mani vuote', 'Finché canta, si ruba.'] : taglia(manca(r - g), `Il record resta ${NUM(r)}.`);
  }
  function fineColpo(st, ctx) {
    if (ctx.chiusa) return; ctx.chiusa = true; const prima = !S.colpo.partite, q = prepara(st, ctx); ctx.vinto = !!ctx.sfida && st.grammi > ctx.sfida.g;
    S.colpo.partite++; if (ctx.vinto && !ctx.sfida.vinta) { ctx.sfida.vinta = true; S.colpo.vinte++; } /* la stessa sfida rigiocata conta una volta */ (ctx.viste = ctx.viste || {})[st.guardia] = 1; registra(st, ctx); const med = premia(), [t, s] = esito(st, ctx); ult = { st, ctx };
    $('fine-t').textContent = t; const perso = ctx.sfida ? st.grammi < ctx.sfida.g : st.grammi <= ctx.prima, impara = perso && S.colpo.partite <= 4 && T('SUGGERISCI'), meglio = ctx.sfida && perso && ctx.prima && st.grammi > ctx.prima; if (impara || meglio) med.length = 0; $('fine-s').textContent = meglio ? `Però è il tuo record: prima ${NUM(ctx.prima)}.` : impara ? impara(st) : med.length ? `Medaglia: ${med.map(m => m.nome).join(', ')}` : s; $('fine-s').classList.toggle('premio', !!med.length); $('fine').classList.toggle('bene', ctx.vinto || !ctx.sfida && ctx.modo === 'colpo' && st.grammi > ctx.prima);
    $('ancora-s').textContent = ctx.modo === 'giorno' ? 'In allenamento' : ctx.sfida && !ctx.vinto ? 'Stesso paiolo' : ''; $('manda-t').textContent = st.grammi < 1 ? 'Manda la cartolina' : ctx.sfida ? 'Rispondi alla sfida' : 'Sfida qualcuno'; $('b-duello2').textContent = ctx.sfida ? 'Sfida un altro' : 'In due'; const a = $('copia-t'); if (a) a.remove();
    domanda(!S.fz && !S.chiesto && S.colpo.partite > 1); home(); $('fine-foto').replaceChildren(); mostra('fine'); armato = false; armT = performance.now() + 200; appendi(q);
    $('voce').textContent = `Beccato con ${NUM(st.grammi)}. ${t}. ${$('fine-s').textContent}`;
  }
  // una volta sola: se la si ignora non torna più (ma resta nelle Opzioni)
  function domanda(si) {
    const d = $('toma'); d.hidden = !si; if (!si) return; S.chiesto = 1; salva();
    d.innerHTML = '<b id="toma-t">Toma o fontina?</b><div role="group" aria-labelledby="toma-t"><button data-f="t">Toma</button><button data-f="f">Fontina</button><button data-f="o">Quello che c’è in frigo</button></div>';
    for (const b of d.querySelectorAll('button')) b.onclick = () => { Suono.tocco(); S.fz = b.dataset.f; salva(); const f = (T('FAZIONI') || {})[S.fz], m = f && f.motto || 'Messo a verbale.'; d.innerHTML = `<b>${esc(f && f.nome || FZ[S.fz])}</b><p>${esc(m)}</p>`; $('voce').textContent = m; $('b-ancora').focus({ preventScroll: true }); if (ult) appendi(prepara(ult.st, ult.ctx)); };
  }
  let mando = false;
  async function manda(altro) {
    if (!ult || mando) return; const { st, ctx } = ult, g = st.grammi, b = $('manda-t'), era = ctx.sfida && g ? 'Rispondi alla sfida' : g ? 'Sfida qualcuno' : 'Manda la cartolina', q = { g, n: S.colpo.partite, filo: st.tot.filoMax, guardia: st.guardia, k: ctx.k, fz: S.fz || 'n', sfida: !altro && ctx.sfida || null, giorno: ctx.modo === 'giorno', battuto: !altro && !!ctx.vinto }, lui = ctx.sfida && !ctx.vinto && (!altro || !g) ? ctx.sfida : null;
    let testo = `${NUM(g)} di polenta concia, poi mi hanno beccato.\nStesso paiolo, tocca a te.`; try { if (T('INVITO')) testo = T('INVITO')(q); } catch (e) {}
    let hash = '', url = location.origin + location.pathname, r = 'mano'; mando = true;
    try { if (C()) { hash = lui ? C().codifica(lui) : g > 0 ? C().codifica({ seme: ctx.cfg.seme, g, traccia: st.traccia || [], fz: S.fz || 'n' }) : ''; url = C().link(hash); r = await C().manda({ testo, canvas: cart && cart.canvas, hash, link: url }); } } catch (e) { r = 'mano'; } finally { mando = false; }
    const ok = r === 'mandato' || r === 'copiato'; if (g && r !== 'annullato') ricorda(ctx.cfg.seme, g); if (ok && hash && !ctx.mandata) { ctx.mandata = true; S.colpo.sfide++; salva(); } if (!ult || ult.st !== st) return;
    const v = { mandato: 'Mandato', copiato: 'Copiato: incollalo in chat', mano: 'Copialo da qui sotto' }[r]; if (!v) return; b.textContent = v; $('voce').textContent = v; if (ok) setTimeout(() => { if (ult && ult.st === st) b.textContent = era; }, 3500);
    if (r === 'mano') aMano(C() && C().componi ? C().componi({ testo, canvas: cart && cart.canvas, hash }) : testo + '\n' + url, $('b-manda'));
  }
  function aMano(s, dopo) { let a = $('copia-t'); if (!a) { a = document.createElement('textarea'); a.id = 'copia-t'; a.readOnly = true; a.setAttribute('aria-label', 'Messaggio da copiare'); dopo.after(a); } a.value = s; a.focus(); a.select(); a.setSelectionRange(0, s.length); a.scrollTop = 0; a.scrollIntoView({ block: 'nearest' }); }
  // il pulsante «Ancora» deve esserci entro un secondo dalla cattura, senza aspettare la fine della scena
  let preso = null, presoT = 0;
  setInterval(() => { const st = Gioco.st, x = Gioco.ctx; if (!st || schermo() !== 'gioco' || Gioco.inPausa || !COLPO(x)) return; if (st.preso) (x.viste = x.viste || {})[st.guardia] = 1; /* chi l'ha beccato */ if (!(st.preso && st.vite <= 0 || st.fine)) return; const t = performance.now(); if (preso !== st) { preso = st; presoT = t; prepara(st, x); } else if (t - presoT > 620) fine(st, x); }, 60);

  /* ---------- in due, sullo stesso telefono ---------- */
  function duello() { if (typeof Duello === 'undefined') return; mostra('duello'); inDue = true; Duello.avvia($('duello'), { fine() { S.duelli++; premia(); }, esci() { mostra('home'); } }); }

  function pausa() {
    const st = Gioco.st, ctx = Gioco.ctx; if (!st || st.fine || Gioco.inPausa || schermo() !== 'gioco') return; Gioco.pausa(true); metti();
    const g = guardia(st.guardia), via = () => { chiudi(); Gioco.pausa(false); $('cv').focus({ preventScroll: true }); }, esci = () => { metti(); mostra(ctx.modo === 'serata' ? 'case' : 'home'); };
    scheda(`<h2>In pausa</h2>${dice(st.guardia, `<p class="regola">${esc(g.regola)}</p>`)}${ctx.modo === 'serata' ? mete(ctx.serata, S.stelle[ctx.serata] || 0) : ''}<div style="margin-top:10px">${opzioni()}</div><button class="big" id="go">Riprendi</button><div class="due"><button class="alt" id="re">Ricomincia</button><button class="alt" id="no">Esci</button></div>${ctx.ufficiale ? '<p class="sub" style="margin-top:12px">Se molli adesso, agli atti va quello che hai già rubato.</p>' : ''}`, via);
    su('go', via); su('re', () => { metti(); ancora(ctx); }); su('no', esci); legaOpz();
  }

  /* ---------- colpo del giorno, medaglie, opzioni, ricetta ---------- */
  function giorno() {
    const k = oggi(), si = fatto(k), q = Serate.colpoDelGiorno(new Date()), data = new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
    scheda(`<p class="sub">${data}</p><h2>Colpo del giorno</h2>${dice(q.guardia, si ? `<p class="regola">${NUM(S.giorno[k])}</p><p>Prova ufficiale, già agli atti. Domani un altro paiolo.</p>` : '<p class="regola">Una prova sola.</p><p>Oggi lo stesso paiolo per tutti. Poi ci si allena, ma non conta.</p>')}<button class="big" id="go">${si ? 'Allenati' : 'Ruba'}</button><button class="link" id="no">Indietro</button>`, chiudi);
    su('go', () => k === oggi() ? gioca('giorno') : giorno()); su('no', chiudi);
  }
  function leMedaglie() {
    premia(); const M = medaglie(), n = M.filter(m => S.med[m.id]).length;
    scheda(`<h2>Medaglie</h2><p class="sub">${n} su ${M.length}</p><ul class="med">${M.map(m => `<li class="${S.med[m.id] ? 'on' : ''}"><i aria-hidden="true">${S.med[m.id] ? '★' : '☆'}</i><span><b>${esc(m.nome)}</b>${esc(m.come)}${quanto(m)}<span class="sr">${S.med[m.id] ? '. Vinta' : '. Da vincere'}</span></span></li>`).join('')}</ul><button class="big" id="go">Chiudi</button>`, chiudi); su('go', chiudi);
  }
  function quanto(m) { if (S.med[m.id] || !m.quanto) return ''; try { const [a, b] = m.quanto(S); return b > 1 && a > 0 ? `<em>${fmt(a) === fmt(b) || b % 1 ? dec(a) + ' di ' + dec(b) : fmt(a) + ' di ' + fmt(b)}</em>` : ''; } catch (e) { return ''; } }
  const OPZ = { musica: 'Musica', effetti: 'Effetti sonori' };
  const opzioni = () => Object.keys(OPZ).map(k => `<button class="opt" role="switch" data-k="${k}" aria-checked="${S.opz[k]}">${OPZ[k]}<i></i></button>`).join('');
  const fazione = () => `<div class="fz" role="radiogroup" aria-labelledby="fz-t"><b id="fz-t">Toma o fontina?</b>${Object.keys(FZ).map(k => `<button role="radio" data-f="${k}" aria-checked="${S.fz === k}">${FZ[k]}</button>`).join('')}</div>`;
  const suoni = () => { Suono.on.musica = S.opz.musica; Suono.on.effetti = S.opz.effetti; };
  function legaOpz() { for (const b of $('scheda').querySelectorAll('.opt')) b.onclick = () => { const k = b.dataset.k; S.opz[k] = !S.opz[k]; b.setAttribute('aria-checked', S.opz[k]); suoni(); salva(); Suono.init(); Suono.tocco(); }; }
  function leOpzioni() {
    scheda(`<h2>Opzioni</h2><div style="margin-top:10px">${opzioni()}</div>${fazione()}<p class="sub" style="margin-top:12px">${(salva(), scritto) ? 'I progressi restano su questo dispositivo.' : 'Qui non si può salvare: chiudendo, i progressi si perdono.'}</p><button class="big" id="go">Fatto</button><button class="link" id="no">Azzera i progressi</button>`, chiudi); legaOpz(); su('go', chiudi);
    for (const b of $('scheda').querySelectorAll('.fz button')) b.onclick = () => { Suono.tocco(); S.fz = b.dataset.f; salva(); for (const x of $('scheda').querySelectorAll('.fz button')) x.setAttribute('aria-checked', x === b); };
    su('no', () => { scheda('<h2>Azzerare tutto?</h2><p>Stelle, record e medaglie spariscono, e non si torna indietro. Nonna Ida invece ricorda.</p><button class="big" id="go">No, tienili</button><button class="link" id="no">Sì, azzera</button>', leOpzioni); su('go', leOpzioni); su('no', () => { const o = S.opz; S = vuoto(); S.opz = o; for (const k in Gioco.aiuti) delete Gioco.aiuti[k]; salva(); mostra('home'); }); });
  }
  function ricetta() {
    scheda(`<h2>La ricetta, sul serio</h2><p>Polenta concia per quattro affamati. È un piatto valdostano e biellese: su quale formaggio sia giusto non ci esprimiamo, vogliamo invecchiare.</p>
      <h3>Dosi</h3><ul class="dosi"><li>Farina di mais bramata <b>400 g</b></li><li>Acqua <b>1,6 l</b></li><li>Fontina, o toma a pasta morbida <b>300 g</b></li><li>Burro <b>120 g</b></li><li>Sale grosso <b>16 g</b></li></ul>
      <h3>Come si fa</h3><ol class="passi"><li>Acqua salata a bollore, farina a pioggia, frusta in mano. È qui che nascono i grumi.</li><li>Fuoco basso, 45 minuti, mescolando spesso. Se si asciuga, un mestolo d’acqua calda.</li><li>Intanto togli la crosta al formaggio, taglialo a cubetti e tienilo fuori dal frigo.</li><li>A fuoco minimo aggiungi il formaggio poco per volta e gira finché fila.</li><li>Burro fuso color nocciola sopra, e in tavola subito.</li></ol><p class="sub" style="margin-top:12px">Dosi di massima, da casa: aggiusta a gusto.</p><button class="big" id="go">Chiudi</button>`, chiudi); su('go', chiudi);
  }

  /* ---------- avvio ---------- */
  function avvio() {
    Object.assign(window, { Gioco, Schermate: api, Serate, Nucleo, Testi, Suono }); // per i collaudi
    Object.assign(Gioco.aiuti, S.aiuti); suoni();
    su('b-via', () => gioca('colpo')); su('b-sfida', () => gioca('sfida')); su('b-ancora', () => ult ? ancora(ult.ctx) : gioca('colpo')); su('b-manda', () => manda()); su('b-duello', duello); su('b-duello2', () => ult && ult.ctx.sfida ? manda(true) : duello()); su('b-home', () => mostra('home')); su('b-installa', () => { S.installa = 1; salva(); home(); misura(); });
    su('b-giorno', giorno); su('b-case', () => mostra('case')); su('b-med', leMedaglie); su('b-opz', leOpzioni); su('b-ric', ricetta); su('b-indietro', () => mostra('home'));
    $('b-pausa').onclick = pausa; $('b-pausa').addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') pausa(); }); // col secondo dito il click non arriva
    $('b-pausa').addEventListener('keydown', e => { if (e.key === ' ') e.stopPropagation(); });
    addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat && e.key !== 'Tab') return; const k = e.key.toLowerCase();
      if (k === 'escape') { if (aperto) indietro && indietro(); else if (schermo() === 'gioco') pausa(); else if (schermo() !== 'home') mostra('home'); }
      else if (k === 'p' && schermo() === 'gioco') { if (!aperto) pausa(); else if (indietro) indietro(); }
      else if (k === 'tab' && aperto) { const f = [...$('scheda').querySelectorAll('button,textarea')], i = f.indexOf(document.activeElement); if (f.length && (e.shiftKey ? i <= 0 : i === f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
    });
    addEventListener('pointerup', () => Suono.init(), true); // iOS sblocca l'audio solo al rilascio
    addEventListener('pagehide', metti); document.addEventListener('gesturestart', e => { if (schermo() === 'gioco' && !aperto) e.preventDefault(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) { pausa(); metti(); } else { rileggi(); if (schermo() === 'home') home(); for (const c of document.querySelectorAll('#lista canvas,#scheda canvas,#sfida-c')) if (c.rifai && c.clientWidth) c.rifai(); } Suono.sospendi(document.hidden); });
    addEventListener('hashchange', () => { if (!daLink()) return; if (schermo() === 'gioco') metti(); laSfida(); }); // link toccato con il gioco già aperto
    addEventListener('storage', e => { if (e.key === CHIAVE) { rileggi(); if (schermo() === 'home') home(); } }); // un'altra finestra ha salvato
    let rz; addEventListener('resize', () => { misura(); clearTimeout(rz); rz = setTimeout(misura, 250); }); // su iPhone la rotazione si assesta tardi
    if (document.fonts) for (const f of ['20px Capra', '700 15px Fig']) document.fonts.load(f).catch(() => {});
    daLink() ? laSfida() : mostra('home', true); Gioco.parti(); misura();
    try { if (/^https?:$/.test(location.protocol) && !/claude/.test(location.hostname)) {
      const sw = navigator.serviceWorker; let prima = !!sw.controller; // versione nuova pronta: si ricarica solo dalla schermata iniziale
      sw.addEventListener('controllerchange', () => { if (!prima) { prima = true; return; } nuova = true; if (schermo() === 'home' && !aperto) location.reload(); });
      const reg = () => sw.register('sw.js').then(r => document.addEventListener('visibilitychange', () => { if (!document.hidden && r) r.update().catch(() => {}); })).catch(() => {}); document.readyState === 'complete' ? reg() : addEventListener('load', reg);
    } } catch (e) {}
  }
  const api = { fine, prepara, sfondo, mostra, gioca, pausa, serata, prossima, misura, get S() { return S; } };
  document.addEventListener('DOMContentLoaded', avvio); // dopo gioco.js
  return api;
})();
