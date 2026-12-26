/* ============================================================
   L'ARCHIVIO DEI SIGILLI — i documenti
   Questo è l'unico file da toccare per cambiare testi, titoli,
   tempi di apertura e per aggiungere nuove carte.

   apre: { carte: N, minuti: M }  -> servono N carte lette E M minuti
   apre: { carte: "tutte", ... }   -> servono tutte le carte leggibili
   stato: "aperta"                -> si può leggere
   stato: "I" | "II" | "III"      -> si legge con la frase di quel libro
   stato: "mai"                   -> esposta ma non consultabile
   festa: "taciuti"               -> si legge solo nei giorni di quella festa (vedi "feste");
                                     chi la legge allora la tiene. Non serve per aprire le porte.
   ============================================================ */
window.ARCHIVIO = {

  libro: "https://bookabook.it/libro/i-sigilli-spezzati-la-citta-di-cenere/",
  instagram: "https://www.instagram.com/archiviodeisigilli/",

  /* Biglietti che l'archivista lascia sul leggio col passare dei minuti */
  biglietti: [
    { minuti: 2,  testo: "Sento che ti muovi piano. Bene. I libri si offendono con chi ha fretta." },
    { minuti: 4,  testo: "I libri su Lindhaven li ho scritti io, su questo leggio. Qui sotto tengo quello che è rimasto fuori.", libro: "Il primo è La Città di Cenere, a giugno 2027." },
    { minuti: 6,  testo: "Ho spostato una sedia. Se l'hai sentita, hai buon orecchio. Se hai sentito altro, resta dove c'è luce." },
    { minuti: 8,  testo: "I bracieri li tengo a tre passi dagli scaffali. Ho misurato. Poi ho misurato di nuovo." },
    { minuti: 11, testo: "La maggior parte dei visitatori esce prima di adesso. Ho segnato il tuo arrivo sul registro." },
    { minuti: 14, testo: "Mi hai visto passare, vero? Va bene. Finché guardi, io cammino. È quando smetti che mi preoccupo per te." },
    { minuti: 20, testo: "Di là, dietro la porta con la ruota, qualcosa ha cambiato posizione. Fa così quando ha compagnia." },
    { minuti: 30, testo: "Mezz'ora. Il mio primo giorno, io ho retto molto meno." }
  ],

  /* Ordine fisso per i segnalibri. Una carta nuova si aggiunge qui in fondo, mai in mezzo. */
  /* la cesta: le ultime carte arrivate, la più nuova per prima */
  cesta: ["corriere", "soglie"],
  ordine: ["nharven", "regione", "distanze", "pietra", "avvertenze", "anagrafe", "eryn", "tovan", "selya", "daren", "regola", "confratelli", "lezione", "forno", "ronda", "cippo", "tre", "computo", "incompiuti", "fedeli", "lunare", "voce", "mulino", "tenuti", "taciuti", "accensione", "reti", "soglie"],

  /* I giorni in cui la sala cambia. Le date si scrivono mese+giorno: 1227 = 27 dicembre */
  feste: [
    { id: "taciuti", nome: "I Giorni Taciuti", da: 1227, a: 1231, quando: "dal 27 al 31 dicembre", luci: .74,
      discesa: ["Quaranta gradini.", "In questi giorni i nomi dei vivi non si dicono.", "Qualcuno sta leggendo quelli degli altri."],
      avviso: "Sono i Giorni Taciuti. Non dirmi come ti chiami.",
      attesa: "Lo spago tiene. Questa si legge quando i nomi dei vivi si mettono via.",
      torna: "Torna negli ultimi cinque giorni dell'anno. Il nome lascialo a casa.",
      tace: ["Eryn Vale", "Tovan Merrow", "Selya Orven", "Daren Holt", "Eryn", "Tovan", "Selya", "Daren"] },
    { id: "accensione", nome: "L'Accensione", da: 101, a: 101, quando: "il primo gennaio", luci: 1.22,
      discesa: ["Quaranta gradini.", "È tutto spento.", "Il fuoco, stavolta, lo porti tu."],
      avviso: "È l'Accensione. Aspettavo qualcuno con un fuoco acceso.",
      attesa: "Lo spago tiene. Questa si legge il primo giorno dell'anno, alla luce di un fuoco che non è tuo.",
      torna: "Torna il primo giorno dell'anno, con un fuoco acceso da qualcun altro." },
    { id: "reti", nome: "Il Ritorno delle Reti", da: 923, a: 929, quando: "dal 23 al 29 settembre", luci: 1,
      discesa: ["Quaranta gradini.", "Sa di sale.", "Qualcuno ha steso le reti ad asciugare."],
      avviso: "È il Ritorno delle Reti. La prima cosa che trovi, oggi, si rende.",
      attesa: "Lo spago tiene. Questa si legge quando le reti tornano a riva.",
      torna: "Torna quando finisce l'estate e le reti rientrano." }
  ],

  porte: [

  /* ---------------------------------------------------------- */
  { id: "carte", posto: 7, nome: "La Sala delle Carte",
    apre: { carte: 0, minuti: 0 },
    nota: "Comincia da qui. Di un luogo bisogna sapere almeno da che parte si scappa.",
    carte: [
    { id: "nharven", titolo: "Nharven", sotto: "carta generale", segnatura: "Carte · I",
      stato: "aperta", tipo: "mappa", immagine: "mappa-nharven.jpg", alt: "Mappa di Nharven, Terra di Memoria e di Sigilli: i continenti di Haldren e Veshar, il Mare Taciuto, l'Isola dell'Archivio e l'Isola dei Draghi",
      corpo: `
<p>Carta generale di Nharven, Terra di Memoria e di Sigilli. China su pergamena, copia dell'esemplare conservato dall'Ordine.</p>
<p>A ponente Haldren, dove probabilmente sei nato. A levante Veshar, che nei nostri porti è una storia da marinai. Il Mare Taciuto sta in mezzo e non prende le parti di nessuno.</p>
<p>Il mare è misurato fino al punto in cui i rematori hanno accettato di remare. Oltre, il cartografo ha disegnato una spirale e ha scritto <i>Abisso</i>. Lo scandaglio è sceso per tutta la corda; quando l'hanno ritirata, la corda era più corta.</p>
<aside>L'Isola dell'Archivio è al suo posto, tra i due continenti. Questa sala invece non è segnata, e non è una dimenticanza.</aside>` },

    { id: "regione", titolo: "La regione di Lindhaven", sotto: "dalla penisola alla Spaccatura", segnatura: "Carte · II",
      stato: "aperta", tipo: "mappa", immagine: "mappa-lindhaven.jpg", alt: "Mappa della regione di Lindhaven: la penisola, la Macchia, i Valichi, la Valle Grande, le Montagne Grigie, la Spaccatura",
      corpo: `
<p>Rilevata a piedi, da un uomo solo che contava i passi ad alta voce. In tre punti della carta il conto si interrompe e ricomincia da uno.</p>
<p>A nord i Valichi chiudono la penisola. A sud, Lindhaven. In mezzo sta la Macchia: il cartografo l'ha attraversata una volta e ha chiesto per iscritto di essere mandato altrove.</p>
<p>Sopra la Macchia c'è il segno di una città. Il nome è stato raschiato.</p>
<aside>Possiedo undici copie di questa carta. Su tutte e undici manca lo stesso nome, tolto con la stessa lama e con la stessa pazienza. Ho smesso di cercare la dodicesima.</aside>` },

    { id: "distanze", titolo: "Tavola delle distanze", sotto: "per chi parte da Lindhaven", segnatura: "Carte · III",
      stato: "aperta", tipo: "registro",
      corpo: `
<p>Giornate di cammino per un viandante sano, con carico leggero e buone scarpe.</p>
<table><thead><tr><th>Da Lindhaven</th><th>Giorni</th></tr></thead><tbody>
<tr><td>al margine della Macchia</td><td>2</td></tr>
<tr><td>alla città senza nome</td><td>4</td></tr>
<tr><td>ai Valichi, passo centrale</td><td>8</td></tr>
<tr><td>al valico est, per i pascoli</td><td>9</td></tr>
<tr><td>al ciglio della Spaccatura</td><td>16</td></tr>
</tbody></table>
<p>Il ritorno è calcolato uguale all'andata. I viandanti interrogati non sono d'accordo.</p>
<aside>In margine, un mercante di lana ha scritto che per tornare ci aveva messo undici giorni in più. Un'altra mano gli chiede dove si fosse fermato. Sotto, lui risponde: «Da nessuna parte. È questo che non mi piace».</aside>` }
    ]},

  /* ---------------------------------------------------------- */
  { id: "lindhaven", posto: 1, nome: "Lindhaven",
    apre: { carte: 0, minuti: 0 },
    nota: "Lettere arrivate in città e carte uscite, finché la città ha lasciato uscire qualcosa. Il pane lascialo lì.",
    carte: [
    { id: "pietra", titolo: "La pietra mancante", sotto: "dal reggente di una città vicina", segnatura: "Lindhaven · I",
      stato: "aperta", tipo: "lettera",
      corpo: `
<p class="luogo">Alla Cancelleria di Lindhaven</p>
<p>Ogni città libera, il giorno in cui apre le porte, consegna alle altre una pietra con inciso il proprio nome. Il mio scrivano le ha contate. La vostra manca.</p>
<p>Ho cercato allora le vostre lettere. Sono cordiali, puntuali, e la più vecchia ha cinque anni. Eppure qui tutti giurano di avervi sempre avuti per vicini. Lo giuro anch'io, e non so dirvi da quando.</p>
<p>Sarà una svista. Mandateci la pietra.</p>
<aside>Risposero che era già in viaggio. Un carrettiere ricordava il carico. Disse che non pesava niente.</aside>` },

    { id: "avvertenze", titolo: "Avvertenze per lo straniero", sotto: "affisse alla porta di mezzogiorno", segnatura: "Lindhaven · II",
      stato: "aperta", tipo: "bando",
      corpo: `
<ol>
<li>Le fiamme delle candele si piegheranno verso di te. Succede a chi viene da fuori. Dopo qualche giorno smettono. Se non smettono, avvisa la guardia.</li>
<li>Se nelle prime tre notti senti chiamare il tuo nome, tieni gli scuri chiusi. Nessuno in città lo conosce ancora.</li>
<li>Il pane costa il doppio e se ne mangia il triplo. Il fornaio lo sa. Evita di farglielo notare.</li>
<li>Le campane suonano dodici ore. Se ne conti tredici, ricomincia da capo.</li>
<li>Appoggiati pure ai muri, ma per poco.</li>
<li>Se la strada che hai fatto al mattino la sera manca, torna alla piazza e rifalla dall'inizio.</li>
<li>Chi riparte è pregato di salutare qualcuno. Ci serve per sapere che eri qui davvero.</li>
</ol>
<aside>Le candele di questa sala si piegano verso di te da quando sei entrato. L'hai notato?</aside>` },

    { id: "anagrafe", titolo: "Registro dei nati e dei morti", sotto: "ultimo anno compilato", segnatura: "Lindhaven · III",
      stato: "aperta", tipo: "registro",
      corpo: `
<table><thead><tr><th>Mese</th><th>Nati</th><th>Morti</th><th>Dormienti</th></tr></thead><tbody>
<tr><td>primo</td><td>31</td><td>12</td><td>0</td></tr>
<tr><td>secondo</td><td>24</td><td>14</td><td>0</td></tr>
<tr><td>terzo</td><td>19</td><td>13</td><td>3</td></tr>
<tr><td>quarto</td><td>11</td><td>9</td><td>9</td></tr>
<tr><td>quinto</td><td>6</td><td>5</td><td>22</td></tr>
<tr><td>sesto</td><td>2</td><td>1</td><td>41</td></tr>
<tr><td>settimo</td><td>0</td><td>0</td><td>67</td></tr>
</tbody></table>
<p>Annotazione al terzo mese: si aggiunge una colonna, perché chi dorme e respira non può stare tra i morti.</p>
<p>Annotazione al settimo: la levatrice domanda se deve continuare a venire. Il becchino domanda la stessa cosa.</p>
<aside>L'ottavo mese è bianco. Ho cercato il nome dell'impiegato che teneva il registro. È il sessantottesimo della quarta colonna: qualcuno l'ha aggiunto a matita.</aside>` },

    { id: "mura", titolo: "Rilievo delle mura", sotto: "lato nord", segnatura: "Lindhaven · IV",
      stato: "I", avviso: "Il perimetro è stato misurato tre volte. La terza misura è più lunga delle altre due. Il perché si consulta dopo aver chiuso il Libro Primo." }
    ]},

  /* ---------------------------------------------------------- */
  { id: "quattro", posto: 2, nome: "I Quattro",
    apre: { carte: 4, minuti: 0 },
    enigma: "Quattro nomi. Li do a chi ha già letto quattro carte: mi pare onesto.",
    nota: "Fascicoli personali e qualche oggetto, ritrovati uno alla volta. Nessuno dei quattro è mai venuto a chiederli.",
    carte: [
    { id: "eryn", titolo: "Eryn Vale", sotto: "una denuncia, poi ritirata", segnatura: "Quattro · I",
      stato: "aperta", tipo: "lettera",
      corpo: `
<p class="luogo">Al consiglio della città</p>
<p>Stanotte mi hanno aperto la bottega. Tre serrature, nessun graffio. Mancano undici monete d'argento, il pane e il fermaglio di mia moglie. L'oro era nello stesso cassetto. È rimasto lì.</p>
<p class="luogo">Nove giorni dopo</p>
<p>Ritiro la denuncia. Il fermaglio era sul davanzale, lucidato. Le monete no, il pane nemmeno.</p>
<p>Il fabbro, smontando le serrature, ha trovato un biglietto nella seconda: «Questa è buona. Cambia le altre due.»</p>
<p class="firma">un orefice</p>
<aside>Quattro anni più tardi gli arrivarono undici monete d'argento, coniate in tre città diverse. Le serrature le aveva cambiate.</aside>` },

    { id: "tovan", titolo: "Tovan Merrow", sotto: "fascicolo secondo", segnatura: "Quattro · II",
      stato: "aperta", tipo: "fascicolo",
      corpo: `
<dl><dt>Mestiere</dt><dd>Soldato, finché ha obbedito.</dd>
<dt>Frase più lunga registrata</dt><dd>Cinque parole.</dd></dl>
<p class="luogo">Dal verbale di congedo</p>
<p>— Avete ricevuto l'ordine?<br>— Sì.<br>— L'avete eseguito?<br>— È per questo che chiedete.<br>— Lo rifareste?<br>— Chiedetelo a chi manca.<br>— Dormite, la notte?<br>— A turni.<br>— Con chi fate i turni?<br>— Con me stesso.</p>
<p>Il verbale si chiude qui. L'ufficiale ha scritto «nulla da aggiungere» e poi ha chiesto il trasferimento.</p>
<aside>Chi camminò con lui scrive che faceva ridere, quando voleva. Succedeva sempre un istante prima che le cose peggiorassero. Con il tempo i suoi compagni impararono a preoccuparsi delle battute.</aside>` },

    { id: "selya", titolo: "Selya Orven", sotto: "dal quaderno di un'erborista", segnatura: "Quattro · III",
      stato: "aperta", tipo: "appunto",
      corpo: `
<p>Verso sera, una ragazza. Sangue dal naso, le mani che tremavano. Le ho chiesto da quanto. «Da poco», e se le è infilate nelle maniche.</p>
<p>Le ho dato l'infuso di sempre. L'ha annusato e ha detto che mancava la radice amara. È vero. Ce la metteva mia nonna, e non l'ho mai scritto da nessuna parte.</p>
<p>Il letto degli ospiti dà sul fiume. Ha preferito la sedia in cucina.</p>
<p>All'alba il bicchiere era lavato e la sedia al suo posto. Sul tavolo c'era il doppio di quello che chiedo.</p>
<p>Da allora la radice la rimetto.</p>
<aside>Ho tenuto il quaderno per la ricetta. La radice è amara davvero, ma il naso smette.</aside>` },

    { id: "daren", titolo: "Daren Holt", sotto: "fascicolo quarto", segnatura: "Quattro · IV",
      stato: "aperta", tipo: "fascicolo",
      corpo: `
<dl><dt>Età</dt><dd>Trentadue. I capelli ne dichiarano di più.</dd>
<dt>Mestiere</dt><dd>Veterano. Lo dice come altri dicono di essere vedovi.</dd>
<dt>Abitudini</dt><dd>Dice le cose una volta. Chi non ha sentito, peggio per lui.</dd>
<dt>Detto davanti a testimoni</dt><dd>«Chiamalo per nome. È l'ultima cosa che può portarsi dietro.»</dd></dl>
<p>Nel fascicolo compare tre volte un altro nome: Joren. La prima a inchiostro, la seconda a matita. La terza è un calco: era inciso nel legno di un tavolo d'osteria, con la punta di un coltello che Daren porta ancora.</p>
<aside>L'oste non fece mai piallare quel tavolo. Lasciò scritto che una volta l'anno qualcuno veniva, si sedeva lì, ordinava due bicchieri e ne beveva uno.</aside>` },

    { id: "quinto", titolo: "Fascicolo quinto", sotto: "intestazione mancante", segnatura: "Quattro · V",
      stato: "II", avviso: "I Quattro sono quattro, eppure i fascicoli sono cinque. Questo odora di fumo e di erba tagliata. Si consulta dopo il Libro Secondo." }
    ]},

  /* ---------------------------------------------------------- */
  { id: "ordine", posto: 6, nome: "L'Ordine",
    apre: { carte: 7, minuti: 3 },
    enigma: "Dietro questa c'è un Ordine intero. Non riceve chi è appena arrivato.",
    nota: "Sette candele, una per confratello. Una l'ho trovata accesa.",
    carte: [
    { id: "regola", titolo: "La Regola", sotto: "dell'Ordine della Sintassi Intatta", segnatura: "Ordine · I",
      stato: "aperta", tipo: "bando",
      corpo: `
<ol class="romani">
<li>Il mondo è stato detto prima di essere fatto. Noi custodiamo il modo in cui è stato detto.</li>
<li>Ogni parola tolta da una frase lascia un posto. Si vegli su quel posto: c'è chi lo cerca.</li>
<li>Chi trascrive non corregga. Se correggere è necessario, lo si faccia in tre e ad alta voce.</li>
<li>Nessuno pronunci per intero ciò che custodisce.</li>
<li>Dei Sigilli si tenga il conto. Del conto si taccia.</li>
<li>Chi sente rispondere posi la penna, esca dalla stanza e torni accompagnato.</li>
<li>L'ultimo che resta spenga le candele.</li>
</ol>
<aside>Accanto alla settima regola, un'altra mano ha scritto: <i>non ancora.</i></aside>` },

    { id: "confratelli", titolo: "Registro dei confratelli", sotto: "pagina finale", segnatura: "Ordine · II",
      stato: "aperta", tipo: "registro",
      corpo: `
<table><thead><tr><th>Nome</th><th>Ufficio</th><th>Annotazione</th></tr></thead><tbody>
<tr><td><s>Fratello Osmar</s></td><td>copista</td><td>vecchiaia</td></tr>
<tr><td><s>Sorella Ilde</s></td><td>voce del coro</td><td>ha risposto</td></tr>
<tr><td><s>Fratello Brann</s></td><td>custode delle chiavi</td><td>vecchiaia, dice lui</td></tr>
<tr><td><s>Sorella Sunniva</s></td><td>cartografa</td><td>partita per l'Abisso</td></tr>
<tr><td><s>Valeryan</s></td><td>studioso</td><td><span class="abraso">riga raschiata</span></td></tr>
<tr><td><s>Fratello Tolm</s></td><td>campanaro</td><td>ha contato tredici</td></tr>
<tr><td><span class="abraso">nome raschiato</span></td><td>archivista</td><td>presente</td></tr>
</tbody></table>
<p>Confratelli in vita alla chiusura del registro: uno.</p>
<aside>Chi ha firmato il conteggio ha raschiato il proprio nome. È l'unico che non riesco a trovare.</aside>` },

    { id: "lezione", titolo: "Lezione prima sulla Sintassi", sotto: "appunti di un novizio", segnatura: "Ordine · III",
      stato: "aperta", tipo: "appunto",
      corpo: `
<p>Il maestro ha scritto una frase sul muro, col carbone, e ci ha chiesto di guardare la porta dell'aula.</p>
<p class="svanire"><span>La porta è chiusa.</span><span>La porta è.</span><span>La porta.</span><span>La.</span></p>
<p>Toglieva una parola alla volta. Alla prima abbiamo riso. Alla seconda qualcuno si è voltato a controllare. Alla terza sentivamo l'aria del corridoio.</p>
<p>Un compagno ha chiesto che cosa sarebbe rimasto, tolta anche l'ultima. Il maestro ha posato il carbone e lo ha mandato a prendere la legna.</p>
<aside>L'aula esiste ancora. Entro dalla finestra.</aside>` },

    { id: "verbale", titolo: "Verbale dell'ultima seduta", sotto: "sottratto alla consultazione", segnatura: "Ordine · IV",
      stato: "mai", avviso: "Il verbale registra undici voci. Gli intervenuti, contati due volte all'ingresso, erano dieci." }
    ]},

  /* ---------------------------------------------------------- */
  { id: "gente", posto: 5, nome: "La Gente",
    apre: { carte: 0, minuti: 5 },
    enigma: "Dietro questa c'è gente comune: pane, lana, pesce. Non chiedono chi sei. Chiedono se hai un momento.",
    nota: "Qui non c'è niente di segreto. È la stanza che apro meno, e quella che mi manca di più.",
    carte: [
    { id: "forno", titolo: "I segni del pane", sotto: "dal quaderno di un fornaio", segnatura: "Gente · I",
      stato: "aperta", tipo: "registro",
      corpo: `
<p>Ogni casa porta la sua pasta al forno comune. Cotta si somiglia tutta, così il segno si fa prima, con un timbro di legno.</p>
<table><thead><tr><th>Segno</th><th>Casa</th><th>Nota</th></tr></thead><tbody>
<tr><td>due spighe</td><td>i Corvin</td><td>pagano in anticipo</td></tr>
<tr><td>il pettine</td><td>la vedova Ansel</td><td>porta tre pani, ne ritira due</td></tr>
<tr><td>mezza luna</td><td>i fratelli Toma</td><td>era intera, poi hanno litigato</td></tr>
<tr><td>l'altra mezza</td><td>i fratelli Toma</td><td>vengono a ore diverse</td></tr>
<tr><td>un pollice</td><td>chi non ha casa</td><td>non si fa pagare</td></tr>
</tbody></table>
<p>Quando muore il più vecchio della famiglia il timbro si rifà, con le lettere di chi viene dopo. Prima di allora non si tocca: porta male.</p>
<p>Mia figlia ha cominciato a intagliare martedì. Crede che io non l'abbia vista.</p>
<aside>Il terzo pane della vedova lo prendeva chi passava. In undici anni il quaderno non dice mai che sia avanzato.</aside>` },

    { id: "ronda", titolo: "Registro della ronda", sotto: "sei notti senza niente da segnalare", segnatura: "Gente · II",
      stato: "aperta", tipo: "appunto",
      corpo: `
<p><b>Prima notte.</b> Un garzone senza lume. Multa, cinque monete di rame. Ci mostra lo stoppino, che fuma ancora. La regola dice che se fuma si è appena spento. Niente multa.</p>
<p><b>Seconda notte.</b> Lo stesso garzone, lo stesso fumo. Niente multa.</p>
<p><b>Terza notte.</b> Lo abbiamo seguito. Quando ci sente arrivare accende, soffia e aspetta. Non c'è una regola che lo vieti.</p>
<p><b>Quarta notte.</b> Nebbia. Ci siamo multati tra noi.</p>
<p><b>Quinta notte.</b> Una ragazza con il lume acceso, in regola. Ci ha chiesto lei se andava tutto bene. Le abbiamo tenuto aperto il portone.</p>
<p><b>Sesta notte.</b> L'orefice domanda se ieri abbiamo visto qualcuno. Risposto: nessuno senza lume.</p>
<aside>La denuncia dell'orefice ce l'ho anch'io, dietro un'altra porta. Le date coincidono.</aside>` },

    { id: "cippo", titolo: "La pietra raddrizzata", sotto: "dal verbale di un consiglio di campagna", segnatura: "Gente · III",
      stato: "aperta", tipo: "fascicolo",
      corpo: `
<p>Sotto ogni pietra di confine i giurati seppelliscono i testimoni: cocci, carbone, gusci d'uovo, messi in una figura che conoscono solo loro. Una pietra si può spostare. I testimoni no.</p>
<p>Il sette del mese l'aratro di Berto ha buttato giù la terza pietra. Berto l'ha rimessa nel suo buco, da solo, ed è venuto a dirlo.</p>
<p>— È tornata dov'era?<br>— Sì.<br>— Chi lo dice?<br>— Io.<br>— E i testimoni?<br>— Non li ho toccati.<br>— Allora li hai visti.</p>
<p>Dieci monete d'argento, e non siede più in consiglio. Il consiglio lo ringrazia per l'onestà.</p>
<aside>Ho confrontato le mappe. La pietra di Berto era al suo posto. Quella accanto era sbagliata da quarant'anni, e nessuno era mai venuto a dirlo.</aside>` },

    { id: "mulino", titolo: "Per chi va al mulino", sotto: "foglietto cucito in una fodera", segnatura: "Gente · IV",
      stato: "aperta", tipo: "lettera",
      corpo: `
<p>Vai a piedi e da solo. Porta una cosa rotta: se ti fermano, sei lì per farla aggiustare.</p>
<p>Il male non dirlo a lei. Dillo alla macina, che fa rumore.</p>
<p>Quanto costa non si chiede, perché lei non può dirlo. Lascia quello che vuoi, perché lei non può rifiutarlo.</p>
<p>Mentre lavora mormora qualcosa. Tu canta, conta, pensa al tetto da rifare. Se senti le parole, a lei non servono più.</p>
<p>Quando torni di' che la cosa rotta era da buttare.</p>
<aside>Era cucito nella fodera di un elmo. Sul cuoio c'è il marchio delle guardie. Le stesse che venivano mandate a prendere quelle come lei.</aside>` },

    { id: "tenuti", titolo: "Il registro dei tenuti", sotto: "da un tempio sulla costa", segnatura: "Gente · V",
      stato: "aperta", tipo: "registro",
      corpo: `
<p>Chi annega non è morto: è tenuto. Si scrivono il nome e la barca, e a ogni marea lo si chiama.</p>
<table><thead><tr><th>Nome</th><th>Barca</th><th>Maree</th></tr></thead><tbody>
<tr><td>Tessa Orm</td><td>la Paziente</td><td>9.884</td></tr>
<tr><td>Nilo Varda</td><td>la Paziente</td><td>9.884</td></tr>
<tr><td>Ivo il Corto</td><td>Due Fratelli</td><td>3.530</td></tr>
<tr><td>Orso Lame</td><td>la Bugiarda</td><td>1.412, tornato</td></tr>
</tbody></table>
<p>Orso Lame è rientrato a piedi, dalla parte dei monti, due anni dopo, con la barba e un altro accento. Avevamo già la penna in mano per cancellarlo. Ha chiesto di no.</p>
<p>Da allora scende in spiaggia a ogni marea. Quando arriviamo al suo nome risponde: «Qui». Dice che gli altri, a sentirlo, potrebbero capire come si fa.</p>
<aside>Mi sono offerto di ricopiare il registro, che è rovinato dal sale. Mi hanno chiesto se so nuotare.</aside>` },

    { id: "soglie", titolo: "Il libro delle soglie", sotto: "tenuto da una levatrice", poi: "di Alba, levatrice", segnatura: "Gente · VI",
      stato: "aperta", tipo: "codice",
      corpo: `
<p>Una soglia si passa in un attimo. Le usanze servono a non passarla da soli.</p>`,
      pagine: [
      { titolo: "Nascere", sotto: "la prima notte", fregio: "nascere", corpo: `
<p>La prima notte un bambino ha già un nome, ma non si dice. Lo scrivo io su un foglietto, lo piego e lo infilo in una scarpa della madre. Se qualcuno chiede come si chiama, si risponde: «Sta arrivando».</p>
<p>La mattina si apre la porta e si ferma il primo che passa. Il nome lo legge lui, ad alta voce, perché un nome deve entrare in casa da fuori, come un ospite. Poi gli si danno pane e formaggio, e può andare.</p>
<p>L'anno scorso il primo che passò non sapeva leggere. Guardò il foglio, lo girò, lo rigirò. Poi guardò il bambino e disse: «Bello».</p>
<p>Bello adesso cammina.</p>
<aside>Il foglietto di solito si brucia. Questo era rimasto tra le pagine. C'è scritto Baldo. Ci era andato vicino.</aside>` },
      { titolo: "Chiedere", sotto: "il ceppo, la rete, il chiodo", fregio: "chiedere", corpo: `
<p>A chiedere a voce sono buoni tutti, e poi tocca rispondere a voce. Così si lascia una cosa davanti alla porta, di notte, e si aspetta la mattina.</p>
<dl><dt>Sui monti, un ceppo</dt><dd>Se la mattina è in casa, è sì. Se è ancora fuori, è no.</dd>
<dt>Sulla costa, una rete strappata</dt><dd>Se torna rammendata, è sì. Se torna com'era, è no.</dd>
<dt>Al Nord, un chiodo storto</dt><dd>Se torna dritto, è sì. Se non torna, serviva un chiodo.</dd></dl>
<p>Un ragazzo dei monti lasciò il ceppo davanti alla porta di una ragazza della costa. Faceva freddo, e lei lo bruciò. Lui lo prese per un sì.</p>
<p>Sono sposati da trent'anni. Lei dice ancora che voleva solo scaldarsi.</p>
<aside>Chi viene rifiutato torna prima di giorno a riprendersi il ceppo, così non lo sa nessuno. Lo sanno tutti.</aside>` },
      { titolo: "Sposarsi", sotto: "tre monete", fregio: "sposarsi", corpo: `
<p>La strada degli sposi va sbarrata. Una corda, un carro di traverso, tre bambini che si tengono per mano. Chi sbarra chiede un pedaggio, e gli sposi pagano. Una strada libera vuol dire che a nessuno dispiace vederli andare via.</p>
<p>Il resto cambia da un posto all'altro. Sui monti si annodano due fili di lana, uno per casa. Sulla costa si lega insieme una rete e la si cala: quello che viene su è il pranzo. Al Nord si forgia un coltello solo, e lo tiene chi resta.</p>
<p>Quando si sposò la figlia del mugnaio pioveva, e per strada non c'era nessuno. A metà trovarono suo padre seduto nel fango, con la corda sulle ginocchia.</p>
<p>«Tre monete», disse. Altro non gli riuscì.</p>
<aside>Ho i conti di quel mulino. Alla data c'è scritto: «Incassate tre monete. Non le spendo».</aside>` },
      { titolo: "Partire", sotto: "la pietra a faccia in giù", fregio: "partire", corpo: `
<p>In guerra va uno per focolare. Se in casa ce n'è uno solo, resta, ma tre vicini devono giurare che senza di lui il fuoco si spegne. È il giuramento falso più comune che io conosca. Non ho mai visto punire nessuno.</p>
<p>Chi parte si fa incidere prima la pietra. La si mette davanti alla porta, con il nome contro la terra. Se torna, resta dov'è e fa da gradino. Se non torna la si alza, la si veglia una notte in casa, e poi la si porta dove stanno le altre.</p>
<p>Al mio paese quasi tutti i gradini hanno un nome sotto. I bambini ci saltano sopra. Nessuno li sgrida.</p>
<aside>Sono andato a contare, in un paese di montagna. Trentuno gradini. E undici porte senza, tutte dalla stessa primavera.</aside>` },
      { titolo: "Fermarsi", sotto: "la tregua dei nomi", fregio: "fermarsi", corpo: `
<p>È la tregua dei nomi. Si legge ad alta voce, una volta per parte. La copio com'è.</p>
<ol>
<li>Comincia al tramonto e finisce quando il sole del giorno dopo è alto.</li>
<li>Si entra senza ferro. Il cucchiaio si può tenere.</li>
<li>Ognuno seppellisce chi si trova davanti, anche se non è dei suoi. Per questo bisogna chiedere i nomi.</li>
<li>Chi chiede un nome non chiede altro. Chi risponde non mente.</li>
<li>Se il nome non lo sa nessuno, si scrive quello che si vede. «Giovane. Mani da fornaio.»</li>
<li>Quando finisce, ognuno torna dalla sua parte. Nessuno è obbligato a ricominciare.</li>
</ol>
<aside>L'ultima frase è di un altro inchiostro. Nessuno l'ha mai cancellata.</aside>` },
      { titolo: "Tornare", sotto: "undici notti nel fienile", fregio: "tornare", corpo: `
<p>Chi torna dalla guerra non entra subito. Dorme fuori una notte per ogni persona che ha ucciso, e quelli di casa gli portano da mangiare. Non si chiede a che punto è.</p>
<p>Gli arcieri non possono sapere. Loro dormono fuori finché qualcuno non va a prenderli.</p>
<p>Mia madre tirava con l'arco. Rimase undici notti nel fienile, e a chi le portava la zuppa diceva che non aveva ancora finito di contare. La dodicesima uscì mio fratello, che aveva quattro anni. Le disse che era <em>lui</em> ad avere freddo.</p>
<p>Allora lei entrò, per scaldarlo.</p>
<aside>Il numero non lo controlla nessuno.</aside>` },
      { titolo: "I piccoli", sotto: "quelli che passano apposta", fregio: "piccoli", corpo: `
<p>Qualche volta la prima notte non passa.</p>
<p>Il foglietto c'è lo stesso. La mattina si apre la porta lo stesso, e il primo che passa legge il nome.</p>
<p>In ogni paese c'è qualcuno che quel giorno passa apposta. Da noi è il fornaio. Fa il giro largo dietro le case e arriva come uno che viene da lontano. Legge forte, che si senta fino in fondo alla strada. Poi prende il pane e il formaggio e li mangia tutti, lì in piedi.</p>
<p>Se era più grande, e aveva già un posto a tavola, il posto si apparecchia fino alla prima neve. Quella sera ci si siede un bambino dei vicini, e gli si dà il doppio.</p>
<p>La pietra è piccola. Il nome è intero.</p>
<aside>Qui non aggiungo niente.</aside>` },
      { titolo: "Morire", sotto: "i conti, finché c'è", fregio: "morire", corpo: `
<p>Per tre giorni, in quella casa, non si accende il fuoco. Cucinano i vicini, e non si può dire che è salato.</p>
<p>Prima di chiudere si chiede tre volte, ad alta voce, chi deve qualcosa al morto e a chi doveva qualcosa lui. Alla veglia di mio nonno uno che non conoscevamo disse che gli doveva una capra da quarant'anni. Uscì. Rientrò con la capra.</p>
<p>La pietra si mette dopo, quando la terra ha finito di scendere. Fino ad allora il nome lo tiene qualcuno: lo dice ogni sera, prima di dormire. Di solito tocca al più giovane, che se lo ricorderà più a lungo.</p>
<aside>La capra visse altri nove anni. La chiamarono Saldo.</aside>` }
      ],
      foglietto: { nome: "Alba", dietro: "Il mio. Nevicava, e non passò nessuno.",
        prima: "In fondo al libro c'è un foglietto ancora piegato. Io non posso aprirlo: qui ci abito. Tu invece sei di passaggio.",
        dopo: "Leggilo ad alta voce, basta una volta. Io vado a correggere il cartellino." } },

    { id: "taciuti", titolo: "Come ci si chiama", sotto: "negli ultimi cinque giorni dell'anno", segnatura: "Gente · Giorni Taciuti",
      stato: "aperta", festa: "taciuti", tipo: "appunto",
      corpo: `
<p>Dal primo dei cinque giorni i nomi dei vivi si mettono via. In casa si dice «tu». Al mercato, «tu del pane». Chi si sbaglia paga da bere a quelli che hanno sentito.</p>
<p>I nomi, in quei giorni, servono a chi non può più voltarsi. Si va alle pietre e si leggono ad alta voce, una per una, anche quelle di chi non ha lasciato nessuno. Se la pietra è consumata, si sta zitti il tempo che ci vorrebbe a dirlo.</p>
<p>Mia sorella è nata il terzo giorno. Per due giorni è stata «tu» e basta. Adesso ha sessant'anni, un nome e nove nipoti, e se per strada qualcuno grida «ehi, tu» si volta prima di tutti.</p>
<aside>Il mio nome, sui libri, non l'ho messo. In questi cinque giorni, finalmente, siamo pari.</aside>` },

    { id: "accensione", titolo: "Il fuoco degli altri", sotto: "lettera del primo giorno dell'anno", segnatura: "Gente · L'Accensione",
      stato: "aperta", festa: "accensione", tipo: "lettera",
      corpo: `
<p>Cara sorella,</p>
<p>quest'anno il fuoco è rimasto acceso da noi.</p>
<p>Sai com'è: la sera prima si spengono tutti i fuochi e se ne lascia uno, nella casa dove l'anno ha fatto più male. Poi vengono a prenderlo. Devono venire per forza, altrimenti restano al freddo.</p>
<p>Sono venuti. Anche Rocco, che non ci parlava dalla storia del muro. È rimasto sulla porta con la lanterna spenta, poi ha detto che fuori tirava vento e che era meglio aspettare un po'. Non tirava vento.</p>
<p>Di nostro padre non ha parlato nessuno. Però verso l'alba, dalla finestra, ho contato quaranta lumi che scendevano la strada, ed erano tutti nostri.</p>
<p class="firma">Neria</p>
<aside>Da molti anni, qui sotto, il fuoco me lo accendo da solo. Oggi sei sceso tu con una candela. Vale.</aside>` },

    { id: "reti", titolo: "Il primo pescato", sotto: "si legge sul molo, prima di uscire", segnatura: "Gente · Ritorno delle Reti",
      stato: "aperta", festa: "reti", tipo: "bando",
      corpo: `
<ol>
<li>Il primo pescato si rende intero. Il pesce più bello non si mette da parte: il mare ha visto.</li>
<li>Lo rende il più giovane a bordo. Se piange va bene lo stesso.</li>
<li>A chi esce non si chiede dove va. Si chiede se ha mangiato.</li>
<li>Gli uomini in mare non si contano. Si contano dopo, sulla spiaggia, toccandoli.</li>
<li>Una barca che ha perso qualcuno si può vendere, ma bisogna dirlo.</li>
<li>Chi ha avuto un anno cattivo rende lo stesso. Un pesce piccolo è un pesce.</li>
</ol>
<aside>Un anno ne resero uno solo, lungo un dito, perché era tutto quello che c'era. L'autunno dopo dovettero chiedere in prestito le ceste.</aside>` }
    ]},

  /* ---------------------------------------------------------- */
  { id: "sigilli", posto: 3, nome: "I Dieci",
    apre: { carte: 10, minuti: 5 },
    enigma: "Dieci sono loro, dieci le carte che devi avere letto. E un po' di pazienza, che non guasta.",
    nota: "Dieci chiodi, dieci Sigilli. Se il conto non ti torna, il panno lascialo dov'è.",
    carte: [
    { id: "tre", titolo: "La Guerra dei Tre", sotto: "come la si racconta ai bambini", segnatura: "Dieci · I",
      stato: "aperta", tipo: "frammento",
      corpo: `
<p>Prima dei nomi erano in tre, e fecero il mondo insieme. È l'ultima cosa su cui si siano trovati d'accordo.</p>
<p>La Fiamma voleva che ogni cosa cominciasse. L'Abissale voleva che ogni cosa restasse. Il Vuoto voleva che ogni cosa, finalmente, tacesse.</p>
<p>Nessuno dei tre era malvagio. Questa è la parte a cui i bambini non credono mai.</p>
<p>Si fecero guerra perché ognuno trovava insopportabile la gentilezza degli altri due. Durò mille anni. Alla fine il mondo stava in piedi per abitudine.</p>
<p>Per farli smettere servirono dieci chiodi. Noi li chiamiamo Sigilli.</p>
<aside>I bambini, a questo punto, chiedono sempre chi ha vinto. Io rispondo che hanno vinto loro. Poi controllo che la finestra sia chiusa.</aside>` },

    { id: "computo", titolo: "Computo dei Sigilli", sotto: "ripartizione", segnatura: "Dieci · II",
      stato: "aperta", tipo: "registro",
      corpo: `
<table><thead><tr><th>Dove</th><th>Quanti</th></tr></thead><tbody>
<tr><td>Haldren</td><td>5</td></tr>
<tr><td>Isola dell'Archivio</td><td>1</td></tr>
<tr><td>Abisso</td><td>2</td></tr>
<tr><td>Veshar</td><td>2</td></tr>
<tr class="somma"><td>Posti dopo la Guerra dei Tre</td><td>10</td></tr>
<tr><td>Ancora integri</td><td><span class="abraso">coperto</span></td></tr>
</tbody></table>
<aside>Quello dell'isola si sente, se appoggi l'orecchio al pavimento. Tieni conto che la cosa è reciproca.</aside>` },

    { id: "incompiuti", titolo: "Tre testimonianze", sotto: "sullo stesso animale", segnatura: "Dieci · III",
      stato: "aperta", tipo: "appunto",
      corpo: `
<p><b>Un'ostessa.</b> Un gatto grigio. È rimasto sulla soglia dal tramonto alla chiusura. Gli ho messo il latte. La mattina il latte c'era ancora, con la pelle intera sopra.</p>
<p><b>Un cacciatore.</b> Una lince, a dieci passi. Con quel freddo avrei dovuto vederle il fiato. Vedevo il mio.</p>
<p><b>Un bambino di sette anni.</b> Era il cane del nonno. Il nonno ha detto che il suo cane è morto. Allora gliel'ho detto anch'io, al cane. Ha inclinato la testa.</p>
<aside>Stessa sera, stessa strada. In un codice più vecchio di questa sala c'è una parola per loro: <i>Incompiuti</i>. Guardano, e altro non possono fare. Se ne incontri uno, saluta. Per quel che ne sappiamo, è l'unica cosa che gli succede.</aside>` },

    { id: "integri", titolo: "Quanti reggono", sotto: "conto aggiornato", segnatura: "Dieci · IV",
      stato: "III", avviso: "L'ultima correzione è recente e l'inchiostro è ancora umido. Si consulta dopo il Libro Terzo." }
    ]},

  /* ---------------------------------------------------------- */
  { id: "vuoto", posto: 4, nome: "Il Vuoto",
    apre: { carte: 16, minuti: 10 },
    enigma: "È alle tue spalle da quando sei entrato. Lascia che aspetti ancora: gli fa bene.",
    nota: "Leggi in fretta, e a bassa voce. Poi guarda da che parte cade l'ombra della candela.",
    carte: [
    { id: "fedeli", titolo: "Conta dei fedeli", sotto: "tre templi, una sola città di mare", segnatura: "Vuoto · I",
      stato: "aperta", tipo: "registro",
      corpo: `
<p>Presenze alla funzione del primo giorno dell'anno, contate dai custodi delle porte.</p>
<table><thead><tr><th>Anno</th><th>Fiamma</th><th>Abissale</th><th>Vuoto</th></tr></thead><tbody>
<tr><td>primo</td><td>212</td><td>340</td><td>9</td></tr>
<tr><td>secondo</td><td>187</td><td>338</td><td>14</td></tr>
<tr><td>terzo</td><td>120</td><td>341</td><td>60</td></tr>
<tr><td>quarto</td><td>74</td><td>335</td><td>171</td></tr>
<tr><td>quinto</td><td>31</td><td>339</td><td>402</td></tr>
</tbody></table>
<p>La sacerdotessa della Fiamma ha chiesto al collega del Vuoto quale fosse il segreto. Lui, che è una persona cortese, ci ha pensato.</p>
<p>«Nessun segreto. Voi pregate. Da noi, ogni tanto, qualcuno risponde.»</p>
<aside>Quelli dell'Abissale non si sono preoccupati. A chi se ne va non dicono addio: dicono che il mare ha pazienza.</aside>` },

    { id: "lunare", titolo: "Il testo lunare", sotto: "cifrato", segnatura: "Vuoto · II",
      stato: "aperta", tipo: "frammento",
      corpo: `
<p class="cifra">LN BBRVP OQQ EZVSBG<br>GIVMEFTD GNQ DIG SIU NVL G QSUOBMMZE</p>
<div class="lune" role="img" aria-label="Sette fasi lunari: crescono da uno a quattro quarti, poi calano da tre a uno"><i data-q="1"></i><i data-q="2"></i><i data-q="3"></i><i data-q="4"></i><i data-q="3"></i><i data-q="2"></i><i data-q="1"></i></div>
<p>Chi l'ha scritto usava l'alfabeto di casa nostra, ventuno lettere, senza forestiere. Ha spinto avanti ogni lettera quanto gli diceva la luna, e finita la settima luna ha ricominciato dalla prima.</p>
<p>Per leggere basta tornare indietro.</p>
<aside>Ti do la prima parola, perché ho visto gente perderci la notte: IL. Il resto è tuo.</aside>` },

    { id: "voce", titolo: "Trascrizione", sotto: "di una voce", segnatura: "Vuoto · III",
      stato: "aperta", tipo: "voce",
      corpo: `
<p>Hai portato un lume.</p>
<p>Gentile.</p>
<p>Mettilo giù.</p>
<p>Più vicino.</p>
<p>Ecco.</p>
<p>Adesso guarda l'ombra che fai</p>
<p>e dimmi chi dei due</p>
<p>si è mosso per primo.</p>` },

    { id: "invito", titolo: "L'invito", sotto: "quattordici pagine, due enigmi, una scelta", segnatura: "Vuoto · IV",
      stato: "mai", avviso: "Un invito va consegnato a mano. Quando sarà il momento, l'Archivio lo annuncerà." }
    ]},

  /* ---------------------------------------------------------- */
  { id: "ultima", posto: 0, nome: "L'Ultima Porta", ultima: true,
    apre: { carte: "tutte", minuti: 30 },
    enigma: "Vuole tutto: ogni carta aperta sui tavoli, mezz'ora del tuo tempo e tre frasi. I faldoni no, quelli sono per chi resta. Le frasi non sono qui. Sono nei libri, una per ciascuno.",
    carte: [] }
  ],

  /* Che cosa si legge quando una frase viene riconosciuta (le carte vere stanno, cifrate, in sigilli.js) */
  frasi: { I: "Libro Primo", II: "Libro Secondo", III: "Libro Terzo" }
};
