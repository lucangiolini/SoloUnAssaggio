/* Solo un assaggio — le serate (dati), l'Abbuffata e il Colpo del giorno. Solo dati e funzioni pure: gira anche in Node. */
const Serate = (() => {
  const Nu = typeof Nucleo !== 'undefined' ? Nucleo : require('./nucleo.js');
  /* obiettivo (terza stella): filo = lunghezza in metri, sulFilo, bluff, boccone = peso di un solo boccone in unità da 42 g (4 = 168 g), fontina = bocconi di fontina, svelto = secondi rimasti */
  const CASE = [
    { id: 'ida', serate: [
      { grammi: 500, durata: 50, bpm: 104, tell: 1.05, finta: 0, pezzi: ['toma'], nPezzi: 2, ob: { tipo: 'boccone', n: 6 } },
      { grammi: 620, durata: 48, bpm: 108, tell: .95, finta: 0, pezzi: ['toma', 'burro'], nPezzi: 3, ob: { tipo: 'filo', n: 1.9 } },
      { grammi: 720, durata: 48, bpm: 112, tell: .85, finta: .25, pezzi: ['toma', 'burro', 'crosta'], nPezzi: 3, ob: { tipo: 'sulFilo', n: 2 } } ] },
    { id: 'pina', serate: [
      { grammi: 800, durata: 45, bpm: 108, tell: .9, finta: 0, pezzi: ['toma', 'burro'], nPezzi: 3, ob: { tipo: 'bluff', n: 2 } },
      { grammi: 860, durata: 48, bpm: 112, tell: .82, finta: .2, pezzi: ['toma', 'crosta'], nPezzi: 3, ob: { tipo: 'boccone', n: 7 } },
      { grammi: 900, durata: 54, bpm: 116, tell: .8, finta: .3, pezzi: ['toma', 'fontina', 'burro'], nPezzi: 3, ob: { tipo: 'fontina', n: 2 } } ] },
    { id: 'gino', serate: [
      { grammi: 980, durata: 46, bpm: 110, tell: .85, finta: 0, pezzi: ['toma', 'fontina'], nPezzi: 3, ob: { tipo: 'filo', n: 2.4 } },
      { grammi: 1050, durata: 50, bpm: 114, tell: .78, finta: .2, pezzi: ['toma', 'fontina', 'crosta'], nPezzi: 3, ob: { tipo: 'sulFilo', n: 3 } },
      { grammi: 1100, durata: 55, bpm: 118, tell: .72, finta: .3, pezzi: ['toma', 'fontina', 'burro'], nPezzi: 3, ob: { tipo: 'boccone', n: 8 } } ] },
    { id: 'geometra', serate: [
      { grammi: 1150, durata: 52, bpm: 112, tell: .85, finta: 0, pezzi: ['toma', 'burro'], nPezzi: 3, ob: { tipo: 'bluff', n: 3 } },
      { grammi: 1240, durata: 56, bpm: 116, tell: .76, finta: .2, pezzi: ['toma', 'crosta', 'burro'], nPezzi: 3, ob: { tipo: 'sulFilo', n: 3 } },
      { grammi: 1320, durata: 62, bpm: 120, tell: .7, finta: .3, pezzi: ['toma', 'fontina', 'crosta'], nPezzi: 3, ob: { tipo: 'fontina', n: 3 } } ] },
    { id: 'berta', serate: [
      { grammi: 1280, durata: 55, bpm: 112, tell: .85, finta: 0, pezzi: ['toma', 'burro'], nPezzi: 3, ob: { tipo: 'filo', n: 2.1 } },
      { grammi: 1350, durata: 60, bpm: 116, tell: .76, finta: .2, pezzi: ['toma', 'fontina', 'burro'], nPezzi: 3, ob: { tipo: 'bluff', n: 3 } },
      { grammi: 1420, durata: 66, bpm: 122, tell: .68, finta: .3, pezzi: ['toma', 'fontina', 'crosta'], nPezzi: 3, ob: { tipo: 'svelto', n: 20 } } ] },
    { id: 'sposi', serate: [
      { grammi: 2100, durata: 58, bpm: 116, tell: .8, finta: 0, pezzi: ['toma', 'burro'], nPezzi: 4, ob: { tipo: 'sulFilo', n: 3 } },
      { grammi: 2300, durata: 62, bpm: 120, tell: .72, finta: .2, pezzi: ['toma', 'fontina', 'burro'], nPezzi: 4, ob: { tipo: 'filo', n: 2.5 } },
      { grammi: 2500, durata: 66, bpm: 126, tell: .64, finta: .3, pezzi: ['toma', 'fontina', 'crosta'], nPezzi: 4, ob: { tipo: 'fontina', n: 4 } } ] },
    { id: 'fulvio', serate: [
      { grammi: 1250, durata: 62, bpm: 100, tell: .55, finta: 0, giri: [6, 8, 10], pezzi: ['toma', 'fontina'], nPezzi: 3, ob: { tipo: 'fontina', n: 3 } },
      { grammi: 1400, durata: 67, bpm: 106, tell: .5, finta: 0, giri: [6, 8, 10], pezzi: ['toma', 'fontina', 'burro'], nPezzi: 3, ob: { tipo: 'boccone', n: 8 } },
      { grammi: 1520, durata: 72, bpm: 114, tell: .45, finta: 0, giri: [5, 7, 10], pezzi: ['toma', 'fontina', 'crosta'], nPezzi: 3, ob: { tipo: 'sulFilo', n: 3 } } ] },
    { id: 'suprema', serate: [
      { grammi: 1280, durata: 66, bpm: 116, tell: .74, finta: .2, pezzi: ['toma', 'fontina', 'burro'], nPezzi: 3, ob: { tipo: 'filo', n: 2.3 } },
      { grammi: 1400, durata: 71, bpm: 122, tell: .66, finta: .3, pezzi: ['toma', 'fontina', 'crosta'], nPezzi: 3, ob: { tipo: 'sulFilo', n: 3 } },
      { grammi: 1540, durata: 75, bpm: 130, tell: .58, finta: .35, giri: [4, 8, 8], pezzi: ['toma', 'fontina', 'burro', 'crosta'], nPezzi: 3, ob: { tipo: 'fontina', n: 3 } } ] }
  ];
  CASE.forEach((c, i) => c.serate.forEach((s, k) => { s.casa = i; s.num = k; s.guardia = c.id; if (!s.giri) s.giri = k < 1 ? [8, 8, 12] : k < 2 ? [4, 8, 8, 12] : [4, 8, 8]; }));
  const TUTTE = CASE.flatMap(c => c.serate); // indice 0..23

  function valore(st, ob) { const t = st.tot; return ob.tipo === 'filo' ? t.filoMax : ob.tipo === 'sulFilo' ? t.sulFilo : ob.tipo === 'bluff' ? t.bluff : ob.tipo === 'boccone' ? t.maxBoccone : ob.tipo === 'fontina' ? t.fontina : st.tempo; }
  const raggiunto = (st, ob) => (ob.tipo === 'svelto' ? Math.ceil(st.tempo) >= ob.n : valore(st, ob) >= ob.n - .05);
  // maschera: 1 = grammi rubati, 2 = mai beccato, 4 = obiettivo
  const stelle = (st, s) => st.fine !== 'vinta' ? 0 : 1 | (st.tot.beccato ? 0 : 2) | (raggiunto(st, s.ob) ? 4 : 0);

  /* Abbuffata: paioli senza fine. Ogni paiolo finisce dopo "basta" grammi rubati. */
  function paiolo(n, seme) { // n da 0
    const ord = ['pina', 'gino', 'geometra', 'berta', 'sposi', 'fulvio', 'suprema']; let q = -1;
    for (let k = 2; k <= n; k++) { const x = Math.floor(Nu.dado(seme + k * 101)() * 7); q = x === q ? (x + 1) % 7 : x; } // mai due paioli di fila la stessa
    const guardia = n < 2 ? 'ida' : ord[q];
    return { guardia, basta: 380 + n * 25, bpm: Math.min(150, 106 + n * 4), tell: Math.max(.36, 1.08 - n * .055), finta: n < 2 ? 0 : Math.min(.45, .2 + n * .03), fameV: Math.min(.075, .042 + n * .004), sguardo: 1 + n * .03,
      pezzi: n < 1 ? ['toma'] : n < 3 ? ['toma', 'burro'] : n < 5 ? ['toma', 'fontina', 'burro'] : ['toma', 'fontina', 'burro', 'crosta'], nPezzi: 3, giri: guardia === 'fulvio' ? [6, 8, 10] : n < 2 ? [8, 8, 12] : n < 5 ? [4, 8, 8] : [4, 4, 8] };
  }
  const abbuffata = seme => ({ ...paiolo(0, seme), modo: 'abbuffata', seme, vite: 3 });
  // punti del giorno resi confrontabili: ogni guardia rende in modo diverso a parità di bravura (tarato coi bot)
  const PARI = { ida: .92, pina: 1.07, gino: .95, geometra: 1.12, berta: .84, sposi: .54, fulvio: 1.08, suprema: 1.08 };
  const sfida = c => ({ ...c.serate[1], grammi: 0, durata: 90, modo: 'giorno', vite: 3, guardia: c.id, casa: CASE.indexOf(c), molt: PARI[c.id] });
  function giorno(d) { const seme = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(), g = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), b = Math.floor(g / 8);
    const giro = k => { const R = Nu.dado(k * 7919 + 5), a = [0, 1, 2, 3, 4, 5, 6, 7]; for (let i = 7; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }; // ogni otto giorni passano tutte e otto
    const a = giro(b); if (a[0] === giro(b - 1)[7]) [a[0], a[1]] = [a[1], a[0]]; const c = CASE[a[g - b * 8]]; // mai due giorni di fila la stessa
    return { ...sfida(c), seme }; }
  /* Il Colpo: un cucchiaio solo, nessun tetto. Tutto dipende dal giro k e dal seme, mai da come si gioca: la sfida è davvero uguale per tutti.
     Ogni guardia resta tre giri: il primo (dolce) è lungo, onesto e senza finte, perché con una vita sola la regola si deve poter imparare.
     M = quanto preavviso dare a ciascuna perché pesino uguale: così i semi si possono confrontare. */
  const ORDINE = ['pina', 'sposi', 'gino', 'berta', 'geometra', 'fulvio'];
  const M = { ida: 1, pina: 1.3, sposi: .45, gino: 1.2, berta: 1.2, geometra: 1.1, fulvio: .65, suprema: 1.1 };
  const mischia = (a, R) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const G = { sposi: .7, berta: .8, fulvio: .9 }; // quanto restano di spalle, a pareggiare i moltiplicatori di REG
  // il preavviso: comodo per i primi tre giri, poi scende in fretta fino al settimo, poi si assesta (chi è arrivato fin lì se la gioca)
  const teso = k => k < 3 ? 1.6 : Math.max(.29, Math.max(.35, .78 - (k - 3) * .1) - k * .002);
  // gli sposi sono i più generosi: mai fra i primi due, se no certi semi partono avvantaggiati
  const ordine = seme => { const a = mischia(ORDINE, Nu.dado(seme * 17 + 3)), i = a.indexOf('sposi'); if (i < 2) [a[i], a[i + 2]] = [a[i + 2], a[i]]; return a; };
  function giro(k, seme) { // k da 0
    const b = Math.floor(k / 3), c = k % 3, dolce = k > 0 && c === 0 ? 1 : 0, a = ordine(seme), guardia = b === 0 ? 'ida' : b <= a.length ? a[b - 1] : 'suprema';
    // due giri dopo l'arrivo: uno corto e uno lungo, in ordine a sorpresa. Il totale è lo stesso per ogni seme
    const corto = Nu.dado(seme * 13 + b * 6151 + 1)() < .5 ? 1 : 2, passo = b < 1 ? [5, 7] : b < 3 ? [4, 6] : b < 5 ? [3, 6] : [4, 5];
    return { guardia, dolce, resa: Math.max(-.3, .33 - Math.max(0, k - 6) * .03), bpm: Math.min(160, 104 + k * 4), tell: teso(k) * M[guardia] * (dolce ? 1.25 : 1), finta: k < 3 || dolce ? 0 : Math.min(.45, .2 + k * .025), sguardo: .75 + k * .025, tetto: Math.min(12, 6 + k),
      giri: [(G[guardia] || 1) * (k === 0 ? 9 : dolce ? 7 : passo[c === corto ? 0 : 1])], pezzi: k < 1 ? ['toma'] : k < 3 ? ['toma', 'burro'] : ['toma', 'fontina', 'burro', 'crosta'], nPezzi: k < 3 ? 2 : 3 };
  }
  // resa + gola·tacche = quanto pesa il boccone (i piccoli quasi niente, i grossi moltissimo); colla = oltre le 6 tacche i fili tengono di più;
  // calo = fingere di mescolare salva la vita ma svuota il cucchiaio; ricrede 0 = le finte tornano solo con una guardia nuova
  const colpo = (seme, o) => ({ ...giro(0, seme), giro, modo: 'colpo', seme, vite: 1, fameV: 0, w: .34, resa: .33, gola: .135, colla: .15, calo: 2.6, ricrede: 0, ...o });
  const colpoDelGiorno = d => { const g = giorno(d); return { ...colpo(g.seme), modo: 'giorno' }; };
  return { giro, colpo, colpoDelGiorno, CASE, TUTTE, stelle, valore, raggiunto, paiolo, abbuffata, sfida, giorno };
})();
if (typeof module !== 'undefined') module.exports = Serate;
