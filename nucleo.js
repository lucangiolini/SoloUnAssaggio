/* Solo un assaggio — nucleo di gioco. Nessun accesso al DOM né all'audio: gira anche in Node per i bot.
   Coordinate logiche 390×760. Ogni fatto interessante finisce in st.ev: disegno, suoni e schermate leggono da lì. */
const Nucleo = (() => {
  const HOME = { x: 195, y: 636 }, POT = { x: 195, y: 446 }, GRAMMI = 42; // un'unità di carico pesa 42 g
  const cl = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
  const dado = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  // cosa galleggia nel paiolo: valore (punti), tenuta del filo, velocità di pesca, peso sul cucchiaio, gr = grammi per unità (1 = 42 g)
  const CIBI = {
    polenta: { val: 1, filo: .75, pesca: 1.7, peso: 1, gr: 1 },
    toma:    { val: 1.6, filo: 1.25, pesca: 1.5, peso: 1, gr: 1.25 },
    fontina: { val: 2.3, filo: 1.9, pesca: 1.25, peso: 1.1, gr: 1.6 },
    burro:   { val: .8, filo: .4, pesca: 2.1, peso: .7, gr: 0.9 },
    crosta:  { val: 1.35, filo: .6, pesca: 1.1, peso: 1.9, gr: 1.45 }
  };

  /* Ogni guardia ha UNA regola sua. */
  const GUARDIE = {
    ida:      { regola: null },
    pina:     { regola: 'doppia' },     // si rigira: dopo lo sguardo si volta un attimo e riguarda
    gino:     { regola: 'specchio' },   // a volte non si gira: guarda nello specchio, che vede solo in alto
    geometra: { regola: 'conta' },      // i bocconi grossi (4 o più) lo fanno girare subito
    berta:    { regola: 'orecchio' },   // sente il rumore: scuotere il cucchiaio la sveglia
    sposi:    { regola: 'due' },        // due guardie: lei vede solo la metà sinistra, lui solo la destra
    fulvio:   { regola: 'manometro' },  // si gira esattamente quando la lancetta arriva a zero
    suprema:  { regola: 'tutte' }       // cambia regola a ogni giro
  };

  /* Le regole in numeri: p = frequenza, tell/lungo = moltiplicatori di preavviso e di durata dello sguardo. */
  const REG = {
    specchio: { p: .7, tell: .55, lungo: 1.35 },          // poco preavviso, ma basta scendere sotto la riga: i fili non si vedono
    conta:    { soglia: 4, tell: .6, lungo: 2 },          // boccone grosso: si gira subito e riconta con calma
    orecchio: { lungo: 1.3, giri: 1.25 },                 // si volta di rado, ma a ogni rumore guarda subito, senza preavviso
    manometro: { tell: .55, lungo: 1.7, giri: 1.2, fiducia: 1 },        // controlla a lungo: il cucchiaio si svuota, meglio uscire in tempo
    sbatte: 1.1,                                          // quanto si perde in pesca mescolando forte
    mescola: 230, dubbio: 25,                             // quanto bisogna agitare per essere creduti: pescare tranquilli non basta
    sulFilo: 1.5,                                         // nelle serate il boccone sul filo pesa di più (punti: sempre x2)
    calo: 1.6                                             // quanto si perde al secondo mentre si finge di mescolare
  };

  const BASE = { guardia: 'ida', bpm: 104, tell: .95, finta: 0, w: .36, sguardo: 1, fameV: .04, pezzi: ['toma'], nPezzi: 2, durata: 0, grammi: 0, vite: 3, seme: 1, molt: 1, resa: .6, gola: .1, colla: 0, calo: REG.calo, ricrede: 1, modo: 'serata', giri: [8, 8, 12] };

  function crea(cfg) {
    const P = { ...BASE, ...cfg }; const R = dado(P.seme), RP = dado(P.seme ^ 0x5bd1e995), RF = dado(P.seme ^ 0x1b873593), pick = (a, q = R) => a[q() * a.length | 0];
    /* Con P.giro(k) (il Colpo) ogni sorteggio della guardia ha un dado suo, che dipende solo da seme, giro e nome del sorteggio:
       le voltate sono uguali per tutti, qualunque cosa faccia chi gioca. Nelle serate resta il dado unico. */
    const SORTE = { regola: 1, via: 2, mano: 3, falsa: 4, chi: 5, specchio: 6, guarda: 7, doppia: 8, ripensa: 9, riguarda: 10 };
    const caso = n => P.giro ? dado(Math.imul(P.seme, 31) + st.giro * 7919 + SORTE[n] * 104729)() : R(), scegli = (a, n) => a[caso(n) * a.length | 0];
    const st = {
      P, modo: P.modo, t: 0, tempo: P.durata, score: 0, grammi: 0, vite: P.vite, lv: 0, giro: 0, traccia: [],
      fame: .2, tip: { x: HOME.x, y: HOME.y }, vx: 0, stir: 0, carico: 0, comp: {}, fili: [], ax: HOME.x, home: true, inPot: false, sopra: null,
      guardia: P.guardia, fase: 'via', nt: 0, ndur: 0, falsa: false, regola: null, chi: 0, turn: 0, sus: 0, rumore: 0, mano: 1, // mano: velocità della lancetta di Fulvio
      bluff: 0, bluffato: false, fiducia: 3, macchiato: false, gatto: 0, scatto: null, half: -1, pezzi: [], ferma: 0, preso: null, mastica: 0, ev: [], fine: null, tenuta: 0,
      tot: { bocconi: 0, beccato: 0, sulFilo: 0, bluff: 0, filoMax: 0, brontolii: 0, maxBoccone: 0, fontina: 0, puliti: 0, pescate: 0 }
    };
    const ev = (t, o) => st.ev.push({ t, ...o }), beat = () => 60 / P.bpm;
    st.beat = beat; st.R = R;
    const regola = () => { const r = GUARDIE[st.guardia].regola; return r === 'tutte' ? scegli(['doppia', 'specchio', 'conta', 'orecchio'], 'regola') : r; };
    function nuovoPezzo() {
      let x = 0, d = -1; for (let k = 0; k < 6; k++) { const q = 104 + RP() * 182; let m = 99; for (const p of st.pezzi) m = Math.min(m, Math.abs(p.x - q)); if (m > d) { d = m; x = q; } }
      st.pezzi.push({ tipo: pick(P.pezzi, RP), x, q: 2.6, vx: (RP() - .5) * 14, attesa: 0, s: RP() * 9 });
    }
    st.riempi = () => { while (st.pezzi.length < P.nPezzi) nuovoPezzo(); st.pezzi.length = P.nPezzi; }; st.riempi();

    function nuovoGiro() {
      st.giro++; const o = P.giro(st.giro, P.seme), prima = st.guardia; Object.assign(P, o); st.lv = Math.min(10, st.giro); while (st.pezzi.length < P.nPezzi) nuovoPezzo();
      if (o.guardia !== prima) { st.guardia = o.guardia; st.rumore = 0; st.ripreso = false; credito(); ev('cambio', { da: prima, a: o.guardia }); }
    }
    const dolce = (v, m) => P.dolce ? Math.max(v, m) : v; // primo giro di una guardia nuova: la sua regola si impara, non si paga
    function fase(f) {
      if (f === 'via' && P.giro) nuovoGiro(); const b = beat(); st.fase = f; st.nt = 0; st.sus = 0;
      if (f === 'via') { st.regola = regola(); st.ndur = b * scegli(P.giri, 'via') * (REG[st.regola] && REG[st.regola].giri || 1); st.scatto = null; st.half = -1; st.falsa = false; st.bluff = 0; st.bluffato = false; st.mano = 1; ev('via'); }
      if (f === 'sente') {
        st.falsa = !st.scatto && st.regola !== 'manometro' && caso('falsa') < P.finta; st.ndur = st.regola === 'manometro' ? P.dolce ? P.tell : Math.min(REG.manometro.tell, P.tell) : P.tell * (st.scatto ? dolce(REG[st.scatto].tell, .85) : 1);
        st.chi = st.regola === 'due' ? (caso('chi') < .5 ? 0 : 1) : 0; st.conSpecchio = st.regola === 'specchio' && caso('specchio') < REG.specchio.p; if (st.conSpecchio) { st.falsa = false; st.ndur *= dolce(REG.specchio.tell, .8); }
        st.gatto = st.falsa ? 0 : 1; ev('sente', { falsa: st.falsa, chi: st.chi, specchio: st.conSpecchio });
      }
      if (f === 'finta') { st.ndur = .7; ev('finta'); }
      if (f === 'guarda') { st.ndur = b * scegli([3, 4, 5], st.ripreso ? 'riguarda' : 'guarda') * P.sguardo * (st.scatto ? REG[st.scatto].lungo : st.conSpecchio ? REG.specchio.lungo : st.regola === 'manometro' ? REG.manometro.lungo : 1); st.doppio = st.regola === 'doppia' && !st.ripreso && caso('doppia') < .65; ev('guarda', { chi: st.chi, specchio: st.conSpecchio }); }
      if (f === 'ripensa') { st.ndur = b * scegli([1.5, 2], 'ripensa'); st.ripreso = true; ev('ripensa'); }
    }
    st.fase_ = fase; st.regola = regola(); st.ndur = beat() * (P.giro ? P.giri[0] : 12); // primo giro sempre lungo: il primo furto deve riuscire a tutti
    const media = k => { let s = 0, n = 0; for (const t in st.comp) { s += CIBI[t][k] * st.comp[t]; n += st.comp[t]; } return n > .01 ? s / n : CIBI.polenta[k]; };
    st.media = media; st.pesoG = () => Math.round(st.carico * GRAMMI * media('gr') * Math.max(.02, P.resa + P.gola * st.carico)); // grammi sul cucchiaio, adesso: pieno rende di più (4 tacche di polenta = 168 g)
    // la guardia, adesso, vede il punto (x,y)?
    const vede = () => {
      if (st.fase !== 'guarda') return false; if (st.conSpecchio) return st.tip.y < 548;
      if (st.regola === 'due') return st.chi === 0 ? st.tip.x < 195 : st.tip.x >= 195; return true;
    };
    st.vede = vede;
    // quanti bluff concede: Fulvio uno solo, e non si ricrede
    const credito = () => { st.fiducia = st.regola === 'manometro' ? REG.manometro.fiducia : 3; }; credito();
    function calo(q) { const s = st.carico; if (s <= 0) return; const k = Math.max(0, s - q) / s; for (const t in st.comp) st.comp[t] *= k; st.carico = s * k; }
    function boccone() {
      const l = st.carico; if (l < .35) { st.carico = 0; st.comp = {}; return; }
      let p = Math.round((l * l * 5 + 3) * media('val')), x = 1; if (st.fase === 'sente' && !st.falsa) { x = 2; st.tot.sulFilo++; }
      p = Math.round(p * x * P.molt); st.score += p; const g = Math.round(st.pesoG() * (x > 1 && P.grammi ? REG.sulFilo : 1)); st.grammi += g; st.tot.bocconi++; st.tot.maxBoccone = Math.max(st.tot.maxBoccone, g / GRAMMI); if ((st.comp.fontina || 0) > l * .5) st.tot.fontina++;
      st.fame = Math.max(0, st.fame - l * l * .032 - .03); st.mastica = .7; st.carico = 0; st.comp = {};
      if (l >= 2.5) { if (st.regola !== 'manometro' && !st.macchiato) st.fiducia = Math.min(3, st.fiducia + P.ricrede); st.tot.puliti++; } st.macchiato = false; // un cucchiaio passato da un bluff non ridà fiducia
      ev('boccone', { l, p, x, g });
      if (st.regola === 'conta' && l >= REG.conta.soglia && st.fase === 'via') { st.ndur = Math.min(st.ndur, st.nt + beat()); st.scatto = 'conta'; ev('conta'); } else if (st.regola === 'conta' && l >= REG.conta.soglia && st.falsa && st.fase === 'sente') { st.falsa = false; st.scatto = 'conta'; ev('conta'); }
      if (P.grammi && st.grammi >= P.grammi) { st.fine = 'vinta'; ev('vinta'); }
    }
    function beccato(k) { st.preso = k; st.ferma = 1.5; st.vite--; st.tot.beccato++; ev('beccato', { k, x: st.tip.x, y: st.tip.y }); }
    function dopo() {
      st.preso = null; st.macchiato = false; st.carico = 0; st.comp = {}; st.fili = []; st.tip = { x: HOME.x, y: HOME.y }; st.home = true; st.inPot = false; st.ripreso = false;
      if (st.vite <= 0) { st.fine = 'persa'; ev('persa', { per: 'cucchiai' }); return; }
      fase('via'); st.ndur = Math.max(st.ndur, 8 * beat()); st.fame = Math.min(st.fame, .4); credito(); ev('riparti');
    }
    // un tocco esterno cambia i parametri a metà (Abbuffata): chi chiama poi usa st.riempi()
    st.cambia = o => { Object.assign(P, o); if (o.guardia) st.guardia = o.guardia; st.pezzi = []; st.riempi(); st.ripreso = false; fase('via'); credito(); st.ndur = Math.max(st.ndur, 8 * beat()); };

    /* inp: {giu, x, y} = dove il dito vorrebbe il cucchiaio, già in coordinate logiche */
    st.passo = (dt, inp) => {
      if (st.fine || !(dt > 0)) return;
      if (st.ferma > 0) { st.ferma -= dt; st.turn = Math.min(1, st.turn + dt * 8); if (st.ferma <= 0) dopo(); return; }
      st.t += dt; if (st.traccia.length < Math.floor(st.t / 5)) st.traccia.push(st.grammi); st.mastica = Math.max(0, st.mastica - dt);
      if (P.durata) { st.tempo -= dt; if (st.tempo <= 0) { st.tempo = 0; st.fine = P.modo === 'giorno' ? 'vinta' : 'persa'; ev(st.fine, { per: 'tempo' }); return; } }
      // cucchiaio: più è carico, più è pesante
      let tx = HOME.x, ty = HOME.y, k = 12; const peso = st.carico * media('peso');
      if (inp && inp.giu && Number.isFinite(inp.x) && Number.isFinite(inp.y)) { tx = cl(inp.x, 92, 298); ty = cl(inp.y, 438, HOME.y); k = 27; } k /= 1 + peso * .13;
      const near = cl((ty - 570) / 50, 0, 1); tx = lerp(tx, HOME.x + near * (tx - HOME.x) * .35, near);
      const ox = st.tip.x, oy = st.tip.y, e = 1 - Math.exp(-k * dt); st.tip.x += (tx - ox) * e; st.tip.y += (ty - oy) * e;
      const vx = (st.tip.x - ox) / dt; st.vx = vx; const sp = Math.abs(vx) * (st.tip.y > 570 ? 2.6 : 1) + Math.abs((st.tip.y - oy) / dt) * (st.inPot ? 1 : 0);
      st.stir += (sp - st.stir) * (1 - Math.exp(-7 * dt));
      const was = st.inPot; st.inPot = st.tip.y < 482; st.home = st.tip.y > 600; const visto = vede();
      // pezzi alla deriva
      for (const z of st.pezzi) {
        if (z.attesa > 0) { z.attesa -= dt; if (z.attesa <= 0) { const i = st.pezzi.indexOf(z); st.pezzi.splice(i, 1); nuovoPezzo(); } continue; }
        z.x += z.vx * dt; if (st.inPot) z.x += vx * dt * .10 * Math.max(0, 1 - Math.abs(z.x - st.tip.x) / 60); if (z.x < 100 || z.x > 290) { z.vx *= -1; z.x = cl(z.x, 100, 290); }
      }
      st.sopra = null;
      if (st.inPot) {
        if (!was) { ev('tuffo', { x: st.tip.x }); st.fili = []; st.tot.pescate++; }
        for (const z of st.pezzi) if (z.attesa <= 0 && Math.abs(z.x - st.tip.x) < 32) st.sopra = z;
        if (st.fase !== 'guarda' || !visto) {
          const tipo = st.sopra ? st.sopra.tipo : 'polenta', c = Math.floor(st.carico), q = Math.min((P.tetto || 5) - st.carico, dt * CIBI[tipo].pesca * (1 + cl(st.stir / 200, 0, 1) * .6 - cl((st.stir - 230) / 110, 0, 1) * REG.sbatte)); // agitare appena aiuta, sbattere fa cadere tutto
          if (q > 0) { st.carico += q; st.comp[tipo] = (st.comp[tipo] || 0) + q; if (st.sopra) { st.sopra.q -= q; if (st.sopra.q <= 0) { st.sopra.attesa = 1.5 + RP() * 2; ev('finito', { tipo }); } } if (Math.floor(st.carico + .001) > c) ev('tacca', { n: Math.floor(st.carico + .001), tipo }); }
        }
      } else if (was && st.carico > .35) {
        const n = Math.ceil(st.carico - .05); st.fili = []; for (let i = 0; i < n; i++) st.fili.push({ v: 1, o: (i - (n - 1) / 2) * 7, s: .7 + RF() * .6 }); st.ax = st.tip.x; st.tenuta = P.w * media('filo') * (1 + P.colla * Math.max(0, n - 6)); ev('stacco', { n });
      }
      if (!st.inPot && st.fili.length) {
        const len = Math.hypot(st.tip.x - POT.x, st.tip.y - POT.y), str = cl(len / 186, 0, 1.1), sh = cl((st.stir - 60) / 260, 0, 1);
        st.tot.filoMax = Math.max(st.tot.filoMax, len / 186 * (.35 + st.fili.length * .33) * (.7 + .3 * media('filo')));
        const f = st.fili[st.fili.length - 1]; f.v -= dt * str * str * (1 + sh * 2) / st.tenuta; st.sh = sh;
        if (f.v <= 0) { st.fili.pop(); ev('strappo', { n: st.fili.length, sh }); if (sh > .35) calo(.12); }
      } else st.sh = 0;
      // rumore (Berta)
      if (st.regola === 'orecchio' && st.fase === 'via') { const r = !st.inPot ? cl((st.stir - 110) / 260, 0, 1) : cl((st.stir - 260) / 320, 0, 1) * .6; st.rumore = cl(st.rumore + (r > 0 ? r * dt * (P.dolce ? st.nt < 2.2 ? 0 : 1 : 2.2) : -dt * .55), 0, 1); if (st.rumore >= 1) { st.rumore = .35; ev('rumore'); st.scatto = 'orecchio'; st.falsa = false; st.conSpecchio = false; st.chi = 0; st.gatto = 1; fase('guarda'); } } // nessun preavviso
      else st.rumore = Math.max(0, st.rumore - dt);
      if (st.home && !st.fili.length && st.carico > 0) { boccone(); if (st.fine) return; }
      st.fame += dt * P.fameV; if (st.fame >= 1 && st.fase === 'via') { st.fame = .6; st.tot.brontolii++; ev('brontolio'); fase('sente'); st.falsa = false; st.gatto = 1; }
      // la guardia
      st.nt += dt * (st.fase === 'via' && st.regola === 'manometro' ? st.mano : 1);
      if (st.fase === 'via') {
        st.ripreso = false; st.turn = Math.max(0, st.turn - dt * 7); st.gatto = Math.max(0, st.gatto - dt * 4);
        if (st.regola === 'manometro' && st.nt / st.ndur > .5 && st.mano === 1) st.mano = scegli(P.dolce ? [.65, 1] : [.65, 1.35, 1.7], 'mano');
        const h = Math.floor(st.nt / (beat() / 2)); if (h !== st.half) { st.half = h; ev('nota', { h }); } if (st.nt >= st.ndur) fase('sente');
      } else if (st.fase === 'sente') { if (st.nt >= st.ndur) fase(st.falsa ? 'finta' : 'guarda'); }
      else if (st.fase === 'finta') { if (st.nt >= st.ndur) fase('via'); }
      else if (st.fase === 'ripensa') { st.turn = Math.max(0, st.turn - dt * 9); if (st.nt >= st.ndur) { fase('guarda'); st.ndur *= .6; } }
      else {
        if (!st.conSpecchio) st.turn = Math.min(1, st.turn + dt * 9); const ok = st.home && !st.fili.length, clemenza = P.dolce ? .6 : 1;
        if (!visto) st.sus = Math.max(0, st.sus - dt * 3);
        else if (st.inPot && !st.conSpecchio && !(st.ripreso && st.regola === 'doppia')) { // faccia tosta: mescola davvero, finché ti crede. Nello specchio e alla seconda occhiata di Pina non funziona
          const need = REG.mescola + (3 - st.fiducia) * REG.dubbio + Math.min(40, st.lv * 4);
          if (st.stir > need && (st.fiducia > 0 || st.bluffato)) { st.sus = Math.max(0, st.sus - dt * 2.5); st.bluff += dt; calo(dt * P.calo); if (st.bluff > .55 && !st.bluffato) { st.bluffato = st.macchiato = true; st.fiducia--; st.tot.bluff++; const b = Math.round(12 * P.molt); st.score += b; ev('bluff', { p: b, fiducia: st.fiducia }); } }
          else st.sus += dt * (st.fiducia > 0 ? 1.5 : 2.1) * clemenza;
        } else if (!ok) st.sus += dt * 4.5 * clemenza; else st.sus = Math.max(0, st.sus - dt * 3);
        if (st.sus >= 1) beccato(st.conSpecchio || st.inPot && st.ripreso && st.regola === 'doppia' ? 'mano' : st.inPot ? (st.fiducia > 0 ? 'fermo' : 'assaggia') : st.fili.length ? 'filo' : 'mano');
        else if (st.nt >= st.ndur) { if (st.doppio) { st.doppio = false; fase('ripensa'); } else { if (!st.bluffato) ev('mah'); fase('via'); } }
      }
    };
    return st;
  }

  return { HOME, POT, GRAMMI, CIBI, GUARDIE, REG, BASE, crea, dado, cl, lerp };
})();
if (typeof module !== 'undefined') module.exports = Nucleo;
