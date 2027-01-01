/* Solo un assaggio — partita: ciclo, comandi, disegno di gioco, segnali. Le schermate stanno in schermate.js. */
const Gioco = (() => {
  const { INK, POL, POL2, MAT, CREMA, TAU, cl, lerp, R, P, el, rr, pa, txt, txtO, FIG } = D, Nu = Nucleo;
  const cv = document.getElementById('cv'), c2 = cv.getContext('2d'); D.g = c2;
  const H = 760, W = 390; let S = 1, OX = 0, OY = 0, sopra = 0;
  let st = null, ctx = null, inPausa = false, ptr = null, attende = false, dita = new Map(), tasti = new Set(), last = 0, acc = 0, parts = [], pops = [], scossa = 0, flash = 0, say = '', sayT = 0, hint = '', hintT = 0, banner = 0, bannerD = 2.6, bannerT = '', bannerS = '', lento = 0, spavento = 0, manuale = false, n0 = 0;
  const aiuti = {}; // viene riempito da schermate.js col salvataggio

  function misura() {
    const r = cv.getBoundingClientRect(), d = Math.min(3, devicePixelRatio || 1); if (!r.width) return; const cw = Math.round(r.width * d), ch = Math.round(r.height * d); if (cv.width !== cw) cv.width = cw; if (cv.height !== ch) cv.height = ch;
    sopra = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top')) || 0; const probe = document.getElementById('sicuro'); if (probe) sopra = probe.offsetHeight;
    const w = r.width, h = r.height - sopra; S = Math.min(w / W, h / H) * d; OX = (r.width * d - W * S) / 2; OY = sopra * d + (h * d - H * S) * .5;
    if (ptr && ptr.cx != null) { const p = pos({ clientX: ptr.cx, clientY: ptr.cy }); ptr.sx += p.x - ptr.x; ptr.sy += p.y - ptr.y; ptr.x = p.x; ptr.y = p.y; } // la scena si è spostata, il dito no
  }
  let sdraiato = innerWidth > innerHeight;
  addEventListener('resize', () => { misura(); const v = innerWidth > innerHeight; if (v !== sdraiato) { sdraiato = v; Schermate.pausa(); } }); // girare il telefono non deve costare un cucchiaio
  const pop = (x, y, s, c, z = 24) => pops.push({ x, y, s, c, z, t: 0 }), gocce = (x, y, n) => { for (let i = 0; i < n; i++) parts.push({ x, y, vx: R(-90, 90), vy: R(-170, -20), r: R(2.5, 6), t: 0 }); };
  const parla = (s, t = 1.5) => { say = s; sayT = t; }, pick = a => a[Math.random() * a.length | 0];
  function aiuto(k, s, t = 2.6) { if ((aiuti[k] || 0) >= 2 || banner > 0 && !st.preso) return false; aiuti[k] = (aiuti[k] || 0) + 1; hint = s; hintT = t; return true; }
  const PERCHE = { filo: 'Il filo ti ha tradito: giù, e scuoti', mano: 'Il cucchiaio era ancora in giro', fermo: 'Nel paiolo mescola, non star fermo', assaggia: 'Finte finite: non ti crede più', specchio: 'Nello specchio vede sopra la linea', due: 'Al secondo sguardo fingere non serve', rumore: 'Hai fatto rumore: si volta subito', conta: 'Coi grammi rossi si volta a ripesare', sposi: 'Eri nella metà rossa' };
  const SCUOTI = 'Scuoti a destra e sinistra: il filo cede prima', MESCOLA = 'Mescola FORTE: destra e sinistra!', CONTINUA = 'Continua finché ti guarda';
  function cartello(t, s, d = 2.6) { bannerT = t; bannerS = s; banner = bannerD = d; hintT = 0; const v = document.getElementById('voce'); if (v) v.textContent = t + '. ' + s; }

  /* contesto: {modo:'serata'|'abbuffata'|'giorno', serata?:indice 0..23, cfg} */
  function avvia(x) {
    ctx = x; st = Nu.crea(x.cfg); n0 = 0; inPausa = attende = false; ptr = null; tasti.clear(); parts = []; pops = []; scossa = flash = spavento = lento = 0; say = ''; hint = ''; hintT = 0; last = 0; acc = 0; misura();
    const t = Testi.GUARDIE[st.guardia]; if (x.modo === 'colpo' || x.modo === 'giorno') cartello(x.sfida ? 'Da battere: ' + Testi.NUM(x.sfida.g) + ' g' : t.nome, x.sfida ? Schermate.S.colpo.partite < 3 ? t.lampo : 'Stesso paiolo, stesse voltate.' : t.lampo || t.regola, 2.2); else cartello(x.modo === 'abbuffata' ? 'Paiolo 1' : t.nome, t.regola);
  }
  function eventi() {
    for (const e of st.ev) {
      Suono.evento(e, st);
      if (e.t === 'strappo' && !e.n && st.tot.filoMax > (st.filoDetto || .9) + .05) { st.filoDetto = st.tot.filoMax; pop(195, 520, 'Filo da ' + st.tot.filoMax.toFixed(1).replace('.', ',') + ' m', INK, 22); }
      if (e.t === 'tuffo') { gocce(e.x, 452, 5); st.tardi = st.fase === 'sente'; }
      else if (e.t === 'strappo' && e.sh > .35) gocce(st.tip.x, st.tip.y - 20, 2);
      else if (e.t === 'boccone') { st.boccT = D.T; if (e.x > 1) pop(195, 556, ctx.modo === 'abbuffata' ? 'SUL FILO ×2' : ctx.modo === 'serata' ? 'SUL FILO +50%' : 'SUL FILO!', MAT, 28); pop(195, e.x > 1 ? 594 : 576, '+' + e.g + ' g' + (gusto !== 'polenta' ? ' di ' + gusto : ''), INK, 24 + e.l * 2); }
      else if (e.t === 'finta') parla(Testi.VOCE(st.guardia, 'finta'), 1.2);
      else if (e.t === 'conta') parla(Testi.VOCE(st.guardia, 'conta'), 1.3);
      else if (e.t === 'rumore') pop(195, 470, 'RUMORE!', MAT, 30);
      else if (e.t === 'brontolio') { pop(195, 470, 'BRONTOLIO!', MAT, 30); aiuto('fame', 'Troppa fame: la pancia ti ha tradito'); scossa = D.calm ? 0 : 5; }
      else if (e.t === 'guarda') { if (st.inPot && st.vede() && !e.specchio && !st.ripreso && st.fiducia > 0 && aiuto('bluff', MESCOLA, 3)) lento = 1.3; }
      else if (e.t === 'bluff') { parla(Testi.VOCE(st.guardia, 'bene'), 1.7); pop(195, 398, 'FACCIA TOSTA', INK, 22); if (hintT > 0) { hint = CONTINUA; hintT = 3; } }
      else if (e.t === 'sente') { if (hint === SCUOTI) hintT = 0; }
      else if (e.t === 'cambio') { sayT = 0; const t = Testi.GUARDIE[e.a]; cartello(t.nome, t.lampo || t.regola, 3); banner += .7; }
      else if (e.t === 'mah') { if (Math.random() < .5) parla(Testi.VOCE(st.guardia, 'mah'), 1.3); }
      else if (e.t === 'beccato') { (st.come = st.come || {})[e.k] = (st.come[e.k] || 0) + 1; st.ultimo = e.k; parla(colpo() && st.vite > 0 && Testi.PERDONO ? pick(Testi.PERDONO) : Testi.VOCE(st.guardia, 'beccato', e.k), 1.5); scossa = D.calm ? 0 : 14; hintT = 0; const due = st.inPot && st.ripreso && st.regola === 'doppia', q = st.guardia === 'sposi' ? 'sposi' : e.k === 'mano' && st.conSpecchio ? 'specchio' : due ? 'due' : st.scatto === 'orecchio' && !st.inPot ? 'rumore' : st.scatto === 'conta' && !st.inPot ? 'conta' : e.k;
        st.perche = PERCHE[q]; if (!(st.tardi && !st.inPot && !st.conSpecchio && aiuto('p-tardi', 'Col «?» sta per voltarsi: non ripartire', 2.8))) { hint = st.perche; hintT = 2.8; } // il perché si dice sempre: senza, la cattura sembra un torto
        flash = 1; spavento = 1.5; gocce(e.x, e.y, 14); }
      else if (e.t === 'vinta' || e.t === 'persa') { const q = st, k = ctx; setTimeout(() => { if (st === q) Schermate.fine(q, k); }, e.t === 'vinta' ? 900 : 1000); }
    }
    st.ev.length = 0;
    if (ctx.modo === 'abbuffata' && !st.fine && st.grammi - n0 >= st.P.basta) { n0 = st.grammi; st.lv++; const o = Serate.paiolo(st.lv, ctx.cfg.seme); st.cambia(o); const t = Testi.GUARDIE[st.guardia]; cartello('Paiolo ' + (st.lv + 1), t.nome + '. ' + t.regola, 3); Suono.evento({ t: 'paiolo' }, st); }
  }
  function aggiorna(dt) {
    D.T += dt; scossa *= Math.pow(.002, dt); flash = Math.max(0, flash - dt * 3); sayT -= dt; hintT -= dt; banner -= dt;
    for (const p of parts) { p.t += dt; p.vy += 600 * dt; p.x += p.vx * dt; p.y += p.vy * dt; } parts = parts.filter(p => p.t < .8); for (const p of pops) p.t += dt; pops = pops.filter(p => p.t < 1.1);
    if (!st || st.fine || attende) return; if (lento > 0) { lento -= dt; dt *= .35; }
    if (ptr && st.preso) ancora(ptr.x, ptr.y, Nu.HOME); // beccato col dito giù: si riparte da dove sta il dito, senza staccare
    let inp = null;
    if (ptr) inp = { giu: true, x: ptr.tx + (ptr.x - ptr.sx) * 1.2, y: ptr.ty + (ptr.y - ptr.sy) * 1.25 };
    else if (tasti.size) { const k = tasti; kx = cl(kx + ((k.has('ArrowRight') ? 1 : 0) - (k.has('ArrowLeft') ? 1 : 0)) * 620 * dt, 92, 298); inp = { giu: true, x: kx, y: k.has('ArrowUp') || k.has(' ') ? 440 : 636 }; }
    gusto = Scena.dominante(st); st.passo(dt, inp); eventi(); traguardo(); corsa();
    if ((hint === MESCOLA || hint === CONTINUA) && (!st.inPot || st.fase !== 'guarda')) hintT = 0;
    if (st.inPot && st.carico >= (colpo() ? 7 : 4) && st.fase === 'via' && !st.tot.bocconi && Schermate.S.tot.bocconi < 3 && st.detto !== st.tot.pescate && aiuto('pieno', 'Cucchiaio pieno: torna giù a mangiare', 3)) st.detto = st.tot.pescate;
    if (st.home && st.fase === 'via' && st.fili.length > 2 && st.regola !== 'orecchio' && scosso !== st.tot.pescate) { scosso = st.tot.pescate; aiuto('scuoti', SCUOTI); }
  }
  let kx = 195, scosso = 0, gusto = 'polenta';
  function traguardo() { const o = ctx && ctx.modo === 'serata' && !st.fine && st.P.ob; if (!o || o.tipo === 'svelto' || st.presoOb || !Serate.raggiunto(st, o)) return; st.presoOb = true; pop(195, 300, '★ OBIETTIVO', MAT, 30); Suono.evento({ t: 'paiolo' }, st); }

  // i grammi dell'amico in questo istante: la traccia ha un campione ogni 5 s, poi è fermo al suo totale
  function altrui() { const q = ctx.sfida, a = q && q.traccia; if (!a || !a.length) return null; const i = st.t / 5, lo = Math.floor(i); if (lo >= a.length) return a.length < 24 ? q.g : Math.min(q.g, a[23] * st.t / 120); const da = lo ? a[lo - 1] : 0; return da + (a[lo] - da) * (i - lo); }
  const grido = (s, c, z) => { pops = pops.filter(p => p.y !== 300); pop(195, 300, s, c, z); }; // uno alla volta
  function corsa() {
    if (!colpo() || st.fine || st.preso) return; const da = ctx.sfida ? ctx.sfida.g : ctx.record || 0, v = altrui();
    if (da && st.grammi > da) { if (!st.oltre) { st.oltre = true; grido(ctx.sfida ? 'SFIDA VINTA!' : ctx.modo === 'giorno' ? 'MEGLIO DI PRIMA!' : 'RECORD!', MAT, 36); Suono.evento({ t: 'paiolo' }, st); } return; }
    if (v == null || st.oltre) return; if (!st.avanti && st.grammi > v) { st.avanti = true; grido('SORPASSO!', MAT, 30); } else if (st.avanti && v > st.grammi) { st.avanti = false; grido('Ti ha ripreso!', INK, 26); }
  }

  /* ---------- disegno ---------- */
  function segnali() {
    const g = c2, T = D.T; if (st.preso || st.fine) return; const due = st.guardia === 'sposi', X = due ? (st.chi ? 352 : 36) : 303, Y = st.regola === 'orecchio' ? 158 : 150;
    if (st.fase === 'via' && st.regola !== 'manometro') for (let i = 0; i < 3; i++) { const u = ((st.nt / st.beat() / 3 + i / 3) % 1), x = 280 + Math.sin(u * 5 + i) * 8 + u * 12, y = 142 - u * 62; g.globalAlpha = Math.sin(u * Math.PI); el(x, y, 7, 5.5, -.3); P(INK, null); pa('M ' + (x + 6) + ' ' + y + ' L ' + (x + 6) + ' ' + (y - 22) + ' L ' + (x + 14) + ' ' + (y - 16)); P(null, INK, 3.5); g.globalAlpha = 1; }
    const specchio = st.conSpecchio && (st.fase === 'sente' || st.fase === 'guarda');
    if (st.fase === 'sente' || st.fase === 'ripensa') { const k = Math.min(1, st.nt * 10); g.save(); g.translate(specchio ? 128 : X, specchio ? 138 : Y); g.scale(k, k); el(0, 0, 27); P(POL2, INK, 4.5); txt(st.fase === 'ripensa' ? '…' : '?', 0, 2, 36, INK); g.restore(); }
    if (st.fase === 'guarda' && (st.sus > .05 || specchio)) { g.save(); g.translate((specchio ? 128 : X) + (D.calm ? 0 : R(-2, 2) * st.sus), specchio ? 138 : Y); el(0, 0, 28); P(CREMA, INK, 4.5); g.save(); el(0, 0, 26); g.clip(); g.fillStyle = '#E2452B'; g.fillRect(-30, 28 - 58 * st.sus, 60, 60); g.restore(); txt('!', 0, 2, 40, INK); g.restore(); }
    if (st.fase === 'guarda' && specchio) { g.save(); g.setLineDash([10, 9]); g.beginPath(); g.moveTo(20, 548); g.lineTo(370, 548); P(null, '#fff', 4); g.setLineDash([]); g.restore(); }
    if (st.fase === 'guarda' && due) { g.globalAlpha = .28; g.fillStyle = '#E2452B'; g.fillRect(st.chi ? 195 : -300, 400, 495, 323); g.globalAlpha = 1; }
    if (st.regola === 'manometro' && st.fase === 'via') { const q = cl(1 - st.nt / st.ndur, 0, 1); g.save(); g.translate(318, 150); el(0, 0, 32); P('#fff', INK, 5); g.beginPath(); g.arc(0, 0, 23, Math.PI * .8, Math.PI * 1.1); P(null, '#E2452B', 6); g.rotate(Math.PI * (.8 + 1.4 * q)); g.beginPath(); g.moveTo(-5, 0); g.lineTo(23, 0); P(null, INK, 5); el(0, 0, 4); P(INK, null); g.restore(); }
    if (st.regola === 'orecchio') { rr(282, 88, 96, 15, 8); P(CREMA, INK, 3.5); if (st.rumore > .04) { rr(284, 90, 92 * st.rumore, 11, 5); P(st.rumore > .65 ? '#E2452B' : '#5FA9D0', null); } txt('rumore', 330, 115, 15, INK); }
    if (st.regola === 'conta') { const k = st.carico; rr(286, 88, 92, 30, 8); P(INK, null); txt((st.pesoG ? st.pesoG() : Math.round(k * 42)) + ' g', 332, 104, 18, k >= 3.9 ? '#FF7A5C' : '#8FE388'); }
  }
  const colpo = () => ctx.modo === 'colpo' || ctx.modo === 'giorno';
  /* il Colpo ha un numero solo: i grammi. Sotto, la corsa contro l'amico o contro il proprio record */
  function hudColpo() {
    const g = c2, T = D.T, da = ctx.sfida ? ctx.sfida.g : ctx.record || 0, k = Math.max(0, 1 - (T - (st.boccT || -9)) * 3), q = da ? cl(st.grammi / da, 0, 1) : 0;
    g.save(); g.translate(22, 42); g.scale(1 + k * .18, 1 + k * .18); txtO(Testi.NUM ? Testi.NUM(st.grammi) + ' g' : st.grammi + ' g', 0, 0, 40, st.grammi > da && da ? MAT : INK, 'left'); g.restore();
    if (!da) return; rr(18, 70, 196, 20, 10); P(CREMA, INK, 3.5); if (q > .03) { rr(20, 72, 192 * q, 16, 8); P(q >= 1 ? '#4FA84A' : POL, null); }
    const v = altrui(); if (v != null) { const x = 22 + 188 * cl(v / da, 0, 1); el(x, 80, 12); P(MAT, CREMA, 3); el(x - 4, 78, 2.3); P(CREMA, null); el(x + 4, 78, 2.3); P(CREMA, null); }
    txtO((ctx.sfida ? 'da battere ' : 'record ') + Testi.NUM(da) + ' g', 20, 104, 16, INK, 'left');
  }
  function hud() {
    const g = c2, T = D.T; if (colpo()) { hudColpo(); return fiducia(); }
    rr(12, 14, 128, 44, 22); P(CREMA, INK, 4);
    if (st.P.grammi) { const q = cl(st.grammi / st.P.grammi, 0, 1); g.save(); rr(14, 16, 124, 40, 20); g.clip(); g.fillStyle = POL; g.fillRect(14, 16, 124 * q, 40); g.restore(); rr(12, 14, 128, 44, 22); P(null, INK, 4); txt(st.grammi + '/' + st.P.grammi + ' g', 76, 37, 18); } else txt(ctx.modo === 'giorno' || ctx.modo === 'abbuffata' ? st.score : st.grammi, 76, 37, 25);
    for (let i = 0; i < 3; i++) { const x = 318 - i * 27, on = i < st.vite; g.save(); g.translate(x - 6, 36); g.rotate(.35); g.globalAlpha = on ? 1 : .28; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 22); g.lineCap = 'round'; P(null, INK, 9); g.strokeStyle = '#D98B4A'; g.lineWidth = 4; g.stroke(); el(0, -7, 9, 12); P('#D98B4A', INK, 3.6); g.lineCap = 'butt'; g.restore(); }
    txt('Fame', 12, 76, 15, INK, 'left'); rr(56, 68, 84, 15, 8); P(CREMA, INK, 3.5); const f = cl(st.fame, 0, 1); if (f > .04) { rr(58, 70, 80 * f, 11, 5); P(f > .78 ? (T * 6 % 2 < 1 ? '#E2452B' : MAT) : POL, null); }
    if (st.P.durata) { const s = Math.ceil(st.tempo), b = s <= 10; rr(160, 16, 62, 32, 16); P(b && T * 4 % 2 < 1 ? MAT : CREMA, INK, 3.5); txt(Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'), 191, 33, 17, b && T * 4 % 2 < 1 ? CREMA : INK); } else if (ctx.modo === 'abbuffata') txt('Paiolo ' + (st.lv + 1), 191, 33, 17);
    fiducia();
  }
  // quanto ti credono quando fingi di mescolare
  function fiducia() {
    if (st.fiducia < 3 && (st.inPot || st.fase === 'guarda')) { rr(10, 614, 112, 28, 14); P(CREMA, INK, 3.5); if (st.fiducia > 0) { txt('Ti crede', 19, 629, 13, INK, 'left'); for (let i = 0; i < 3; i++) { el(85 + i * 13, 628, 4.5); P(i < st.fiducia ? '#4FA84A' : '#D9C79C', INK, 2.5); } } else txt('Non ti crede', 66, 629, 14, MAT); }
  }
  function scena() {
    st.pieno = colpo() ? (st.grammi % 1000) / 1000 * .8 : ctx.modo === 'abbuffata' ? (st.grammi - n0) / (st.P.basta || 1) : st.P.grammi ? st.grammi / st.P.grammi : st.P.durata ? 1 - st.tempo / st.P.durata : 0; st.shock = spavento; st.duck = st.duck || 0;
    const nasc = st.fase === 'guarda' && st.home && !st.fili.length && !st.preso; st.duck += ((nasc ? 1 : 0) - st.duck) * .2;
    const g = c2, amb = Ambienti[st.guardia] || Ambienti.ida; amb(st); g.save(); Ambienti.gatto(st); g.restore();
    const due = st.guardia === 'sposi', f = ArteGuardie[st.guardia] || ArteGuardie.ida, tt = st.turn;
    for (let i = 0; i < (due ? 2 : 1); i++) { const x = due ? (i ? 276 : 118) : 222; if (due && i !== st.chi) st.turn = 0; g.save(); g.translate(x, 400); f(st, i, x); g.restore(); st.turn = tt; }
    Scena.paiolo(st); Scena.ladro(st); Scena.fili(st); Scena.cucchiaio(st);
  }
  function avviso(s, y = 697) { const g = c2; g.font = '800 15px ' + FIG; const w = g.measureText(s).width + 30; rr(195 - w / 2, y, w, 38, 19); P(INK, CREMA, 3); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = POL2; g.fillText(s, 195, y + 20); }
  function disegna() {
    if (typeof Duello !== 'undefined' && Duello.attivo) return; // il duello ha il suo canvas
    const g = c2; g.setTransform(1, 0, 0, 1, 0, 0); if (!st) return Schermate.sfondo ? (g.setTransform(S, 0, 0, S, OX, OY), g.lineJoin = 'round', Schermate.sfondo(g)) : 0;
    g.setTransform(S, 0, 0, S, OX, OY); g.lineJoin = 'round'; if (scossa > .3) g.translate(R(-scossa, scossa) * .5, R(-scossa, scossa) * .5);
    scena();
    for (const p of parts) { g.globalAlpha = 1 - p.t / .8; el(p.x, p.y, p.r); P(POL2, INK, 2.4); } g.globalAlpha = 1;
    if (st.preso) { const k = Math.min(1, (1.5 - st.ferma) * 9); g.save(); g.translate(st.tip.x + 30 - (1 - k) * 90, st.tip.y + 6 - (1 - k) * 190); g.rotate(-.9 + k * .5); rr(-6, -190, 12, 170, 6); P('#D98B4A', INK, 4.5); el(0, -8, 21, 29); P('#D98B4A', INK, 5); if (k >= 1 && st.ferma > 1) { g.rotate(.4); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; g.beginPath(); g.moveTo(Math.cos(a) * 38, Math.sin(a) * 38); g.lineTo(Math.cos(a) * 58, Math.sin(a) * 58); P(null, MAT, 7); } } g.restore(); }
    Scena.tavolo(); if (flash > 0 && !D.calm) { g.fillStyle = 'rgba(255,243,214,' + flash * .55 + ')'; g.fillRect(-300, -300, 990, 1500); }
    segnali(); hud();
    for (const p of pops) { const k = Math.min(1, p.t * 9); g.globalAlpha = cl((1.1 - p.t) * 3, 0, 1); txtO(p.s, p.x, p.y - p.t * 26, p.z * (.6 + .4 * k), p.c); } g.globalAlpha = 1;
    if (sayT > 0 && say) Scena.fumetto(say, 112, colpo() && (ctx.sfida || ctx.record) ? 138 : 108);
    if (banner > 0 && !st.preso) { const k = cl(Math.min((bannerD - banner) * 6, banner * 5), 0, 1); g.save(); g.globalAlpha = k; g.font = '600 15px ' + FIG; const l = g.measureText(bannerS).width, w = Math.min(366, Math.max(300, l + 36)), due = l > w - 24; rr(195 - w / 2, due ? 322 : 336, w, due ? 92 : 74, 18); P(CREMA, INK, 5); txt(bannerT, 195, due ? 347 : 360, 25, MAT); D.wrap(bannerS, 195, due ? 374 : 387, 15, w - 24, 19); g.restore(); }
    if (!attende && hintT <= 0 && !st.tot.bocconi && Schermate.S.tot.bocconi < 3 && !ptr && st.fase === 'via' && !st.preso && !st.fine) { const u = (D.T * .8) % 1, y = lerp(640, 470, Math.sin(u * Math.PI)); avviso('Tieni il dito giù: su si pesca, giù si mangia'); el(300, y, 17); P('#fff', INK, 4); g.globalAlpha = .5; el(300, y, 25); P(null, '#fff', 4); g.globalAlpha = 1; }
    if (attende) avviso('Appoggia il dito: si riparte da qui');
    else if (hintT > 0) { if (hint === MESCOLA || hint === CONTINUA) { const g = c2, k = 1 + (D.calm ? 0 : Math.sin(D.T * 16) * .05); g.save(); g.translate(195, 340); g.scale(k, k); txtO(hint === MESCOLA ? 'MESCOLA!' : 'ANCORA!', 0, 0, 50, MAT); g.restore(); } else avviso(hint, 326); if (st.fase === 'guarda' && st.inPot && !st.bluffato && !st.preso) { el(195 + Math.sin(D.T * 9) * 58, 502, 17); P('#fff', INK, 4); } }
  }

  /* ---------- comandi ---------- */
  const pos = e => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) * cv.width / r.width - OX) / S, y: ((e.clientY - r.top) * cv.height / r.height - OY) / S }; };
  const ancora = (x, y, da) => { ptr.sx = ptr.x = x; ptr.sy = ptr.y = y; ptr.tx = da.x; ptr.ty = da.y; };
  const libero = () => st && !inPausa && !st.fine && !ptr;
  function prendi(e) { const p = pos(e); ptr = { id: e.pointerId, cx: e.clientX, cy: e.clientY }; ancora(p.x, p.y, st.tip); attende = false; }
  cv.addEventListener('pointerdown', e => {
    if (e.button) return; e.preventDefault(); Suono.init(); try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    if (libero()) prendi(e); dita.set(e.pointerId, { x: e.clientX, y: e.clientY });
  });
  cv.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && !e.buttons) { lascia(e.pointerId); return; }
    const q = dita.get(e.pointerId); if (q && !libero()) { q.x = e.clientX; q.y = e.clientY; } if (!ptr && q && libero() && Math.hypot(e.clientX - q.x, e.clientY - q.y) > 14) prendi(e); // un dito rimasto giù prende il cucchiaio solo se si muove davvero
    if (!ptr || ptr.id !== e.pointerId) return; const p = pos(e); ptr.cx = e.clientX; ptr.cy = e.clientY; ptr.x = p.x; ptr.y = p.y;
    const raw = ptr.ty + (p.y - ptr.sy) * 1.25; if (raw > 636) ptr.sy += (raw - 636) / 1.25; if (raw < 438) ptr.sy -= (438 - raw) / 1.25; const rx = ptr.tx + (p.x - ptr.sx) * 1.2; if (rx > 298) ptr.sx += (rx - 298) / 1.2; if (rx < 92) ptr.sx -= (92 - rx) / 1.2;
  });
  const lascia = id => { dita.delete(id); if (ptr && ptr.id === id) ptr = null; };
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => lascia(e.pointerId), true);
  addEventListener('lostpointercapture', e => { if (ptr && ptr.id === e.pointerId) ptr = null; });
  cv.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); cv.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('keydown', e => { if (!st || inPausa || st.fine || e.metaKey || e.ctrlKey || e.altKey) return; if (/^Arrow|^ $/.test(e.key)) { if (!tasti.size) kx = st.tip.x; tasti.add(e.key); attende = false; e.preventDefault(); Suono.init(); } });
  addEventListener('keyup', e => tasti.delete(e.key)); addEventListener('blur', () => { tasti.clear(); ptr = null; Schermate.pausa(); });

  function giro(ms) { requestAnimationFrame(giro); const dt = last ? Math.min(.05, (ms - last) / 1000) : 1 / 60; last = ms; if (manuale) return disegna(); if (!inPausa) { acc += dt; let n = 0; while (acc >= 1 / 60 - .002 && n++ < 4) { acc -= 1 / 60; aggiorna(1 / 60); } if (n >= 4) acc = 0; } disegna(); }
  return {
    avvia, aiuti, misura, get st() { return st; }, get ctx() { return ctx; }, get inPausa() { return inPausa; }, get attende() { return attende; }, get geo() { return { S, OX, OY }; },
    pausa(v) { attende = !v && !!st && !st.fine && !st.preso && !st.home; inPausa = v; ptr = null; tasti.clear(); last = 0; }, chiudi() { st = null; ctx = null; inPausa = attende = false; ptr = null; }, parti() { misura(); requestAnimationFrame(giro); },
    prova: { manuale(v) { manuale = v; }, passo: aggiorna, dito(p) { ptr = p; } } // per i collaudi
  };
})();
