/* Solo un assaggio — la figuraccia e la sfida: la cartolina del "beccato" (1080×1350), il link con lo stesso paiolo, l'invio.
   Uso: const c = await Condividi.cartolina(st, ctx, {k, fz}) appena finisce la partita; poi, NEL tocco, Condividi.manda({testo, canvas: c}).
   Codifica e lettura sono pure: girano anche in Node. */
const Condividi = (() => {
  /* ---------- il link ---------- */
  const ARTEFATTO = 'https://claude.ai/artifact/PSD2QVYBmJuQpqaGvDjeXj';
  const SEME = 4294967295, GRAMMI = 20000, COPPIA = 1295, CAMPIONI = 24;
  const intero = (v, max) => { v = Math.floor(Number(v)); return v > 0 ? Math.min(v, max) : 0; }; // NaN, negativi e infiniti compresi
  /* traccia in grammi, un campione ogni 5 s; nel link viaggiano le decine */
  function codifica(o) {
    o = o || {}; const g = intero(o.g, GRAMMI), seme = (Math.floor(Number(o.seme)) || 0) >>> 0; let m = 0, t = '';
    for (const v of (Array.isArray(o.traccia) ? o.traccia : []).slice(0, CAMPIONI)) { m = Math.max(m, Math.min(COPPIA, Math.floor(intero(v, g) / 10))); t += m.toString(36).padStart(2, '0'); }
    return '#s1-' + seme.toString(36) + '-' + g.toString(36) + '-' + (t || 'x') + '-' + (/^[tfo]$/.test(o.fz) ? o.fz : 'n');
  }
  /* le chat aggiungono punti, parentesi e code, o tagliano la fine: se seme e grammi sono interi la sfida vale lo stesso, senza fazione e senza traccia. Il resto è null */
  function leggi(h) {
    try {
      if (typeof h !== 'string' || h.length > 400) return null; if (h.includes('%')) h = decodeURIComponent(h);
      const m = /^\s*#?s1-([0-9a-z]{1,7})-([0-9a-z]{1,4})-((?:[0-9a-z]{2}){0,24})[0-9a-z]?(?:-([tfon])?(?![0-9a-z]).*)?$/is.exec(h); if (!m) return null;
      const seme = parseInt(m[1], 36), g = parseInt(m[2], 36); if (!(seme <= SEME) || !(g <= GRAMMI)) return null;
      const traccia = []; let p = 0; if (m[4]) for (let i = 0; i < m[3].length; i += 2) { p = Math.max(p, Math.min(g, parseInt(m[3].slice(i, i + 2), 36) * 10)); traccia.push(p); } // mai in discesa, mai oltre il totale
      return { seme, g, traccia, fz: (m[4] || 'n').toLowerCase() };
    } catch (e) { return null; }
  }
  const cornice = () => { try { return window.self !== window.top; } catch (e) { return true; } };
  function link(hash) {
    const l = location, qui = !/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/.test(l.hostname) && /^https?:$/.test(l.protocol) && !cornice();
    return (qui ? l.origin + l.pathname.replace(/index\.html$/, '') : ARTEFATTO) + (hash || '');
  }

  /* ---------- la cartolina ---------- */
  const W = 1080, H = 1350, ORLO = 872; // sopra la scena, sotto la carta
  /* Una scena per guardia. c: fondo, d: disegno del fondo; f: [x,y,scala,giro] del centro della testa; l: lo stesso per il ladro; b: [x,larghezza] del fumetto */
  const SCENE = {
    ida:       { c: '#FFC53A', d: '#FFDD85', m: 'raggi',    f: [392, 492, 4.75, -.04], l: [856, 690, 2.75, .07],  b: [44, 590] },
    pina:      { c: '#F08A6C', d: '#F8B79E', m: 'onde',     f: [690, 535, 4.9, .15],   l: [226, 690, 2.75, -.08], b: [450, 586] },
    gino:      { c: '#C08A56', d: '#A8733F', m: 'specchio', f: [408, 490, 5.1, .05],   l: [872, 704, 2.6, .12],   b: [36, 590] },
    geometra:  { c: '#3E78A6', d: '#5E93BC', m: 'quadri',   f: [724, 452, 5.9, 0],     l: [226, 690, 2.7, 0],     b: [476, 560] },
    berta:     { c: '#9CCB5B', d: '#85B746', m: 'prato',    f: [392, 482, 5, -.11],    l: [862, 704, 2.65, .1],   b: [36, 560] },
    sposi:     { c: '#F2B8C6', d: '#8FB4D9', m: 'due',      f: [262, 418, 5.1, -.08],  l: [660, 716, 2.5, .03],   b: [36, 440], f2: [824, 400, 5.1, .08] },
    fulvio:    { c: '#0F4250', d: '#FFE98C', m: 'torcia',   f: [690, 440, 5.9, .07],   l: [228, 694, 2.7, -.05],  b: [470, 566] },
    suprema:   { c: '#8A5585', d: '#4E2B50', m: 'ombra',    f: [424, 476, 6.1, 0],     l: [882, 738, 2.2, .1],    b: [36, 616] }
  };
  const FZ = { t: ['Toma', '#FFF6DC'], f: ['Fontina', '#FFB24D'], o: ['Quel che c’è in frigo', '#BFE0E4'] };
  const num = n => String(Math.max(0, Math.round(n) || 0)).replace(/\B(?=(\d{3})+$)/g, '.');
  const pronte = new WeakMap(); // canvas -> {file, hash}

  // righe che stanno nella larghezza; il corpo scende finché il testo entra
  function impagina(g, s, w, righe, z, min, font) {
    for (; ; z -= 2) {
      g.font = font(z); const L = []; let l = ''; for (const p of String(s).split(/\s+/)) { const q = l ? l + ' ' + p : p; if (l && g.measureText(q).width > w) { L.push(l); l = p; } else l = q; } L.push(l);
      if (z <= min || L.length <= righe && L.every(r => g.measureText(r).width <= w)) { if (L.length > righe) { L.length = righe; L[righe - 1] = L[righe - 1].replace(/[\s.,;:]*$/, '…'); } return { L, z }; }
    }
  }
  const capra = z => z + 'px Capra,Georgia,serif', fig = z => '800 ' + z + 'px ' + D.FIG;
  const CACIO = '#FFE290';
  // un filo di formaggio: grosso agli attacchi, sottile in mezzo, con la goccia
  function filo(x0, y0, x1, y1, w, c = CACIO) {
    const g = D.g, N = 30, A = [], h = y1 - y0;
    for (let i = 0; i <= N; i++) { const u = i / N, v = 1 - u, a = v * v * v, b = 3 * v * v * u, d = 3 * v * u * u, e = u * u * u; A.push([a * x0 + b * x0 + d * x1 + e * x1, a * y0 + b * (y0 + h * .7) + d * (y0 + h * .45) + e * y1, w * (.5 + Math.pow(Math.abs(2 * u - 1), 3) * .75)]); }
    g.lineCap = g.lineJoin = 'round'; for (const [s, k] of [[D.INK, 13], [c, 0]]) for (let i = 0; i < N; i++) { g.beginPath(); g.moveTo(A[i][0], A[i][1]); g.lineTo(A[i + 1][0], A[i + 1][1]); g.strokeStyle = s; g.lineWidth = A[i][2] * 2 + k; g.stroke(); }
    return A;
  }
  function sfondo(S) {
    const { rr, el, pa, P, INK, TAU } = D, g = D.g; g.fillStyle = S.c; g.fillRect(0, 0, W, H); g.fillStyle = S.d; const [x, y] = S.f;
    if (S.m === 'raggi') for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, b = a + TAU / 32; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 1500, y + Math.sin(a) * 1500); g.lineTo(x + Math.cos(b) * 1500, y + Math.sin(b) * 1500); g.fill(); }
    if (S.m === 'onde') for (let i = 9; i > 0; i--) { el(x, y, i * 130 + 40); P(i % 2 ? S.d : S.c, null); } // il pensiero che torna, e ritorna
    if (S.m === 'specchio') { for (let i = 0; i < 7; i++) { g.fillRect(0, 122 + i * 125, W, 7); g.fillRect((i * 397 + 180) % 1000, 122 + i * 125, 7, 125); } el(x, 490, 388); P('#D98B4A', INK, 10); el(x, 490, 352); P('#DDEBE4', INK, 9); g.save(); el(x, 490, 348); g.clip(); pa('M -60 560 L 560 -60'); P(null, '#F4FAF4', 90); g.restore(); }
    if (S.m === 'quadri') { for (let i = 0; i < 28; i++) { g.fillRect(i * 45 - 1, 0, i % 4 ? 2 : 6, H); g.fillRect(0, i * 45 - 1, W, i % 4 ? 2 : 6); } const [a, b] = S.l; g.save(); g.setLineDash([22, 14]); rr(a - 194, b - 226, 388, 500, 4); P(null, '#fff', 6); g.restore(); g.font = fig(42); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('Fig. 1: colpevole', a, b - 256); }
    if (S.m === 'prato') { g.fillStyle = '#AEE0EA'; g.fillRect(0, 0, W, 470); for (const [a, b] of [[150, 210], [930, 190]]) { for (const [p, q, r] of [[-60, 10, 44], [0, -12, 62], [64, 10, 46]]) { el(a + p, b + q, r, r * .8); P('#fff', null); } } el(820, 760, 700, 330); P(S.d, INK, 9); el(120, 800, 560, 300); P(S.c, INK, 9); }
    if (S.m === 'due') { g.beginPath(); g.moveTo(600, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(480, H); g.fill(); g.beginPath(); g.moveTo(600, 0); g.lineTo(480, H); P(null, INK, 9); }
    if (S.m === 'torcia') { g.fillStyle = '#1B6474'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(200 + i * 230, 900 - i % 2 * 60, 190, 620, .2, 0, TAU); g.globalAlpha = .35; g.fill(); } g.globalAlpha = 1; g.fillStyle = S.d; g.beginPath(); g.moveTo(760, 330); g.lineTo(0, 380); g.lineTo(0, 900); g.lineTo(560, 900); g.fill(); g.fillStyle = '#FFF8D6'; el(S.l[0], S.l[1] + 10, 226, 236); g.fill(); }
    if (S.m === 'ombra') { pa('M 40 900 Q 20 560 150 470 Q 40 300 150 190 Q 230 90 400 90 Q 540 -60 690 90 Q 850 90 930 190 Q 1040 300 930 470 Q 1060 560 1040 900 Z'); P(S.d, null); }
  }
  function guardia(id, pos, quale, mira) {
    const g = D.g, [x, y, k, r] = pos, alto = { pina: -190, geometra: -188, fulvio: -188, gino: -184, berta: -184, suprema: -118, sposi: quale ? -190 : -182 }[id] || -186, x0 = 195, tip = { x: x0 + mira * 60, y: 700 };
    // uno stato finto e completo: voltata, furiosa, cucchiaio in vista
    const f = { fantasma: true, guardia: id, modo: 'colpo', fase: 'guarda', turn: 1, nt: .6, ndur: 2, sus: 1, preso: 'filo', ferma: .4, lv: 2, giro: 1, t: 30, tempo: 0, tip, ax: x0, vx: 0, vy: 0, home: false, inPot: false, carico: 0, comp: {}, fili: [{ o: 0, v: 1, s: 1 }], pezzi: [], bluff: 0, bluffato: false, fiducia: 0, falsa: false, regola: null, conSpecchio: false, chi: quale, rumore: 1, mano: 1, stir: 0, duck: 0, mastica: 0, fame: 0, gatto: 0, grammi: 0, score: 0, vite: 0, tot: { bocconi: 3 }, P: {}, ev: [], beat: () => .6, vede: () => true };
    const A = ArteGuardie[id] || ArteGuardie.ida; g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k); g.translate(0, -alto); g.lineJoin = 'round'; try { A(f, quale, x0); } finally { g.restore(); }
  }
  const labbra = () => { D.pa('M -14 39 Q -6 33 0 37 Q 6 33 14 39 Q 6 47 0 44 Q -6 47 -14 39 Z'); D.P('#C9705A', D.INK, 3.4); }; // strette: non esce una parola
  // Il colpevole: guance piene, occhi verso chi l'ha visto, bocca chiusa e cucchiaio ancora in mano. Origine al centro della testa.
  function ladro(pos, verso, c) {
    const { pa, el, rr, P, INK, POL, POL2, CREMA } = D, g = D.g, [x, y, k, r] = pos, PE = '#F6C29B', PE2 = '#F0B58E', BA = '#6B3E26', s0 = -verso;
    g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k); g.lineJoin = 'round';
    pa('M -84 190 Q -84 70 -38 54 L 38 54 Q 84 70 84 190 Z'); P('#2F6F73', INK, 4.5);
    for (const s of [-1, 1]) { el(s * 54, 4, 9, 12); P(PE2, INK, 4); } el(0, 6, 53, 54); P(PE, INK, 4.5);
    pa('M -55 8 Q -66 68 0 76 Q 66 68 55 8 Q 42 20 24 10 Q 0 2 -24 10 Q -42 20 -55 8 Z'); P(BA, INK, 4);
    for (const s of [-1, 1]) { el(s * 36, 29, 27, 23); P(PE, INK, 4); el(s * 41, 31, 13, 9); P('#EE8C6C', null); g.lineCap = 'round'; pa(`M ${s * 47} 15 Q ${s * 54} 18 ${s * 56} 25`); P(null, '#FFE3C9', 4); }
    labbra();
    pa('M -54 -10 Q -54 -58 0 -60 Q 54 -58 54 -10 Z'); P(POL, INK, 4.5); for (const d of ['M -28 -52 Q -34 -34 -32 -18', 'M 0 -58 L 0 -18', 'M 28 -52 Q 34 -34 32 -18']) { pa(d); P(null, '#D99412', 4); } rr(-58, -28, 116, 16, 8); P(CREMA, INK, 4.5); el(0, -66, 12); P(CREMA, INK, 4.5);
    for (const s of [-1, 1]) { el(s * 18, 0, 14.5); P('#fff', INK, 3.8); el(s * 18 + verso * 7, -5.5, 4.6); P(INK, null); pa(`M ${s * 32} -15 L ${s * 9} -23`); P(null, INK, 9); P(null, BA, 5); }
    el(0, 15, 8.5, 6.5); P('#EE9478', INK, 3);
    for (const [a, b, q] of [[-26, 60, .3], [24, 62, 1], [8, 55, 2]]) { el(a, b, 4.4, 3.4, q); P(POL2, INK, 2); }
    for (const [a, b, z] of [[s0 * 65, -34, 1], [s0 * 70, -11, .7]]) { pa(`M ${a} ${b - 9 * z} Q ${a + 8 * z} ${b + 2} ${a} ${b + 7 * z} Q ${a - 8 * z} ${b + 2} ${a} ${b - 9 * z} Z`); P('#9AD4EA', INK, 3); }
    g.restore();
  }
  function fumetto(s, [x, w], [fx, fy, k]) { // la punta va alla bocca
    const v = [fx - (x + w / 2 > W / 2 ? -1 : 1) * 4 * k, fy + 45 * k];
    const { pa, rr, P, INK } = D, g = D.g, due = impagina(g, s, w - 64, 2, 62, 44, fig), { L, z } = /…$/.test(due.L[due.L.length - 1]) && !/…$/.test(s) ? impagina(g, s, w - 64, 3, 50, 36, fig) : due, lh = z * 1.1, ww = Math.max(...L.map(l => g.measureText(l).width)) + 64, h = L.length * lh + 40, X = x + w / 2 > W / 2 ? x + w - ww : x, Y = ORLO - 26 - h, px = Math.min(X + ww - 90, Math.max(X + 90, v[0]));
    rr(X, Y, ww, h, 36); P('#FFFDF5', INK, 9); pa(`M ${px - 34} ${Y + 6} L ${v[0]} ${Math.min(v[1], Y - 44)} L ${px + 30} ${Y + 6} Z`); P('#FFFDF5', null); pa(`M ${px - 34} ${Y} L ${v[0]} ${Math.min(v[1], Y - 44)} L ${px + 30} ${Y}`); P(null, INK, 9);
    g.font = fig(z); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; L.forEach((l, i) => g.fillText(l, X + ww / 2, Y + 22 + lh * (i + .5)));
  }
  // i grammi, con la fonduta che cola dall'alto
  function grammi(n) {
    const { INK, POL } = D, g = D.g, s = num(n), c = document.createElement('canvas'); c.width = W; c.height = 380; const q = c.getContext('2d'); let z = 350; const misura = () => { q.font = capra(z * .6); const b = q.measureText('g').width; q.font = capra(z); return [q.measureText(s).width, b]; };
    let [a, b] = misura(); z = Math.min(350, z * 985 / (a + b + 26)); [a, b] = misura(); const x0 = (W - a - b - 26) / 2, B = 300, t = B - z * .72, scrivi = (o, k, y) => { o.textAlign = 'left'; o.textBaseline = 'alphabetic'; o.font = capra(z); o[k](s, x0, y); o.font = capra(z * .6); o[k]('g', x0 + a + 26, y); };
    q.fillStyle = POL; scrivi(q, 'fillText', B); q.globalCompositeOperation = 'source-atop'; q.fillStyle = '#FFF0BE'; q.beginPath(); q.moveTo(0, 0); q.lineTo(0, t + z * .2); for (let x = 0, i = 0; x < W; i++) { const p = 46 + i * 37 % 40, e = z * (.1 + (i * 53 % 7) * .035); q.bezierCurveTo(x + p * .2, t + z * .14 + e * 1.5, x + p * .8, t + z * .14 + e * 1.5, x + p, t + z * .18); x += p; } q.lineTo(W, 0); q.fill();
    const Y = ORLO + 152 + z * .34; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 30; scrivi(g, 'strokeText', Y); g.drawImage(c, 0, Y - B); return { alto: Y - z * .7, x0, largo: a };
  }
  function timbro(s, x, y) { // una riga; due se è lungo
    const { rr, P, MAT } = D, g = D.g, S = String(s).toUpperCase(), uno = impagina(g, S, 390, 1, 62, 46, capra), { L, z } = /…$/.test(uno.L[0]) && S.includes(' ') ? impagina(g, S, 390, 2, 38, 26, capra) : uno.L[0] === S ? uno : impagina(g, S, 390, 1, 44, 26, capra); g.font = capra(z);
    const w = Math.max(...L.map(l => g.measureText(l).width)) + 56, lh = z * 1.02, h = L.length * lh + Math.min(40, z * .6); g.save(); g.translate(x - w / 2, y); g.rotate(L.length > 1 ? -.05 : -.08); g.globalAlpha = .93; rr(-w / 2, -h / 2, w, h, 16); P(null, MAT, 9); rr(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 8); P(null, MAT, 3.5);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = MAT; L.forEach((l, i) => g.fillText(l, 0, (i - (L.length - 1) / 2) * lh + z * .04)); g.restore();
  }
  function fazione(fz, x, y) {
    const F = FZ[fz]; if (!F) return; const { rr, el, pa, P, INK } = D, g = D.g, T = typeof Testi !== 'undefined' && Testi.FAZIONI && Testi.FAZIONI[fz], nome = (T && T.nome) || F[0], { L, z } = impagina(g, nome, 430, 1, 44, 28, fig), w = g.measureText(L[0]).width + 128;
    rr(x, y - 42, w, 84, 42); P(F[1], INK, 7); g.save(); g.translate(x + 56, y); g.scale(1.25, 1.25);
    if (fz === 'o') { rr(-15, -23, 30, 46, 6); P('#fff', INK, 5); pa('M -15 -6 L 15 -6'); P(null, INK, 4); pa('M 7 -16 L 7 -12 M 7 1 L 7 9'); P(null, INK, 4); }
    else { pa('M -24 10 L 18 -18 Q 26 -2 22 14 Z'); P(fz === 't' ? '#FFFDF0' : '#FF9F2E', INK, 5); pa('M 18 -17 Q 26 -2 22 13'); P(null, fz === 't' ? '#8F8474' : '#A93826', 6); for (const [a, b, r] of [[0, 5, 3], [10, -4, 2.4]]) { el(a, b, r); P(INK, null); } }
    g.restore(); g.font = fig(z); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText(L[0], x + 98, y + 2);
  }
  // una guardia già pescata non cambia battuta a ogni ridisegno
  function parole(id, k, g, fz) {
    let T = {}; try { T = (Testi.CARTOLINA && Testi.CARTOLINA({ guardia: id, k, g, fz })) || {}; } catch (e) {} const G = (typeof Testi !== 'undefined' && Testi.GUARDIE && Testi.GUARDIE[id]) || {}, B = (G.beccato && (G.beccato[k] || G.beccato.filo)) || ['E quel filo lì?'];
    return { titolo: T.titolo || 'Beccato ' + ({ geometra: 'dal Geometra', berta: 'dalla capra Berta', sposi: 'dai consuoceri', suprema: 'dalla Bisnonna' }[id] || 'da ' + (G.nome || 'Nonna Ida')), frase: T.frase || B[Math.floor(g) % B.length], timbro: T.timbro || 'Recidivo' };
  }
  function dipingi(id, g0, p, fz) {
    const { rr, pa, P, INK, MAT, CREMA } = D, g = D.g, S = SCENE[id]; g.lineJoin = 'round'; sfondo(S); const dx = S.l[0] > S.f[0] ? 1 : -1;
    if (S.f2) { guardia(id, S.f, 0, 1); guardia(id, S.f2, 1, -1); } else if (S.m === 'specchio') { g.save(); D.el(S.f[0], 490, 347); g.clip(); guardia(id, S.f, 0, dx); g.globalAlpha = .28; pa('M 150 520 L 520 150 M 210 560 L 560 210'); P(null, '#fff', 20); g.restore(); } else guardia(id, S.f, 0, dx);
    ladro(S.l, S.f2 ? -1 : -dx);
    // la carta, con l'orlo di tovaglia
    g.fillStyle = CREMA; g.fillRect(0, ORLO, W, H - ORLO); for (let i = 0; i < 30; i++) for (const j of [0, 1]) { g.fillStyle = (i + j) % 2 ? MAT : '#FFFAEC'; g.fillRect(i * 36, ORLO + j * 18, 36.5, 18.5); } g.fillStyle = INK; g.fillRect(0, ORLO - 5, W, 9); g.fillRect(0, ORLO + 36, W, 5);
    fumetto(p.frase, S.b, S.f);
    const n = grammi(g0), [lx, ly, lk, lr] = S.l, q = lx > W / 2 ? 1 : -1, punto = (x, y) => [lx + (x * Math.cos(lr) - y * Math.sin(lr)) * lk, ly + (x * Math.sin(lr) + y * Math.cos(lr)) * lk]; // la prova: dalle labbra ai grammi, e dalla barba al vuoto
    const arr = Math.max(n.x0 + 70, Math.min(n.x0 + n.largo - 70, lx + (lx > W / 2 ? -90 : 90)));
    const [ax, ay] = punto(-4 * q, 44), [bx, by] = punto(30 * q, 62), goccia = Math.max(by + 70, ORLO + 74); filo(bx, by, bx + 8 * q, goccia, 10); D.el(bx + 8 * q, goccia + 4, 15, 19); P(CACIO, INK, 6.5); D.el(bx + 8 * q, goccia - 10, 7.5, 14); P(CACIO, null);
    filo(ax, ay, arr, n.alto + 44, 16); g.save(); g.translate(lx, ly); g.rotate(lr); g.scale(lk, lk); g.lineJoin = 'round'; labbra(); g.restore();
    g.font = fig(54); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText('di polenta rubata', 56, 1202); timbro(p.timbro, W - 50, 1226);
    fazione(fz, 52, 1288); g.font = capra(40); g.textAlign = FZ[fz] ? 'right' : 'left'; g.textBaseline = 'middle'; g.fillStyle = '#6B4431'; g.fillText('Solo un assaggio', FZ[fz] ? W - 50 : 56, 1318);
    // il titolo
    g.fillStyle = INK; g.fillRect(0, 0, W, 122); const t = impagina(g, p.titolo, W - 90, 1, 78, 46, capra); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = D.POL2; g.fillText(t.L[0], W / 2, 64);
  }
  const caratteri = () => { try { if (document.fonts.check('60px Capra') && document.fonts.check('800 60px Fig')) return Promise.resolve(); return Promise.race([Promise.all([document.fonts.load('60px Capra'), document.fonts.load('800 60px Fig')]), new Promise(r => setTimeout(r, 1200))]).catch(() => {}); } catch (e) { return Promise.resolve(); } };
  const daUrl = c => { const b = atob(c.toDataURL('image/jpeg', .9).split(',')[1]), a = new Uint8Array(b.length); for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(i); return new File([a], 'beccato.jpg', { type: 'image/jpeg' }); };
  /* extra: {k: 'filo'|'mano'|'fermo'|'assaggia', fz, hash, g, guardia, parole:{titolo,frase,timbro}}. Si chiama a fine partita, non nel tocco. */
  async function cartolina(st, ctx, extra) {
    st = st || {}; ctx = ctx || {}; extra = extra || {}; const id = SCENE[extra.guardia || st.guardia] ? extra.guardia || st.guardia : 'ida', g0 = intero(extra.g ?? st.grammi, 999999), fz = extra.fz || ctx.fz || 'n';
    const k = extra.k || st.preso || st.ultimo || Object.entries(st.come || {}).sort((a, b) => b[1] - a[1]).map(a => a[0])[0] || 'filo', p = { ...parole(id, k, g0, fz), ...extra.parole };
    const hash = extra.hash ?? (g0 ? codifica({ seme: (ctx.cfg || st.P || {}).seme, g: g0, traccia: st.traccia, fz }) : ''); await caratteri();
    const c = document.createElement('canvas'); c.width = W; c.height = H; const q = c.getContext('2d'), v = { g: D.g, T: D.T, calm: D.calm }; // D si prende in prestito, senza cedere il passo ad altri disegni
    try { D.g = q; D.T = 1.3; D.calm = true; dipingi(id, g0, p, fz); } finally { D.g = v.g; D.T = v.T; D.calm = v.calm; }
    const nota = { hash, file: null }; pronte.set(c, nota); await new Promise(r => { try { c.toBlob(b => { if (b) nota.file = new File([b], 'beccato.jpg', { type: 'image/jpeg' }); r(); }, 'image/jpeg', .9); } catch (e) { r(); } }); return c;
  }

  /* ---------- l'invio ---------- */
  // testo + link, una volta sola. È anche ciò che va mostrato a schermo quando manda() risponde 'mano'
  function componi({ testo = '', canvas, hash } = {}) { const n = canvas && pronte.get(canvas), l = link(hash ?? ((n && n.hash) || '')); return String(testo).includes(l) ? String(testo) : (String(testo).trim() + '\n' + l).trim(); }
  async function copia(s) {
    try { await navigator.clipboard.writeText(s); return 'copiato'; } catch (e) {}
    const a = document.createElement('textarea'), f = document.activeElement; try { a.value = s; a.readOnly = true; a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px;user-select:text;-webkit-user-select:text'; document.body.appendChild(a); a.focus({ preventScroll: true }); a.setSelectionRange(0, s.length); if (document.execCommand('copy')) return 'copiato'; } catch (e) {} finally { a.remove(); try { f && f.focus({ preventScroll: true }); } catch (e) {} }
    return 'mano';
  }
  const permesso = () => { try { const p = document.permissionsPolicy || document.featurePolicy; return !p || !p.features().includes('web-share') || p.allowsFeature('web-share'); } catch (e) { return true; } };
  const smesso = e => e && (e.name === 'AbortError' || e.name === 'InvalidStateError'); // ha chiuso il foglio, o ce n'è già uno aperto
  /* Da chiamare direttamente nel tocco, senza await prima: fino a navigator.share è tutto sincrono. Non lancia mai. */
  async function manda(o) {
    o = o || {}; const text = componi(o), c = o.canvas;
    if (typeof navigator.share === 'function' && permesso()) {
      let files = null; if (c) try { const f = (pronte.get(c) || {}).file || daUrl(c); if (navigator.canShare && navigator.canShare({ files: [f], text })) files = [f]; } catch (e) {}
      for (const d of files ? [{ files, text }, { text }] : [{ text }]) try { await navigator.share(d); return 'mandato'; } catch (e) { if (smesso(e)) return 'annullato'; }
    }
    return copia(text);
  }
  /* Per chi non può condividere file (la pagina dentro Claude): la cartolina negli appunti. Nel tocco. */
  async function copiaImmagine(c) { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': new Promise((r, n) => c.toBlob(b => b ? r(b) : n(), 'image/png')) })]); return 'copiato'; } catch (e) { return 'mano'; } }

  return { codifica, leggi, link, cartolina, componi, manda, copia, copiaImmagine, ladro, labbra, guardia, filo, GUARDIE: Object.keys(SCENE) };
})();
if (typeof module !== 'undefined') module.exports = Condividi;
