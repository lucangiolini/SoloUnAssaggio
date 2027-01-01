/* Solo un assaggio — suoni e motivetti, tutto sintetizzato e tutto originale.
   Suono.init() da un gesto · evento(e,st) · tocco() · menu(bool) · sospendi(bool) · on.musica / on.effetti (interruttori vivi).
   Catena: musica ed effetti -> passa-alto -> compressore -> tosatura morbida: sopra 0,95 non si va mai. */
const Suono = (() => {
  const R = (a, b) => a + Math.random() * (b - a), cl = (v, a, b) => v < a ? a : v > b ? b : v, mf = m => 440 * Math.pow(2, (m - 69) / 12);
  let ac = null, uscita, mus, eff, nb = null, finto = null, fermo = false; // finto: orologio dei collaudi fuori linea
  let _m = true, _e = true;
  const ora = () => finto != null ? finto : ac.currentTime + .004, vivo = () => ac && (finto != null || ac.state === 'running');

  /* ---------- impianto ---------- */
  function monta(c) {
    ac = c; nb = null; canto = null; gm = null; riposo = -9;
    const hp = ac.createBiquadFilter(), co = ac.createDynamicsCompressor(), tr = ac.createGain(), sh = ac.createWaveShaper(), n = 1025, cu = new Float32Array(n);
    hp.type = 'highpass'; hp.frequency.value = 130; co.threshold.value = -16; co.knee.value = 10; co.ratio.value = 7; co.attack.value = .003; co.release.value = .16; tr.gain.value = .82;
    for (let i = 0; i < n; i++) { const x = (i / (n - 1) * 2 - 1), a = Math.abs(x); cu[i] = Math.sign(x) * (a < .7 ? a : .7 + .25 * Math.tanh((a - .7) / .25)); } sh.curve = cu;
    uscita = ac.createGain(); mus = ac.createGain(); eff = ac.createGain(); mus.gain.value = _m ? 1 : 0; eff.gain.value = _e ? 1 : 0;
    mus.connect(uscita); eff.connect(uscita); uscita.connect(hp); hp.connect(co); co.connect(tr); tr.connect(sh); sh.connect(ac.destination);
  }
  const nuovoAC = () => { const c = new (window.AudioContext || window.webkitAudioContext)(); monta(c); c.onstatechange = () => { if (c === ac && c.state === 'running' && menuOn) partiMenu(); }; };
  const riprendi = () => { if (!ac || ac.state === 'running' || document.hidden) return; const p = ac.resume(); if (p && p.catch) p.catch(() => {}); };
  // iOS: conta solo il gesto che finisce (touchend/click); 'interrupted' (chiamata, Siri) si riprende come 'suspended'
  function sblocca() {
    if (finto != null) return; try {
      if (!ac) { try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (_) {} nuovoAC(); }
      if (ac.state !== 'running') { riprendi(); const s = ac.createBufferSource(); s.buffer = ac.createBuffer(1, 1, 22050); s.connect(ac.destination); s.start(0); }
      else { // dopo lo sfondo Safari a volte dice 'running' con l'orologio fermo: si rifà l'impianto
        const c = ac, t = c.currentTime, w = Date.now(); if (w - visto > 4000) { visto = w; setTimeout(() => { if (c === ac && c.state === 'running' && c.currentTime === t && !document.hidden) { try { c.close(); } catch (_) {} nuovoAC(); riprendi(); } }, 400); }
      }
    } catch (_) {}
  }
  let visto = 0;
  if (typeof window !== 'undefined') {
    for (const n of ['touchend', 'pointerup', 'click', 'keydown']) window.addEventListener(n, () => { if (!fermo) sblocca(); }, { capture: true, passive: true });
    const sonno = () => { if (!ac || finto != null) return; if (document.hidden) { const p = ac.suspend(); if (p && p.catch) p.catch(() => {}); } else { visto = 0; if (!fermo) riprendi(); } };
    document.addEventListener('visibilitychange', sonno); window.addEventListener('pageshow', sonno); window.addEventListener('focus', sonno);
  }

  /* ---------- mattoni ---------- */
  const FORTE = 1.75; // gli effetti stanno sopra il motivetto
  function tono(f, d, o = {}) {
    const t = ora() + (o.at || 0), a = ac.createOscillator(), v = ac.createGain(), A = Math.min(o.atk || .006, d * .5); a.type = o.tipo || 'triangle'; a.frequency.setValueAtTime(f, t); if (o.a) a.frequency.exponentialRampToValueAtTime(o.a, t + d * (o.q || 1));
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime((o.v || .2) * (o.su ? 1 : FORTE), t + A); v.gain.exponentialRampToValueAtTime(.0004, t + d); let u = a;
    if (o.lp) { const b = ac.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = o.lp; b.Q.value = o.ris || .7; a.connect(b); u = b; }
    u.connect(v); v.connect(o.su || eff); a.start(t); a.stop(t + d + .03);
  }
  function soffio(f, d, o = {}) { // rumore filtrato
    if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    const t = ora() + (o.at || 0), s = ac.createBufferSource(), b = ac.createBiquadFilter(), k = ac.createGain(), A = Math.min(o.atk || .003, d * .7); s.buffer = nb; s.loop = true; b.type = o.tipo || 'bandpass'; b.Q.value = o.ris || 1; b.frequency.setValueAtTime(f, t); if (o.a) b.frequency.exponentialRampToValueAtTime(o.a, t + d);
    k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime((o.v || .2) * (o.su ? 1 : FORTE), t + A); k.gain.exponentialRampToValueAtTime(.0004, t + d); s.connect(b); b.connect(k); k.connect(o.su || eff); s.start(t, Math.random() * .8); s.stop(t + d + .03);
  }
  /* voce canticchiata: dente di sega, passa-basso da bocca socchiusa, una formante, vibrato */
  const VOCI = {
    ida: { lp: 1500, fo: 950, vib: 5.4, am: 9, v: .15 }, pina: { lp: 2600, fo: 1900, vib: 7.5, am: 16, v: .11, tipo: 'triangle' }, gino: { lp: 1250, fo: 620, vib: 4.6, am: 7, v: .18 },
    geometra: { lp: 1700, fo: 1250, vib: 0, am: 0, v: .11, tipo: 'square' }, berta: { lp: 2300, fo: 1500, vib: 8.5, am: 22, trem: .55, v: .17 }, lei: { lp: 2000, fo: 1400, vib: 6.6, am: 18, v: .12 }, lui: { lp: 1100, fo: 560, vib: 4.2, am: 8, v: .15 },
    suprema: { lp: 1000, fo: 700, vib: 3.4, am: 13, v: .19 }, ladro: { lp: 1300, fo: 760, vib: 5, am: 6, v: .16 }, fulvio: { lp: 1300, fo: 640, vib: 0, am: 0, v: .15 }
  };
  function voce(chi, f, d, o = {}) {
    const V = VOCI[chi] || VOCI.ida, t = ora() + (o.at || 0), a = ac.createOscillator(), b = ac.createBiquadFilter(), p = ac.createBiquadFilter(), v = ac.createGain(), pk = V.v * (o.v || 1), att = Math.min(o.atk || .045, d * .35), via = Math.min(.09, d * .4);
    a.type = V.tipo || 'sawtooth'; a.frequency.setValueAtTime(o.da || f * .965, t); a.frequency.exponentialRampToValueAtTime(f, t + Math.min(.07, d * .3)); if (o.a) a.frequency.exponentialRampToValueAtTime(o.a, t + d);
    b.type = 'lowpass'; b.frequency.value = V.lp; b.Q.value = .6; p.type = 'peaking'; p.frequency.value = V.fo; p.Q.value = 2.2; p.gain.value = 9;
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(pk, t + att); v.gain.linearRampToValueAtTime(pk * .72, t + Math.max(att, d - via)); v.gain.linearRampToValueAtTime(0, t + d);
    const stop = t + d + .03; if (V.vib) { const l = ac.createOscillator(), g = ac.createGain(); l.frequency.value = V.vib; g.gain.setValueAtTime(V.trem ? V.am : 0, t); g.gain.linearRampToValueAtTime(V.am, t + Math.min(.25, d)); l.connect(g); g.connect(a.detune); if (V.trem) { const k = ac.createGain(); k.gain.value = pk * V.trem * .6; l.connect(k); k.connect(v.gain); } l.start(t); l.stop(stop - .03 - (V.trem ? via : 0)); }
    a.connect(b); b.connect(p); p.connect(v); v.connect(o.su || eff); a.start(t); a.stop(stop);
  }

  /* ---------- motivetti: 32 ottavi l'uno, "nota:ottavi", - pausa ---------- */
  const NO = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, nota = s => { const m = /^([A-G])(#|b)?(\d)$/.exec(s); return m ? NO[m[1]] + (m[2] === '#' ? 1 : m[2] ? -1 : 0) + 12 * (+m[3] + 1) : 0; };
  const leggi = (s, k = 1) => { let t = 0; const o = []; for (const w of s.split(/[\s|]+/)) { if (!w) continue; const [n, d] = w.split(':'), q = (+d || 1) * k; if (n !== '-') o.push({ t, d: q, f: mf(nota(n)) }); t += q; } return o; };
  const acc = s => s.split(' ').map(a => a.split(',').map(n => mf(nota(n))));
  const W = 4 / 3; // il valzer: tre tempi ogni quattro ottavi
  const ARIE = {
    ida: { c: [['ida', leggi('G4 B4 D5 | E5:2 D5 | C5 A4 C5 | B4:2.5 -:.5 | A4 C5 E5 | F#5:2 E5 | D5 C5 A4 | G4:2 -', W)]], a: acc('G3,B3,D4 G3,C4,E4 F#3,C4,D4 G3,B3,D4 A3,C4,E4 A3,D4,F#4 F#3,C4,D4 G3,B3,D4'), base: 'valzer', coda: 'A4 B4 C5 C#5' },
    pina: { c: [['pina', leggi('E5:.5 F#5:.5 G#5:.5 A5:.5 F#5 - | C#5:.5 D5:.5 E5:.5 F#5:.5 D5 - | B4:.5 C#5:.5 D5:.5 B4:.5 E5 G#5 | A5:.5 G#5:.5 F#5:.5 D5:.5 C#5 - | F#5:.5 A5:.5 F#5:.5 A5:.5 C#6 A5 | E5:.5 G#5:.5 E5:.5 G#5:.5 B5 - | A5:.5 F#5:.5 D5:.5 F#5:.5 E5:.5 C#5:.5 A4:.5 C#5:.5 | B4 G#4 A4:1.5 -:.5')]], a: acc('A3,E4 D4,F#4 E4,G#4 A3,E4 D4,A4 E4,B4 D4,F#4 A3,E4'), base: 'levare', coda: 'G#5 A5 B5 C6' },
    gino: { c: [['gino', leggi('F4 F4:.5 G4:.5 A4 C5 | D5 C5:.5 A4:.5 C5:2 | Bb4 Bb4:.5 A4:.5 G4 Bb4 | A4 G4:.5 F4:.5 G4:2 | A4 A4:.5 Bb4:.5 C5 F5 | E5 D5:.5 C5:.5 D5:2 | Bb4 D5:.5 C5:.5 Bb4 G4 | A4:.5 G4:.5 E4 F4 -')]], a: acc('F3,C4 F3,A3 G3,D4 C4,E4 F3,C4 D4,F4 G3,Bb3 F3,A3'), base: 'marcia', coda: 'G4 A4 Bb4 B4' },
    geometra: { c: [['geometra', leggi('D5 F5 D5 A4 | D5 F5 D5 A4 | C5 E5 C5 G4 | C5 E5 C5 A4 | Bb4 D5 Bb4 F4 | Bb4 D5 Bb4 G4 | A4 C#5 E5 C#5 | A4 A4 A4 -').map(n => ({ ...n, d: .45 }))]], a: acc('D4,A4 D4,A4 C4,G4 C4,G4 Bb3,F4 G3,D4 A3,E4 A3,E4'), base: 'metronomo', coda: 'C#5 C#5 C#5 C#5' },
    berta: { c: [['berta', leggi('G4:1.5 -:.5 G4:1.5 -:.5 | B4:3 - | A4:1.5 -:.5 C5:1.5 -:.5 | D5:3.5 -:.5 | E5:1.5 -:.5 D5:1.5 -:.5 | B4:3 - | C5:1.5 -:.5 A4:1.5 -:.5 | G4:3 -')]], a: acc('G3,D4 G3,B3 A3,E4 D4,A4 C4,G4 G3,D4 D4,F#4 G3,D4'), base: 'campanaccio', coda: 'A4 B4 C5 C#5' },
    sposi: { c: [['lei', leggi('Bb4 D5 C5:1.5 Bb4:.5 | F5:2 Eb5:2 | D5 C5:.5 D5:.5 Eb5 C5 | D5:3 - | G5:1.5 F5:.5 Eb5 D5 | C5:1.5 D5:.5 Eb5:2 | F5 D5 C5 A4 | Bb4:3 -')],
      ['lui', leggi('D4 F4 Eb4:1.5 D4:.5 | A4:2 G4:2 | F4 Eb4:.5 F4:.5 G4 Eb4 | F#4:3 - | Bb4:1.5 A4:.5 G4 F4 | Eb4:1.5 F4:.5 G4:2 | A4 F4 E4 Eb4 | D4:3 -').map(n => ({ ...n, t: n.t + .24, f: n.f * .988 }))]], a: acc('Bb3,F4 F3,C4 Bb3,F4 Bb3,D4 Eb4,G4 C4,G4 F3,C4 Bb3,F4'), base: 'corteo', coda: 'C5 D5 Eb5 E5' },
    suprema: { c: [['suprema', leggi('D4:3 Eb4 | D4:2 A3:2 | F4:3 E4 | Eb4:4 | Ab4:3 G4 | F4:2 D4:2 | C#4:3 D4 | A3:3.5 -:.5')]], a: acc('D3,A3 D3,A3 D3,A3 C3,Gb3 Bb2,F3 D3,A3 A2,G3 A2,E3'), base: 'pendola', coda: 'C#4 D4 Eb4 E4' }
  };
  for (const k in ARIE) ARIE[k].coda = ARIE[k].coda.split(' ').map(n => mf(nota(n)));

  let canto = null, giroN = 0, cur = null, riposo = -9, fermi = 0; /* riposo: fin quando il motivetto tace, perché sta finendo un effetto lungo */ // canto: rubinetto della frase in corso, si chiude di colpo quando la guardia drizza le orecchie
  const apri = () => { zitto(.02); canto = ac.createGain(); canto.gain.value = 1; canto.connect(mus); };
  const zitto = (q = .03) => { if (!canto) return; const c = canto, t = ora(); canto = null; c.gain.setValueAtTime(1, t); c.gain.setTargetAtTime(0, t, q); setTimeout(() => { try { c.disconnect(); } catch (_) {} }, 2500); };
  const legno = (f, v, at = 0, su) => { tono(f, .05, { v, at, su, a: f * .8 }); soffio(f * 2, .02, { v: v * .5, at, su }); };

  function canta(h, st) {
    if (ora() < riposo && st.ndur - st.nt > st.beat() * 2.6) return; // prima si presenta la guardia nuova, poi canta
    if (!canto || h === 0) apri(); const g = st.P && st.P.giro ? st.giro || 0 : 0, tr = Math.pow(2, Math.min(7, g >> 1) / 12), su = canto, ott = st.beat() / 2 / (st.mano || 1), resta = Math.round((st.ndur - st.nt) / (st.beat() / 2));
    if (st.regola === 'manometro' || st.guardia === 'fulvio') return respira(h, st, ott, su, resta);
    const A = ARIE[st.guardia] || ARIE.ida, p = (h + (giroN % 2 ? 16 : 0)) % 32, fine = resta <= 4 && resta > 0;
    if (fine) { // fine frase: il basso sparisce, la voce sale e resta appesa sulla sensibile
      const i = 4 - resta, f = A.coda[i] * tr, cv = A.c; if (!(f > 0)) return;
      cv.forEach(([v], j) => voce(v, j ? f * .749 : f, ott * (i === 3 ? 1.5 : st.guardia === 'geometra' ? .4 : .86), { su, v: .85 + i * .13, at: j * .2 * ott, a: i === 3 ? f * 1.06 : 0 }));
      if (i % 2 === 0) legno(1250 + i * 160, .07, 0, su); return;
    }
    for (const [v, n] of A.c) for (const x of n) if (x.t >= p - .001 && x.t < p + .999) voce(v, x.f * tr, Math.min(x.d, resta > 4 ? resta - 4 - (x.t - p) : 9) * ott * .94, { su, at: (x.t - p) * ott });
    const b = p % 4, ac_ = A.a[p / 4 | 0].map(f => f * tr), pom = (f, at, v = .13) => tono(f, .2, { su, at: at * ott, v, lp: 900, a: f * .98 }), cha = (at, v = .05) => ac_.forEach((f, i) => { if (i || ac_.length < 3) tono(f * 2, .11, { su, at: at * ott, v, lp: 1900 }); });
    if (g > 3) legno(1900 + (h % 2) * 500, .018 + Math.min(.03, g * .003), ott * .5, su); if (g > 7 && h % 4 === 3) for (let i = 1; i < 4; i++) legno(1500 + i * 220, .03, ott * i / 4, su); // ogni giro corre di più: entrano i cucchiai, poi le rullate
    if (A.base === 'valzer') { if (!b) { pom(ac_[0], 0, .16); cha(W); cha(W * 2); } }
    else if (A.base === 'levare') { if (b % 2) cha(0, .045); else pom(ac_[0], 0, .1); }
    else if (A.base === 'marcia') { if (!b) pom(ac_[0], 0, .17); if (b === 2) pom(ac_[1], 0, .14); soffio(2400, .05, { su, v: b % 2 ? .035 : .06 }); if (b === 3) soffio(2400, .04, { su, v: .05, at: ott * .5 }); }
    else if (A.base === 'metronomo') { legno(b ? 1050 : 1500, b ? .06 : .1, 0, su); if (!b) pom(ac_[0], 0, .11); }
    else if (A.base === 'campanaccio') { if (!b) pom(ac_[0], 0, .13); if (b === 2) { tono(842, .16, { su, v: .035, tipo: 'square', lp: 2600 }); tono(1268, .12, { su, v: .03 }); } }
    else if (A.base === 'corteo') { if (!b) pom(ac_[0], 0, .15); if (b === 2) { pom(ac_[1], 0, .1); cha(.08, .035); } }
    else if (A.base === 'pendola') { if (!b) { tono(ac_[0] * 2, 1.1, { su, v: .1, tipo: 'sawtooth', lp: 620, atk: .05 }); tono(ac_[1] * 2.006, 1.1, { su, v: .07, tipo: 'sawtooth', lp: 620, atk: .08 }); } if (b % 2 === 0) legno(b ? 640 : 780, .08, 0, su); }
  }
  // Fulvio non canta: respira nell'erogatore, e il manometro ticchetta sempre più fitto seguendo la lancetta vera
  function respira(h, st, ott, su, resta) {
    const q = cl(st.nt / st.ndur, 0, 1), n = q < .45 ? 1 : q < .75 ? 2 : resta > 1 ? 3 : 4; for (let i = 0; i < n; i++) legno(1150 + q * 900, .09 + q * .07, i * ott / n, su);
    if (resta <= 3) return; const m = h % 6, d = ott * 1.9;
    if (m === 0) { soffio(3000, .03, { su, v: .16 }); soffio(900, d, { su, v: .17, a: 1900, atk: d * .6, ris: 1.6 }); }
    if (m === 3) { soffio(700, d, { su, v: .15, a: 420, atk: .06, ris: .9 }); for (let i = 0; i < 6; i++) { const f = R(380, 760); tono(f, .07, { su, v: .07, tipo: 'sine', a: f * 1.7, at: .05 + i * d / 6 + R(0, .04) }); } }
  }

  /* ---------- effetti ---------- */
  const SALI = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1480, 1661, 1865, 2093], chiE = st => st.guardia === 'sposi' ? (st.chi ? 'lui' : 'lei') : st.guardia, FV = { ida: 392, pina: 587, gino: 262, geometra: 330, berta: 440, lei: 494, lui: 247, fulvio: 247, suprema: 220 };
  const mastica = (n, at = 0) => { for (let i = 0; i < n; i++) { soffio(R(650, 950), .06, { v: .26, at: at + i * .12 }); tono(R(200, 260), .05, { v: .1, at: at + i * .12 }); } };
  let ultimo = -9, fila = 0; // schiocchi ravvicinati
  const E = {
    tuffo() { soffio(1100, .16, { v: .26, a: 520 }); tono(720, .12, { a: 390, v: .17 }); tono(430, .1, { a: 980, tipo: 'sine', v: .14, at: .07 }); },
    tacca(e) { const f = SALI[cl(e.n, 1, 12) - 1], o = e.n - 5; if (o > 0) { // oltre la quinta non è più pescare: sale, si sforza, cigola, e alla dodicesima canta da sola
        tono(f * .4, .2 + o * .02, { a: f * 1.02, tipo: 'sine', v: .2, q: .85 }); tono(f, .2, { v: .1, at: .17 }); tono(f * 1.5, .16, { v: .035, at: .2, tipo: 'sine' });
        voce('ladro', 165 + o * 30, .14 + o * .015, { at: .1, a: 185 + o * 42, v: .55 + o * .07 }); if (o > 2) for (let i = 0; i < 2; i++) tono(300 + o * 34, .07, { at: .02 + i * .08, a: 250 + o * 50, tipo: 'sawtooth', lp: 1100, ris: 7, v: .045 });
        if (e.n >= 12) { [2093, 2637, 3136, 2637, 3136].forEach((q, i) => tono(q, .13, { at: .28 + i * .07, v: .06 })); voce('ladro', 330, .5, { at: .3, a: 494, v: 1.1 }); } }
      tono(f * .55, .11, { a: f, tipo: 'sine', v: .24, q: .6 }); tono(f, .17, { v: .1, at: .045 });
      if (e.tipo === 'fontina') { tono(f * 2, .22, { v: .07, at: .07 }); tono(f * 3, .2, { v: .035, at: .11, tipo: 'sine' }); } else if (e.tipo === 'crosta') for (let i = 0; i < 3; i++) soffio(1700 + i * 300, .03, { v: .2, at: i * .035 }); else if (e.tipo === 'burro') tono(f * 1.5, .16, { a: f * 1.1, v: .06, tipo: 'sine', at: .04 }); else if (e.tipo === 'toma') tono(f * 2.1, .05, { a: f * 2.6, v: .045, at: .03 }); },
    finito() { tono(880, .06, { v: .08, tipo: 'sine' }); tono(587, .1, { v: .09, at: .07, tipo: 'sine' }); },
    stacco(e) { soffio(800, .2, { v: .24, a: 2200 }); tono(470, .2, { a: 520 + e.n * 110, v: .11 }); },
    strappo(e) { const q = ora(), vicini = q - ultimo < .42 ? ++fila : (fila = 0); ultimo = q; const f = SALI[cl(e.n, 0, 11)]; // in cascata scendono come biglie, ogni schiocco un po' più secco
      if (vicini) { soffio(3400 - vicini * 120, .022, { v: .2, at: .05 }); tono(f * 2, .045, { a: f * 1.2, v: .05 + Math.min(.06, vicini * .01), at: .045, tipo: 'square', lp: 3000 }); } if (!e.n && vicini > 3) { tono(196, .3, { a: 98, v: .17, at: .14, tipo: 'sine' }); tono(1568, .3, { v: .06, at: .16 }); tono(2093, .34, { v: .05, at: .22 }); } tono(f * 1.5, .05, { a: f, v: .13, tipo: 'square', lp: 2600 }); tono(f, .15, { a: f * .84, v: .15, at: .03 }); soffio(2800, .03, { v: .22 }); if (e.sh > .35) soffio(480, .08, { v: .22, at: .07 }); if (!e.n) { tono(392, .12, { v: .13, at: .09, tipo: 'sine' }); } },
    boccone(e) { const l = e.l, n = l > 5 ? Math.min(10, Math.round(l * .85)) : l > 3.5 ? 4 : l > 1.5 ? 3 : 2; if (l > 5) { soffio(260, .16, { v: .4, a: 900 }); tono(140, .16, { a: 320, tipo: 'sine', v: .2 }); } mastica(n); [392, 523, 659, 784, 1047].slice(0, 1 + Math.round(l)).forEach((f, i) => tono(f, .17, { at: .09 + i * .07, v: .12 })); if (l > 5) { const t = n * .12 + .1; tono(300, .12, { at: t, a: 110, tipo: 'sine', v: .24 }); tono(180, .1, { at: t + .1, a: 420, tipo: 'sine', v: .13 }); if (l > 8.5) for (let i = 0; i < 6; i++) tono(120 + i % 2 * 24 - i * 5, .09, { at: t + .3 + i * .055, tipo: 'sawtooth', lp: 620, ris: 6, v: .13 }); } // inghiotte; sopra i nove, le buone maniere finiscono
      if (l >= 3) voce('ladro', 233, .5, { at: n * .12 + .06, a: 196, v: 1 }); if (e.x > 1) [1047, 1319, 1568, 2093].forEach((f, i) => tono(f, .16, { at: .2 + i * .055, v: .085 })); },
    conta() { for (let i = 0; i < 4; i++) legno(1700, .09, i * .07); tono(1760, .5, { v: .11, at: .3 }); tono(2637, .4, { v: .05, at: .3, tipo: 'sine' }); },
    rumore() { for (let i = 0; i < 3; i++) { tono(620 - i * 90, .07, { v: .14, tipo: 'square', lp: 2200, at: i * .06 }); soffio(2000, .05, { v: .22, at: i * .06 }); } },
    sente(e, st) { zitto(.012); const c = chiE(st), f = FV[c] || 330; if (e.specchio) { [1568, 2349, 3136].forEach((q, i) => tono(q, .5, { v: .07, at: i * .05, tipo: 'sine' })); return; }
      if (c === 'fulvio') { soffio(2600, .22, { v: .25, a: 900 }); tono(980, .16, { v: .12, at: .05 }); tono(980, .16, { v: .12, at: .2 }); return; }
      voce(c, f, .3, { a: f * 1.5, v: 1.25, at: .05 }); if (!e.falsa) { tono(620, .2, { a: 880, v: .05, tipo: 'sawtooth', lp: 1500, at: .36, atk: .05 }); tono(880, .2, { a: 560, v: .05, tipo: 'sawtooth', lp: 1500, at: .55 }); } },
    finta() { soffio(1500, .28, { v: .16, a: 2900, atk: .22 }); soffio(2600, .3, { v: .38, at: .3, a: 900 }); tono(700, .16, { a: 300, v: .14, at: .3 }); },
    guarda(e, st) { zitto(.01); if (e.specchio) { tono(2093, .6, { v: .06, tipo: 'sine' }); tono(1976, .6, { v: .05, tipo: 'sine' }); return; } const c = chiE(st), b = c === 'berta' ? 1 : .85; tono(330 * b, .34, { a: 311 * b, tipo: 'sawtooth', lp: 1400, v: .12 }); tono(466 * b, .34, { a: 440 * b, tipo: 'sawtooth', lp: 1400, v: .09 }); soffio(1200, .1, { v: .2, a: 400 }); battito = 0; },
    ripensa(e, st) { const f = FV[chiE(st)] || 330; voce(chiE(st), f * 1.12, .16, { v: .9 }); voce(chiE(st), f, .2, { at: .18, v: .8 }); },
    mah(e, st) { const f = FV[chiE(st)] || 330; voce(chiE(st), f * 1.1, .26, { a: f * .8, v: .8 }); },
    bluff(e, st) { [523, 659, 784].forEach((f, i) => tono(f, .15, { v: .11, at: i * .07 })); const f = FV[chiE(st)] || 330; voce(chiE(st), f, .16, { at: .24, v: .8 }); voce(chiE(st), f * 1.25, .26, { at: .42, v: .8 }); },
    /* beccato: schiocco del mestolo, mezzo secondo di niente, "a-HA!" della guardia che si avvicina, e la trombetta che si sgonfia fino in fondo alla figuraccia */
    beccato(e, st) { zitto(.01); riposo = ora() + 2; const c = chiE(st), f = FV[c] || 330; soffio(1100, .07, { v: .75 }); tono(520, .1, { a: 210, v: .36, tipo: 'square', lp: 1800 }); tono(880, .07, { v: .14, a: 500 }); tono(98, .5, { a: 62, tipo: 'sine', v: .2 }); voce('ladro', 415, .24, { a: 622, v: 1.4, at: .07 });
      if (e.k === 'filo') { tono(700, .5, { a: 1500, v: .07, at: .1, tipo: 'sine' }); for (let i = 0; i < 4; i++) tono(1500, .06, { a: 1200, v: .05, at: .14 + i * .08, tipo: 'sine' }); } // il filo ancora teso vibra
      if (c === 'fulvio') { soffio(2600, .3, { v: .3, a: 700, at: .32 }); for (let i = 0; i < 3; i++) tono(980, .07, { v: .14, at: .36 + i * .1 }); } else { voce(c, f, .12, { at: .32, v: 1.3 }); voce(c, f * 1.5, .34, { at: .46, a: f * 1.34, v: 1.7 }); }
      [311, 294, 277].forEach((q, i) => { tono(q, .15, { v: .13, tipo: 'sawtooth', lp: 1100, at: .78 + i * .16, a: q * .97 }); tono(q / 1.5, .15, { v: .05, tipo: 'sawtooth', lp: 800, at: .78 + i * .16 }); }); for (let i = 0; i < 6; i++) tono(262 - i * 11 + (i % 2 ? 9 : 0), .13, { v: .14 - i * .012, tipo: 'sawtooth', lp: 1150 - i * 110, at: 1.26 + i * .11, a: 246 - i * 11, atk: .02 }); },
    /* guardia nuova: una spinta, un tonfo, e si presenta con due note della sua voce */
    cambio(e, st) { zitto(.01); riposo = ora() + 1.15; const c = chiE(st), f = FV[c] || 330, A = ARIE[st.guardia]; soffio(300, .26, { v: .3, a: 2400, atk: .2 }); tono(700, .22, { a: 1500, v: .07, tipo: 'sine', at: .02 }); tono(130, .32, { a: 60, tipo: 'sine', v: .34, at: .44 }); soffio(420, .14, { v: .42, a: 160, at: .44 }); [523, 784, 1047].forEach((q, i) => tono(q, .26, { v: .09, at: .5 + i * .012, tipo: 'sawtooth', lp: 1700 }));
      if (c === 'fulvio' || !A) { soffio(3000, .05, { v: .25, at: .68 }); soffio(900, .4, { v: .28, a: 1900, atk: .25, at: .72, ris: 1.6 }); } else { voce(c, A.coda[0], .13, { at: .68, v: 1.3 }); voce(c, A.coda[3] * 1.12, .32, { at: .84, v: 1.5, a: A.coda[3] * 1.2 }); } },
    riparti() { tono(330, .1, { v: .1 }); tono(440, .14, { v: .1, at: .1 }); },
    brontolio() { for (let i = 0; i < 9; i++) { const f = R(150, 235) * (i > 5 ? 1.25 : 1); tono(f, .15, { a: f * R(.6, .8), tipo: 'sawtooth', lp: R(650, 1250), ris: 9, v: .15, at: i * .085 }); tono(R(380, 620), .07, { a: R(560, 900), tipo: 'sine', v: .07, at: i * .085 + .03 }); } tono(330, .4, { a: 980, v: .15, at: .78 }); tono(620, .1, { a: 1040, v: .1, at: 1.2 }); },
    vinta() { zitto(); [[523, 0], [659, .1], [784, .2], [659, .32], [784, .42], [1047, .54]].forEach(([f, t], i) => { tono(f, i > 4 ? .7 : .16, { v: .17, at: t }); tono(f * .75, i > 4 ? .7 : .14, { v: .08, at: t }); }); [1319, 1568, 2093].forEach((f, i) => tono(f, .3, { v: .06, at: .62 + i * .07 })); voce('ladro', 262, .6, { a: 220, at: .75, v: 1 }); },
    persa(e) { zitto(); [392, 370, 349, 330].forEach((f, i) => voce('gino', f, i > 2 ? .9 : .26, { at: .1 + i * .3, v: 1, a: i > 2 ? 262 : 0 })); tono(165, .5, { v: .15, at: 1, lp: 900 }); if (e.per === 'tempo') for (let i = 0; i < 3; i++) tono(1568, .09, { v: .12, at: i * .12 }); },
    paiolo() { [392, 494, 587, 784, 988].forEach((f, i) => { tono(f, .22, { at: .25 + i * .08, v: .13 }); legno(f, .07, .25 + i * .08); }); }
  };

  /* ---------- orecchio vivo: suoni che seguono il gesto e non hanno un evento ---------- */
  let battito = 0, pt = -1, cric = 0, vers = 0, plop = 0;
  function tic() {
    const s = cur; if (canto && s && s.t === pt) { if (++fermi === 3) zitto(.03); } else fermi = 0; // in pausa la frase non resta appesa
    if (!s || !vivo() || s.fine || s.ferma > 0 || s.t === pt) return; const dt = cl(s.t - Math.max(pt, 0), 0, .2); pt = s.t; if (!_e) return;
    if (s.fili.length && !s.inPot) { const k = 1 - s.fili[s.fili.length - 1].v; cric -= dt * (5 + k * 14); if (cric <= 0) { cric = 1; tono(430 + k * 620 + (5 - s.fili.length) * 40, .035, { v: .025 + k * .05, a: 500 + k * 800 }); } } // i fili scricchiolano, sempre più su
    if (s.inPot) { const v = s.vx > 45 ? 1 : s.vx < -45 ? -1 : 0; if (v && v !== vers) { vers = v; soffio(v > 0 ? 560 : 440, .15, { v: .14 + cl(s.stir / 2600, 0, .14), a: v > 0 ? 900 : 300, atk: .05 }); } } else vers = 0;
    if (s.fase === 'guarda') { battito -= dt * (1.7 + s.sus * 5); if (battito <= 0) { battito = 1; const f = 185 + s.sus * 130; tono(f, .09, { v: .13 + s.sus * .14, a: f * .7, lp: 900, tipo: 'sawtooth' }); tono(f * .9, .1, { v: .08 + s.sus * .1, a: f * .6, at: .12, lp: 900, tipo: 'sawtooth' }); } } // silenzio: si sente solo il cuore
    plop -= dt; if (plop <= 0) { plop = R(.7, 1.8); const f = R(210, 330); tono(f, .06, { a: f * 2, v: s.fase === 'guarda' ? .06 : .03, tipo: 'sine' }); }
  }
  if (typeof window !== 'undefined') setInterval(() => { if (finto == null) { tic(); if (menuOn) giraMenu(); } }, 80);

  /* ---------- menu: sigla e poi giro continuo ---------- */
  const SIGLA = leggi('G4:.5 A4:.5 C5 E5 C5 | D5 E5:.5 D5:.5 A4:2 | G4:.5 A4:.5 C5 E5 G5 | E5:1.5 D5:.5 D5:2 | D5:.5 E5:.5 F5 A5 F5 | E5 G5:.5 E5:.5 C5:2 | D5 F5:.5 D5:.5 B4 G4 | C5 G4 C5 - | A5:1.5 G5:.5 F5 A5 | G5:1.5 F5:.5 E5:2 | F5:1.5 E5:.5 D5 F5 | E5 D5:.5 C5:.5 B4:2 | A4 C5 F5 A5 | G5 E5 C5:2 | D5:.5 E5:.5 D5:.5 B4:.5 G4 B4 | C5:3 -');
  const SAC = acc('C4,E4,G4 D4,F4,A4 C4,E4,G4 B3,D4,G4 D4,F4,A4 C4,E4,G4 B3,F4,G4 C4,E4,G4 F3,C4,A4 C4,E4,G4 D4,F4,A4 B3,D4,G4 F3,C4,A4 C4,E4,G4 B3,F4,G4 C4,E4,G4');
  let menuOn = false, gm = null, mt = 0, mh = -8; const MO = .27;
  function partiMenu() { if (!vivo() || gm) return; zitto(); if (riposo > ora() + 4) riposo = -9; gm = ac.createGain(); gm.gain.value = .8; gm.connect(mus); mt = Math.max(ora() + .08, riposo); mh = -8; } // la sigla aspetta che la trombetta finisca
  function giraMenu() {
    if (!vivo()) return; if (!gm) partiMenu(); const t0 = ora(); if (mt < t0) mt = t0 + .02; if (!_m) { mt = t0; return; }
    while (mt < t0 + .32) { const su = gm, at = mt - t0, h = mh; // sigla: due battute di solo paiolo e cucchiaio, poi entra la voce
      if (h < 0) { legno([880, 660, 880, 1175, 880, 660, 1175, 1175][h + 8], .13, at, su); if (h > -5) tono(mf([67, 69, 71, 74][h + 4]), .16, { su, at, v: .12 }); }
      else { const p = h % 64, tr = h >= 64 && (h / 64 | 0) % 2; for (const x of SIGLA) if (x.t >= p && x.t < p + 1) { const a = at + (x.t - p) * MO; if (tr) { const k = Math.max(1, Math.round(x.d * 3)); for (let i = 0; i < k; i++) tono(x.f, .13, { su, at: a + i * x.d * MO / k, v: i ? .075 : .13 }); } else { voce('gino', x.f, x.d * MO * .93, { su, at: a, v: .75 }); tono(x.f * 2, .14, { su, at: a, v: .035 }); } }
        const A = SAC[p / 4 | 0], b = p % 4; if (!b) tono(A[0], .22, { su, at, v: .15, lp: 900 }); else if (b === 2) tono(A[2] / 2, .2, { su, at, v: .11, lp: 900 }); else for (const f of A) tono(f * 2, .09, { su, at, v: .035, lp: 2200 }); if (b === 3) legno(1320, .035, at, su); }
      mh++; mt += MO; }
  }
  function menu(v) { menuOn = !!v; if (v) { fermo = false; if (finto == null) riprendi(); if (vivo()) partiMenu(); } else if (gm) { const g = gm, t = ora(); gm = null; g.gain.setValueAtTime(.8, t); g.gain.setTargetAtTime(0, t, .07); setTimeout(() => { try { g.disconnect(); } catch (_) {} }, 900); } }

  function evento(e, st) {
    if (st !== cur) { cur = st; giroN = 0; pt = -1; battito = 0; } if (e.t === 'riparti' || e.t === 'finta') giroN = 0; else if (e.t === 'via') giroN++;
    if (!vivo()) return; if (menuOn) menu(false);
    if (e.t === 'nota') { if (_m) canta(e.h, st); return; }
    if (e.t === 'sente' || e.t === 'beccato' || e.t === 'vinta' || e.t === 'persa') zitto(.012);
    if (_e && E[e.t]) E[e.t](e, st);
  }
  const volume = (g, v) => { if (g) g.gain.setTargetAtTime(v ? 1 : 0, ora(), .02); };
  const on = { get musica() { return _m; }, set musica(v) { _m = !!v; volume(mus, _m); }, get effetti() { return _e; }, set effetti(v) { _e = !!v; volume(eff, _e); } };
  return {
    init() { fermo = false; sblocca(); }, on, evento, menu,
    tocco() { if (!_e) return; if (!ac || fermo) { fermo = false; sblocca(); } if (!ac) return; tono(520, .05, { a: 700, v: .14, tipo: 'sine' }); legno(900, .08, .01); },
    sospendi(v) { fermo = !!v; if (!ac || finto != null) return; if (v) { const p = ac.suspend(); if (p && p.catch) p.catch(() => {}); } else riprendi(); },
    muto(v) { if (ac) uscita.gain.setTargetAtTime(v ? 0 : 1, ora(), .02); },
    get stato() { return ac ? ac.state : 'spento'; }, prova: { monta(c) { monta(c); }, ora(t) { finto = t; }, tic, giraMenu } // collaudi fuori linea
  };
})();
