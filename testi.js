/* Solo un assaggio — tutti i testi. Solo dati e funzioni pure: gira anche in Node.
   Limiti: voci nel fumetto 32 caratteri; introduzioni 90; nome + regola 84 (due righe di cartello); finali 90; consigli 110. */
const Testi = (() => {
  const GUARDIE = {
    ida: {
      nome: 'Nonna Ida', casa: 'La cucina di casa', regola: 'Finché canta, si ruba.', lampo: 'Se smette di cantare, giù!', frase: '«Io la polenta la sento anche di spalle.»',
      serate: [
        'Ha detto che è pronta fra un’ora. Un’ora è lunga, per un uomo solo.',
        'Ti ha dato il cucchiaio per apparecchiare. Errore suo.',
        'Nonna è raffreddata. Ogni starnuto è un falso allarme, e un anno di vita in meno.'
      ],
      beccato: {
        filo: ['E quel filo lì?', 'Quello non è il rosario.', 'Hai il formaggio fino al gomito.', 'Il filo lo taglio io, o parli?', 'Alla tua età, coi fili.'],
        mano: ['Giù le mani.', 'Si mangia alle sette.', 'Il cucchiaio. Posalo.', 'Come tuo nonno. Uguale.', 'Almeno la barba, pulisciti.'],
        fermo: ['Se stai lì, mescola.', 'Cosa fai, la statua?', 'Aspetti che parli?', 'Non si guarda. Si gira.'],
        assaggia: ['Mescoli troppo. Non è da te.', 'Mai aiutato in vita tua.', 'Fammi vedere la bocca.', 'Tre volte no, caro.']
      },
      bene: ['Bravo, mescola.', 'Attento che si attacca.', 'Anche il fondo.', 'Visto che sei capace?', 'Sempre nello stesso verso.'],
      mah: ['Mah.', 'Sarà stato il gatto.', 'Mi era parso.', 'Dov’ero? Ah, il ritornello.', 'Sento odore di nipote.'],
      finta: ['Etciù!', 'Etciù! Corrente.', 'Etciù! Il pepe.'],
      fine: {
        vinta: ['Ha trovato il paiolo leggero. Ha dato la colpa al gatto, ma guardava te.', 'A tavola hai preso il bis. Per coerenza.', 'Ha chiesto chi vuole il fondo. Hai alzato la mano per primo.'],
        cucchiai: ['Ti ha tolto il cucchiaio. Restano le posate da insalata.', 'Apparecchi tu. Sparecchi tu. Fino a Pasqua.', 'Ha finito la canzone guardando te.'],
        tempo: ['È pronta. Ora tocca mangiarla seduti, come le persone.', 'Tutti a tavola. La porzione, adesso, la decide lei.', 'Ha spento il fuoco. Tu avevi appena cominciato.']
      }
    },
    pina: {
      nome: 'Zia Pina', casa: 'Da zia Pina', regola: 'Si volta due volte: dopo la prima, aspetta a ripartire.', lampo: 'Occhio: si volta due volte.', frase: '«Mi pareva. E invece no. E invece sì.»',
      serate: [
        'Si volta, si rigira, poi ci ripensa. In rotonda fa lo stesso.',
        'Stasera ci sono le croste. Pesano quanto i suoi silenzi.',
        'C’è la fontina. Zia Pina l’ha contata. Poi l’ha ricontata.'
      ],
      beccato: {
        filo: ['Ah, ecco! Il filo!', 'Lo sapevo. Cioè, no. Ma sì.', 'Quel filo prima non c’era.', 'Me lo sentivo. Due volte.'],
        mano: ['Ci avevo ripensato. Visto?', 'Ho fatto bene a riguardare.', 'Cerchi qualcosa? Un avvocato?', 'Lo dico a tua madre. Subito.'],
        fermo: ['Sei incantato?', 'Stai male o stai rubando?', 'Immobile. Come i colpevoli.', 'Prima ti muovevi di più.'],
        assaggia: ['Chi ti ha insegnato a mescolare?', 'Troppo gentile. Non mi torna.', 'Tu? Aiutare? Qui?', 'Ci ho ripensato: no.']
      },
      bene: ['Ah, mescolavi.', 'Scusa, sai. Avevo pensato male.', 'Che bravo. Mia figlia, mai.', 'Ecco, bravo. Ti tengo d’occhio.'],
      mah: ['Mi pareva.', 'Niente. Però.', 'Cosa stavo pensando?', 'No, no. O sì?', 'Ho lasciato il gas?'],
      finta: ['Etciù! Scusate.', 'Etciù! Anzi, due. No.', 'Etciù! È la polvere.'],
      fine: {
        vinta: ['Ha controllato due volte. Serviva la terza.', 'Ti ha salutato, è tornata e ti ha risalutato. Il paiolo non l’ha guardato.', 'Ne parlerà al telefono per una settimana. Senza nomi, per ora.'],
        cucchiai: ['Lo sa già tua madre. Lo sa già tutta la valle.', 'Ti ha perdonato. Poi ci ha ripensato.', 'Il secondo sguardo era per te. Anche il terzo.'],
        tempo: ['Sono arrivati gli altri. Zia Pina li ha contati due volte.', 'Ti sei fidato poco. Con lei è comprensibile.', 'Cena servita. Il tuo posto è accanto a lei.']
      }
    },
    gino: {
      nome: 'Gino', casa: 'Il rifugio del Gino', regola: 'Se guarda nello specchio, sotto la linea non ti vede.', lampo: 'Specchio? Stai sotto la linea.', frase: '«Lo specchio è per la barba.» Non ha la barba.',
      serate: [
        'Cena alle sette. Tu hai fame dalle quattro, cioè dal parcheggio.',
        'Nebbia, due cordate in ritardo. La loro porzione si sta raffreddando.',
        'Il Gino ha pulito lo specchio. Non succedeva dall’inaugurazione.'
      ],
      beccato: {
        filo: ['Bella corda. È mia?', 'Quel filo non è a norma.', 'Ti sei legato al paiolo?', 'Recupera, che ti vedo.'],
        mano: ['Cena alle sette. Per tutti.', 'Il self-service è a valle.', 'Giù quel cucchiaio. Piano.', 'Ti vedo anche nello specchio.'],
        fermo: ['Bloccato sul passaggio chiave?', 'Qui o si sale o si mescola.', 'Hai finito le prese?', 'Fermo così prendi freddo.'],
        assaggia: ['Mescoli da tre tiri di corda.', 'Nessuno aiuta gratis, quassù.', 'Ti ho già visto, in foto.', 'Il volontario dorme in legnaia.']
      },
      bene: ['Bravo. Poi c’è la legna.', 'Mescola, che in quota attacca.', 'Ecco un socio utile.', 'Finalmente uno che lavora.'],
      mah: ['Sarà il vento.', 'Il solito ghiro.', 'Niente. È il tetto.', 'Ho perso il pettine.', 'Scricchiola tutto, qui.'],
      finta: ['Etciù! Maledetto spiffero.', 'Etciù! La cenere.', 'Etciù! Neve in arrivo.'],
      fine: {
        vinta: ['Sul libro del rifugio hai scritto «ottima accoglienza». Firmato con un altro nome.', 'Discesa nel bosco, tasche tiepide, passo sicuro.', 'Il Gino accusa il ghiro. Il ghiro non ha avvocati.'],
        cucchiai: ['Stanotte dormi in legnaia. La coperta è a parte.', 'Ritirata onorevole. Il bivacco è a tre ore, senza cena.', 'Ti ha segnato sul libro del rifugio. Alla voce «fauna».'],
        tempo: ['Sono arrivate le cordate. Avevano fame, e avevano ragione.', 'Campanella. Le regole del rifugio valgono anche per te.', 'Hai studiato la via troppo a lungo. Gli altri erano già in cima.']
      }
    },
    geometra: {
      nome: 'Il Geometra', casa: 'Casa del Geometra', regola: 'Se mangi coi grammi rossi, si volta subito a ripesare.', lampo: 'Grammi rossi? Poi si volta.', frase: '«Mancano 168 grammi. Arrotondando.»',
      serate: [
        'Ha pesato il paiolo prima di cena. Anche gli ospiti, ma con discrezione.',
        'Tolleranza ammessa: un boccone educato. Capitolato, pagina nove.',
        'Ha ritarato la bilancia. Adesso segna anche i sensi di colpa.'
      ],
      beccato: {
        filo: ['Filo non previsto a progetto.', 'Quel filo è fuori piombo.', 'Un filo. Lungo. Lo misuro.', 'Collegamento abusivo.'],
        mano: ['Mi favorisca il cucchiaio.', 'Lei non risulta in pianta.', 'Qui c’è uno scostamento.', 'Prelievo senza permesso.'],
        fermo: ['Cantiere fermo?', 'Lei è un carico statico.', 'Chi non gira paga la penale.', 'Lavori sospesi. Perché?'],
        assaggia: ['Terza variante. Respinta.', 'Questa perizia non mi convince.', 'Le ore non tornano.', 'Mescola, ma il peso cala.']
      },
      bene: ['Rotazione conforme.', 'Lavoro a regola d’arte.', 'Giri regolari. Annoto.', 'Proceda. Senso orario.'],
      mah: ['Entro le tolleranze.', 'Errore di lettura.', 'Sarà l’evaporazione.', 'Ricontrollo a fine lavori.', 'Quasi a piombo.'],
      finta: ['Etciù! Polvere di cantiere.', 'Etciù! Non computato.', 'Etciù! Due decimi.'],
      conta: ['Manca qualcosa.', 'Il peso non torna.', 'Chi ha tolto tutto quel peso?', 'Ammanco rilevato.'],
      fine: {
        vinta: ['Ha scritto «calo naturale» e ha firmato. Il timbro era un po’ unto.', 'I conti tornano. Basta non contare te.', 'Ha rifatto la pesata tre volte. Poi ha cambiato bilancia.'],
        cucchiai: ['Diffida, planimetria allegata. La tua sedia è segnata in rosso.', 'Ripristino dello stato dei luoghi: lavi il paiolo.', 'Sanzione in grammi. La paghi tu, in insalata.'],
        tempo: ['Consegna fuori termine. La penale è la minestra.', 'Fine lavori. Il collaudo l’hanno fatto gli altri, col pane.', 'Cronoprogramma ottimista. Succede in tutti i cantieri.']
      }
    },
    berta: {
      nome: 'La capra Berta', casa: 'La stalla', regola: 'Scuoti piano: a ogni rumore si volta subito.', lampo: 'Piano! Se fai rumore, si volta.', frase: '«Beee.» Lo dice come un’accusa.',
      serate: [
        'La stalla è calda, il paiolo pure. L’unico problema ha le corna.',
        'Di notte ogni rumore pesa il doppio. Il tuo cucchiaio, il triplo.',
        'Dicono che senta chiudersi un moschettone in fondo alla valle.'
      ],
      beccato: {
        filo: ['Beee. (Filo.)', 'Beee! (Quello è latte mio.)', 'Beee. (Ne riconosco l’odore.)', 'Beee? (Lo finisci?)'],
        mano: ['Beee. (Zampe giù.)', 'Beee! (Ladro. Con la barba.)', 'Beee. (Belle corna, io.)', 'Beee. (Ti ho sentito masticare.)'],
        fermo: ['Beee. (Respiri forte.)', 'Beee? (Sei un palo?)', 'Beee. (I pali li mangio.)', 'Beee! (Gira, o carico.)'],
        assaggia: ['Beee. (Non ci casco più.)', 'Beee. (Capra, mica scema.)', 'Beee! (Basta scena.)', 'Beee. (Ho finito la pazienza.)']
      },
      bene: ['Beee. (Mescola, mescola.)', 'Beee. (Il pastore nuovo?)', 'Beee. (Ne avanza?)', 'Beee. (Discreto.)'],
      mah: ['Beee. (Topi.)', 'Beee. (Mah.)', '…', 'Beee. (Torno al fieno.)', 'Beee. (Mi pareva.)'],
      finta: ['Becciù!', 'Becciù! (Fieno.)', 'Becciù! (Scusa.)'],
      fine: {
        vinta: ['Ha sentito tutto. Non trova nessuno che la traduca.', 'Esci in punta di scarponi. Berta mastica, e prende nota.', 'Silenzio perfetto. Ti ha tradito solo l’alito.'],
        cucchiai: ['Ti ha mangiato il cucchiaio. E un pezzo di giacca.', 'Accompagnato alla porta con due corna e nessuna fretta.', 'Ha belato fino alla casa del pastore. Con i dettagli.'],
        tempo: ['È arrivato il pastore. Berta ha indicato te col muso.', 'Zitto sei stato zitto. Anche troppo fermo, però.', 'Alba. Lei ha la mungitura, tu hai ancora fame.']
      }
    },
    sposi: {
      nome: 'I consuoceri', casa: 'Il matrimonio', regola: 'Lei guarda a sinistra, lui a destra. Tu stai dall’altra parte.', lampo: 'Stai nella metà che non è rossa.', frase: '«Tu tieni d’occhio di là.» «Lo so.» «Non sembra.»',
      serate: [
        'Tavolo sei, di fianco ai bagni. In compenso il paiolo è a due passi.',
        'Non si parlano dalla scelta del menu. Di te, invece, parlano volentieri.',
        'Torta in ritardo, discorsi lunghi. Nessuno guarda il paiolo. Quasi nessuno.'
      ],
      beccato: {
        filo: ['È un tuo invitato, quello?', 'Ha il filo sulla cravatta.', 'Il velo non era così lungo.', 'Dalla mia parte non si fila.'],
        mano: ['Visto? E tu dormivi.', 'Chi l’ha invitato, questo?', 'La busta l’ha data, almeno?', 'Da noi si usa il piatto.'],
        fermo: ['Posa per la foto?', 'È il cuoco o un parente?', 'Si muova, c’è la fila.', 'Secondo me è finto.'],
        assaggia: ['Il cameriere non è lui.', 'L’unica volta che concordiamo.', 'Mescola come i tuoi. Male.', 'Basta balli. Posi il mestolo.']
      },
      bene: ['Questo l’ho pagato io.', 'Il personale è ottimo.', 'Vedi? Lui lavora.', 'Almeno uno fa qualcosa.'],
      mah: ['Niente. Tocca a te.', 'Te l’avevo detto io.', 'È dalla tua parte.', 'Vedi sempre cose.', 'Parliamo della sala.'],
      finta: ['Etciù! I fiori.', 'Etciù! Li hai scelti tu.', 'Etciù! Salute? Mai, eh?'],
      fine: {
        vinta: ['Si accusano a vicenda. È il regalo di nozze più riuscito.', 'Hai brindato agli sposi con la bocca piena. È parsa commozione.', 'Nelle foto sei sempre di spalle, vicino al paiolo.'],
        cucchiai: ['Per la prima volta d’accordo: fuori tu.', 'Spostato al tavolo dei bambini. Posate di plastica.', 'Il video del matrimonio ha un nuovo protagonista.'],
        tempo: ['Partono i balli di gruppo. Il paiolo è dall’altra parte.', 'È arrivata la torta. Nessuno, qui, ha chiesto la torta.', 'Discorso del testimone. Quaranta minuti, cucchiaio in tasca.']
      }
    },
    fulvio: {
      nome: 'Fulvio, il sub', casa: 'Il diving in quota', regola: 'Si volta quando la lancetta arriva a zero. Alla finta crede una volta.', lampo: 'Lancetta a zero: si volta.', frase: '«Quaranta punti di controllo. Tu sei il trentanovesimo.»',
      serate: [
        'Il lago è a quattro gradi, la polenta a ottanta. Il briefing è interminabile.',
        'Ha una riserva di tutto: torce, maschere, sospetti.',
        'Ultima tappa, venti minuti a mezz’acqua. Lui pensa al paiolo. Anche tu.'
      ],
      beccato: {
        filo: ['Sagola non autorizzata.', 'Quel filo porta a te.', 'Filo d’Arianna al formaggio?', 'Hai perso il filo. Ce l’ho io.'],
        mano: ['Risalita troppo rapida.', 'Punto trentanove: tu.', 'Immersione non pianificata.', 'Fuori dal paiolo. Con calma.'],
        fermo: ['Assetto neutro. Troppo.', 'Questa non è una tappa.', 'Segnala OK, o mescola.', 'Narcosi da fontina?'],
        assaggia: ['Altro giro sospetto. Annullo.', 'Procedura già vista. Bocciata.', 'Il compagno non mescola mai.', 'Consumo anomalo. Di polenta.']
      },
      bene: ['OK. Mescola.', 'Ottimo assetto.', 'Procedura corretta.', 'Lento e regolare. Così.'],
      mah: ['Tutto nei limiti.', 'Spunto. Riazzero.', 'Falso contatto.', 'Visibilità scarsa, qui.', 'Prossimo controllo.'],
      finta: ['Etciù! Compensavo.', 'Etciù! Acqua nel naso.', 'Etciù! Non in lista.'],
      fine: {
        vinta: ['Piano, esecuzione, uscita. Poi un’ora di superficie, sdraiato.', 'Ha ricontrollato i quaranta punti. Mancava il quarantunesimo: la polenta.', 'Riserva d’aria intatta. Quella di polenta, invece, è finita.'],
        cucchiai: ['Immersione annullata. Resti in barca, a guardare gli altri mangiare.', 'Debriefing di due ore. L’argomento sei tu.', 'Brevetto di assaggiatore sospeso. Il corso si ripete da capo.'],
        tempo: ['Tempo di fondo esaurito. La polenta è rimasta laggiù.', 'Sei risalito prudente. E con la fame.', 'Fine della finestra. Il pianificatore l’aveva detto.']
      }
    },
    suprema: {
      nome: 'La Bisnonna', casa: 'In cima', regola: 'A ogni giro usa il trucco di un’altra guardia.', lampo: 'A ogni giro cambia trucco.', frase: '«Ti aspettavo.»',
      serate: [
        'Novantasei anni. Le altre guardie, prima di entrare, bussano.',
        'Ha spostato il paiolo di due dita. Voleva vedere se te ne accorgevi.',
        'Non ci sono ospiti, né scuse. Solo lei, il paiolo e un cucchiaio. Il tuo.'
      ],
      beccato: {
        filo: ['Quel filo lo filavo io.', 'Nel ’46 lo tagliavo coi denti.', 'Il filo, caro. Sempre il filo.', 'Ti manca il colpo di polso.'],
        mano: ['Ti aspettavo.', 'Lenta io. Tu, di più.', 'Hai la mano di tuo nonno.', 'Ottimo inizio. Ora posa.'],
        fermo: ['Il trucco è girare. Gira.', 'Immobile ero più brava io.', 'Ti ho insegnato di meglio.', 'Non mi addormento, sai.'],
        assaggia: ['Questa l’ho inventata io.', 'Due volte basta. Tre è vizio.', 'Bella scena. L’ho già vista.', 'Adesso fammi quella vera.']
      },
      bene: ['Così. Col polso.', 'Meglio di tuo padre.', 'Ti lascio credere.', 'Hai studiato, vedo.'],
      mah: ['Lo so, ma ti lascio fare.', 'Ho tempo.', 'Mh.', 'Ero venuta per gli occhiali.', 'Continua. Mi diverto.'],
      finta: ['Etciù. Finto.', 'Etciù. Ci sei cascato.', 'Etciù. Vero, stavolta.'],
      conta: ['Quello pesava.', 'Questa la sapeva il Geometra.', 'Bilancia? Ho l’orecchio.'],
      fine: {
        vinta: ['Ti ha visto ogni volta. Ti ha lasciato il cucchiaio buono.', '«Era ora», ha detto. Poi ha rimesso la polenta sul fuoco.', 'Da stasera sei tu quello che guarda il paiolo. Le spalle, mai.'],
        cucchiai: ['Ti ha tolto i cucchiai uno a uno. Con affetto, e una certa mira.', '«Torna domani», ha detto. Non era un invito, era un programma.', 'Ha riso. Non succedeva dal dopoguerra.'],
        tempo: ['Lei ha novantasei anni e tutta la sera. Tu avevi solo la fretta.', 'Si è fatto tardi. È il suo trucco più vecchio.', 'Ha coperto il paiolo col canovaccio. Discorso chiuso.']
      }
    }
  };

  // voci comuni: riserva se una guardia non ha la sua
  const BECCATO = { filo: ['E quel filo lì?', 'Ti pende qualcosa.', 'Il formaggio ha parlato.', 'Segui il filo, trovi il ladro.'], mano: ['Giù le mani.', 'Cerchi qualcosa?', 'Il cucchiaio. Posalo.', 'Lo vedo, sai.'], fermo: ['Se stai lì, mescola.', 'Non è un acquario.', 'Paralisi?', 'Gira, o te ne vai.'], assaggia: ['Mescoli da mezz’ora.', 'Troppo zelo. Sospetto.', 'Fammi vedere la bocca.', 'Già fatta, questa scena.'] };
  const BENE = ['Bravo, mescola.', 'Finalmente utile.', 'Attento che si attacca.', 'Anche il fondo.'], MAH = ['Mah.', 'Mi pareva.', 'Sarà stato il gatto.', 'Hm.'];
  const FINTA = ['Etciù!'], CONTA = ['Manca qualcosa.'];
  const CIBI = { polenta: 'polenta', toma: 'toma', fontina: 'fontina', burro: 'burro', crosta: 'crosta' };

  // "giorno" è una chiave in più: il Colpo del giorno finisce sempre a tempo scaduto, anche a mani vuote
  const FINE = {
    vinta: ['Era solo un assaggio. Lo era ogni volta.', 'Nessun testimone. Il gatto non conta.', 'Colpo riuscito. La barba va lavata, però.', 'Bottino al sicuro: è già digerito.'],
    cucchiai: ['Finiti i cucchiai. Restano le mani, e la vergogna.', 'Tre mestolate. La quarta te la dà la coscienza.', 'Il paiolo resta. Tu, per favore, no.', 'Colto sul fatto. Il fatto era buonissimo.'],
    tempo: ['A tavola. Adesso la polenta è legale, e sa di meno.', 'Tempo scaduto. Il paiolo ringrazia per la prudenza.', 'È pronta. Lo era anche prima, a dire il vero.', 'Troppo tardi. Ti hanno già messo il tovagliolo.'],
    giorno: ['Turno finito. Domani un altro paiolo, e la stessa fame.', 'Il colpo di oggi è agli atti.', 'Novanta secondi di lavoro onesto. Più o meno.', 'Per oggi basta. Lo dice anche il paiolo.']
  };

  // il Colpo: un cucchiaio solo, una cattura sola
  FINE.colpo = ['Un cucchiaio avevi. Adesso è sotto sequestro.', 'Era solo un assaggio. È agli atti come frase celebre.', 'Ancora uno, pensavi. Era proprio quello.', 'Colto sul fatto. Il fatto era buonissimo.', 'Il gatto ha visto tutto. Per fortuna vuole la sua parte.', 'Potevi smettere prima. Non l’ha mai fatto nessuno.'];

  // soglie misurate coi bot (30 partite): mediane Abbuffata 1000-1750 deboli, 3800 buono, 5650 forte; Giorno 820-1040, 1300, 2270
  const GRADI_ABB = [[0, 'Ospite educato'], [600, 'Dito nel paiolo'], [1200, 'Assaggiatore abusivo'], [2200, 'Cucchiaio lesto'], [3500, 'Faccia di tolla'], [5000, 'Predone d’alpeggio'], [7000, 'Flagello dei rifugi'], [9500, 'Erede della Bisnonna']];
  const GRADI_GIORNO = [[0, 'Mani in tasca'], [300, 'Solo il profumo'], [700, 'Mezza porzione'], [1100, 'Porzione intera'], [1500, 'Bis'], [1900, 'Tris'], [2200, 'Raschiatore di paioli'], [2500, 'Paiolo a specchio']];
  const GRADI = GRADI_ABB.slice(); GRADI.abbuffata = GRADI_ABB; GRADI.giorno = GRADI_GIORNO; // GRADI da solo vale per l'Abbuffata
  const GRADO = (punti, modo) => { const l = modo === 'giorno' ? GRADI_GIORNO : GRADI_ABB; let i = 0; while (i < 7 && punti >= l[i + 1][0]) i++; return { i, nome: l[i][1], prossimo: l[i + 1] || null }; };

  /* ---------- numeri in italiano ---------- */
  const num = n => String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const metri = n => (+n || 0).toFixed(1).replace('.', ',') + ' m', volte = n => n === 1 ? 'una volta' : num(n) + ' volte';
  const pick = a => a[Math.random() * a.length | 0];

  const OBIETTIVI = {
    filo: n => 'Tira un filo di ' + metri(n),
    sulFilo: n => n === 1 ? 'Mangia mentre sta per voltarsi' : 'Mangia ' + n + ' volte mentre sta per voltarsi',
    bluff: n => n === 1 ? 'Fai finta di mescolare, e fatti credere' : 'Fatti credere ' + n + ' volte mentre mescoli',
    boccone: n => 'Un boccone da almeno ' + Math.round(n * 42) + ' g',
    fontina: n => n === 1 ? 'Un boccone di fontina' : n + ' bocconi di fontina',
    svelto: n => 'Finisci con ' + n + ' secondi d’avanzo'
  };

  /* ---------- medaglie: quanto(S) -> [fatto, serve], prova(S) -> vero o falso. S può essere incompleto. ---------- */
  const tot = k => S => +(S && S.tot && S.tot[k]) || 0, conta = f => S => Object.values((S && S.stelle) || {}).filter(f).length;
  const col = k => S => +(S && S.colpo && S.colpo[k]) || 0;
  const medaglia = (id, nome, come, serve, fatto) => ({ id, nome, come, quanto: S => [Math.min(serve, fatto(S)), serve], prova: S => fatto(S) >= serve });
  const MEDAGLIE = [
    medaglia('primo', 'Solo uno', 'Mangia il primo boccone', 1, tot('bocconi')),
    medaglia('nipote', 'Nipote prediletto', 'Vinci le tre serate di nonna Ida', 3, S => [0, 1, 2].filter(i => S && S.stelle && S.stelle[i] & 1).length),
    medaglia('cima', 'Libro di vetta', 'Vinci l’ultima serata della Bisnonna', 1, S => S && S.stelle && S.stelle[23] & 1 ? 1 : 0),
    medaglia('pulito', 'Mani pulite', 'Vinci 12 serate senza farti beccare', 12, conta(m => m & 2)),
    medaglia('apunto', 'Cottura a puntino', 'Prendi tre stelle in una serata', 1, conta(m => (m & 7) === 7)),
    medaglia('lucido', 'Paiolo lucido', 'Prendi tre stelle in tutte le 24 serate', 24, conta(m => (m & 7) === 7)),
    medaglia('carico', 'Pieno carico', 'Ruba 20 kg di polenta, in tutto', 20000, tot('grammi')),
    medaglia('staccata', 'Staccata al limite', 'Mangia 50 volte mentre sta per voltarsi', 50, tot('sulFilo')),
    medaglia('tosta', 'Faccia tosta', 'Fatti credere 30 volte mentre mescoli', 30, tot('bluff')),
    medaglia('recidivo', 'Recidivo', 'Fatti beccare 50 volte', 50, tot('beccato')),
    medaglia('corda', 'Corda elastica', 'Tira un filo di 2,4 metri', 2.4, S => Math.round(tot('filoMax')(S) * 10) / 10),
    medaglia('palato', 'Palato d’alpeggio', 'Mangia 40 bocconi di fontina', 40, tot('fontina')),
    medaglia('chilo', 'Il chilo', 'Ruba un chilo in un solo Colpo', 1000, col('record')),
    medaglia('duechili', 'Due chili, lordi', 'Ruba due chili in un solo Colpo', 2000, col('record')),
    medaglia('diretta', 'Linea diretta', 'Tira un filo di 3,5 metri in un Colpo', 3.5, S => Math.round(col('filo')(S) * 10) / 10),
    medaglia('ultimo', 'L’ultimo, giuro', 'Gioca 25 Colpi', 25, col('partite')),
    medaglia('porta', 'Porta a porta', 'Accetta 5 sfide', 5, col('sfide')),
    medaglia('straccio', 'Passa lo straccio', 'Vinci 3 sfide', 3, col('vinte')),
    medaglia('parenti', 'Giro di parenti', 'Ruba alle spalle di 5 guardie diverse', 5, S => Object.values((S && S.colpo && S.colpo.guardie) || {}).filter(Boolean).length),
    medaglia('lavello', 'Turno al lavello', 'Gioca 3 partite in due', 3, S => +(S && S.duelli) || 0),
    medaglia('tagliando', 'Tagliando regolare', 'Fai il Colpo del giorno in 7 giorni diversi', 7, S => Object.keys((S && S.giorno) || {}).length)
  ];

  /* ---------- verbale da mandare agli amici: 9 righe al massimo ---------- */
  const TESTE = {
    ida: 'Ida, nonna. Cantava.', pina: 'Pina, zia. Due versioni, entrambe sue.', gino: 'Gino, rifugista. Si guardava allo specchio.', geometra: 'un geometra. Allega la pesata.',
    berta: 'Berta, capra. Si rimanda all’interprete.', sposi: 'due consuoceri. Versioni opposte.', fulvio: 'Fulvio, sub. Deposita la lista dei controlli.', suprema: 'la Bisnonna. Sapeva già tutto.'
  };
  function VERBALE(st, ctx) {
    st = st || {}; const t = st.tot || {}, c = ctx || {}, modo = c.modo || st.modo || 'serata', gu = GUARDIE[st.guardia] ? st.guardia : 'ida', G = GUARDIE[gu], g = st.grammi || 0, b = t.bocconi || 0, be = t.beccato || 0;
    let dove = G.casa;
    if (modo === 'colpo') dove = 'Il Colpo, ' + G.casa; else if (modo === 'abbuffata') dove = 'Abbuffata, paiolo ' + ((st.lv || 0) + 1);
    else if (modo === 'giorno') { const s = String((c.cfg && c.cfg.seme) || (st.P && st.P.seme) || ''); dove = 'Colpo del giorno' + (/^\d{8}$/.test(s) ? ' ' + +s.slice(6) + '/' + +s.slice(4, 6) + '/' + s.slice(0, 4) : '') + ', ' + G.casa; }
    else if (Number.isInteger(c.serata)) dove = 'Serata ' + (c.serata + 1) + ', ' + G.casa;
    const agg = []; if (t.sulFilo) agg.push('boccone a guardia quasi voltata, ' + volte(t.sulFilo)); if (t.bluff) agg.push('finto rimestaggio, ' + volte(t.bluff));
    const esito = modo === 'giorno' || modo === 'colpo' ? 'cucchiaio sequestrato' : modo === 'abbuffata' ? 'fermato al paiolo ' + ((st.lv || 0) + 1) + ', sazio ma non pentito'
      : st.fine === 'vinta' ? 'dileguatosi a piedi, passo pesante' : st.vite <= 0 ? 'cucchiai sequestrati' : 'sorpreso dall’ora di cena';
    return [
      'VERBALE DI FURTO DI POLENTA CONCIA',
      'Luogo: ' + dove + '.',
      b ? 'Refurtiva: ' + num(g) + ' g in ' + (b === 1 ? 'un boccone' : num(b) + ' bocconi') + '. Non recuperabile.' : 'Refurtiva: nessuna. Il soggetto parla di un equivoco.',
      'Reperto A: ' + (t.filoMax >= .1 ? 'filo di formaggio, ' + metri(t.filoMax) + '.' : 'un cucchiaio pulito. Sospetto.'),
      'Aggravanti: ' + (agg.length ? agg.join('; ') : 'nessuna, salvo la barba') + '.',
      'Colto sul fatto: ' + (be ? volte(be) + '. Ha detto: «Solo un assaggio».' : 'mai. Se ne vanta.'),
      'Teste: ' + TESTE[gu],
      'Esito: ' + esito + (modo === 'giorno' || modo === 'colpo' ? '.' : '. Punti ' + num(st.score) + '.'),
      'Letto, confermato e leccato.'
    ].join('\n');
  }

  /* ---------- consigli dopo una sconfitta ---------- */
  const CONSIGLI = {
    ida: {
      filo: 'Scuoti il cucchiaio a destra e a sinistra, giù in basso: i fili cedono prima.', mano: 'Quando smette di cantare compare il punto di domanda: torna giù subito, senza finire il boccone.',
      fermo: 'Se ti trova nel paiolo, muovi il cucchiaio a destra e a sinistra, svelto: crede che mescoli.', assaggia: 'Ti crede tre volte. Un boccone da 150 g in su le fa tornare un po’ di fiducia.',
      tempo: 'Muovi piano il cucchiaio mentre peschi: si riempie prima. Se lo agiti forte, peschi molto meno.'
    },
    pina: {
      filo: 'Riguarda quasi subito: spezza tutti i fili prima del primo sguardo, non fra i due.', mano: 'Se nel fumetto ci sono i puntini, resta giù: sta per voltarsi di nuovo.',
      fermo: 'Al primo sguardo mescola largo e svelto, poi esci: al secondo fingere non serve.', assaggia: 'Tre finte e non ti crede più. Un boccone da 150 g in su le fa tornare un po’ di fiducia.',
      tempo: 'Non si volta sempre due volte: se non vedi i puntini, riparti subito.'
    },
    gino: {
      filo: 'Se usa lo specchio, sotto la linea non vede nemmeno i fili. Se si volta davvero, scuotili.', mano: 'Specchio: basta stare sotto la linea. Punto di domanda vicino a lui: torna fino al tavolo.',
      fermo: 'Lo specchio vede il paiolo: scendi sotto la linea. Se invece si volta lui, mescola largo.', assaggia: 'Con lo specchio non serve fingere: scendi sotto la linea e tieni da parte la fiducia.',
      tempo: 'Mentre guarda nello specchio puoi mangiare: sotto la linea non ti vede.'
    },
    geometra: {
      filo: 'Bocconi medi, coi grammi ancora verdi: meno fili da rompere, e la bilancia non scatta.', mano: 'Se i grammi erano rossi si volta quasi subito: resta giù finché non ha finito.',
      fermo: 'I grammi verdi non bastano: se sei nel paiolo quando si volta, mescola largo.', assaggia: 'Tre finte e non ti crede più. Un boccone pieno, ma coi grammi verdi, gli ridà fiducia.',
      tempo: 'Fermati un attimo prima del rosso: bocconi pieni, e nessun controllo in più.'
    },
    berta: {
      filo: 'Non scuotere: pesca meno, oppure pesca burro, che fila poco e cede da solo.', mano: 'Scendi dritto e senza strappi: se oscilli fuori dal paiolo, ti sente subito.',
      fermo: 'Quando è già voltata il rumore non conta più: nel paiolo mescola largo e svelto.', assaggia: 'Ti crede tre volte. Un boccone da 150 g in su ti ridà un po’ di credito.',
      tempo: 'Nel paiolo puoi muoverti un po’ senza svegliarla: tieni d’occhio la barra del rumore.'
    },
    sposi: {
      filo: 'Coi fili appesi, spostati nella metà che non è rossa: lì nessuno guarda.', mano: 'Il punto di domanda dice chi si volta: passa dall’altra parte prima che guardi.',
      fermo: 'Nel paiolo non serve fingere: spostati nella metà libera e continua a pescare.', assaggia: 'Tieni la fiducia per le emergenze: cambiare lato non costa niente.',
      tempo: 'Guarda uno solo per volta: intanto continua a pescare nell’altra metà.'
    },
    fulvio: {
      filo: 'Con la lancetta nel rosso i fili devono essere già rotti: stacca a metà quadrante.', mano: 'Il preavviso è minimo: guarda la lancetta, non lui.',
      fermo: 'Se arriva a zero e sei nel paiolo, mescola largo. Meglio, però, essere già al tavolo.', assaggia: 'Ci casca una volta sola: tieni la finta per le emergenze ed esci prima dello zero.',
      tempo: 'La prima metà della lancetta va sempre allo stesso passo: pesca lì, senza esitare.'
    },
    suprema: {
      filo: 'Se vedi la barra del rumore non scuotere. Altrimenti scuoti, e in fretta.', mano: 'Punto di domanda a sinistra: è lo specchio, scendi sotto la linea. Accanto a lei: torna fino al tavolo.',
      fermo: 'Il trucco è suo ma funziona: nel paiolo mescola largo. Fermo, mai.', assaggia: 'Tre finte, poi basta. Fra l’una e l’altra, un boccone da 150 g in su.',
      tempo: 'Senza bilancia in alto a destra, riempi il cucchiaio: i giri buoni sono pochi.'
    }
  };
  /* st.come = {filo:1, mano:2...} se gioco.js lo tiene (vedi rapporto); senza, si va a intuito coi totali */
  function SUGGERISCI(st) {
    st = st || {}; const t = st.tot || {}, p = st.P || {}, gu = CONSIGLI[st.guardia] ? st.guardia : 'ida', C = CONSIGLI[gu], b = t.bocconi || 0, g = st.grammi || 0, medio = b ? g / b : 0;
    const scaduto = p.durata > 0 && st.vite > 0;
    if (!b && !(st.come || {}).filo) return 'Si mangia solo in fondo: porta il cucchiaio al tavolo e aspetta che i fili cedano.';
    if (scaduto && p.grammi && p.grammi - g > 0 && p.grammi - g <= 60) return (p.grammi - g === 1 ? 'Mancava ' : 'Mancavano ') + num(p.grammi - g) + ' g: un boccone piccolo. Rubalo appena torna di spalle.';
    if ((t.brontolii || 0) >= 2) return 'La pancia ha brontolato ' + volte(t.brontolii) + ': coi bocconi grossi la fame cala molto di più.';
    if (scaduto) {
      if (medio < 85) return 'Bocconi da ' + num(medio) + ' g in media: resta nel paiolo un attimo in più, fino a 120 g.';
      return C.tempo;
    }
    let k = null, m = 0; for (const q of ['filo', 'mano', 'fermo', 'assaggia']) if (((st.come || {})[q] || 0) > m) { m = st.come[q]; k = q; }
    return C[k || ((t.bluff || 0) >= 3 ? 'assaggia' : medio > 100 ? 'filo' : 'mano')];
  }

  /* ---------- scorciatoie con riserva: VOCE('pina','beccato','filo'), VOCE('ida','bene'), CHIUSA(st,ctx) ---------- */
  function VOCE(id, che, k) {
    const G = GUARDIE[id] || {}; const x = R => R * 1e6 | 0;
    if (che === 'beccato') return ultimaVoce = fresco((G.beccato && G.beccato[k]) || BECCATO[k] || BECCATO.mano, x(Math.random()), 'v' + id + k); // la cartolina, un secondo dopo, non la ripete
    return fresco(G[che] || { bene: BENE, mah: MAH, finta: FINTA, conta: CONTA }[che] || MAH, x(Math.random()), 'v' + id + che);
  }
  function CHIUSA(st, ctx) {
    const modo = (ctx && ctx.modo) || st.modo, perche = st.fine === 'vinta' ? 'vinta' : st.vite <= 0 ? 'cucchiai' : 'tempo';
    if (modo === 'giorno' && perche === 'vinta') return pick(FINE.giorno);
    if (modo === 'colpo' || modo === 'giorno') { const s = ((GUARDIE[st.guardia] || {}).fine || {}).cucchiai; return pick(s && Math.random() < .6 ? s.filter(x => !/cucchiai uno/.test(x)) : FINE.colpo); } // un cucchiaio solo
    const sue = ((GUARDIE[st.guardia] || {}).fine || {})[perche]; return pick(sue && Math.random() < .75 ? sue : FINE[perche]);
  }

  /* ==================== IL COLPO ====================
     Scelte stabili: stessi dati, stesso testo (ricaricare la schermata non cambia il messaggio). Con n: 1, 2, 3... si passa al successivo. */
  const caso = (...v) => { let h = 2166136261; for (const c of v.join('|')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ h >>> 13) >>> 0; };
  const scegli = (a, h) => a[h % a.length];
  // mazzi: la stessa voce non torna finché non sono uscite le altre (vale finché la pagina resta aperta)
  const usciti = new Map(); let ultimaVoce = '';
  const fresco = (a, i, nome) => { let u = usciti.get(nome); if (!u) usciti.set(nome, u = new Set()); const c = a.filter(x => !u.has(x)); if (!c.length) { const z = [...u].pop(); u.clear(); c.push(...(a.length > 1 ? a.filter(x => x !== z) : a)); } const x = c[i % c.length]; u.add(x); return x; };
  const carte = new Map(); // stessa partita, stessa carta: la fazione si sceglie dopo e la cartolina si rifà
  const NUM = num, intero = n => Math.max(0, Math.round(+n || 0));
  const lungo = m => { const d = Math.round(m * 10); return d < 10 ? d * 10 + ' cm' : String(d / 10).replace('.', ',') + ' m'; }; // 0,7 -> 70 cm; 1 -> 1 m; 1,4 -> 1,4 m

  const CHI = { // soggetto, complemento con "a", vero se plurale
    ida: ['Nonna Ida', 'a Nonna Ida'], pina: ['Zia Pina', 'a Zia Pina'], gino: ['Il Gino', 'al Gino'], geometra: ['Il Geometra', 'al Geometra'],
    berta: ['La capra Berta', 'alla capra Berta'], sposi: ['I consuoceri', 'ai consuoceri', 1], fulvio: ['Fulvio il sub', 'a Fulvio il sub'], suprema: ['La Bisnonna', 'alla Bisnonna']
  };
  /* Segnaposto: {S} soggetto maiuscolo, {s} minuscolo, {a} "a lui", {f} lunghezza del filo, [uno|tanti] accordo del verbo. La tilde davanti: la guardia parla, quindi non vale per la capra.
     Chi scrive può essere chiunque: niente participi o aggettivi al maschile riferiti a "io". */
  const SCENE = {
    filo: [
      '{S} mi [ha|hanno] beccato con {f} di formaggio che mi pendeva dalla bocca. Ho detto che mescolavo.',
      '{f} di formaggio, dal paiolo al mio mento. {S} [ha|hanno] seguito il filo, e in fondo c’ero io.',
      'Ho negato tutto, con {f} di formaggio fra me e il paiolo. {S} [ha|hanno] sospirato.',
      'Ho negato tutto. Il filo di formaggio, intanto, confermava. {S} [ha|hanno] ascoltato lui.',
      '«Solo un assaggio», ho detto {a}. Col filo ancora attaccato al paiolo.',
      '{S} [ha|hanno] tirato il filo di formaggio. Dall’altra parte c’era la mia bocca.',
      'Il filo andava dritto dal paiolo a me. {S} non [ha|hanno] nemmeno dovuto fare domande.',
      'Ho provato a tagliare il filo coi denti. {S} [ha|hanno] aspettato con calma. La polenta un po’ meno.'
    ],
    mano: [
      '{S} mi [ha|hanno] visto col cucchiaio a mezz’aria. Ho fatto finta di indicare il paiolo.',
      '«Controllavo il sale», ho detto {a}. Col cucchiaio grande e la bocca piena di polenta.',
      '~{S} mi [ha|hanno] chiesto cosa stessi facendo. Avevo la bocca piena di polenta: ho annuito.',
      'Ho nascosto il cucchiaio dietro la schiena. {S} [ha|hanno] seguito le gocce di polenta.',
      'Ho dato la colpa al gatto. {S} [ha|hanno] guardato il gatto, poi il mio cucchiaio.',
      '{S} mi [ha|hanno] beccato fra il paiolo e la bocca. «È per un amico», ho detto. L’amico sei tu.',
      'Ho detto {a} che apparecchiavo. Un cucchiaio solo, e già sporco di polenta.'
    ],
    fermo: [
      '{S} mi [ha|hanno] beccato col cucchiaio nel paiolo. Ho fatto la statua. Non ha funzionato.',
      '«Se sto immobile non mi [vede|vedono].» Avevo un braccio nel paiolo. {S} mi [ha|hanno] visto benissimo.',
      'Bastava mescolare. Invece, davanti {a}, ho fissato il paiolo come si fissa il mare.',
      '~{S} mi [ha|hanno] chiesto se stavo bene. Col cucchiaio piantato nella polenta, ho detto di sì.',
      'Il mio piano davanti {a}: restare immobile col cucchiaio nel paiolo, come un lampione.',
      '{S} [aspettava|aspettavano] che mescolassi. Io no. Intanto la polenta si è attaccata.',
      'Chi mescola la polenta fa rumore, chi la ruba no. {S} [conosce|conoscono] la differenza.'
    ],
    assaggia: [
      'Ho finto di mescolare una volta di troppo. {S} mi [ha|hanno] tolto il cucchiaio.',
      '«Sto solo mescolando.» Funzionava, finché {s} non [ha|hanno] guardato quanta polenta mancava.',
      '~{S} mi [ha|hanno] detto di aprire la bocca. La polenta era ancora lì.',
      '~Mescolavo troppo bene. {S} mi [ha|hanno] chiesto da quando aiuto in cucina.',
      'Davanti {a} ho mescolato la polenta come mai in vita mia. Quel «mai» mi ha tradito.',
      'Con {s} la finta mescolata non funziona più. L’ho scoperto dentro il paiolo.',
      '~{S} mi [ha|hanno] lasciato mescolare un bel po’. Poi [ha|hanno] detto: «Adesso deglutisci».'
    ]
  };
  const SCENE_DI = {
    ida: {
      filo: ['Nonna Ida cantava, io rubavo la polenta. Poi ha smesso, e dalla bocca mi pendeva {f} di formaggio.', 'Nonna Ida ha tagliato il filo di formaggio con le forbici. In silenzio. È stato peggio.'],
      mano: ['Nonna Ida canta mentre cucina. Quando ha smesso, avevo ancora in mano il cucchiaio di polenta.', '«Hai fame?», ha chiesto Nonna Ida. Ho detto di no, con la polenta sul mento.'],
      fermo: ['Nonna Ida mi ha beccato nel paiolo. «Visto che sei lì, mescola.» Ho pure mescolato male.', 'Nonna Ida guardava me, io guardavo la polenta. La polenta non mi ha difeso.'],
      assaggia: ['«Mescolavo, nonna.» «Tu?» È finita lì. Avevo anche la polenta sulla manica.', 'Nonna Ida dice che mescolo troppo, per chi non ha mai lavato un piatto.']
    },
    pina: {
      filo: ['Zia Pina si è voltata, rigirata, rivoltata. La terza cosa era il mio filo di formaggio: {f}.', 'Zia Pina ha visto il filo di formaggio e non ha detto niente. Lo sta dicendo adesso, al telefono.'],
      mano: ['Zia Pina si era già rigirata. Poi ci ha ripensato, e avevo il cucchiaio in bocca.', 'Zia Pina mi ha beccato al paiolo. Mia madre lo sapeva prima che deglutissi.'],
      fermo: ['Zia Pina ha guardato due volte. Due volte nel paiolo c’era il mio cucchiaio, immobile.', '«Stai male o stai rubando?», ha chiesto Zia Pina. Ho scelto la risposta sbagliata.'],
      assaggia: ['Zia Pina mi ha creduto. Poi ci ha ripensato. Ho perso il cucchiaio e la reputazione.', 'Ho detto a Zia Pina che mescolavo la polenta. Ha telefonato a tre persone per verificare.']
    },
    gino: {
      filo: ['Fra me e il paiolo, {f} di formaggio. Il Gino ha chiesto con chi ero in cordata.', 'Il Gino dice che il mio filo di formaggio non è a norma. Al rifugio ne parlano ancora.'],
      mano: ['Credevo che il Gino si guardasse allo specchio. Nello specchio c’ero io, col cucchiaio.', 'Al rifugio si cena alle sette. Il Gino mi ha beccato al paiolo alle sei e dieci.'],
      fermo: ['Il Gino mi ha beccato, immobile sopra il paiolo. Ho detto che studiavo la via.', 'Col cucchiaio fermo nella polenta, davanti al Gino. Voleva chiamare il soccorso alpino.'],
      assaggia: ['Ho detto al Gino che davo una mano in cucina. Mi ha dato la legna da spaccare.', 'Il Gino non crede più che io mescoli. Stanotte dormo in legnaia, senza polenta.']
    },
    geometra: {
      filo: ['Il Geometra ha misurato il mio filo di formaggio: {f}. Poi ha chiesto il permesso edilizio.', 'Filo di formaggio non previsto a progetto. Il Geometra ha messo agli atti anche la mia faccia.'],
      mano: ['Il Geometra aveva pesato il paiolo prima di cena. Questo nessuno me l’aveva detto.', '«Calo naturale», ho detto al Geometra. Col cucchiaio in mano e la polenta sul colletto.'],
      fermo: ['Il Geometra mi ha beccato nel paiolo, immobile. Agli atti risulto «carico statico».', 'Davanti al Geometra ho smesso di mescolare. Ha scritto «lavori sospesi» e si è ripreso il cucchiaio.'],
      assaggia: ['Ho detto al Geometra che mescolavo. Mi ha chiesto le ore, la fattura e la polenta mancante.', 'Il Geometra non mi crede più: dice che mescolo, e intanto il paiolo pesa sempre meno.']
    },
    berta: {
      filo: ['{f} di formaggio filante fra me e il paiolo. All’altro capo, una capra che masticava. Mi guardava.', 'La capra Berta ha seguito il filo di formaggio fino a me. Poi ha belato nome e cognome.'],
      mano: ['Mi ha beccato una capra. Era di spalle, e mi ha sentito masticare la polenta.', 'Mi è caduta una goccia di polenta. La capra Berta si è voltata come un maresciallo.'],
      fermo: ['Davanti alla capra Berta ho finto di essere un palo. I pali, ho scoperto, li mangia.', 'Gara di sguardi con una capra, col cucchiaio nel paiolo. Ha vinto la capra.'],
      assaggia: ['Ho detto a una capra che stavo mescolando. Non ci ha creduto. Ho insistito.', 'Nemmeno la capra Berta crede più che io mescoli la polenta. E lei crede a tutto.']
    },
    sposi: {
      filo: ['Al matrimonio avevo addosso {f} di formaggio filante. La sposa aveva il velo più corto.', 'Filo di formaggio sul vestito buono. I consuoceri hanno indicato me, e per una volta insieme.'],
      mano: ['I consuoceri non vanno d’accordo su niente. Su chi rubava la polenta, sì.', 'Nella foto più bella del matrimonio ho il cucchiaio nel paiolo. I consuoceri la usano come prova.'],
      fermo: ['I consuoceri mi hanno beccato nel paiolo, immobile. Hanno chiesto se facevo parte del rinfresco.', 'Col cucchiaio fermo nella polenta, ho sorriso per la foto. Erano i consuoceri.'],
      assaggia: ['Ho detto ai consuoceri che ero del catering. Il catering non ha la polenta sul mento.', 'Ho mescolato per tre balli lenti. I consuoceri hanno chiesto il nome della ditta. Ho dato il mio.']
    },
    fulvio: {
      filo: ['Fulvio il sub ha trovato il filo di formaggio, {f}. L’ha risalito con calma. In cima c’ero io.', 'Fulvio il sub ha quaranta punti di controllo. Il mio filo di formaggio era il trentanovesimo.'],
      mano: ['«Risalita troppo rapida», ha detto Fulvio il sub. Parlava del mio cucchiaio, dal paiolo alla bocca.', 'Fulvio il sub si volta a orario. Sapevo l’orario. Avevo la bocca piena lo stesso.'],
      fermo: ['Assetto perfetto, immobile a mezz’acqua. Solo che era polenta, e Fulvio il sub guardava.', 'Fulvio il sub mi ha fatto il segno «tutto OK?». Avevo un braccio nel paiolo. Ho risposto OK.'],
      assaggia: ['Fulvio il sub ci casca una volta sola. Ho finto di mescolare due volte.', 'Fulvio il sub ha annullato la mia finta: «Procedura già vista». Avevo la polenta sul mento.']
    },
    suprema: {
      filo: ['La Bisnonna ha misurato a occhio il mio filo: {f}. «Ai miei tempi era il doppio.»', 'La Bisnonna ha tagliato il filo di formaggio con due dita. Poi ha detto: «Ti aspettavo».'],
      mano: ['La Bisnonna ha novantasei anni e mi ha preso il polso sopra il paiolo. È più svelta di me.', '«Ti aspettavo», ha detto la Bisnonna. Aveva già pronto il tovagliolo.'],
      fermo: ['Ho fatto la statua davanti alla Bisnonna. «Il trucco è mescolare», ha detto. L’ha inventato lei.', 'Cucchiaio fermo nel paiolo: speravo che la Bisnonna dormisse. Non dorme. Non ha mai dormito.'],
      assaggia: ['Ho finto di mescolare. La Bisnonna mi ha corretto il polso, poi mi ha tolto il cucchiaio.', 'La Bisnonna ha applaudito la mia finta. Poi ha teso la mano: voleva il cucchiaio.']
    }
  };
  const SCENE_ZERO = [
    '{S} mi [ha|hanno] beccato prima del primo boccone. Non ho nemmeno assaggiato la polenta.',
    'Ho rubato solo l’odore della polenta. {S} mi [ha|hanno] beccato lo stesso.',
    'Un piano perfetto, un paiolo pieno e {s} che mi [guardava|guardavano] già da un po’.',
    'Condanna piena, polenta zero. {S} mi [ha|hanno] beccato col cucchiaio ancora pulito.',
    'Ho allungato il cucchiaio verso il paiolo. {S} [ha|hanno] allungato lo sguardo. Fine.',
    'Cercavo la polenta, ho trovato la predica. Davanti {a}, col cucchiaio pulito.'
  ];
  const BOTTINO = ['{g} g{p}.', '{g} g{p}, non restituibili.', 'Bottino: {g} g{p}.', '{g} g{p}, già al sicuro.', 'Refurtiva: {g} g{p}.', '{g} g{p}, a testa alta.'];
  // chi riceve non conosce né il gioco né i parenti: la chiusa dice che si gioca, e come; niente nomi mai sentiti
  const SFIDA_TU = [
    'È un gioco: si ruba finché non ti beccano. Tu quanto reggi?', 'Si gioca con un dito, e si perde per ingordigia. Provaci.', 'È un giochino scemo, ci ho perso mezz’ora. Fai di meglio?', 'Nel gioco il paiolo è lo stesso per tutti e due. Tocca a te.', 'Una partita dura un minuto. La mia, purtroppo, anche meno.', 'Gioca tu, che in cucina hai sempre ragione.', 'Giochi lo stesso paiolo. Chi ne ruba meno lava i piatti, quelli veri.', 'Basterebbe smettere in tempo. Gioca e dimmi se ci riesci.', 'Il gioco è rubare quando nessuno guarda. Io guardavo la polenta.', 'Fai una partita e dimmi quanti grammi. Senza arrotondare.'
  ];
  const ZERO_TU = [
    'È un gioco, e peggio di così non puoi fare. Provaci.', 'Nel gioco basta un boccone per battermi.', 'Battermi a questo gioco è facile. Farlo con dignità, meno.', 'Gioca tu: almeno un boccone lo porti a casa?', 'Il gioco è rubare senza farsi vedere. Ho saltato la seconda parte.', 'Fai una partita, così ho compagnia.'
  ];
  const GIORNO_TU = [
    'È il paiolo del giorno, nel gioco è uguale per tutti. Il tuo?', 'Nel gioco avevo una prova sola. Eccola. Tu?', 'Nel gioco il paiolo del giorno è lo stesso per tutti: niente scuse.', 'Una prova al giorno, e l’ho spesa così. Gioca tu.', 'Giochi il mio stesso paiolo di oggi. Fammi vedere.', 'Il paiolo del giorno l’ho già perso. Prova a giocarlo tu.'
  ];
  const VINTA_TU = ['Il paiolo da lavare è tuo.', 'Rivincita, o lo racconto a tavola?', 'Lo straccio è nel secondo cassetto.', 'Puoi sempre dire che si muoveva il tavolo.', 'Se vuoi la rivincita, porta un cucchiaio tuo.', 'Ti tengo un posto vicino al lavello.', 'Rispondi qui, o rispondi davanti a tutti.'];
  const PERSA_TU = ['Lavo io il paiolo. Rivincita?', 'Il cucchiaio era difettoso. Rifacciamo?', 'Goditela fino a cena, poi si ricomincia.', 'Ancora una, e giuro che è l’ultima.', 'Pendeva il tavolo. Rivincita?', 'Lo sa solo questa chat, sia chiaro.', 'Lo straccio ce l’ho io. Riprovaci, se ti fidi.'];
  const PARI_TU = ['Uno dei due ha copiato. Spareggio?', 'Il paiolo lo laviamo insieme, o si rifà?', 'Non ci crede nessuno. Spareggio?'];

  /* ---------- toma, fontina o quello che c'è in frigo: nessuno ha ragione, qui dentro ---------- */
  const FAZIONI = {
    t: {
      nome: 'Toma', corto: 'toma', motto: 'Poche parole, molto formaggio.',
      timbri: ['SQUADRA TOMA', 'REO DI TOMA', 'PER LA TOMA', 'TOMA E SILENZIO', 'GIURO, ERA TOMA'],
      firme: ['Era per la toma.', 'Io sto con la toma.', 'Squadra toma, presente.', 'La toma valeva la figuraccia.', 'L’ho fatto in nome della toma.', 'Toma, per la cronaca.'],
      battute: [
        'La toma non si vanta. Ci pensi tu per lei.', 'Hai scelto la toma. A tavola si sono già formati due schieramenti.', '«Toma? Mia nonna la faceva diversa.» Il Commentatore, senza che nessuno chiedesse.',
        'Walter ci ha messo la polenta istantanea. La toma è rimasta offesa, in silenzio.', 'Loredana ha proposto la panna. La toma ha guardato fuori dalla finestra.', 'Chi sta con la toma parla poco: ha la bocca occupata.',
        'La crosta della toma si toglie. O si finge di averla tolta.', 'Quelli della fontina ti salutano. Da lontano, ma ti salutano.', 'La toma arriva a tavola tardi e si siede nel posto migliore.', 'Una toma intera, un coltello piccolo. È così che cominciano le serate.'
      ]
    },
    f: {
      nome: 'Fontina', corto: 'fontina', motto: 'Il filo è una promessa.',
      timbri: ['SQUADRA FONTINA', 'REO DI FONTINA', 'PER LA FONTINA', 'FONTINA E FILO', 'ERA LA FONTINA'],
      firme: ['Era per la fontina.', 'Io sto con la fontina.', 'Squadra fontina, presente.', 'La fontina valeva la figuraccia.', 'L’ho fatto in nome della fontina.', 'Fontina, per la cronaca.'],
      battute: [
        'La fontina fila. Chi la ruba, un po’ meno.', 'Hai scelto la fontina. In famiglia qualcuno ha posato la forchetta.', '«Fontina? Mia nonna la faceva diversa.» Il Commentatore, alle sette del mattino.',
        'Walter l’ha messa sull’istantanea. La fontina ha chiesto un avvocato.', 'Loredana voleva aggiungere la panna. La fontina si è sciolta, ma per il nervoso.', 'Chi sta con la fontina si riconosce dal filo. Anche il giorno dopo.',
        'Con la fontina non si mente: resta attaccata alla versione dei fatti.', 'Quelli della toma ti salutano. Uno ha anche quasi sorriso.', 'La fontina entra a cubetti ed esce a metri.', 'Un cubetto per la polenta, uno per il cuoco. Il cuoco ha perso il conto.'
      ]
    },
    o: {
      nome: 'Quello che c’è in frigo', corto: 'quello che c’è in frigo', motto: 'Si apre, si guarda, si scioglie.',
      timbri: ['SVUOTAFRIGO', 'QUEL CHE C’ERA', 'REO DI FRIGO', 'SQUADRA FRIGO', 'AVANZI, GRAZIE'],
      firme: ['Formaggio: quello che c’era in frigo.', 'Io sto col frigo.', 'Squadra frigo, presente.', 'Nel paiolo c’era mezzo frigo.', 'L’ho fatto per svuotare il frigo.', 'Frigo, per la cronaca.'],
      battute: [
        'Tre croste, mezzo formaggio senza nome, nessun rimpianto.', 'Hai scelto il frigo. Toma e fontina, per una volta, si sono guardate negli occhi.', '«In frigo? Mia nonna il frigo ce l’aveva diverso.» Il Commentatore, inarrestabile.',
        'Walter apre il frigo e trova l’istantanea. Nessuno sa chi ce l’abbia messa.', 'Loredana apre il frigo e trova la panna. Sempre. Come faccia, non si sa.', 'Il formaggio era avvolto nella stagnola. La stagnola non fa domande.',
        'Scadeva oggi. Tecnicamente è stato un salvataggio.', 'Non è indecisione: è quello che restava.', 'Il pezzetto in fondo al cassetto aspettava questo momento da marzo.', 'Chi sta col frigo litiga poco: ha già finito le prove.'
      ]
    }
  };

  /* Messaggio per la chat, 2 o 3 righe, senza link. sfida: grammi da battere (numero o {g}) oppure vero; battuto: se manca, si ricava dai grammi. */
  function INVITO(o) {
    o = o || {}; const g = intero(o.g), gu = CHI[o.guardia] ? o.guardia : 'ida', [S, A, tanti] = CHI[gu], k = SCENE[o.k] ? o.k : 'mano', filo = +o.filo || 0, f = filo >= .45 ? lungo(filo) : '', fz = FAZIONI[o.fz], n = intero(o.n);
    const sf = o.sfida, t = intero(sf && typeof sf === 'object' ? sf.g : typeof sf === 'boolean' ? 0 : sf), c = !!sf || o.battuto === true, seme = [g, Math.round(filo * 10), gu, k, o.fz || '', t];
    const usa = (a, dove) => scegli(a, dove === 'chiusa' && n ? n + gu.length : caso(dove, ...seme) + n); // le chiuse girano in fila: dieci partite, dieci chiuse
    let scene; if (g < 20) scene = SCENE_ZERO; else {
      const ok = s => (f || !s.includes('{f}')) && (gu !== 'berta' || s[0] !== '~'), sue = SCENE_DI[gu][k].filter(ok), com = SCENE[k].filter(ok); scene = []; // una delle sue ogni due comuni
      for (let i = 0; i < com.length; i++) { scene.push(com[i]); if (i % 2) scene.push(sue[(i >> 1) % sue.length]); }
    }
    const s = (S[0] === 'I' || S.startsWith('La ')) ? S[0].toLowerCase() + S.slice(1) : S;
    const scena = usa(scene, 'scena').replace('~', '').replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, x, y) => tanti ? y : x).replace(/davanti \{a\}|Davanti \{a\}/g, m => m.slice(0, 7) + ' ' + A).replace(/\{S\}/g, S).replace(/\{s\}/g, s).replace(/\{a\}/g, A).replace(/\{f\}/g, f);
    const p = /polenta/i.test(scena) ? '' : ' di polenta'; let conto, chiusa;
    if (c) {
      const d = Math.abs(g - t), pari = t > 0 && d === 0, su = t > 0 && !pari ? g > t : !!o.battuto, D = num(d), T = num(t), G = num(g);
      conto = pari ? G + ' g' + p + ', pari al grammo.' : !t ? G + ' g' + p + (su ? ': ho superato i tuoi.' : ': meno dei tuoi.')
        : su ? usa([`${G} g${p}: ${D} più dei tuoi.`, `Tu ${T} g${p}, io ${G}.`, `${G} g${p}. Hai perso per ${D} g.`], 'conto')
        : usa([`${G} g${p}: ${D} meno dei tuoi.`, `Tu ${T} g${p}, io ${G}.`, `${G} g${p}. Hai vinto per ${D} g.`], 'conto');
      if (t === 1) conto = `${G} g${p}, contro il tuo.`;
      chiusa = usa(pari ? PARI_TU : su ? VINTA_TU : PERSA_TU, 'chiusa');
    } else { conto = g < 20 ? num(g) + ' g.' : usa(BOTTINO, 'conto').replace('{g}', num(g)).replace('{p}', p); chiusa = usa(o.giorno ? GIORNO_TU : g < 20 ? ZERO_TU : SFIDA_TU, 'chiusa'); }
    if (fz && n % 3 === 0) { const corte = fz.firme.filter(x => (scena + conto + x + chiusa).length <= 205); return scena + '\n' + conto + ' ' + usa(corte.length ? corte : [fz.firme[1]], 'firma') + '\n' + chiusa; } // nella chat deve stare in un colpo d’occhio
    return scena + '\n' + conto + ' ' + chiusa;
  }

  /* ---------- la cartolina del beccato: [causa ('' = tutte), titolo, frase, timbro]. La frase sta nel fumetto della guardia: la dice lei, senza virgolette ---------- */
  const CARTE = {
    ida: [
      ['filo', 'Il filo parla', 'Quello non è il rosario.', 'FILO ACCERTATO'],
      ['filo', 'Mani di fata', 'Anch’io lavoro coi fili. Ma di lana.', 'DA TAGLIARE'],
      ['mano', 'Appetito precoce', 'Si mangia alle sette. Sono le sei.', 'FUORI ORARIO'],
      ['mano', 'L’aiutante', 'Apparecchiavi? Con un cucchiaio solo?', 'NON RICHIESTO'],
      ['fermo', 'Natura morta', 'Visto che sei lì, mescola.', 'IMMOBILE'],
      ['fermo', 'Di sasso', 'Il presepe si fa a dicembre.', 'OPERA UNICA'],
      ['assaggia', 'Il volontario', 'Un piatto non l’hai mai lavato. E oggi mescoli?', 'SOSPETTO'],
      ['assaggia', 'Bocca chiusa', 'Rispondi pure. Con calma. Deglutisci.', 'BOCCA PIENA'],
      ['filo', 'Cucito a mano', 'Ti attacco un bottone, già che c’è il filo.', 'MAL CUCITO'],
      ['filo', 'Il panno steso', 'Su quel filo ci stendo le lenzuola.', 'DA STIRARE'],
      ['mano', 'Il sale', 'Lo assaggiavi per il sale? Otto volte?', 'GIÀ SALATA'],
      ['mano', 'Il paiolo è vivo', 'No, caro. Non è il cucchiaio che ti tira.', 'SCUSA RESPINTA'],
      ['fermo', 'Il merlo', 'Guarda che se non ti muovi ti vedo meglio.', 'BEN VISIBILE'],
      ['fermo', 'In ascolto', 'Cosa aspetti, che ti parli la polenta?', 'IN ATTESA'],
      ['assaggia', 'La ginnastica', 'Giri il cucchiaio e si muove la mascella. Curioso.', 'COORDINATO'],
      ['assaggia', 'Lo chef', 'Mescoli col boccone in bocca. Scuola tua?', 'NON DIPLOMATO'],
      ['', 'A tavola', 'Stasera il tuo piatto lo peso io.', 'RAZIONATO'],
      ['', 'Il gatto', 'Il gatto ha un alibi. Dormiva su di me.', 'SENZA ALIBI'],
      ['', 'Di famiglia', 'Come tuo nonno. Uguale.', 'RECIDIVO'],
      ['', 'Fine del canto', 'La canzone era finita. Da un pezzo.', 'COLTO SUL FATTO']
    ],
    pina: [
      ['filo', 'Due indizi', 'Il filo c’era prima. E c’è anche adesso.', 'RICONTROLLATO'],
      ['filo', 'Linea occupata', 'Aspetta, che lo racconto a tua madre.', 'GIÀ RIFERITO'],
      ['mano', 'Ripensamento', 'Mi pareva. E invece no. E invece sì.', 'VISTO DUE VOLTE'],
      ['mano', 'Il bis', 'Tu il bis di polenta, io il bis di occhiate.', 'BIS NEGATO'],
      ['fermo', 'Diagnosi', 'Stai male o stai rubando?', 'LA SECONDA'],
      ['fermo', 'L’incantato', 'Immobile prima, immobile dopo. Non mi torna.', 'NON PERVENUTO'],
      ['assaggia', 'Ci ho creduto', 'Ti avevo creduto. Poi ci ho ripensato.', 'CREDITO FINITO'],
      ['assaggia', 'Il gentile', 'Tu? Aiutare? Qui?', 'NON CREDUTO'],
      ['', 'Notizia fresca', 'Io non faccio nomi. Faccio il cognome.', 'DI DOMINIO'],
      ['', 'Ultim’ora', 'Resta fra noi. Noi, e il gruppo della famiglia.', 'CONFERMATO']
    ],
    gino: [
      ['filo', 'In cordata', 'Bella corda. È mia?', 'RECUPERATA'],
      ['filo', 'Nodo sbagliato', 'Chi ti ha insegnato a legarti al paiolo?', 'NON A NORMA'],
      ['mano', 'Allo specchio', 'Ti vedo anche nello specchio. Due volte ladro.', 'VISTO RIFLESSO'],
      ['mano', 'Campo base', 'Cena alle sette. Tu sei partito alle sei.', 'PARTENZA FALSA'],
      ['fermo', 'In parete', 'Bloccato sul passaggio chiave?', 'IN STALLO'],
      ['fermo', 'Il bivacco', 'Fermo così prendi freddo.', 'DA SOCCORRERE'],
      ['assaggia', 'Il buon socio', 'Nessuno aiuta gratis, quassù.', 'IN LEGNAIA'],
      ['assaggia', 'Tre tiri', 'Mescoli da tre tiri di corda. Scendi.', 'VIA CHIUSA'],
      ['', 'Fauna locale', 'Ti segno sul libro. Fra il ghiro e la marmotta.', 'AVVISTATO'],
      ['', 'La ritirata', 'Il sentiero è di là. Il cucchiaio resta qui.', 'RESPINTO']
    ],
    geometra: [
      ['filo', 'Fuori piombo', 'Filo non previsto a progetto.', 'ABUSIVO'],
      ['filo', 'Allacciamento', 'Lei si è collegato al paiolo senza permesso.', 'DA DEMOLIRE'],
      ['mano', 'Ammanco', 'Ho pesato il paiolo. Poi ho guardato lei.', 'PESO ERRATO'],
      ['mano', 'Il sopralluogo', 'Quel cucchiaio non risulta in pianta.', 'NON CONFORME'],
      ['fermo', 'Carico statico', 'Lei non gira e non regge niente. Cosa fa?', 'LAVORI SOSPESI'],
      ['fermo', 'Cantiere fermo', 'Uno che guarda c’è sempre. Di solito, però, paga.', 'PENALE'],
      ['assaggia', 'Terza variante', 'Lei mescola, ma il peso cala.', 'RESPINTA'],
      ['assaggia', 'La perizia', 'Le ore tornano. La polenta, no.', 'NON QUADRA'],
      ['', 'Calo naturale', 'Di naturale, qui, vedo solo la faccia.', 'AGLI ATTI'],
      ['', 'Il collaudo', 'Il paiolo ha tenuto. Ha ceduto lei.', 'NON SUPERATO']
    ],
    berta: [
      ['filo', 'Il capo del filo', 'Beee. (L’altro capo ce l’ho io.)', 'FILO CONDIVISO'],
      ['filo', 'Al guinzaglio', 'Beee? (Chi porta a spasso chi?)', 'LEGATO'],
      ['mano', 'Troppo rumore', 'Beee! (Mastichi come un trattore.)', 'RUMOROSO'],
      ['mano', 'La testimone', 'Beee. (Ho visto tutto. Traducetemi.)', 'SENTITO'],
      ['fermo', 'Il finto palo', 'Beee. (I pali li mangio.)', 'MASTICABILE'],
      ['fermo', 'Testa a testa', 'Beee. (Hai sbattuto le palpebre tu.)', 'SECONDO POSTO'],
      ['assaggia', 'Le spiegazioni', 'Beee. (Capra, mica scema.)', 'NON BEVUTA'],
      ['assaggia', 'Due barbe', 'Beee. (Fra le due barbe, credete alla mia.)', 'SMENTITO'],
      ['', 'Il belato', 'Beee! (È lui. Quello unto.)', 'DENUNCIATO'],
      ['', 'La barba', 'Beee. (La mia, almeno, è pulita.)', 'DA LAVARE']
    ],
    sposi: [
      ['filo', 'Il velo', 'Il velo della sposa era più corto.', 'FUORI CERIMONIA'],
      ['filo', 'Oggi sposi', 'Uniti da un filo. Lui e il paiolo.', 'FINCHÉ DURA'],
      ['mano', 'Foto ricordo', 'In ogni foto, lui e il paiolo. Gli sposi, sfocati.', 'IN PRIMO PIANO'],
      ['mano', 'L’invitato', 'Questo è dei tuoi. Dei miei no di certo.', 'FUORI LISTA'],
      ['fermo', 'In posa', 'Non è la foto di gruppo. Siamo noi.', 'VENUTO MOSSO'],
      ['fermo', 'Centrotavola', 'Secondo me è finto.', 'DECORAZIONE'],
      ['assaggia', 'Il catering', 'Il catering non ha la polenta sulla barba.', 'NON IN ORGANICO'],
      ['assaggia', 'Ballo lento', 'Mescola da tre lenti. Con chi, non si sa.', 'NESSUN BIS'],
      ['', 'Tutti d’accordo', 'Per una volta siamo d’accordo: fuori lui.', 'ALL’UNANIMITÀ'],
      ['', 'La bomboniera', 'La bomboniera è il sacchettino. Non il mestolo.', 'DA RESTITUIRE']
    ],
    fulvio: [
      ['filo', 'Filo d’Arianna', 'Risalgo il filo e trovo sempre te.', 'NON APPROVATO'],
      ['filo', 'La sagola', 'Sagola non autorizzata. E pure commestibile.', 'RECUPERATO'],
      ['mano', 'Risalita rapida', 'Dal paiolo alla bocca senza nessuna tappa.', 'FUORI CURVA'],
      ['mano', 'Punto trentanove', 'Era in lista: punto trentanove, tu.', 'CONTROLLATO'],
      ['fermo', 'Assetto neutro', 'Assetto perfetto. Peccato per la polenta.', 'FUORI TAPPA'],
      ['fermo', 'Tutto OK', 'Hai un braccio nel paiolo. Non rispondermi OK.', 'NON ERA OK'],
      ['assaggia', 'Seconda finta', 'Una volta ci casco. Questa è la due.', 'GIÀ VISTA'],
      ['assaggia', 'Bocciato', 'Corso di finto mescolamento: si rifà da capo.', 'NON IDONEO'],
      ['', 'Il debriefing', 'Debriefing di due ore. L’argomento sei tu.', 'ANNULLATA'],
      ['', 'Visibilità', 'Visibilità scarsa. Ma non così scarsa.', 'INDIVIDUATO']
    ],
    suprema: [
      ['filo', 'Vecchia scuola', 'Quel filo lo filavo io.', 'DILETTANTE'],
      ['filo', 'Ai miei tempi', 'Il mio era il doppio. E non si vedeva.', 'CORTO'],
      ['mano', 'Ti aspettavo', 'Ti aspettavo. Da martedì.', 'PREVISTO'],
      ['mano', 'Il polso', 'Hai la mano di tuo nonno. Ho preso anche la sua.', 'IN FLAGRANTE'],
      ['fermo', 'Lezione uno', 'Il trucco è girare. Gira.', 'DA RIPETERE'],
      ['fermo', 'Il pisolino', 'Non dormo dal ’46. Figurati stasera.', 'SEMPRE SVEGLIA'],
      ['assaggia', 'L’originale', 'Questa l’ho inventata io. E la facevo meglio.', 'COPIA'],
      ['assaggia', 'Applausi', 'Bella. Adesso fammi quella vera.', 'SECONDO ATTO'],
      ['', 'Di persona', 'Per te mi sono alzata. Sentiti importante.', 'GRANDE ONORE'],
      ['', 'In cima', 'Tanta strada, per farti sgridare da me.', 'PROMOSSO, QUASI']
    ]
  };
  const CARTE_ZERO = [['', 'A mani vuote', 'Nemmeno il primo boccone. Che tristezza.', 'ZERO GRAMMI'], ['', 'Solo il profumo', 'L’odore te lo lascio. Il cucchiaio no.', 'NULLA DI FATTO'], ['', 'Cucchiaio pulito', 'Cucchiaio pulito. Coscienza, vediamo.', 'ZERO GRAMMI']];
  const ZERO_BERTA = ['Beee. (Nemmeno un boccone.)', 'Beee. (Solo odore. Dilettante.)', 'Beee? (Tutto qui?)'];
  function CARTOLINA(o) {
    o = o || {}; const g = intero(o.g), gu = CARTE[o.guardia] ? o.guardia : 'ida', k = SCENE[o.k] ? o.k : 'mano', fz = FAZIONI[o.fz], a = g < 20 ? CARTE_ZERO : CARTE[gu].filter(c => !c[0] || c[0] === k), h = caso('carta', g, gu, k) + intero(o.n), K = [g, gu, k, intero(o.n)].join(), altre = a.filter(x => x[2] !== ultimaVoce), c = carte.get(K) || fresco(altre.length ? altre : a, h, g < 20 ? 'carta0' : 'carta' + gu + (a.length > 6 ? k : '')); carte.set(K, c);
    const q = caso('timbro', g, gu, k) + intero(o.n); // la fazione ha già la sua targhetta: il timbro è suo una volta su tre
    return { titolo: c[1], frase: g < 20 && gu === 'berta' ? ZERO_BERTA[CARTE_ZERO.indexOf(c)] : c[2], timbro: fz && q % 3 === 0 ? scegli(fz.timbri, Math.floor(q / 3)) : c[3] };
  }

  /* ---------- prima partita: la Nonna perdona una volta (fumetto: 32 caratteri) ---------- */
  const PERDONO = ['Per stavolta.', 'Per stavolta. Una.', 'Non ho visto niente. Una volta.', 'Hai fame, eh? Ti scuso.', 'Facciamo che mescolavi.', 'La prima è gratis.', 'Mi giro. Poi non mi giro più.', 'Era il gatto. Vero?'];

  /* ---------- quanto mancava, di quanto è andata: una riga, 70 caratteri ---------- */
  function VICINO(m) {
    m = intero(m); const G = num(m) + ' g', man = m === 1 ? 'Ti mancava ' : 'Ti mancavano ', u = a => scegli(a, caso('vicino', m));
    if (!m) return 'Pari, al grammo. Serviva una briciola in più.';
    return man + G + (m <= 20 ? u([': è rimasto sul mento.', ': una leccata al cucchiaio.', '. Il mento, secondo i testimoni, ne aveva di più.'])
      : m <= 80 ? u([': mezzo boccone. Mezzo.', '. La Nonna ne lascia di più sul mestolo.', ': l’ultimo assaggio, quello che hai lasciato lì.'])
      : m <= 200 ? u([': un cucchiaio solo, e pieno.', '. Un boccone, e oggi lo raccontavi tu.', ': il boccone che ti sembrava troppo.'])
      : m <= 600 ? u([': due o tre bocconi buoni.', '. Serviva un po’ più di faccia tosta.', ': il tempo di una canzone in più.'])
      : u([': quasi un’altra serata.', '. Il paiolo, intanto, sta ancora ridendo.', '. Chiamala ricognizione.']));
  }
  function BATTUTO(d) {
    d = intero(d); const G = num(d) + ' g', u = a => scegli(a, caso('battuto', d));
    if (!d) return 'Pari, al grammo. Il paiolo si lava in due.';
    return d <= 20 ? u([`Battuto di ${G}: vinta col mento.`, `Battuto di ${G}. Una leccata, ma vale.`, `Battuto di ${G}. Chiederà la moviola.`])
      : d <= 200 ? u([`Battuto di ${G}. Il paiolo lo lava l’altro.`, `Battuto di ${G}: un cucchiaio abbondante.`, `Battuto di ${G}. Dillo piano, poi dillo forte.`])
      : d <= 600 ? u([`Battuto di ${G}. Servirà una scusa buona.`, `Battuto di ${G}. Puoi mandargli lo straccio.`, `Battuto di ${G}: a tavola se ne parlerà.`])
      : u([`Battuto di ${G}. Non mandarglielo a cena.`, `Battuto di ${G}. Il Geometra chiede di ripesare.`, `Battuto di ${G}. Anche il gatto si è alzato in piedi.`]);
  }

  /* ---------- "La nonna ha scritto": una riga al giorno, 95 caratteri ---------- */
  const RIGHE = [
    '«Hai mangiato?» «Poco.» «Si vede dal paiolo.»', '«Vieni domenica?» «Forse.» «Ho già messo su la polenta.» «Arrivo.»', '«Il paiolo era pieno.» «Sarà evaporata.» «Con la crosta?»',
    '«Ti ho lasciato un piatto.» «Grazie.» «Era per domani.»', '«Chi ha finito la toma?» «Quale toma?» «Ecco.»', '«Ho contato i cucchiai.» «E allora?» «Uno è ancora caldo.»',
    '«Sto cantando. Non significa che non ci sento.»', '«Tuo cugino Walter porta la polenta.» «Quella istantanea?» «Fingi.»', '«Loredana chiede se può metterci la panna.» «Cosa le hai detto?» «Che è caduta la linea.»',
    '«Ho trovato un filo sul divano.» «Di lana?» «Di fontina.»', '«Dove sei?» «Quasi a casa.» «Si sente il paiolo.»', '«Ho comprato un cucchiaio nuovo.» «Bello.» «Ha il campanello.»',
    '«Il gatto è innocente. Ho controllato i baffi.»', '«Mi aiuti in cucina?» «Certo!» «Hai risposto troppo in fretta.»', '«Walter ha fatto la polenta in tre minuti.» «E com’era?» «Tre minuti.»',
    '«Che tempo fa da voi?» «Nebbia.» «Allora non mi vedi mentre ti guardo.»', '«Ho messo il coperchio.» «Non ti fidi?» «Ho messo anche un vaso.»', '«Sei passato ieri?» «No.» «Il paiolo dice di sì.»',
    '«Ti ricordi la ricetta?» «No, tu?» «Io sì. Tu ricordi solo dov’è il paiolo.»', '«Ho chiesto consiglio in rete.» «E?» «Un signore dice che sua nonna la faceva diversa.»', '«Un quarto d’ora e si mangia.» «Arrivo.» «Lontano dal paiolo, arriva.»',
    '«Ho invitato il Geometra.» «Per cena?» «Per pesare.»', '«Zia Pina dice che ti ha visto.» «Quando?» «Due volte.»', '«Che cos’è quella macchia in foto?» «Il sole.» «Il sole fila?»',
    '«La polenta si gira sempre nello stesso verso. Anche la frittata, la giri bene.»', '«Hai preso il pane?» «Sì.» «E perché ha già fatto la scarpetta?»', '«Loredana ha portato un dolce.» «Buono?» «Con la panna.» «Ah.»',
    '«Ho gli occhiali nuovi.» «Da vicino?» «Dal paiolo alla porta.»', '«Non ti vedo mai.» «Sono venuto ieri.» «Appunto: mai. Ti ho solo sentito.»', '«Cosa vuoi per cena?» «Fai tu.» «Allora polenta.» «Ah, ma dai.»',
    '«Ho nascosto la fontina.» «Dietro il burro?» «Non era una domanda.»', '«Il commentatore ha riscritto.» «Cosa dice?» «Diversa. Sempre diversa.»', '«Oggi niente polenta.» «Va bene.» «Non hai protestato. Dove sei?»',
    '«Ti mando una foto del paiolo.» «È vuoto.» «Infatti.»', '«Passo a salutarti.» «Col cucchiaio o senza?»', '«Il paiolo lo lava chi lo finisce.» «Regola nuova?» «Da quando ti conosco.»',
    '«Mi hai risposto con una faccina.» «Sì.» «Aveva la bocca piena.»', '«Berta è scappata dalla stalla.» «Dove va?» «Viene a testimoniare.»', '«Ho dormito bene.» «Mi fa piacere.» «A occhi aperti.»',
    '«Walter dice che l’istantanea è uguale.» «E tu?» «Io ho sorriso. Poi ho pregato per lui.»', '«Ho messo la toma.» «Brava.» «Nell’armadio. A chiave.»', '«Chiama quando arrivi.» «Arrivato!» «Lo so. Scricchiola la cucina.»',
    '«Vuoi assaggiare?» «Posso?» «Era per vedere la faccia.»', '«Il dottore dice che ho l’udito di una ragazza.» «Bene!» «Male. Per te.»', '«Ti ho fatto una sciarpa.» «Gialla?» «Così non si vede.»',
    '«A che ora si mangia?» «Alle sette.» «E alle sei?» «Alle sei ti guardo.»', '«È avanzata della polenta.» «Davvero?» «No. Volevo sapere se eri sveglio.»', '«Loredana ha chiesto la ricetta.» «Gliel’hai data?» «Quasi tutta.»',
    '«I consuoceri vengono a cena.» «Insieme?» «Uno per porta.»', '«Hai le mani pulite?» «Sì.» «E perché me lo scrivi coi pollici unti?»', '«Cosa fai di bello?» «Niente.» «Con quale cucchiaio?»',
    '«Ho fatto una crosta perfetta.» «Me ne tieni?» «Ti tengo d’occhio.»', '«Il Gino ti saluta.» «Da dove?» «Dallo specchio.»', '«Solo un assaggio.» «Bella frase. L’ho ricamata sul cuscino.»',
    '«Ho cambiato posto al paiolo.» «Perché?» «Volevo vedere se lo trovavi.» «Secondo fornello.» «Ecco.»', '«Fontina o toma?» «Tu cosa dici?» «Io dico: seduti.»', '«Sono uscita cinque minuti.» «Cinque?» «Non fare conti.»',
    '«Fulvio ha controllato il fornello.» «Tutto bene?» «Quaranta volte.»', '«La Bisnonna chiede di te.» «Che carina.» «Chiede dove tieni il cucchiaio.»', '«Ti voglio bene.» «Anch’io.» «Giù le mani.»',
    '«Hai sentito la canzone nuova?» «Bella.» «È più corta. Apposta.»', '«Il formaggio non si butta.» «Giusto.» «E non si volatilizza.»', '«Ho fatto il segno col gesso sul paiolo.» «Quale segno?» «Anche quello, sparito.»',
    '«Siamo in otto, stasera.» «Ne hai fatta per dieci?» «Per undici. Ti conosco.»', '«Zia Pina ha cambiato idea.» «Su cosa?» «Aspetta, l’ha cambiata ancora.»', '«La cucina è chiusa.» «A chiave?» «Con me dentro.»',
    '«Mescola tu, che ho da fare.» «Davvero?» «No. Ma hai già il cucchiaio in mano.»', '«Walter ha comprato un paiolo.» «Finalmente.» «Ci tiene gli ombrelli.»', '«Ho visto la panna nel carrello di Loredana.» «E tu?» «Le ho chiesto se stava bene.»',
    '«Ti serve qualcosa?» «Un assaggio.» «Ho chiesto se ti serve.»', '«Il Geometra dice che mancano 168 grammi.» «Arrotondando?» «Guardando te.»', '«Spegni la luce quando esci.» «Non sono entrato.» «Allora chi mastica?»', '«Domani gnocchi.» «E la polenta?» «Domani niente ladri, quindi.»'
  ];
  const FESTE = {
    '1-1': '«Buon anno! Propositi?» «Meno assaggi.» «Ne riparliamo a pranzo.»', '6-1': '«Nella calza ti ho messo un cucchiaio.» «Davvero?» «Di legno. È un avviso.»', '14-2': '«Oggi è San Valentino.» «Lo so.» «Smetti di guardare così la fontina.»',
    '1-4': '«Ho finito la polenta per sempre.» «Cosa?!» «Pesce d’aprile. Ma che faccia.»', '1-5': '«Oggi non si lavora.» «Giusto.» «Nemmeno tu, vicino al paiolo.»', '2-6': '«Oggi è festa.» «E la polenta?» «Fa la parata. Tu resti dietro le transenne.»',
    '15-8': '«Polenta a Ferragosto?» «Fa caldo.» «Non ho chiesto che tempo fa.»', '31-10': '«Dolcetto o scherzetto?» «Polenta.» «Questo bambino ha la barba.»', '8-12': '«Facciamo l’albero?» «Sì!» «Le palline non sono di toma. Posala.»',
    '24-12': '«Stanotte passa qualcuno in cucina.» «Babbo Natale?» «Ha la tua voce.»', '25-12': '«Buon Natale! Siamo in diciotto.» «E la polenta?» «La guardano in diciassette.»', '31-12': '«A mezzanotte si brinda.» «E fino ad allora?» «Ti tengo d’occhio.»'
  };
  const PRIME = ['«Ho messo su la polenta concia. Tu non toccare niente.»', '«La polenta è quasi pronta.» «Posso?» «Ho detto quasi.»', '«Mi volto un attimo.» Ultime parole famose.'];
  const SU_DI_TE = [ // ogni cinque giorni, se c'è di che parlare
    [S => S.colpo.record >= 2000, r => `«${num(r)} grammi in una volta.» «Record.» «Era la cena di otto persone.»`], [S => S.colpo.record >= 1000, r => `«Mancano ${num(r)} grammi.» «Un errore della bilancia.» «Ho cambiato bilancia.»`],
    [S => S.colpo.record >= 100, r => `«Mancano ${num(r)} grammi.» «Solo?» «Come sarebbe, solo?»`], [S => S.colpo.vinte >= 1, () => '«Dicono che hai vinto una sfida.» «Sì!» «Non è una bella notizia, detta a me.»'],
    [S => S.colpo.partite >= 20, () => '«Solo un assaggio, avevi detto.» «Sì.» «Tengo il conto sul calendario. È finito.»'], [S => S.duelli >= 1, () => '«Ho sentito che rubate in due.» «Chi te l’ha detto?» «Chi ha perso.»'],
    [S => S.fz === 't', () => '«Sei per la toma, mi dicono.» «Sì.» «Allora perché manca anche la fontina?»'], [S => S.fz === 'f', () => '«Sei per la fontina, mi dicono.» «Sì.» «Allora perché manca anche la toma?»'], [S => S.fz === 'o', () => '«Hai svuotato il frigo?» «È la mia squadra.» «C’era anche la cena.»']
  ];
  function HOME(d, S) {
    if (!(d instanceof Date) || isNaN(d)) { const m = /^(\d{4})-?(\d\d)-?(\d\d)/.exec(String(d || '')); d = m ? new Date(+m[1], m[2] - 1, +m[3]) : new Date(); }
    const n = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), mod = (a, b) => (a % b + b) % b, c = (S && S.colpo) || {}, s = { colpo: { record: +c.record || 0, partite: +c.partite || 0, vinte: +c.vinte || 0 }, fz: S && S.fz, duelli: +(S && S.duelli) || 0 };
    const festa = FESTE[d.getDate() + '-' + (d.getMonth() + 1)]; if (festa) return festa;
    if (S && !s.colpo.partite && !(S.tot && S.tot.bocconi)) return PRIME[mod(n, PRIME.length)];
    if (mod(n, 5) === 0) { const a = SU_DI_TE.filter(x => x[0](s)).filter((x, i, v) => !(SU_DI_TE.indexOf(x) <= 2 && v.findIndex(y => SU_DI_TE.indexOf(y) <= 2) !== i)); if (a.length) return a[mod(Math.floor(n / 5), a.length)][1](s.colpo.record); }
    return RIGHE[mod(n, RIGHE.length)];
  }

  return { NUM, INVITO, CARTOLINA, FAZIONI, PERDONO, VICINO, BATTUTO, HOME, RIGHE, CARTE, SCENE, SCENE_DI, GUARDIE, BECCATO, BENE, MAH, FINTA, CONTA, CIBI, FINE, GRADI, GRADO, OBIETTIVI, MEDAGLIE, VERBALE, SUGGERISCI, SUGGERIMENTI: SUGGERISCI, CONSIGLI, VOCE, CHIUSA };
})();
if (typeof module !== 'undefined') module.exports = Testi;
