/* Solo un assaggio — "In due": stesso telefono sul tavolo, uno di fronte all'altro, una fetta e due bocche.
   Tieni premuto e tiri; il TUO filo si assottiglia; se si spezza mangia l'altro. Primo a 5 fette, chi perde lava il paiolo.
   Duello.avvia(contenitore, {fine(esito), esci()}) · Duello.chiudi() · Duello.attivo. Usa D prestandogli il proprio contesto solo mentre disegna. */
const Duello = (() => {
  const { INK, POL, POL2, MAT, RAME, CREMA, TAU, cl, lerp, R, P, el, rr, pa, txt, FIG } = D;
  /* ---------- regole: logica pura, simmetrica, senza caso ---------- */
  const META = 5, PASSO = 1 / 120, FETTE = { fontina: { sp: 1, we: 1, n: 'Fontina' }, toma: { sp: .84, we: .78, n: 'Toma: regge di più' }, ultima: { sp: 1, we: 1, n: 'L’ultima' } };
  const pers = () => ({ hold: false, ramp: 0, ht: 0, hp: 1, rest: 9, ponte: .17, sc: 0, capelli: 3, lean: 0, mast: 0, tri: 0, lampo: 0, scatto: 0 });
  const crea = () => ({ fase: 'pronti', t: 0, pt: 0, u: 0, v: 0, tipo: 'fontina', nf: 0, ozio: 0, gatto: 0, gattoSc: 0, P: [pers(), pers()], ult: null, ev: [] });
  const ev = (s, t, o) => { if (s.ev.length < 40) s.ev.push({ t, ...o }); };
  function fetta(s) {
    s.nf++; s.fase = 'cala'; s.pt = 0; s.u = s.v = 0; s.ozio = 0; s.gatto = 0; s.ult = null;
    s.tipo = s.P[0].sc === META - 1 && s.P[1].sc === META - 1 ? 'ultima' : s.nf % 3 === 0 ? 'toma' : 'fontina';
    for (const p of s.P) { p.hp = 1; p.ramp = p.ht = 0; p.rest = 9; p.ponte = .17; p.capelli = 3; p.scatto = 0; p.lampo = 0; } ev(s, 'cala');
  }
  function premi(s, i) { const p = s.P[i]; if (p.hold) return; p.hold = true; if (s.fase === 'tira') { p.hp -= C.strattone; ev(s, 'tira', { i }); } } // ogni strattone costa: tamburellare non paga
  function molla(s, i) {
    const p = s.P[i]; if (!p.hold) return; p.hold = false; if (s.fase !== 'tira') return;
    if (p.hp > 0 && p.hp < p.ponte && p.ht > .25) { p.hp = Math.max(p.hp, C.filo); p.ponte = Math.max(.06, p.ponte * .66); p.lampo = .7; p.capelli = 2; ev(s, 'filo', { i }); }
  }
  function chiude(s, w, come) { s.fase = 'vola'; s.pt = 0; s.ult = { w, come, u: s.u }; const p = s.P[w], q = s.P[1 - w]; p.sc++; p.mast = 1.35; q.tri = 1.35; if (come === 'strappo') q.scatto = 1; ev(s, come, { i: w }); }
  function gatto(s, come) { s.fase = 'vola'; s.pt = 0; s.ult = { w: 2, come, u: s.u }; s.gattoSc++; s.P[0].tri = s.P[1].tri = 1.5; if (come === 'strappo') s.P[0].scatto = s.P[1].scatto = 1; ev(s, 'gatto', { come }); }
  const C = { calo: .37, strattone: .06, filo: .47, cuce: .42, vel: .61, insieme: 1.74, stretta: .34, vicino: .89, lungo: .5, freddo: 3.5, tetto: .11, scivola: .7, pende: 1.24, fine: 8 };
  function passo(s, dt) {
    s.t += dt; s.pt += dt; const [a, b] = s.P;
    for (const p of s.P) { p.lean = lerp(p.lean, p.hold && s.fase === 'tira' ? 1 : 0, Math.min(1, dt * 13)); for (const k of ['mast', 'tri', 'lampo']) p[k] = Math.max(0, p[k] - dt); p.scatto = Math.max(0, p.scatto - dt * 2.2); }
    if (s.fase === 'conta') { const n = Math.ceil(3 - s.pt / .62); if (n !== s.n) { s.n = n; if (n > 0) ev(s, 'conta', { n }); } if (s.pt >= 1.86) fetta(s); return; }
    if (s.fase === 'cala') { if (s.pt > .55) { s.fase = 'tira'; s.pt = 0; ev(s, 'via'); for (const p of s.P) if (p.hold) p.hp -= C.strattone; } return; }
    if (s.fase === 'vola') { if (s.ult.w < 2) s.u = lerp(s.ult.u, s.ult.w ? -1.4 : 1.4, Math.min(1, (s.pt / .24) ** 2));
      if (s.pt > (s.ult.w > 1 ? 1.7 : 1.3)) { if (a.sc >= META || b.sc >= META || s.gattoSc >= META) { s.fase = 'fine'; s.pt = 0; a.hold = b.hold = false; ev(s, 'fine', { w: a.sc >= META ? 0 : b.sc >= META ? 1 : 2 }); } else fetta(s); } return; }
    if (s.fase !== 'tira') return;
    const k = FETTE[s.tipo], due = a.hold && b.hold, E = 1 + Math.max(0, s.pt - C.freddo) * .11; // dopo un po' il formaggio si fredda: la fetta si decide per forza
    s.P.forEach((p, i) => {
      if (p.hold) { p.ht += dt; p.rest = 0; p.ramp = Math.min(1, p.ramp + dt / .22); const vicino = cl(i ? -s.u : s.u, 0, 1);
        p.hp -= dt * C.calo * k.we * E * (.55 + .45 * Math.min(1, p.ht / .5) + Math.max(0, p.ht - 1) * .3) * (1 + C.vicino * vicino + C.lungo * cl(i ? s.u : -s.u, 0, 1)) * (due ? C.insieme : 1); }
      else { p.rest += dt; if (p.rest > .12) p.ht = 0; p.ramp = Math.max(0, p.ramp - dt / .1); if (p.rest > .14) p.hp = Math.max(p.hp, Math.min(1 - C.tetto * Math.max(0, s.pt - C.freddo), p.hp + dt * C.cuce / E)); }
      const c = p.hp > .68 ? 3 : p.hp > .42 ? 2 : p.hp > .2 ? 1 : 0; if (c < p.capelli && p.hold) ev(s, 'capello', { i, n: 2 - c }); p.capelli = c;
    });
    const f = p => p.ramp * (.6 + .4 * Math.min(1, p.ht / .7));
    s.v += ((f(a) - f(b)) * C.vel * k.sp * (due ? C.stretta : 1) * (1 + (E - 1) * C.scivola) + C.pende * s.u * (E - 1) - s.v) * Math.min(1, dt * 13); s.u += s.v * dt;
    if (a.hp <= 0 || b.hp <= 0) { if (Math.abs(a.hp - b.hp) < .012) return gatto(s, 'strappo'); return chiude(s, a.hp < b.hp ? 1 : 0, 'strappo'); }
    if (s.u >= 1) return chiude(s, 0, 'gnam'); if (s.u <= -1) return chiude(s, 1, 'gnam');
    s.ozio = !a.hold && !b.hold ? s.ozio + dt : Math.max(0, s.ozio - dt * 3);
    s.gatto = Math.max(cl((s.ozio - .8) / 1.7, 0, 1), cl((s.pt - C.fine) / 2, 0, 1)); if (s.gatto >= 1) gatto(s, 'furto');
  }

  /* ---------- suoni: un impianto proprio, aperto dal gesto e chiuso con la partita ---------- */
  let ac = null, mix = null, corde = [], rumore = null;
  const sonoro = () => ac && ac.state === 'running' && (typeof Suono === 'undefined' || Suono.on.effetti);
  function accendi() {
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)(); mix = ac.createGain(); mix.gain.value = .5; const co = ac.createDynamicsCompressor(); mix.connect(co); co.connect(ac.destination);
        corde = [0, 1].map(i => { const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(); o.type = 'sawtooth'; f.type = 'bandpass'; f.Q.value = 5; g.gain.value = 0; o.connect(f); f.connect(g); g.connect(mix); o.start(); return { o, f, g, k: i * 26 }; });
      }
      if (ac.state !== 'running' && !document.hidden) { const p = ac.resume(); if (p && p.catch) p.catch(() => {}); }
    } catch (_) { ac = null; corde = []; }
  }
  function spegni() { if (ac) { for (const c of corde) try { c.o.stop(); } catch (_) {} try { const p = ac.close(); if (p && p.catch) p.catch(() => {}); } catch (_) {} } ac = mix = rumore = null; corde = []; }
  function tono(f, d, v = .2, a = 0, at = 0, tipo = 'triangle') { if (!sonoro()) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (a) o.frequency.exponentialRampToValueAtTime(a, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0005, t + d); o.connect(g); g.connect(mix); o.start(t); o.stop(t + d + .02); }
  function soffio(f, d, v = .2, at = 0) { if (!sonoro()) return; if (!rumore) { rumore = ac.createBuffer(1, ac.sampleRate >> 1, ac.sampleRate); const x = rumore.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const t = ac.currentTime + at, s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = rumore; q.type = 'bandpass'; q.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + d); s.connect(q); q.connect(g); g.connect(mix); s.start(t); s.stop(t + d + .02); }
  const gnam = (at = 0) => { for (let i = 0; i < 3; i++) { soffio(700 + i * 120, .07, .6, at + i * .15); tono(180, .07, .3, 110, at + i * .15); } };
  const SUONI = {
    conta(e) { tono(e.n === 1 ? 660 : 494, .12, .3); soffio(1300, .03, .3); }, via() { tono(880, .2, .3); tono(1320, .18, .15, 0, .04); }, cala() { tono(270, .13, .35, 125, 0, 'sine'); soffio(500, .06, .3, .05); },
    capello(e) { tono([520, 720, 1000][e.n], .07, .1, 0, 0, 'square'); soffio(3400, .03, .25); }, filo() { tono(880, .1, .25); tono(1320, .22, .25, 0, .07); },
    gnam() { tono(300, .16, .2, 620, 0, 'sine'); gnam(.24); }, strappo() { tono(720, .28, .2, 70, 0, 'sawtooth'); soffio(2400, .1, .9); tono(120, .25, .4, 50, .05); gnam(.24); },
    gatto(e) { if (e.come === 'strappo') { tono(720, .28, .2, 70, 0, 'sawtooth'); soffio(2400, .1, .9); } tono(620, .22, .16, 940, .12, 'sawtooth'); tono(940, .3, .16, 520, .34, 'sawtooth'); gnam(.5); },
    fine(e) { if (e.w > 1) [392, 370, 349, 330].forEach((f, i) => tono(f, .26, .25, 0, i * .16)); else [392, 494, 587, 784, 587, 784].forEach((f, i) => tono(f, i > 4 ? .5 : .16, .26, 0, i * .11)); }
  };
  function scricchiola() { if (!ac || !corde.length) return; const t = ac.currentTime, on = sonoro() && s && s.fase === 'tira' && !pausaOn && ripresa <= 0; corde.forEach((c, i) => { const p = s && s.P[i], h = on && p.hold; c.g.gain.setTargetAtTime(h ? .13 * (1.35 - p.hp * .7) : 0, t, .03); if (h) { const f = 72 + (1 - p.hp) * 230 + c.k + R(-9, 9); c.o.frequency.setTargetAtTime(f, t, .02); c.f.frequency.setTargetAtTime(f * 4, t, .02); } }); }

  /* ---------- i due a tavola: la testa guarda chi sta di fronte, il mento verso la fetta ---------- */
  const PELLE = '#F6C29B', PELLE2 = '#F0B58E', lati = f => { f(-1); f(1); };
  const linea = (d, c, w) => { pa(d); P(null, c, w); };
  // umore: 'pari' | 'tira' | 'panico' | 'mastica' | 'triste' | 'gode' | 'lava'
  const umore = (p, tiro) => p.mast > 0 ? 'mastica' : p.tri > 0 ? 'triste' : p.hold && tiro ? p.hp < .32 ? 'panico' : 'tira' : 'pari';
  function occhi(u, d, y, r, sg, T) {
    const g = D.g, bat = !D.calm && u === 'pari' && T % 3.7 < .11; g.lineCap = 'round';
    lati(s => { const X = s * d;
      if (u === 'mastica' || u === 'gode') { g.beginPath(); g.arc(X, y + 4, r * .72, Math.PI + .2, -.2); P(null, INK, 4.4); return; }
      if (u === 'tira') { pa(`M ${X + s * r * .8} ${y - r * .55} L ${X - s * r * .6} ${y + 1} L ${X + s * r * .8} ${y + r * .6}`); P(null, INK, 4.6); return; }
      if (bat) { linea(`M ${X - r * .8} ${y} L ${X + r * .8} ${y}`, INK, 4.4); return; }
      const q = u === 'panico' ? r * 1.25 : r; el(X, y, q); P('#FFFDF5', INK, 3.6); el(X, y + (u === 'triste' || u === 'lava' ? 4 : 3), u === 'panico' ? 2.6 : 4.8); P(INK, null); });
    const su = u === 'panico' ? [-8, 2] : u === 'tira' ? [0, 9] : u === 'triste' || u === 'lava' ? [2, -7] : u === 'pari' ? [0, 3] : [-4, -5];
    lati(s => { const d1 = `M ${s * (d + r)} ${y - r - 8 + su[0]} L ${s * (d - r * .7)} ${y - r - 8 + su[1]}`; linea(d1, INK, 9); linea(d1, sg, 5.4); }); g.lineCap = 'butt';
  }
  function bocca(u, y, w, T, oro) {
    const g = D.g; if (u === 'mastica') { const q = Math.sin(T * 22) * 3; g.lineCap = 'round'; linea(`M -9 ${y + q} Q 0 ${y + 6} 9 ${y - q}`, INK, 4.6); g.lineCap = 'butt'; return; }
    if (u === 'triste') { el(0, y + 3, 11, 12); P('#6E1F18', INK, 4); el(0, y + 9, 6, 4); P('#E2756A', null); return; }
    if (u === 'lava') { g.lineCap = 'round'; linea(`M -11 ${y + 5} Q 0 ${y - 5} 11 ${y + 5}`, INK, 4.6); g.lineCap = 'butt'; return; }
    if (u === 'gode') { pa(`M -15 ${y - 5} Q 0 ${y - 1} 15 ${y - 5} Q 12 ${y + 13} 0 ${y + 13} Q -12 ${y + 13} -15 ${y - 5} Z`); P('#6E1F18', INK, 4); el(0, y + 9, 7, 3.4); P('#E2756A', null); return; }
    const h = u === 'pari' ? 8 : 10; rr(-w, y - h, w * 2, h * 2, 8); P('#FFFDF5', INK, 4); if (oro) { g.fillStyle = POL; g.fillRect(-w + 11, y - h + 2, 8, h - 3); }
    for (let x = -w + 10; x < w - 3; x += 10) linea(`M ${x} ${y - h} L ${x} ${y + h}`, INK, 2.3); linea(`M ${-w} ${y} L ${w} ${y}`, INK, 2.3);
  }
  const spalle = (c) => { pa('M -124 66 Q -120 -2 -52 -12 L 52 -12 Q 120 -2 124 66 Z'); P(c, INK, 5); };
  const guance = (u, x, y, red, T) => { const g = D.g; if (u === 'mastica') { const q = Math.sin(T * 22) * 3; lati(s => { el(s * x * 1.2, y + 3, 16, 15 + q * s); P(PELLE, INK, 3.6); el(s * x * 1.24, y + 5, 8, 6); P('#EE9478', null); }); return; } g.globalAlpha = .45 + red * .55; lati(s => { el(s * x, y, 10 + red * 3, 7 + red * 3); P(red > .5 ? '#E2553B' : '#EE9478', null); }); g.globalAlpha = 1; };
  const gocce = (x, T) => { const g = D.g; for (let i = 0; i < 4; i++) { const q = (T * 1.9 + i / 4) % 1, s = i % 2 ? 1 : -1; g.globalAlpha = 1 - q; const X = s * (x + q * 24), Y = -34 - q * 18 + i * 8; pa(`M ${X} ${Y} L ${X + 5} ${Y + 9} Q ${X} ${Y + 17} ${X - 5} ${Y + 9} Z`); P('#9AD4EA', INK, 2.4); } g.globalAlpha = 1; };
  function ladro(u, p, T) { // gli stessi berretto, barba e occhi del ladro in scena.js, col collo allungato sul tavolo
    const g = D.g, red = p.hold ? 1 - p.hp : 0; spalle('#2F6F73'); el(-53, 6, 9, 12); P(PELLE2); el(53, 6, 9, 12); P(PELLE2); el(0, 8, 52, 54); P(u === 'panico' ? '#FBD9BC' : PELLE, INK, 5);
    const B = u === 'mastica' ? 7 : 0; pa(`M -51 8 Q ${-52 - B} 58 0 68 Q ${52 + B} 58 51 8 Q 40 20 26 8 Q 0 0 -26 8 Q -40 20 -51 8 Z`); P('#6B3E26', INK, 4); guance(u, 34, 18, red, T);
    for (const [a, b] of [[-26, 46], [22, 50], [32, 36], [-34, 32], [4, 59]].slice(0, p.sc)) { el(a, b, 4, 3); P(POL2, INK, 1.8); } // briciole: una per fetta
    g.save(); g.translate(0, u === 'panico' ? -5 : 0); pa('M -54 -8 Q -54 -58 0 -60 Q 54 -58 54 -8 Z'); P(POL, INK, 5); for (const x of [-30, 0, 30]) linea(`M ${x} -52 Q ${x * 1.2} -32 ${x * 1.12} -14`, '#D99412', 4); rr(-58, -20, 116, 17, 8); P(CREMA, INK, 4.5); el(0, -64, 12); P(CREMA, INK, 4.5); g.restore();
    g.save(); g.translate(0, 5); occhi(u, 18, 4, 10.5, '#6B3E26', T); g.restore(); el(0, 18, 8.5, 6.5); P('#EE9478', INK, 3); bocca(u, 37, 21, T); if (u === 'panico') gocce(62, T);
  }
  function nonna(u, p, T) { // parente stretta della guardia Ida: crocchia, occhiali, e un dente d'oro che non molla
    const g = D.g, red = p.hold ? 1 - p.hp : 0, G = '#E9E4DA'; spalle(MAT); for (const [x, y] of [[-88, 24], [-104, 46], [-74, 44], [88, 24], [104, 46], [74, 44]]) { el(x, y, 3.4); P('#D9694F', null); }
    el(0, -58, 24, 19); P(G, INK, 5); g.beginPath(); g.arc(0, -58, 11, .4, 5); P(null, '#BDB6A9', 3.5); linea('M -33 -72 L 33 -46', INK, 4); el(-34, -73, 5); P(MAT, INK, 3); el(0, 0, 55, 51); P(G, INK, 5); lati(s => { el(s * 51, 10, 9, 11); P(PELLE2); el(s * 53, 23, 4.5); P('#FFFDF5', INK, 2.6); });
    pa('M -46 -4 Q -32 -30 0 -30 Q 32 -30 46 -4 Q 52 62 0 64 Q -52 62 -46 -4 Z'); P(u === 'panico' ? '#FBD9BC' : PELLE, INK, 4); pa('M -46 -3 Q -18 -10 0 -32 Q 18 -10 46 -3'); P(null, INK, 4); guance(u, 34, 24, red, T);
    for (let i = 0; i < Math.min(5, p.sc); i++) { el([-22, 20, -30, 30, 2][i], [51, 53, 42, 42, 58][i], 4, 3); P(POL2, INK, 1.8); }
    g.save(); g.translate(0, u === 'panico' ? 4 : 2); occhi(u, 19, 3, 10, '#8F867A', T); lati(s => { el(s * 19, 3, 16); P(null, INK, 3.8); }); linea('M -3 2 L 3 2', INK, 4); g.restore(); linea('M -6 20 Q 0 29 6 20', INK, 3.5); bocca(u, 40, 20, T, 1); if (u === 'panico') gocce(62, T);
  }
  const CHI = [{ f: ladro, n: 'Ladro', art: 'il ladro', e: 'o' }, { f: nonna, n: 'Nonna', art: 'la Nonna', e: 'a' }];

  /* ---------- fetta, fili, gatto ---------- */
  const COLF = { fontina: '#FFC24A', toma: '#FFF3CF', ultima: '#FFB02E' };
  function fettaD(x, y, k, q, tipo, v, T) {
    const g = D.g, st = cl(Math.abs(v) * .16, 0, .2); g.save(); g.translate(x, y); if (tipo === 'ultima') { g.save(); g.rotate(D.calm ? 0 : T * .6); for (let i = 0; i < 10; i++) { g.rotate(TAU / 10); pa('M -10 -30 L 0 -78 L 10 -30 Z'); P('#FFE48A', null); } g.restore(); }
    g.rotate(q); g.scale(k * (1 - st * .6), k * (1 + st)); g.lineJoin = 'round';
    pa('M -50 -18 Q -52 -34 -34 -35 L 36 -33 Q 52 -32 50 -14 L 47 30 Q 46 42 30 42 L -32 41 Q -47 41 -48 26 Z'); P('#D99412', INK, 4.5); pa('M -50 -18 Q -52 -34 -34 -35 L 36 -33 Q 52 -32 50 -14 L 49 9 Q 46 23 30 22 L -32 21 Q -48 21 -49 7 Z'); P(POL, INK, 4);
    for (const [a, b] of [[-37, 12], [42, -4], [28, 13], [-44, -20]]) { el(a, b, 2.4); P('#D99412', null); }
    pa('M -40 -22 Q -36 -32 -20 -29 Q 0 -36 18 -29 Q 40 -32 41 -14 Q 44 2 34 3 Q 32 26 24 25 Q 17 24 18 7 Q 6 5 4 12 Q 2 34 -8 33 Q -17 31 -14 9 Q -24 5 -28 8 Q -34 8 -36 -2 Q -44 -8 -40 -22 Z'); P(COLF[tipo], INK, 3.5);
    if (tipo === 'toma') for (const [a, b] of [[-22, -12], [10, -18], [24, -6]]) { pa(`M ${a - 9} ${b + 3} L ${a - 3} ${b - 6} L ${a + 9} ${b - 4} L ${a + 7} ${b + 5} Z`); P('#FFFDF5', INK, 2.6); linea(`M ${a - 3} ${b - 6} L ${a + 9} ${b - 4}`, '#A79C8A', 3); }
    g.lineCap = 'round'; linea('M -28 -22 Q -14 -28 0 -25', '#FFFBE8', 4); g.lineCap = 'butt'; g.restore();
  }
  function filo(p, i, x1, y1, x2, y2, tipo, T) { // bocca -> fetta
    const g = D.g, hp = cl(p.hp, 0, 1), col = COLF[tipo], calmo = D.calm ? .25 : 1, sl = 1 - p.ramp, wE = 11 + 5 * hp, wM = 2 + 15 * Math.pow(hp, .85), rosso = hp < .32 && p.hold, bx = (x1 + x2) / 2 + sl * Math.sin(T * 2.6 + i * 2) * 15 * calmo + (p.hold ? Math.sin(T * 75) * (1 + (1 - hp) * 4) * calmo : 0), my = (y1 + y2) / 2, L = lerp;
    g.lineJoin = 'round'; for (let k = 0; k < 2; k++) if (p.capelli > k + 1) { const s = k ? 1 : -1; g.beginPath(); g.moveTo(x1 + s * 9, y1); g.quadraticCurveTo(bx + s * (wM + 15), my, x2 + s * 22, y2); P(null, INK, 9); P(null, col, 4); }
    g.beginPath(); g.moveTo(x1 - wE, y1); g.bezierCurveTo(bx - wM, L(y1, my, .6), bx - wM, L(y1, my, .8), bx - wM, my); g.bezierCurveTo(bx - wM, L(my, y2, .2), bx - wM, L(my, y2, .4), x2 - wE, y2); g.lineTo(x2 + wE, y2); g.bezierCurveTo(bx + wM, L(my, y2, .4), bx + wM, L(my, y2, .2), bx + wM, my); g.bezierCurveTo(bx + wM, L(y1, my, .8), bx + wM, L(y1, my, .6), x1 + wE, y1); g.closePath();
    P(null, rosso && (D.calm || T * 10 % 2 < 1) ? '#D8281A' : INK, 8.5); P(p.lampo > 0 ? '#fff' : rosso ? '#FFE9A8' : col, null);
    if (wM > 5) { g.lineCap = 'round'; g.beginPath(); g.moveTo(x1 - 4, L(y1, my, .35)); g.quadraticCurveTo(bx - wM * .45, my, x2 - 5, L(y2, my, .35)); P(null, '#FFFBE8', 3); g.lineCap = 'butt'; }
  }
  function moncone(x, y, dir, q, tipo, T) { const g = D.g, L = dir * (14 + 64 * q), a = D.calm ? 0 : 1; g.beginPath(); g.moveTo(x - 9, y); g.quadraticCurveTo(x - 4 + Math.sin(T * 40) * 14 * q * a, y + L * .6, x + Math.sin(T * 30) * 20 * q * a, y + L); g.quadraticCurveTo(x + 8, y + L * .6, x + 9, y); g.closePath(); P(null, INK, 7); P(COLF[tipo], null); }
  // il gatto sta al lato del tavolo: girato di un quarto, è storto uguale per tutti e due. Origine al centro del muso.
  function gattoD(x, y, zampa, u, T) {
    const g = D.g, C = '#8C7B70', C2 = '#FFF3D6', q = u === 'mastica' ? Math.sin(T * 22) * 2.5 : 0; g.save(); g.translate(x, y); g.rotate(Math.PI / 2); g.lineJoin = 'round';
    pa('M -62 -2400 L -62 -260 Q -74 -30 -40 -12 L 40 -12 Q 74 -30 62 -260 L 62 -2400 Z'); P(C, INK, 5);
    if (zampa > 0) { g.lineCap = 'round'; const l = 60 + zampa * 52; linea(`M 30 -14 Q 44 30 14 ${l}`, INK, 32); linea(`M 30 -14 Q 44 30 14 ${l}`, C, 23); g.lineCap = 'butt'; el(13, l + 3, 16, 13); P(C2, INK, 4); linea(`M 8 ${l + 6} L 8 ${l + 14}`, INK, 3); linea(`M 18 ${l + 6} L 18 ${l + 14}`, INK, 3); }
    lati(s => { pa(`M ${s * 14} -32 L ${s * 42} -60 L ${s * 46} -12 Z`); P(C, INK, 5); pa(`M ${s * 25} -32 L ${s * 38} -46 L ${s * 40} -22 Z`); P('#E9A48F', null); }); el(0, 0, 50, 42); P(C, INK, 5); for (const x of [-11, 0, 11]) linea(`M ${x} -40 L ${x * .8} -25`, '#5E5047', 5);
    el(0, 18, 27 + Math.abs(q) * 2, 19); P(C2, null); lati(s => { if (u === 'mastica') { g.beginPath(); g.arc(s * 21, -3, 9, Math.PI + .2, -.2); P(null, POL2, 4.5); } else { el(s * 21, -4, 12); P('#FFE48A', INK, 3.6); el(s * 21, -1, 3, 8); P(INK, null); } for (const a of [-4, 5]) linea(`M ${s * 32} ${16 + a} L ${s * 64} ${12 + a * 2.4}`, INK, 2.6); });
    pa('M -7 7 L 7 7 L 0 14 Z'); P('#E98C7A', INK, 3); g.lineCap = 'round'; linea(`M -12 ${20 + q} Q -5 27 0 ${19} Q 5 27 12 ${20 - q}`, INK, 3.6); g.lineCap = 'butt'; g.restore();
  }
  function paioloD(y, T) { // chi perde lava: paiolo, schiuma, spugna
    const g = D.g, z = Math.sin(T * 5) * 34; g.save(); g.translate(0, y); pa('M -74 -24 Q -72 44 -30 52 L 30 52 Q 72 44 74 -24 Z'); P(RAME, INK, 5); linea('M -58 -4 Q -54 32 -30 38', '#EBA56B', 7); lati(s => { el(s * 76, -16, 8, 12); P('#8E4A22'); }); el(0, -24, 74, 19); P('#8E4A22', INK, 5); el(0, -22, 62, 13); P('#CFE9F5', null);
    for (let i = 0; i < 9; i++) { const a = i * .7 - 2.8; el(a * 20, -28 + Math.sin(i * 2.1) * 5, 11 + i % 3 * 3); P('#FFFDF5', INK, 3); } for (let i = 0; i < 9; i++) { const a = i * .7 - 2.8; el(a * 20, -24 + Math.sin(i * 2.1) * 5, 8 + i % 3 * 3); P('#FFFDF5', null); }
    for (let i = 0; i < 5; i++) { const q = (T * .45 + i * .2) % 1; g.globalAlpha = 1 - q; el(Math.sin(i * 2.4) * 60, -36 - q * 46, 5 + i % 3 * 2.5); P('rgba(255,253,245,.7)', INK, 2.4); } g.globalAlpha = 1;
    g.save(); g.translate(D.calm ? 20 : z, 14); rr(-21, -12, 42, 24, 6); P('#8DB36A', INK, 4); rr(-21, -12, 42, 9, 4); P(POL2, INK, 3); for (let i = 0; i < 4; i++) { el(-14 + i * 9, 14, 6.5, 8); P(PELLE2, INK, 3); } g.restore(); g.restore();
  }

  /* ---------- palco: misure, sfondo, disegno ---------- */
  let root = null, cv = null, c2 = null, lat = [], bp = null, cb = {}, s = null, demo = null, raf = 0, last = 0, acc = 0, orol = 0, pausaOn = false, ripresa = 0, pronti = [false, false], ptr = new Map(), via_ = [], parti_ = [], pops = [], scossa = 0, fermo = 0, rientro = 0, rientroV = 0, manuale = false, sblocco = 0, mw = 0, mh = 0, sfondo = null;
  let W = 390, H = 760, K = 1, ts = 0, bs = 0, cx = 195, cy = 380, E = 130, dpr = 1;
  function misura() {
    mw = root.clientWidth; mh = root.clientHeight; if (!mw || !mh) return; const cs = getComputedStyle(root); K = Math.min(mw / 390, mh / 640, 1.5); W = mw / K; H = mh / K; ts = parseFloat(cs.paddingTop) / K || 0; bs = parseFloat(cs.paddingBottom) / K || 0; dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    cv.width = Math.round(mw * dpr); cv.height = Math.round(mh * dpr); cx = W / 2; cy = (ts + H - bs) / 2; E = 124 + Math.max(0, H - ts - bs - 690) * .16; bp.style.top = cy * K + 'px'; sfondo = null; misuraPann();
  }
  const misuraPann = () => { const p = lat[0]; rientroV = p && p.classList.contains('on') ? Math.max(0, Math.min(Math.max(p.offsetHeight, lat[1].offsetHeight) / K - bs - (s && s.fase === 'fine' ? 26 : 56), cy - ts - E - (s && s.fase === 'fine' ? 100 : 96))) : 0; };
  function dipingi() {
    sfondo = document.createElement('canvas'); sfondo.width = cv.width; sfondo.height = cv.height; const g = sfondo.getContext('2d'), G0 = D.g; D.g = g; try {
      g.scale(K * dpr, K * dpr); g.fillStyle = '#FFF7E6'; g.fillRect(0, 0, W, H); const q = 30, x0 = cx % (q * 2) - q * 2; // la tovaglia a quadri di casa, specchiata rispetto al centro
      g.fillStyle = 'rgba(184,67,47,.62)'; for (let x = x0 - q / 2; x < W + q; x += q * 2) g.fillRect(x, 0, q, H); for (let y = cy % (q * 2) - q * 2 - q / 2; y < H + q; y += q * 2) g.fillRect(0, y, W, q);
      const L = cy - ts - E + 6; rr(cx - 86, cy - L + 7, 172, L * 2, 36); P('rgba(58,32,24,.3)', null); rr(cx - 86, cy - L, 172, L * 2, 36); P('#E8C98C', INK, 5); rr(cx - 76, cy - L + 10, 152, L * 2 - 20, 27); P(null, '#F4DDA9', 4);
      for (const x of [-52, -20, 18, 50]) { g.beginPath(); g.moveTo(cx + x, cy - L + 30); g.bezierCurveTo(cx + x + 10, cy - L * .3, cx + x - 10, cy + L * .3, cx + x, cy + L - 30); P(null, '#D0A862', 3); }
      g.setLineDash([10, 9]); linea(`M ${cx - 76} ${cy} L ${cx + 76} ${cy}`, '#B98A45', 3); g.setLineDash([]);
    } finally { D.g = G0; }
  }
  const scritta = (t, x, y, z, c) => { const g = D.g; g.font = z + 'px Capra,Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = z * .26; g.strokeText(t, x, y); g.fillStyle = c; g.fillText(t, x, y); };
  const perDue = f => { for (const i of [0, 1]) { const g = D.g; g.save(); g.translate(cx, cy); if (i) g.rotate(Math.PI); f(i, g); g.restore(); } }; // ognuno legge dritto: y positiva = verso di lui
  const bY = i => i ? ts + E + rientro : H - bs - E - rientro;
  function dito(x, y, giu, T) { const g = D.g; g.save(); g.translate(x, y); if (giu) { el(0, 0, 21 + (D.calm ? 0 : Math.sin(T * 8) * 2)); P('rgba(255,253,245,.75)', INK, 3); } g.translate(0, giu ? 0 : 13); rr(-10, -8, 20, 46, 10); P(PELLE, INK, 4); rr(-5.5, -4, 11, 10, 5); P('#FFE3D0', INK, 2.2); g.restore(); }
  function disegna() {
    const g = c2, G0 = D.g, T = orol; if (!sfondo) dipingi(); D.g = g; try {
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(sfondo, 0, 0); g.setTransform(K * dpr, 0, 0, K * dpr, 0, 0); g.lineCap = 'butt';
      const S = s.fase === 'pronti' ? demo : s, mostra = S === s, fine = s.fase === 'fine', tiro = S.fase === 'tira', L = S.ult;
      if (mostra && tiro) S.P.forEach((p, i) => { if (p.hold && p.hp < .5) { g.globalAlpha = (.5 - p.hp) * (D.calm ? .8 : .8 + .3 * Math.sin(T * 14)); g.fillStyle = '#D8281A'; g.fillRect(0, i ? 0 : cy, W, i ? cy : H - cy); g.globalAlpha = 1; } });
      g.save(); if (scossa > 0 && !D.calm) g.translate(R(-1, 1) * scossa, R(-1, 1) * scossa);
      const m = [0, 1].map(i => bY(i) + (i ? -1 : 1) * S.P[i].lean * 11), span = cy - bY(1) - 34, y = cy + (L && S.fase === 'vola' && L.w > 1 ? L.u : S.u) * span, perde = fine ? 1 - s.esito : -1;
      for (const i of [1, 0]) { const p = S.P[i], jt = p.hold && tiro && !D.calm ? R(-1, 1) * (.6 + (1 - p.hp) * 2.6) : 0; g.save(); g.translate(cx + jt, m[i]); if (!i) g.rotate(Math.PI); g.scale(1.1, 1.1); g.translate(0, -34 + (tiro || D.calm ? 0 : Math.sin(T * 2.2 + i * 2) * 2)); const u = fine ? s.esito > 1 ? 'triste' : i === s.esito ? 'gode' : 'lava' : umore(p, tiro);
        if (fine && u === 'lava' && !D.calm) g.rotate(Math.sin(T * 5) * .04); CHI[i].f(u, p, T); if (fine && u === 'lava') paioloD(96, T); g.restore(); }
      if (fine) { if (s.esito > 1) gattoD(cx, cy, 0, 'mastica', T); }
      else {
        if (S.fase === 'cala') { const q = Math.min(1, S.pt / .32), e = D.calm ? 1 : 1 + Math.sin(q * Math.PI) * .35; if (S.pt > .28) for (const i of [0, 1]) filo(S.P[i], i, cx, m[i], cx, y + (i ? -24 : 24), S.tipo, T); g.globalAlpha = Math.min(1, q * 2); fettaD(cx, y, e, 0, S.tipo, 0, T); g.globalAlpha = 1; }
        else if (tiro) { const o = D.calm ? 0 : Math.sin(T * 3.1) * 5; for (const i of [0, 1]) filo(S.P[i], i, cx, m[i], cx + o, y + (i ? -24 : 24), S.tipo, T); fettaD(cx + o, y, 1, o * .012, S.tipo, S.v, T); }
        else if (S.fase === 'vola') { for (const i of [0, 1]) if (S.P[i].scatto > 0) moncone(cx, m[i], i ? 1 : -1, S.P[i].scatto, S.tipo, T);
          if (L.w < 2) { if (S.pt < .26) fettaD(cx, y, 1 - Math.max(0, S.pt - .1) * 4, S.pt * 8 * (L.w ? 1 : -1), S.tipo, 0, T); }
          else { const q = cl(S.pt / .2, 0, 1), r = cl((S.pt - .2) / .28, 0, 1), via = cl((S.pt - 1.35) / .35, 0, 1), gx = lerp(W - 44, W + 90, via); if (S.pt < .48) fettaD(lerp(cx, W - 84, r * r), y, 1 - r * .6, r * 1.2, S.tipo, 0, T); gattoD(gx, y, S.pt < .48 ? Math.max(.01, (q - r) * 1.5) : 0, S.pt > .48 ? 'mastica' : '', T); } }
        if (S.gatto > 0 && tiro) gattoD(lerp(W + 62, W - 34, S.gatto), y, 0, '', T);
      }
      if (!mostra) for (const i of [0, 1]) dito(cx + (i ? -1 : 1) * 112, m[i] + (i ? 1 : -1) * 34, S.P[i].hold, T);
      for (const p of parti_) { el(p.x, p.y, p.r * Math.min(1, p.t * 3)); P(p.c, INK, 2.5); }
      if (mostra && !fine) segni(S, T, tiro, g);
      for (const p of pops) { const k = D.calm ? 1 : p.t < .12 ? p.t / .12 * 1.25 : p.t < .2 ? 1.25 - (p.t - .12) * 3 : 1; g.save(); g.translate(cx, cy); if (p.i) g.rotate(Math.PI); g.globalAlpha = cl((p.d - p.t) * 5, 0, 1); g.translate(p.x || 0, p.y - p.t * 10); g.scale(k, k); g.font = p.z + 'px Capra,Georgia,serif'; scritta(p.s, 0, 0, Math.min(p.z, p.z * (W - 150) / g.measureText(p.s).width), p.c); g.restore(); }
      g.restore();
    } finally { g.globalAlpha = 1; D.g = G0; }
  }
  function segni(S, T, tiro, g) {
    const dy = Math.min(190, cy - ts - E - 48);
    perDue(i => { const p = S.P[i], X = -Math.min(145, W / 2 - 48); // punti: piatto col numero e cinque tacche, alla sinistra di ciascuno
      el(X, dy, 30); P('#FFFDF5', INK, 5); el(X, dy, 22); P(null, '#E5CF9C', 3); txt(p.sc, X, dy + 2, 33); for (let k = 0; k < META; k++) { const Y = dy - 44 - k * 14.5; rr(X - 12, Y - 5, 24, 10, 4); P(k < p.sc ? POL : 'rgba(58,32,24,.28)', INK, 2.8); }
      let m = ''; if (tiro) { if (p.hold && p.hp < .34) m = 'MOLLA!'; else if (S.nf < 3 && !p.hold && p.hp > .6) m = 'TIENI!'; }
      if (m) { const k = D.calm ? 1 : 1 + .07 * Math.sin(T * 16); g.save(); g.translate(Math.min(118, W / 2 - 70), dy - 34); g.rotate(-.06); g.scale(k, k); scritta(m, 0, 0, m[0] === 'M' ? 31 : 26, m[0] === 'M' ? '#fff' : POL2); g.restore(); }
      const n = S.fase === 'conta' ? Math.ceil(3 - S.pt / .62) : ripresa > 0 ? Math.ceil(ripresa / .62) : 0; if (n > 0) { const q = S.fase === 'conta' ? S.pt / .62 % 1 : 1 - ripresa / .62 % 1, k = D.calm ? 1 : 1.3 - Math.min(1, q * 4) * .3; g.save(); g.translate(0, 62); g.scale(k, k); scritta(n, 0, 0, 84, POL2); g.restore(); }
    });
    for (let k = 0; k < S.gattoSc; k++) { const X = W - 15, Y = cy + (k - (S.gattoSc - 1) / 2) * 24; if (S.gatto > 0 || S.fase === 'vola' && S.ult.w > 1) break; el(X, Y, 5.5, 6.5); P(INK, null); for (const a of [-7, 0, 7]) { el(X - 8 - (a ? 0 : 2), Y + a, 2.8); P(INK, null); } } // orme: le fette del gatto
  }

  /* ---------- effetti del disegno e testi ---------- */
  const scintille = (x, y, n, c) => { if (D.calm) n >>= 1; for (let i = 0; i < n; i++) parti_.push({ x, y, vx: R(-190, 190), vy: R(-190, 190), r: R(3, 8), t: R(.35, .7), c }); };
  const grido = (i, s, z = 42, c = POL2, y = 78, d = 1.15) => pops.push({ i, s, z, c, y, d, t: 0 });
  const vibra = n => { try { if (navigator.vibrate) navigator.vibrate(n); } catch (_) {} };
  function eventi() {
    for (const e of s.ev) {
      const metaFilo = i => (bY(i) + cy + s.u * 90) / 2; if (SUONI[e.t]) SUONI[e.t](e);
      if (e.t === 'cala') { pops.length = 0; if (s.tipo !== 'fontina') for (const i of [0, 1]) grido(i, FETTE[s.tipo].n, 25, CREMA, 66, 1.5); }
      else if (e.t === 'via' && s.nf === 1) for (const i of [0, 1]) grido(i, 'Via!', 46, POL2, 66, .6);
      else if (e.t === 'filo') { pops.push({ i: e.i, s: 'Sul filo!', z: 25, c: '#fff', x: 92, y: 60, d: .8, t: 0 }); scintille(cx, metaFilo(e.i), 8, '#FFFDF5'); }
      else if (e.t === 'strappo') { scossa = 12; fermo = .12; scintille(cx, metaFilo(1 - e.i), 18, POL); grido(e.i, 'Tua!'); grido(1 - e.i, 'Spezzato!', 38, '#fff'); vibra(40); }
      else if (e.t === 'gnam') { scossa = 5; grido(e.i, 'Gnam!'); grido(1 - e.i, 'Addio fetta', 34, '#fff'); vibra(15); }
      else if (e.t === 'gatto') { scossa = e.come === 'strappo' ? 12 : 4; for (const i of [0, 1]) grido(i, e.come === 'strappo' ? 'Spezzati tutti e due' : 'Dormite, voi', 30, '#fff', 74, 1.5); vibra(25); }
      else if (e.t === 'fine') { s.esito = e.w; pops.length = 0; mostraFine(e.w); try { cb.fine && cb.fine({ vince: ['ladro', 'nonna', 'gatto'][e.w], punti: [s.P[0].sc, s.P[1].sc], gatto: s.gattoSc }); } catch (x) { setTimeout(() => { throw x; }); } }
    } s.ev.length = 0;
  }
  const scegli = a => a[Math.random() * a.length | 0];
  const btn = (k, t, c = '') => `<button type="button" data-k="${k}" class="${c}">${t}</button>`;
  function pannello(i, h, p, b) { lat[i].innerHTML = `<h2>${h}</h2><p>${p}</p><div>${b}</div>`; lat[i].classList.add('on'); }
  const via = () => { for (const l of lat) { l.classList.remove('on'); l.innerHTML = ''; } rientroV = 0; bp.hidden = false; };
  function mostraPronti() { bp.hidden = true; for (const i of [0, 1]) pannello(i, 'Tieni premuto per tirare.<br>Molla prima che si spezzi.', `Tu sei ${CHI[i].art}. Primo a 5. Chi perde lava il paiolo.`, btn('esci', 'Esci', 's') + btn('pronto', 'Pront' + CHI[i].e)); misuraPann(); rientro = rientroV; }
  function mostraPausa() { bp.hidden = true; for (const i of [0, 1]) pannello(i, 'Pausa', 'La fetta si raffredda, ma aspetta.', btn('esci', 'Esci', 's') + btn('riprendi', 'Riprendi')); rientroV = 0; }
  function mostraFine(w) {
    bp.hidden = true; const [a, b] = [s.P[0].sc, s.P[1].sc], bb = btn('esci', 'Esci', 's') + btn('rivincita', 'Rivincita');
    for (const i of [0, 1]) { const io = i ? b : a, lui = i ? a : b, ris = `${io} a ${lui}. `; if (w > 1) pannello(i, 'Ha vinto il gatto', 'Il paiolo lo lavate in due.', bb); else if (i === w) pannello(i, lui ? 'Hai vinto' : 'Cappotto', ris + (lui === 4 ? 'Di un filo. Ma i piatti li fa chi perde.' : scegli(['Siediti. Ai piatti ci pensa qualcun altro.', 'Puoi dare consigli su come si strofina.', 'Le croste sul fondo non ti riguardano.'])), bb); else pannello(i, 'Lavi il paiolo', ris + (io ? scegli(['In ammollo non vale come lavato.', 'La spugna è sotto il lavello.', 'Il fondo è tuo. Anche l’attaccato.']) : 'Anche le posate, a questo punto.'), bb); }
    misuraPann(); sblocco = performance.now() + 700; for (const l of lat) { l.classList.add('fermo'); } // le dita stanno ancora tirando: niente tocchi per sbaglio
  }
  function tocca(k, i) {
    if (k === 'esci') { const f = cb.esci; chiudi(); if (f) f(); return; }
    if (k === 'pronto') { if (s.fase !== 'pronti' || pronti[i]) return; pronti[i] = true; const b = lat[i].querySelector('[data-k=pronto]'); if (b) { b.textContent = pronti[1 - i] ? 'Via!' : i ? 'Manca il ladro' : 'Manca la Nonna'; b.classList.add('fatto'); } tono(i ? 587 : 494, .12, .3); if (pronti[0] && pronti[1]) inizia(); return; }
    if (k === 'rivincita') { if (s.fase === 'fine') inizia(); return; }
    if (k === 'riprendi' && pausaOn) { pausaOn = false; via(); ripresa = s.fase === 'conta' ? 0 : 1.24; last = 0; }
  }
  function inizia() { s = crea(); s.fase = 'conta'; for (const i of ptr.values()) s.P[i].hold = true; parti_ = []; pops = []; scossa = fermo = ripresa = 0; via(); }
  function pausa() { if (!root) return; lascia(); if (pausaOn || s.fase === 'pronti' || s.fase === 'fine') return; pausaOn = true; mostraPausa(); scricchiola(); }
  function lascia() { ptr.clear(); if (s) for (const i of [0, 1]) s.P[i].hold = false; } // in pausa si molla senza premi né penali

  /* ---------- ciclo e comandi ---------- */
  const su = (t, n, f, o) => { t.addEventListener(n, f, o); via_.push(() => t.removeEventListener(n, f, o)); };
  function pilota(dt) { // la dimostrazione: uno molla in tempo, l'altro no. A turno.
    const d = demo, x = d.nf % 2; if (d.fase === 'pronti' || d.fase === 'fine' || d.P[0].sc + d.P[1].sc > 3 && d.fase === 'cala') { demo = crea(); fetta(demo); demo.nf = d.nf || 1; return; }
    if (d.fase === 'tira') { const q = d.P[1 - x], f = d.P[x]; if (d.pt > .35 && !f.hold) premi(d, x); if (q.hold ? q.hp < .4 : q.hp > .72 && d.pt > .5 || d.P[x].hp < .2 && q.hp > .45 && !q.hold) q.hold ? molla(d, 1 - x) : premi(d, 1 - x); } else for (const p of d.P) p.hold = false;
    passo(d, dt); d.ev.length = 0;
  }
  function aggiorna(dt) {
    orol += dt; rientro = D.calm ? rientroV : lerp(rientro, rientroV, Math.min(1, dt * 12)); scossa = Math.max(0, scossa - dt * 38); for (const p of parti_) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .95; p.vy *= .95; p.t -= dt; } parti_ = parti_.filter(p => p.t > 0); for (const p of pops) p.t += dt; pops = pops.filter(p => p.t < p.d);
    if (s.fase === 'pronti') return pilota(dt); if (ripresa > 0) { ripresa -= dt; return; } if (fermo > 0) { fermo -= dt; return; } passo(s, dt); if (s.ev.length) eventi();
  }
  function giro(ms) {
    if (!root) return; raf = requestAnimationFrame(giro); if (root.clientWidth !== mw || root.clientHeight !== mh) misura(); if (!mw) return; const dt = last ? Math.min(.05, (ms - last) / 1000) : 1 / 60; last = ms; if (sblocco && ms > sblocco) { sblocco = 0; for (const l of lat) l.classList.remove('fermo'); }
    if (!manuale && !pausaOn) { acc += dt; while (acc >= PASSO) { acc -= PASSO; aggiorna(PASSO); if (!root) return; } } scricchiola(); disegna();
  }
  const STILE = `.duello{position:fixed;inset:0;z-index:12;overflow:hidden;background:#FFF7E6;color:${INK};padding:var(--t,env(safe-area-inset-top,0px)) 0 var(--b,env(safe-area-inset-bottom,0px));touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:0}
.duello canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block}
.duello .lato{position:absolute;left:0;right:0;bottom:0;display:none;max-width:520px;margin:0 auto;background:${CREMA};border:4px solid ${INK};border-bottom:0;border-radius:24px 24px 0 0;padding:13px 18px calc(12px + var(--b,env(safe-area-inset-bottom,0px)));text-align:center}
.duello .su{bottom:auto;top:0;transform:rotate(180deg);padding-bottom:calc(12px + var(--t,env(safe-area-inset-top,0px)))}
.duello .on{display:block}.duello .fermo{pointer-events:none}.duello .fermo button{opacity:.75}
.duello h2{font:400 clamp(20px,5.8vw,25px)/1.08 Capra,Georgia,serif;color:#A93826;margin:0;text-wrap:balance}.duello p{font:600 15px/1.3 Fig,system-ui,sans-serif;margin:5px 0 9px;text-wrap:balance}
.duello .lato div{display:flex;gap:10px}.duello .lato button{flex:1.9;min-height:50px;border:3.5px solid ${INK};border-radius:16px;background:${POL};color:${INK};font:400 21px/1.05 Capra,Georgia,serif;box-shadow:0 4px 0 ${INK};padding:4px 8px;touch-action:manipulation;cursor:pointer}
.duello .lato button.s{flex:1;background:#FFFAEC;font-size:18px}.duello .lato button.fatto{background:#BFD9A8;font-size:18px}.duello .lato button:active{transform:translateY(3px);box-shadow:0 1px 0 ${INK}}
.duello .pausa{position:absolute;left:10px;width:44px;height:44px;margin-top:-22px;border:3.5px solid ${INK};border-radius:15px;background:${CREMA};padding:0;display:flex;gap:6px;align-items:center;justify-content:center;touch-action:manipulation;cursor:pointer}.duello .pausa[hidden]{display:none}.duello .pausa i{width:6px;height:16px;border-radius:2px;background:${INK}}`;
  function avvia(contenitore, richiami) {
    chiudi(); cb = richiami || {}; root = document.createElement('div'); root.className = 'duello'; root.tabIndex = -1; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'In due sullo stesso telefono');
    root.innerHTML = `<style>${STILE}</style><canvas aria-label="Una fetta di polenta concia tirata da due bocche. Da tastiera: spazio per chi sta sotto, W per chi sta sopra."></canvas><section class="lato giu" aria-label="Giocatore in basso: il ladro"></section><section class="lato su" aria-label="Giocatore in alto: la Nonna"></section><button type="button" class="pausa" data-k="pausa" aria-label="Pausa"><i></i><i></i></button>`;
    (contenitore || document.body).appendChild(root); cv = root.querySelector('canvas'); c2 = cv.getContext('2d'); lat = [root.querySelector('.giu'), root.querySelector('.su')]; bp = root.querySelector('.pausa');
    s = crea(); demo = crea(); pronti = [false, false]; pausaOn = false; ripresa = scossa = fermo = last = acc = rientro = sblocco = 0; orol = 1; parti_ = []; pops = []; ptr.clear();
    if (typeof Suono !== 'undefined' && Suono.menu) Suono.menu(false); accendi(); mostraPronti(); misura(); rientro = rientroV;
    const meta = e => e.clientY - root.getBoundingClientRect().top < cy * K ? 1 : 0, tira = i => { if (pausaOn || s.fase === 'pronti' || s.fase === 'fine') return; premi(s, i); }, alza = i => { if (![...ptr.values()].includes(i)) molla(s, i); };
    su(cv, 'pointerdown', e => { if (e.button) return; e.preventDefault(); accendi(); const i = meta(e); if (s.fase === 'pronti') return tocca('pronto', i); if (pausaOn || s.fase === 'fine') return; ptr.set(e.pointerId, i); tira(i); });
    const giu = e => { accendi(); const i = ptr.get(e.pointerId); if (i === undefined) return; ptr.delete(e.pointerId); alza(i); }; su(window, 'pointerup', giu); su(window, 'pointercancel', giu);
    su(root, 'click', e => { const b = e.target.closest('[data-k]'); if (!b) return; accendi(); if (b.dataset.k === 'pausa') return pausa(); if (sblocco) return; if (typeof Suono !== 'undefined' && b.dataset.k !== 'pronto') Suono.tocco(); tocca(b.dataset.k, b.closest('.su') ? 1 : 0); });
    for (const n of ['touchstart', 'touchmove']) su(cv, n, e => e.preventDefault(), { passive: false }); su(root, 'contextmenu', e => e.preventDefault());
    const TASTI = { Space: 0, KeyW: 1 }; su(window, 'keydown', e => { if (e.code === 'Escape') { e.stopPropagation(); return pausa(); } const i = TASTI[e.code]; if (i === undefined || e.repeat || e.target.closest && e.target.closest('button')) return; e.preventDefault(); accendi(); if (s.fase === 'pronti') return tocca('pronto', i); if (pausaOn || s.fase === 'fine') return; ptr.set('k' + i, i); tira(i); }, true);
    su(window, 'keyup', e => { const i = TASTI[e.code]; if (i !== undefined && ptr.delete('k' + i)) alza(i); }, true);
    su(document, 'visibilitychange', () => { if (document.hidden) { pausa(); if (ac) { const p = ac.suspend(); if (p && p.catch) p.catch(() => {}); } } else { last = 0; accendi(); } }); su(window, 'blur', pausa); su(window, 'pagehide', pausa);
    try { root.focus({ preventScroll: true }); } catch (_) {} raf = requestAnimationFrame(giro);
  }
  function chiudi() {
    if (!root) return; cancelAnimationFrame(raf); raf = 0; for (const f of via_) f(); via_ = []; spegni(); root.remove(); cv.width = cv.height = 0; if (sfondo) sfondo.width = sfondo.height = 0;
    root = cv = c2 = bp = sfondo = s = demo = null; lat = []; cb = {}; ptr.clear(); parti_ = []; pops = []; pausaOn = false; mw = mh = 0;
  }
  return { avvia, chiudi, get attivo() { return !!root; }, prova: { crea, fetta, premi, molla, passo, C, get st() { return s; }, get demo() { return demo; }, get audio() { return ac ? ac.state : 'chiuso'; }, get ascolti() { return via_.length; }, manuale(v) { manuale = v; }, avanti(t) { for (let i = 0; i < t / PASSO && root; i++) aggiorna(PASSO); } } };
})();
