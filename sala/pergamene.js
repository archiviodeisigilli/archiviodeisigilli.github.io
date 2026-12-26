/* ============================================================
   L'ARCHIVIO DEI SIGILLI — i faldoni
   Quindici fasci di carte legate con lo spago, sei carte ciascuno.
   Stanno sui tavoli delle stanze, sotto le carte principali, e si
   slegano leggendo: il primo di una stanza quando si sono lette le
   carte che ha sopra, i successivi quando si è letto quasi tutto quello prima.
   Per cambiare un testo basta cambiare "corpo".
   Una carta nuova va aggiunta anche in fondo a "ordine", mai in mezzo.
   ============================================================ */
window.ARCHIVIO.faldoni = [

/* ============================ CARTE ============================ */
{ id: "valichi", porta: "carte", nome: "Dai Valichi", nota: "Carte di gente che passa. Le montagne non firmano niente.", carte: [

{ id: "dogana", titolo: "Registro del passo centrale", sotto: "sei passaggi, un giorno di sole", tipo: "registro", corpo: `
<table><thead><tr><th>Chi</th><th>Porta</th><th>Dichiara</th></tr></thead><tbody>
<tr><td>due mercanti</td><td>quaranta balle di lana</td><td>lana</td></tr>
<tr><td>una vedova</td><td>una cassa chiusa</td><td>«mio marito»</td></tr>
<tr><td>un liutaio</td><td>un liuto senza corde</td><td>che lo suona lo stesso</td></tr>
<tr><td>tre fratelli</td><td>un asino</td><td>che è di uno solo, e litigano su quale</td></tr>
<tr><td>un ragazzo</td><td>niente</td><td>«è la prima volta»</td></tr>
<tr><td>un uomo con la barba</td><td>niente. È bagnato fradicio</td><td>niente</td></tr>
</tbody></table>
<p>All'ultimo ho chiesto da dove venisse. Dal mare, ha detto. Gli ho fatto notare che stava scendendo dalla cima. Ci ha pensato anche lui.</p>
<p>Gli ho toccato la manica e mi sono leccato il dito: sale. Pedaggio non riscosso. Gli ho dato una coperta.</p>
<aside>Dietro un'altra porta c'è il registro di un tempio sulla costa. Guarda la quarta riga.</aside>` },

{ id: "corriere", titolo: "Consegne", sotto: "dalla bisaccia di un corriere", tipo: "registro", corpo: `
<table><thead><tr><th>Per chi</th><th>Dove</th><th>Esito</th></tr></thead><tbody>
<tr><td>il mugnaio</td><td>al guado</td><td>consegnata. Me l'ha fatta leggere. Auguri</td></tr>
<tr><td>Sira, tintora</td><td>sotto i portici</td><td>consegnata. L'ha annusata e l'ha messa via</td></tr>
<tr><td>chi dormiva nel terzo letto</td><td>locanda del passo</td><td>consegnata al terzo letto</td></tr>
<tr><td>«al più onesto»</td><td>Veld</td><td>rifiutata da nove persone</td></tr>
<tr><td>la casa col melo</td><td>Brannel</td><td>nessuna casa col melo</td></tr>
</tbody></table>
<p>Per l'ultima ho fatto il giro del borgo tre volte. Di meli non ce n'è. C'è una casa con un ceppo in mezzo al cortile, ma un ceppo non è un melo, e io sono pagato per consegnare, non per indovinare.</p>
<p>La porto avanti. Qualcuno la conoscerà.</p>
<aside>Tienila a mente, la casa col melo. Quella lettera ha girato più di me.</aside>` },

{ id: "pane-filo", titolo: "Pane, filo, moneta", sotto: "una guida, a chi attraversa", tipo: "appunto", corpo: `
<p>Al primo mucchio di sassi si lascia un pezzo di pane. Al secondo un filo, tirato via dal proprio mantello e non da quello di un altro. In cima una moneta. Va bene anche di rame.</p>
<p>Perché, non lo so. Mio padre non lo sapeva e gli dava fastidio che glielo chiedessi.</p>
<p>Una volta ho portato su un uomo istruito, che mi ha spiegato che era una superstizione. Non ha lasciato niente. È arrivato dall'altra parte sano e in orario.</p>
<p>Dopo un mese è tornato a cercarmi e mi ha chiesto di riaccompagnarlo in cima. In tasca aveva un pane intero. Gli ho domandato che cosa gli fosse successo.</p>
<p>«Niente», ha detto. «È da allora che non mi succede niente.»</p>` },

{ id: "di-qua", titolo: "Reclamo al cartografo", sotto: "da un villaggio messo dalla parte sbagliata", tipo: "lettera", corpo: `
<p class="luogo">A chi disegna le carte</p>
<p>Sulla vostra carta siamo di là dal fiume. Siamo di qua. Siamo sempre stati di qua.</p>
<p>All'inizio abbiamo riso. Poi sono venuti a chiederci le tasse quelli di là, che hanno la carta. Noi abbiamo mostrato il fiume. Loro hanno mostrato la carta.</p>
<p>Vi chiediamo di correggere. Se costa troppo, diteci almeno quando dobbiamo trasferirci, perché abbiamo quaranta vacche e bisogna partire prima del gelo.</p>
<p class="firma">quelli del guado</p>
<aside>La carta fu corretta. Nella copia nuova il villaggio è di qua, e il fiume gli passa attorno due volte. Il cartografo voleva stare tranquillo.</aside>` },

{ id: "rifugio", titolo: "Undici giorni al rifugio", sotto: "quaderno del custode, passo a ovest", tipo: "appunto", corpo: `
<p><b>Primo.</b> Vento da nord.<br><b>Secondo.</b> Vento.<br><b>Terzo.</b> Neve fino al davanzale. Ho finito il libro.<br><b>Quarto.</b> Neve fino alla maniglia. Ho ricominciato il libro.<br><b>Quinto.</b> Ho trovato un errore a pagina nove.<br><b>Sesto.</b> Silenzio. La neve è sopra il tetto. Dentro si sta bene.<br><b>Settimo.</b> Hanno bussato.<br><b>Ottavo.</b> Ho pensato a come si fa a bussare a una porta che ha due uomini di neve davanti.<br><b>Nono.</b> Bussano ancora, da gente educata. Viene dal tetto.<br><b>Decimo.</b> Ho gridato «avanti» su per il comignolo. Hanno ringraziato.<br><b>Undicesimo.</b> Sole. Davanti alla porta la neve è intatta. Sul tetto no. Manca la legna che tenevo lassù, e accanto al comignolo c'è un formaggio.</p>
<aside>Sui monti si paga così, e il resto non lo chiede nessuno. L'errore a pagina nove c'è: ho una copia dello stesso libro.</aside>` },

{ id: "tariffe", titolo: "Tariffe del passo", sotto: "si paga in rame, salvo dove detto", tipo: "bando", corpo: `
<table><thead><tr><th>Passa</th><th>Paga</th></tr></thead><tbody>
<tr><td>un uomo a piedi</td><td>una moneta</td></tr>
<tr><td>un uomo a cavallo</td><td>tre</td></tr>
<tr><td>un cavallo senza uomo</td><td>niente, ma si avvisa qualcuno</td></tr>
<tr><td>un gregge</td><td>un formaggio</td></tr>
<tr><td>una sposa</td><td>niente. Lo sposo, doppio</td></tr>
<tr><td>un suonatore</td><td>una canzone. Se è brutta, due</td></tr>
<tr><td>chi porta notizie</td><td>niente, ma le dice prima a noi</td></tr>
<tr><td>un morto</td><td>niente, e nemmeno chi lo porta</td></tr>
<tr><td>la moneta per la montagna</td><td>quella non è nostra</td></tr>
</tbody></table>
<p>Chi sostiene di avere già pagato paga di nuovo, e poi ne parliamo.</p>
<aside>Ho letto i conti del passo, anno per anno. Le monete lasciate sui sassi non compaiono mai, nemmeno negli inverni di fame.</aside>` }
]},

{ id: "costa", porta: "carte", nome: "Dalla costa", nota: "Sanno di sale. Non leccarti le dita per girare i fogli.", carte: [

{ id: "carico", titolo: "Il carico di Sorella Sunniva", sotto: "molo vecchio, la mattina della partenza", tipo: "registro", corpo: `
<table><thead><tr><th>Che cosa</th><th>Quanto</th></tr></thead><tbody>
<tr><td>corda</td><td>quattrocento passi</td></tr>
<tr><td>piombo</td><td>sei pesi</td></tr>
<tr><td>inchiostro</td><td>nove boccette</td></tr>
<tr><td>gallette</td><td>per quaranta giorni</td></tr>
<tr><td>carta</td><td>molta</td></tr>
<tr><td>carta cucita nella tela cerata</td><td>un foglio, «per ultimo»</td></tr>
<tr><td>sedie</td><td>una</td></tr>
</tbody></table>
<p>Le ho chiesto della sedia. Ha risposto che laggiù non ne ha mai lasciata una nessuno, e che prima o poi arriverà qualcun altro, stanco.</p>
<p>Per il ritorno non ha ordinato niente. Ho pensato a una dimenticanza e ho aggiunto quaranta giorni di gallette a spese mie.</p>
<p class="firma">il magazziniere</p>
<aside>Sulla carta generale il suo viaggio finisce in una spirale. Mi consola sapere che c'era di che mangiare.</aside>` },

{ id: "onde", titolo: "Per contare le onde", sotto: "canto di remo, con le istruzioni", tipo: "frammento", corpo: `
<p>Una la manda il vento,<br>due la manda la riva,<br>tre la manda chi dorme,<br>quattro la barca arriva.</p>
<p>Cinque per chi è rimasto,<br>sei per chi tiene a mente,<br>sette non la contare,<br>otto non porta niente.</p>
<p>Si canta a voce bassa, una riga per remata. Otto righe fanno cento passi d'acqua, con mare calmo. Con mare grosso si canta più forte e si conta lo stesso.</p>
<p>Alla settima si tace e si rema. Chi la canta paga da bere al primo porto.</p>
<aside>Hanno misurato il mare così, fino al punto in cui i rematori hanno smesso di cantare. La carta di Nharven, che ti sembra tanto seria, è stata fatta a voce.</aside>` },

{ id: "relitto", titolo: "Relitto da levante", sotto: "quello che ha portato la tempesta", tipo: "registro", corpo: `
<p>Nave grande, chiglia larga, nessuno a bordo. Si elenca.</p>
<table><thead><tr><th>Oggetto</th><th>Che cosa pensiamo che sia</th></tr></thead><tbody>
<tr><td>uno scudo con dipinta una lepre</td><td>uno scherzo</td></tr>
<tr><td>altri undici scudi con dipinta una lepre</td><td>una cosa seria</td></tr>
<tr><td>una sella con sei cinghie</td><td>per un animale che non conosciamo</td></tr>
<tr><td>un collare d'argento, misura da topo</td><td>come sopra</td></tr>
<tr><td>una cassetta foderata di seta, con dentro un artiglio</td><td>stava dove noi mettiamo gli dèi</td></tr>
<tr><td>un tamburo</td><td>un tamburo</td></tr>
</tbody></table>
<p>Simboli di dèi: nessuno. Abbiamo cercato due volte, perché il sacerdote non ci credeva.</p>
<aside>Direi Veshar, ma non posso provarlo. Laggiù, si racconta, non pregano: tengono d'occhio gli animali. Che cosa abbia fatto la lepre per meritarsi dodici scudi, vorrei proprio saperlo.</aside>` },

{ id: "pugno", titolo: "Un pugno di sale", sotto: "decisione del capo del mercato", tipo: "fascicolo", corpo: `
<p>Il sale si vende a pugni, e il pugno è sempre stato quello di chi vende.</p>
<p>Gisco si lamenta che da tre mercati Oreste, il salinaro, al banco manda la figlia. La figlia ha otto anni.</p>
<p>Si è misurato. Il pugno della bambina sta due volte in quello del padre, e avanza il posto per un'oliva.</p>
<p>Oreste dice che la bambina deve imparare il mestiere. Gisco dice che lo sa già.</p>
<p>Si decide così: la bambina può vendere, ma a riempire la mano sarà chi compra.</p>
<p>Al mercato seguente Gisco si è presentato con lo zio, che fa il fabbro.</p>
<aside>Da lì viene il pugno di legno che si usa ancora sulla costa. Misura media, nessuna parentela.</aside>` },

{ id: "errata", titolo: "Errata", sotto: "foglio aggiunto a una carta del Mare Taciuto", tipo: "appunto", corpo: `
<table><thead><tr><th>Dove si legge</th><th>Si legga</th></tr></thead><tbody>
<tr><td>guado</td><td>no</td></tr>
<tr><td>acqua dolce</td><td>acqua</td></tr>
<tr><td>porto sicuro</td><td>porto</td></tr>
<tr><td>fondale sabbioso</td><td>fondale non trovato</td></tr>
<tr><td>isola disabitata, a nord</td><td>disabitata da uomini</td></tr>
<tr><td>qui si può dormire</td><td>in due, uno per volta</td></tr>
<tr><td>scoglio</td><td>si è alzato in volo. Girare al largo</td></tr>
</tbody></table>
<p>Il cartografo ringrazia chi gli ha segnalato gli errori e si scusa con le famiglie degli altri.</p>
<aside>È il documento più onesto che possiedo. Ne tengo una copia appesa dove scrivo.</aside>` },

{ id: "quanto-manca", titolo: "Quanto manca", sotto: "distanze, come le dice la gente", tipo: "registro", corpo: `
<table><thead><tr><th>Da dove a dove</th><th>Quanto</th></tr></thead><tbody>
<tr><td>dal pozzo a casa</td><td>una canzone corta</td></tr>
<tr><td>dal mulino al paese</td><td>una lite, se si è in due</td></tr>
<tr><td>dal paese alla costa</td><td>due notti e un paio di scarpe</td></tr>
<tr><td>dalla costa all'isola</td><td>finché smettono i gabbiani</td></tr>
<tr><td>dal campo alla pietra di mio fratello</td><td>dipende dal giorno</td></tr>
</tbody></table>
<p>Ho fatto la domanda a quarantuno persone. Nessuna ha risposto in passi.</p>
<p>Allora ho camminato con tutte, contando i passi per conto mio. Hanno ragione loro.</p>
<p class="firma">uno che fa le carte</p>` }
]},

/* ========================== LINDHAVEN ========================== */
{ id: "arrivo", porta: "lindhaven", nome: "Posta in arrivo", nota: "Lettere spedite a una città gentile. Rispondevano sempre.", carte: [

{ id: "fermo-posta", titolo: "Fermo posta", sotto: "dal banco delle lettere", tipo: "appunto", corpo: `
<p><b>Lunedì.</b> Arrivata una lettera per «la casa col melo». Viene da Brannel, dove non l'hanno voluta. In città non risultano meli.</p>
<p><b>Martedì.</b> Esposto l'avviso.</p>
<p><b>Mercoledì.</b> Si è presentata una donna. Dice che il melo ce l'ha. Le ho chiesto dove. «In fondo alla via.» In fondo alla via c'è un muro.</p>
<p><b>Giovedì.</b> In fondo alla via c'è un melo. È carico. Le mele hanno tutte la stessa macchia, dallo stesso lato.</p>
<p><b>Venerdì.</b> La donna è venuta per la lettera. L'ha tenuta un momento contro l'orecchio e me l'ha resa. «Non è per noi», ha detto. «Però grazie del melo.»</p>
<aside>La lettera ripartì il sabato. Di quelle mele me n'era arrivata una, in un barattolo. Adesso nel barattolo c'è un dito di cenere.</aside>` },

{ id: "preventivo", titolo: "Preventivo", sotto: "di un capomastro chiamato per le mura", tipo: "lettera", corpo: `
<p>Mi avete chiesto quanto costa riparare le mura. Ho fatto tutto il giro con la mano sulla pietra. Un muro si ripara dalle giunture, e giunture non ne ho trovate.</p>
<p>Ho provato con lo scalpello, piano. Il segno l'ho fatto, l'ho visto. Mi sono chinato a prendere il gesso per marcarlo e, quando ho rialzato la testa, devo avere guardato nel punto sbagliato.</p>
<p>Un prezzo non ve lo posso fare. Vi segno una giornata, il viaggio e uno scalpello, che ha perso il filo.</p>
<p>Se trovate chi le ha costruite, mi piacerebbe imparare.</p>
<p class="firma">Ugo, capomastro</p>
<aside>Pagarono tutto. Al posto dello scalpello rovinato gliene mandarono uno nuovo, identico, con il manico già consumato dalla sua mano.</aside>` },

{ id: "spettacolo", titolo: "Dopo lo spettacolo", sotto: "una compagnia di giro scrive alla Cancelleria", tipo: "lettera", corpo: `
<p>Egregi signori, grazie dell'accoglienza. La paga era giusta, il palco solido, e nessuno ci ha tirato niente.</p>
<p>Vi scriviamo per dirvi che l'anno prossimo non veniamo.</p>
<p>Alla battuta dell'oca avete riso tutti insieme, e avete smesso tutti insieme. Beppe, che fa l'oca da vent'anni, è rimasto con un'ala in aria. Dice che non sentiva scricchiolare nemmeno il palco.</p>
<p>La sera dopo, per prova, ha detto la battuta al contrario. Avete riso nello stesso punto.</p>
<p>A noi va bene anche chi si annoia. Ci basta un bambino che piange, o uno che tossisce. Fateci sapere, se arriva qualcuno così.</p>
<aside>La Cancelleria rispose con molto garbo. Per l'anno seguente si impegnava a far tossire qualcuno.</aside>` },

{ id: "temi", titolo: "Ventiquattro temi", sotto: "una maestra di passaggio chiede consiglio", tipo: "appunto", corpo: `
<p>Titolo assegnato: <i>La mia casa</i>. Consegnati ventiquattro.</p>
<p>Ventitré sono uguali. Le stesse parole, la stessa grafia, la stessa macchia d'inchiostro sotto «finestra». Ho pensato che avessero copiato e li ho separati, un banco sì e uno no. Ho dato un altro titolo: <i>Il mio gatto</i>. Ventitré gatti grigi che dormono sul terzo gradino.</p>
<p>Il ventiquattresimo è del figlio di un carrettiere, qui da un mese. «La mia casa a le ruote e il gatto è scapato.» Nove errori in una pagina.</p>
<p>Non so che voto dare agli altri.</p>
<aside>Al ventiquattresimo diede il massimo. Agli altri non diede niente, e nessuno le chiese perché. Partì prima di sera, sul carro del carrettiere.</aside>` },

{ id: "affitto", titolo: "Stanza in affitto", sotto: "contratto, in due copie", tipo: "bando", corpo: `
<ol>
<li>La stanza è al secondo piano. Ha un letto, un tavolo e una finestra.</li>
<li>La finestra dà sulla via. Quale via dipende dai giorni.</li>
<li>I rumori nel muro sono compresi nel prezzo.</li>
<li>L'inquilino dice il proprio nome al padrone di casa. Il padrone di casa lo sa già, ma tiene alla forma.</li>
<li>I mobili non si spostano. Se una mattina risultano spostati, si lasciano come sono.</li>
<li>La chiave è una. Chi dice di averne un'altra non è l'inquilino.</li>
<li>Per andarsene basta volerlo. È capitato di rado.</li>
</ol>
<aside>Sulla copia dell'inquilino c'è una firma. Su quella del padrone ce ne sono due, della stessa mano. La seconda ha la data del mese dopo la partenza.</aside>` },

{ id: "candele-rese", titolo: "Candele rese", sotto: "risponde il ceraiolo", tipo: "lettera", corpo: `
<p>Mi avete rimandato cento candele perché pendono.</p>
<p>Le ho messe in fila sul banco, con la squadra. Dritte. Le ho accese, e dritta era anche la fiamma. Allora le ho caricate sul carro e ve le ho riportate di persona, così le guardavamo insieme.</p>
<p>Nella vostra sala le ho accese di nuovo. Pendevano tutte e cento, verso di me.</p>
<p>Ho fatto due passi a destra, e sono venute a destra. Il vostro incaricato mi ha chiesto se adesso capivo il difetto.</p>
<p>Le candele ve le lascio, i soldi ve li rendo. Di fuoco ne so abbastanza da non volerne sapere altro.</p>
<aside>Nei conti del ceraiolo, da quel giorno, c'è una candela al mese segnata «per me». Voleva essere sicuro che a casa sua stessero ancora dritte.</aside>` }
]},

{ id: "uscita", porta: "lindhaven", nome: "Posta in uscita", nota: "Queste invece partirono da lì. Guarda come si accorciano.", carte: [

{ id: "quattro-lettere", titolo: "Quattro lettere a una madre", sotto: "in sette mesi", tipo: "lettera", corpo: `
<p class="luogo">La prima</p>
<p>Mamma, siamo arrivati! Pietro ha già trovato lavoro e io ho già trovato da ridire sul letto. Il pane costa il doppio. Qui nessuno corre e nessuno impreca, e di fronte a noi c'è un uomo che scarica farina da un carro vuoto. Ti ci abitui. Mandami i semi di finocchio, che qui non sanno che cosa sono.</p>
<p class="luogo">La seconda</p>
<p>Mamma, i semi sono arrivati. Li ho piantati, ma non spuntano. È tutto molto ordinato. Pietro la sera si addormenta a tavola, e la mattina faccio fatica a svegliarlo.</p>
<p class="luogo">La terza</p>
<p>Mamma, stiamo bene. Pietro dorme. Ti scrivo per restare sveglia io.</p>
<p class="luogo">La quarta</p>
<p>Gentile signora, stanno bene. Dormono.</p>
<aside>Le prime tre sono della figlia. La quarta è scritta così bene che le lettere sembrano uscite da uno stampo. La madre partì il giorno in cui la ricevette. Ai Valichi se la ricordavano: un bastone, un sacchetto di semi e nessuna intenzione di fermarsi a dormire.</aside>` },

{ id: "conta", titolo: "Conta per giocare", sotto: "sentita in un cortile", tipo: "frammento", corpo: `
<p>Sedici passi dal forno al portone,<br>sedici passi per ritornare.<br>Prima la testa, poi gli occhi, piano:<br>chi perde il conto deve restare.</p>
<p>Si gioca in fila, uno dietro l'altro, con un pane in mano. Chi fa un passo in più o uno in meno esce.</p>
<p>Li ho guardati per un pomeriggio intero. Non è uscito nessuno.</p>
<aside>Ho provato a insegnarla ai bambini del mio paese. Al quinto passo erano tutti per terra e il pane era finito. Hanno detto che è un gioco stupido e sono andati a tirare sassi. Mi sono sentito molto meglio.</aside>` },

{ id: "trovati", titolo: "Oggetti trovati", sotto: "cassa della porta di mezzogiorno", tipo: "registro", corpo: `
<table><thead><tr><th>Oggetto</th><th>Dove</th><th>Reso a</th></tr></thead><tbody>
<tr><td>una scarpa sinistra</td><td>via dei Mercanti</td><td>nessuno</td></tr>
<tr><td>altre tredici, sinistre, consumate nello stesso punto</td><td>via dei Mercanti</td><td>nessuno</td></tr>
<tr><td>una chiave</td><td>nella serratura del forno</td><td>non è del forno</td></tr>
<tr><td>un cappello</td><td>appeso a un chiodo che ieri non c'era</td><td>in attesa</td></tr>
<tr><td>un nome, cucito in una giacca</td><td>sotto una panca</td><td>la giacca l'hanno ritirata, il nome no</td></tr>
<tr><td>un cane</td><td>al portone</td><td>al padrone, che dice che il suo abbaiava</td></tr>
<tr><td>una culla</td><td>in piazza, di mattina</td><td>al magazzino, con le altre</td></tr>
</tbody></table>
<p>Si prega di ritirare entro l'anno.</p>
<aside>Le quattordici destre non sono mai state segnalate da nessuno.</aside>` },

{ id: "misure", titolo: "Misure", sotto: "dal quaderno di un sarto", tipo: "appunto", corpo: `
<p>In trent'anni non ho mai visto un uomo dritto. C'è chi ha una spalla che cade, chi un braccio che tira. Il mestiere sta lì: si cuce storto perché sembri dritto.</p>
<p>Qui ho preso le misure a undici clienti. Spalle, due palmi e mezzo. Spalle, due palmi e mezzo. Al quarto ho smesso di scriverlo. All'undicesimo ho smesso di misurare.</p>
<p>Undici giacche con un cartamodello solo, e stanno bene a tutti. In una settimana ho guadagnato quanto in un anno.</p>
<p>Con la stoffa avanzata ne ho fatta una per me, sullo stesso cartamodello. Mi tira a sinistra, dove la spalla mi cade da quando ero ragazzo.</p>
<p>Mai stato così contento di una giacca sbagliata. Domani parto.</p>
<aside>La giacca l'ha tenuta. Alla fine di ogni anno si riprendeva le misure da solo, e la spalla cadeva ancora: mezzo dito in più, di solito.</aside>` },

{ id: "chi-parte", titolo: "Chi parte", sotto: "domande alla porta, ultimo foglio", tipo: "fascicolo", corpo: `
<p>— Nome?<br>— Lo sta già scrivendo.<br>— È per la forma.<br>— Chi gliel'ha detto?<br>— Motivo della partenza?<br>— Si sposa mia sorella.<br>— Lascia qualcosa?<br>— No.<br>— È sicura?<br>— Ho guardato due volte.<br>— Guardi una terza.</p>
<p>La viaggiatrice ha guardato. È uscita all'ora nona, con il suo sacco e l'aria di chi ha dimenticato una pentola sul fuoco.</p>
<p>Presenza: in sospeso.</p>
<aside>Si chiamava Livia, e al matrimonio arrivò in tempo. L'invito è finito tra queste carte: «Vieni presto, che se no mi commuovo da sola». Sul registro della porta, anni dopo, alla riga di Livia c'è ancora scritto: presente.</aside>` },

{ id: "uccelli", titolo: "Rapporto sugli uccelli", sotto: "di uno che li conta per passione", tipo: "appunto", corpo: `
<p>Le rondini passano sopra la città, mai sotto i centoventi passi di altezza. A quel punto girano, tutte, e quella davanti non avvisa quella dietro.</p>
<p>Sui tetti, niente: né corvi né passeri. Ho lasciato del pane. Dopo nove giorni c'è ancora, e non lo ha voluto nemmeno la muffa.</p>
<p>Un nido l'ho trovato, su un camino. Rotondo, pulito, vuoto. Ho misurato i rametti. Sono tutti lunghi uguali.</p>
<p>Nel registro ho scritto: uccelli, nessuno. Nidi, uno.</p>
<aside>Il camino, annota più sotto, non aveva mai fumato. Qualcuno doveva avere sentito dire che sui camini ci stanno i nidi.</aside>` }
]},

/* =========================== QUATTRO =========================== */
{ id: "visti", porta: "quattro", nome: "Visti da fuori", nota: "Gente che li ha incrociati per un'ora. A volte basta.", carte: [

{ id: "serrature", titolo: "Posta nella serratura", sotto: "un fabbro tiene il conto", tipo: "appunto", corpo: `
<p>Dopo la faccenda dell'orefice ho cominciato a lasciare un foglietto dentro le serrature nuove. C'era scritto: «E questa?»</p>
<p>La prima risposta è arrivata dopo un mese, piegata sottile. «Meglio. La molla è pigra.» Ho cambiato la molla.</p>
<p>La seconda: «Buona. Il cane però dorme.» Non faccio cani. L'ho riferito al cliente.</p>
<p>Per la terza ho aspettato un anno. Era la mia migliore, sette mandate, ci avevo perso il sonno. «Questa no. Bravo.»</p>
<p>Il foglietto l'ho appeso in bottega. A chi chiede dico che è di una collega.</p>
<aside>Secondo le mie date fu una delle ultime che provò: poco dopo Eryn Vale smise di rubare per vivere. Mi piace pensare che c'entri un lavoro fatto bene. Altre carte dicono che c'entrava una persona.</aside>` },

{ id: "bracciante", titolo: "Paga di un bracciante", sotto: "dai conti di una fattoria", tipo: "registro", corpo: `
<table><thead><tr><th>Giorno</th><th>Lavoro</th><th>Detto</th></tr></thead><tbody>
<tr><td>primo</td><td>fieno</td><td>«Dove lo metto.»</td></tr>
<tr><td>secondo</td><td>fieno</td><td>niente</td></tr>
<tr><td>terzo</td><td>fieno. Ha raddrizzato il cancello</td><td>«Cigolava.»</td></tr>
<tr><td>quarto</td><td>tetto del fienile, senza che nessuno glielo chiedesse</td><td>«Piove.»</td></tr>
<tr><td>quinto</td><td>nessuno: pioveva</td><td>niente</td></tr>
</tbody></table>
<p>Il quarto giorno il cielo era pulito. L'ho guardato, ho guardato lui, e l'ho lasciato fare perché costava meno che discutere.</p>
<p>Si pagano cinque giornate e un cancello. Il fieno è asciutto. Mia moglie gli ha chiesto se avesse famiglia. «Ci sto lavorando.»</p>
<aside>Otto parole in cinque giorni. Per Tovan Merrow, un periodo loquace.</aside>` },

{ id: "traghetto", titolo: "Un passaggio pagato", sotto: "dal libro di una traghettatrice", tipo: "appunto", corpo: `
<p>Una ragazza, sola. Mi ha dato la moneta e non è salita.</p>
<p>Ho tenuto la barca contro la riva. L'acqua era bassa, si vedeva il fondo. Lei guardava la corda, il fiume no. Le ho detto che in ventidue anni non ho mai bagnato nessuno. «Ci credo», ha detto.</p>
<p>Allora le ho chiesto che cosa aspettasse. «Che passi.»</p>
<p>Abbiamo aspettato un po' tutte e due. Poi mi ha salutata ed è andata a piedi fino al ponte, che è a tre giorni.</p>
<p>La moneta sta nella cassetta, da parte. L'ho segnata così: passaggio pagato, da fare.</p>
<aside>Il libro va avanti per altri diciannove anni. Quella riga non l'ha mai cancellata.</aside>` },

{ id: "stufato", titolo: "Stufato del sergente", sotto: "ricetta, come l'ha dettata lui", tipo: "appunto", corpo: `
<ol>
<li>Carne. Quale, si vede dopo.</li>
<li>Rape. Quante ne hai.</li>
<li>Acqua, finché si smette di vedere la carne.</li>
<li>Sale. Poi altro sale.</li>
<li>Un rametto di ginepro. Toglierlo prima di servire. Una volta non l'abbiamo tolto, e Beno ha masticato per mezz'ora senza dire niente.</li>
<li>Far bollire finché qualcuno chiede se è pronto. Dire di no.</li>
<li>Quando smettono di chiederlo, è pronto.</li>
</ol>
<p>Aggiungo io che scrivo: ne ho mangiato per due inverni ed è terribile. Una sera che il sergente Holt non c'era ha cucinato un altro, uno bravo. Siamo rimasti tutti a guardare il piatto.</p>` },

{ id: "uscite", titolo: "Stanza sei", sotto: "un locandiere si confida", tipo: "lettera", corpo: `
<p>Caro cugino, ti racconto questa e poi mi dici se devo preoccuparmi.</p>
<p>Arriva una ragazza, occhi grigi, un sacco solo. Vuole una camera vicino alle scale, ma non sulle scale. Le do la sei. Entra, guarda, esce. «Tre uscite. Va bene.»</p>
<p>Le dico che la sei ha una porta e una finestra. Lei mi guarda con una certa pena e mi mostra il solaio.</p>
<p>La mattina era già partita. Letto rifatto, cassapanca spostata. Sotto c'era una botola che dà in cantina. La locanda è mia da vent'anni.</p>
<p>Ho messo un cartello: <i>Stanza sei, quattro uscite</i>. Adesso la vogliono tutti, e non mi piace il genere di gente che la vuole.</p>` },

{ id: "cucchiaio", titolo: "Le cose di mio marito", sotto: "una vedova scrive alla sorella", tipo: "lettera", corpo: `
<p>È venuto un soldato con i capelli grigi e mi ha portato il fagotto. Il coltello, la cintura, il cucchiaio buono. Ha fatto sei giorni di strada per un cucchiaio.</p>
<p>Gli ho chiesto com'è stato. Me l'ha detto, senza girarci intorno e senza farmi sconti, una volta sola. Poi ha detto il nome di Andrea. L'ha detto due volte.</p>
<p>Ha mangiato poco. Ha spaccato la legna che c'era, e prima di buio è ripartito.</p>
<p>In paese c'è uno che è stato sotto di lui. Dice che in tanti anni non gli ha mai sentito ripetere una cosa.</p>` }
]},

{ id: "indietro", porta: "quattro", nome: "Cose lasciate indietro", nota: "Un quaderno, un guanto, un conto. Loro proseguivano, e qualcosa restava.", carte: [

{ id: "pomo", titolo: "Un pomo liscio", sotto: "commissione a un armaiolo", tipo: "fascicolo", corpo: `
<dl><dt>Oggetto</dt><dd>Spada da soldato. Buona, tenuta bene.</dd>
<dt>Lavoro richiesto</dt><dd>Limare il pomo. Togliere gli spigoli, tutti.</dd>
<dt>Obiezione dell'armaiolo</dt><dd>Un pomo con gli spigoli serve. In una mischia ci si colpisce in faccia.</dd>
<dt>Risposta del cliente</dt><dd>«Lo so.»</dd></dl>
<p>Aveva una cicatrice che gli tagliava il sopracciglio. Ho preso la lima.</p>
<p>Ci ho messo un pomeriggio. Quando gliel'ho resa ha passato il pollice sul metallo, a lungo, e mi ha pagato il doppio. «Così va bene.»</p>` },

{ id: "pisello", titolo: "Il pisello", sotto: "denuncia di un giocatore di bicchieri", tipo: "lettera", corpo: `
<p class="luogo">Al capo delle guardie</p>
<p>Esercito da sedici anni il gioco dei tre bicchieri, con licenza. Il giocatore punta, io giro, il giocatore perde. È una cosa pulita e lo sanno tutti.</p>
<p>Ieri una ragazza ha guardato per un'ora. Poi ha messo giù una moneta e, invece di un bicchiere, ha indicato la mia manica.</p>
<p>Ho pagato, che ridevano tutti. Lei ha dato i soldi a un vecchio che aveva perso prima. Si è tenuta il pisello.</p>
<p>Chiedo che sia ritrovato. È di legno, tornito, lo fece mio padre. Con quelli veri non sono capace.</p>
<aside>Una mattina lo ritrovò sotto il bicchiere di mezzo. Nel legno c'era un forellino nuovo, con dentro un filo: legandolo al polso, dalla manica non cadeva più.</aside>` },

{ id: "guanti", titolo: "Due paia di guanti", sotto: "dal quaderno di una guantaia", tipo: "registro", corpo: `
<p>Cliente: una ragazza. Mani piccole, fredde. Il primo paio lo vuole sottile e un po' largo in punta.</p>
<p>Le ho spiegato che un guanto largo in punta è un guanto sbagliato. Lo sapeva. Le serve che non si veda quando le mani tremano.</p>
<p>Il secondo paio uguale, per quando il primo sarà da lavare. Le ho chiesto di che cosa si macchiano, per scegliere la tinta. Ci ha messo un momento. «Faccia rosso scuro.»</p>
<p>Ho fatto rosso scuro. All'interno, sui polsi, ho messo la lana, che non aveva chiesto.</p>
<aside>Chi camminò con lei non parla mai di guanti: ricorda le mani, infilate nelle maniche. Uno dei quattro però è arrivato fin qui. Fuori è quasi nuovo. La lana è consumata.</aside>` },

{ id: "bicchieri", titolo: "Un bicchiere in più", sotto: "dal libro di un oste", tipo: "registro", corpo: `
<table><thead><tr><th>Anno</th><th>Bicchieri</th><th>Nota</th></tr></thead><tbody>
<tr><td>primo</td><td>2</td><td>ne beve uno</td></tr>
<tr><td>secondo</td><td>2</td><td>ne beve uno</td></tr>
<tr><td>terzo</td><td>2</td><td>piove. Resta fino a tardi</td></tr>
<tr><td>quarto</td><td>2</td><td>gli dico che il secondo lo offro io. Paga lo stesso</td></tr>
<tr><td>quinto</td><td>3</td><td>il terzo l'ha spinto verso di me</td></tr>
</tbody></table>
<p>Non abbiamo parlato di niente. Lui ha chiesto del tetto, io delle ginocchia.</p>
<p>Il bicchiere che resta pieno, quando va via, lo verso sulla soglia. Così qualcuno, entrando, se lo porta dietro.</p>
<aside>Il tavolo è quello con il nome inciso, che nessuno ha mai piallato.</aside>` },

{ id: "uomo-grande", titolo: "L'uomo grande", sotto: "compito di un bambino, corretto", tipo: "appunto", corpo: `
<p><i>Racconta di una persona che hai conosciuto.</i></p>
<p>È venuto un uomo grande e ci ha aggiustato il secchio. Poi il manico della pala. Poi la porta. Non parla. Sa di stivali.</p>
<p>Gli ho chiesto se era un soldato e ha detto no. Gli ho chiesto se lo era prima e ha detto passami il martello.</p>
<p>A mezzogiorno gli abbiamo detto di sedersi sull'abbeveratoio che è il posto bello perché c'è ombra. Ha detto che stava in piedi. Allora ci siamo seduti noi. Ci guardava ma non male. Secondo me ci contava.</p>
<p>Quando è andato via l'abbeveratoio non perdeva più. Quello non glielo avevamo chiesto.</p>
<p class="firma">Buono. Attento alle virgole.</p>` },

{ id: "conto-quattro", titolo: "Conto per quattro", sotto: "una notte, una locanda di strada", tipo: "registro", corpo: `
<table><thead><tr><th>Voce</th><th>Rame</th></tr></thead><tbody>
<tr><td>quattro letti</td><td>8</td></tr>
<tr><td>di cui usati, tre</td><td>8 lo stesso</td></tr>
<tr><td>quattro zuppe</td><td>4</td></tr>
<tr><td>le stesse, rifatte da quello coi capelli grigi</td><td>ha insistito lui</td></tr>
<tr><td>sale</td><td>2</td></tr>
<tr><td>una sedia in cucina, tutta la notte</td><td>gliel'ho regalata</td></tr>
<tr><td>tavolo riparato</td><td>meno 2</td></tr>
</tbody></table>
<p>Ha pagato la ragazza con gli occhi grigi, contando in fretta: rame di tre città diverse, tutto buono. Uscendo mi ha detto che la finestra della dispensa non chiude. È vero. Dalla sala non si vede.</p>
<aside>Dodici monete in tutto. È la sola carta in cui li trovo seduti, tutti e quattro, alla stessa tavola.</aside>` }
]},

/* =========================== L'ORDINE =========================== */
{ id: "scuola", porta: "ordine", nome: "La scuola", nota: "Qui si imparava a tacere nel modo giusto.", carte: [

{ id: "esame", titolo: "Esame di ammissione", sotto: "domande per chi bussa", tipo: "bando", corpo: `
<ol>
<li>Che cosa c'è in questa stanza?</li>
<li>Che cosa manca?</li>
<li>Come fai a saperlo, se manca?</li>
<li>Copia questa riga. Ricopiala. Quale delle due è l'originale?</li>
<li>Qualcuno, nel corridoio, ti ha chiamato. Ti sei voltato?</li>
<li>Nel corridoio non c'è nessuno. Cambi la risposta?</li>
<li>Posa la penna. Puoi andare, oppure restare. Nessuno ti dirà che cosa hai scelto.</li>
</ol>
<p>Per l'esaminatore: si ammette chi alla terza si arrabbia.</p>
<aside>Leggendo la quinta mi sono voltato. Sono qui da solo da una vita e mi sono voltato.</aside>` },

{ id: "legna", titolo: "La legna", sotto: "dal quaderno della cucina", tipo: "registro", corpo: `
<p><b>Primo giorno.</b> Zuppa per trentuno. Il maestro di Sintassi ha mandato fuori un novizio a prendere la legna.</p>
<p><b>Secondo giorno.</b> Il novizio è tornato con la legna e non ha trovato l'aula. Ha fatto il corridoio tre volte. Li sente parlare, dice, ma c'è soltanto muro.</p>
<p><b>Terzo giorno.</b> Il maestro ammette che durante la lezione è stata tolta una parola. Da dentro chiedono se c'è zuppa.</p>
<p><b>Quarto giorno.</b> Si passa dalla finestra. Prima la zuppa, poi la legna, poi il novizio.</p>
<p><b>Dopo un anno.</b> La parola non l'ha ancora rimessa nessuno. Per l'aula si è comprata una scala.</p>
<aside>Il compagno che prendeva appunti gli aveva tenuto mezza pagina bianca. In cima c'è scritto: «posto per lui».</aside>` },

{ id: "copia", titolo: "Esercizio di copia", sotto: "di un novizio distratto", tipo: "appunto", corpo: `
<p><i>Copiare dodici volte: Il refettorio è vuoto e la porta è chiusa.</i></p>
<p>Il refettorio è vuoto e la porta è chiusa.<br>Il refettorio è vuoto e la porta è chiusa.<br>Il refettorio è vuoto e io ho fame.<br>Il refettorio è</p>
<p><b>Annotazione del maestro.</b> L'errore è alla terza riga. La Regola vuole che chi trascrive non corregga e che, se correggere è necessario, lo si faccia in tre e ad alta voce.</p>
<p>Siamo scesi in tre nel refettorio e lo abbiamo detto ad alta voce. Il cuoco ha corretto con pane e formaggio.</p>
<aside>Nei conti della cucina, da quella settimana, c'è una voce nuova: «errori di copia». Cresce ogni mese.</aside>` },

{ id: "colpe", titolo: "Colpe e pene", sotto: "un mese di scuola", tipo: "registro", corpo: `
<table><thead><tr><th>Colpa</th><th>Pena</th></tr></thead><tbody>
<tr><td>ha riso durante il silenzio</td><td>silenzio</td></tr>
<tr><td>ha taciuto durante il coro</td><td>un assolo</td></tr>
<tr><td>ha risposto prima della domanda</td><td>dire come faceva a saperla</td></tr>
<tr><td>ha chiesto a che cosa serve</td><td>copiare la risposta, quando la troviamo</td></tr>
<tr><td>ha corretto il maestro</td><td>aveva ragione. Due giorni lo stesso</td></tr>
<tr><td>ha nascosto un gatto in biblioteca</td><td>il gatto resta, lui spazza</td></tr>
<tr><td>ha scritto il proprio nome sul muro</td><td>cancellarlo. Solo quello sul muro</td></tr>
</tbody></table>
<aside>Le ultime quattro parole le ha ripassate tre volte, chi scriveva. Doveva essere già successo.</aside>` },

{ id: "padre", titolo: "Lettera di un padre", sotto: "e la risposta", tipo: "lettera", corpo: `
<p>Vi ho mandato mio figlio perché imparasse a leggere e a scrivere. È tornato per la tosatura, ed è cambiato.</p>
<p>È educato, saluta. A tavola, quando parliamo tutti insieme, tace e muove appena le dita. Mia moglie credeva che pregasse. Poi gliel'abbiamo chiesto: ci conta le parole.</p>
<p>Dice che ne usiamo troppe, e che certe non ci servono. Mio suocero ci è rimasto male.</p>
<p>Vi chiedo se è normale, e se passa.</p>
<p class="luogo">Risposta dell'Ordine</p>
<p>È normale. Passa in primavera, di solito per colpa di una ragazza.</p>` },

{ id: "mani", titolo: "Parlare con le mani", sotto: "segni per le ore di silenzio", tipo: "fascicolo", corpo: `
<dl><dt>Pane</dt><dd>due dita sul palmo</dd>
<dt>Sale</dt><dd>le stesse, che tremano</dd>
<dt>Arriva il maestro</dt><dd>grattarsi l'orecchio. Lo sa anche il maestro</dd>
<dt>Ho sentito una voce</dt><dd>pugno chiuso</dd>
<dt>Ha detto il mio nome</dt><dd>pugno chiuso sulla bocca. Si esce tutti, senza correre</dd></dl>
<p>Per duecento anni ci sono bastati questi. Poi è arrivato un novizio della costa, sordo dalla nascita, che ne conosceva altri trecento e ce li ha insegnati.</p>
<p>Con i suoi si può litigare, raccontare una barzelletta, dire una bugia. Da allora, nelle ore di silenzio, c'è un gran chiasso.</p>` }
]},

{ id: "uffici", porta: "ordine", nome: "Gli uffici", nota: "Una carta a testa, o quasi. Quello che ha raschiato il suo nome non ne ha lasciate.", carte: [

{ id: "osmar", titolo: "In fondo al libro", sotto: "Fratello Osmar, copista", tipo: "frammento", corpo: `
<p>Finito di copiare il nono giorno del gelo, al terzo lume.</p>
<p>Pagine, trecentododici. Errori, sei, di cui cinque corretti. Il sesto non vi dico dov'è, così leggete con attenzione. Pagina quaranta l'ho scritta con la febbre: se vi pare strana, è quella buona.</p>
<p>L'Ordine mi deve un paio di guanti, una finestra che chiuda e la cena di ieri.</p>
<p>Sulla pagina duecento è passato il gatto, con le zampe sporche d'inchiostro. Volevo rifarla. Poi ho guardato meglio: è andato dritto dal margine basso a quello alto, e non ha calpestato una parola. Magari scrivessi così io.</p>
<aside>Barolo ha voluto confrontare la zampa con la sua. Più piccola. Si è seduto sul foglio, e per oggi la consultazione è chiusa.</aside>` },

{ id: "ilde", titolo: "Parte per otto voci", sotto: "Sorella Ilde, voce del coro", tipo: "bando", corpo: `
<p>Siamo in sette. La musica è scritta per otto.</p>
<ol>
<li>Le prime tre voci tengono la nota bassa e non la lasciano, nemmeno per respirare: si respira a turno.</li>
<li>La quarta e la quinta salgono.</li>
<li>La sesta le raggiunge quando può.</li>
<li>La settima conta le pause.</li>
<li>L'ottavo rigo è bianco. Non lo canta nessuno. Serve a sapere dove non andare.</li>
</ol>
<p>Se durante la prova lo sentite, finite la frase, con calma, e uscite dalla parte della cucina.</p>
<p>È intonato. Mi dispiace dirlo, ma è molto intonato.</p>` },

{ id: "brann", titolo: "Il mazzo grande", sotto: "Fratello Brann, custode delle chiavi", tipo: "registro", corpo: `
<table><thead><tr><th>Chiave</th><th>Apre</th></tr></thead><tbody>
<tr><td>la lunga</td><td>il portone</td></tr>
<tr><td>la storta</td><td>il portone, quando piove</td></tr>
<tr><td>la nera</td><td>la dispensa. Il cuoco crede che non lo sappia</td></tr>
<tr><td>le due gemelle</td><td>la stessa porta, una da dentro e una da fuori</td></tr>
<tr><td>la piccola</td><td>un cofano che abbiamo perso</td></tr>
<tr><td>quella di legno</td><td>niente. L'ha fatta mio nipote, che voleva aiutare</td></tr>
<tr><td>la fredda</td><td>una porta murata prima di me</td></tr>
</tbody></table>
<p>Ogni sera le conto. Trentaquattro. Quando vengono trentacinque ricomincio, piano, e di solito basta.</p>
<aside>Il mazzo è di là, tra i reperti. Le ho contate anch'io, piano.</aside>` },

{ id: "sunniva", titolo: "Tre messaggi", sotto: "Sorella Sunniva, cartografa", tipo: "lettera", corpo: `
<p class="luogo">Il primo, portato da un piccione</p>
<p>Tutto bene. La costa è dove l'avevo messa. Ho corretto due scogli.</p>
<p class="luogo">Il secondo, portato da un piccione</p>
<p>Il mare qui è piatto. Ho calato quattrocento passi di corda senza trovare il fondo, ma qualcosa ha trovato la corda. L'ha tirata due volte, piano. Ho tirato due volte anch'io, per educazione.</p>
<p class="luogo">Il terzo, in una bottiglia</p>
<p>Ho disegnato un'onda. Quando ho alzato gli occhi dal foglio era ancora lì, alta uguale, nello stesso punto. È la stessa da tre giorni. Qui le cose restano. Ho finito la carta molto presto, ed è la più precisa che abbia mai fatto.</p>
<aside>La bottiglia arrivò diciannove anni dopo. Il secondo piccione, invece, era tornato subito, e da quel giorno andava soltanto a piedi.</aside>` },

{ id: "tolm", titolo: "Per chi suona", sotto: "Fratello Tolm, campanaro", tipo: "bando", corpo: `
<ol>
<li>Le ore sono dodici. Si suonano tutte, anche quelle brutte.</li>
<li>Chi sbaglia il conto paga da bere. Chi sbaglia apposta, due volte.</li>
<li>Non si suona con le chiavi in tasca, né subito dopo una cattiva notizia.</li>
<li>Di notte si tiene d'occhio la corda. La campana sa badare a sé stessa.</li>
<li>Se la corda si muove prima che l'abbiate toccata, lasciatela finire.</li>
<li>Chi ha contato tredici lo dice subito, a voce alta. Gli altri rispondono: dodici. Si ripete finché ci crede.</li>
</ol>
<p>In fondo, a carbone, un'altra mano: «Gli abbiamo risposto tutta la notte.»</p>` },

{ id: "copertine", titolo: "Dentro le copertine", sotto: "elenco della carta vecchia", tipo: "registro", corpo: `
<p>Per irrigidire una copertina si incollano fogli che non servono più. Qui si segna quali.</p>
<table><thead><tr><th>Libro</th><th>Dentro c'è</th></tr></thead><tbody>
<tr><td>Trattato delle maree</td><td>la spesa di tre inverni</td></tr>
<tr><td>Grammatica per i piccoli</td><td>una dichiarazione d'amore, con risposta</td></tr>
<tr><td>Vite dei maestri, primo</td><td>una querela</td></tr>
<tr><td>Vite dei maestri, secondo</td><td>il seguito della querela</td></tr>
<tr><td>La Regola, copia del refettorio</td><td>niente. A bussarci sopra suona vuota</td></tr>
<tr><td>Erbario</td><td>una lettera per chi aprirà la copertina</td></tr>
</tbody></table>
<aside>Ho aperto la copertina dell'Erbario con un coltellino, e mi è costato. «Buongiorno», c'è scritto. «Adesso la ricuce Lei.»</aside>` }
]},

{ id: "chiuse", porta: "ordine", nome: "Quello che non si capisce", nota: "Il resto della frase era: si chiude. Io, piano piano, riapro.", carte: [

{ id: "registro-chiuse", titolo: "Registro delle cose chiuse", sotto: "un anno di lavoro", tipo: "registro", corpo: `
<table><thead><tr><th>Che cosa</th><th>Come</th><th>Perché</th></tr></thead><tbody>
<tr><td>una voce che saliva da un campo</td><td>coperta con una lastra</td><td>rispondeva</td></tr>
<tr><td>il posto di una parola tolta</td><td>murato</td><td>c'era chi lo cercava</td></tr>
<tr><td>l'ottavo rigo del coro</td><td>lasciato in bianco</td><td>qualcuno lo cantava</td></tr>
<tr><td>un libro con una formula intera</td><td>cucito</td><td>la quarta regola</td></tr>
<tr><td>il conto dei Sigilli</td><td>girato contro il muro</td><td>la quinta regola</td></tr>
<tr><td>una domanda</td><td>cancellata</td><td>nessuno ricorda quale. Ha funzionato</td></tr>
</tbody></table>
<p>Cose chiuse, sei. Cose capite, nessuna. Un confratello propone per l'anno prossimo di provare.</p>
<aside>Proposta respinta, tutti contro uno. Vorrei tanto sapere chi fosse quell'uno.</aside>` },

{ id: "perizia", titolo: "Perizia su uno specchio", sotto: "in tre prove", tipo: "fascicolo", corpo: `
<dl><dt>Oggetto</dt><dd>Disco di pietra nera, lucidato, largo due palmi.</dd>
<dt>Provenienza</dt><dd>Il margine della Macchia. Era appeso a un ramo, girato verso il sentiero.</dd>
<dt>Prima prova</dt><dd>Riflette la stanza, la candela, il perito.</dd>
<dt>Seconda prova</dt><dd>Il perito alza una mano. Il riflesso la alza un battito dopo.</dd>
<dt>Terza prova</dt><dd>Il perito esce dalla stanza. Passa un battito prima che esca anche l'altro.</dd>
<dt>Parere</dt><dd>Voltarlo contro il muro.</dd></dl>
<p>Aggiunta del collega, un mese più tardi: rifatta la terza prova. I battiti, adesso, sono due.</p>` },

{ id: "cassetta", titolo: "La cassetta delle domande", sotto: "svuotata dai maestri", tipo: "appunto", corpo: `
<p>Accanto alla porta dell'aula c'è una cassetta, per chi non osa chiedere a voce. Contenuto di oggi, tutto della stessa mano.</p>
<ol>
<li>Se una porta è pericolosa, perché le abbiamo lasciato la maniglia?</li>
<li>I Sigilli li ha contati qualcuno che li aveva visti?</li>
<li>Quando chiudiamo una cosa, dove va?</li>
<li>Se del conto si tace, chi si accorge quando è sbagliato?</li>
<li>Chi ha deciso che il silenzio è una risposta?</li>
</ol>
<p>I maestri ne hanno discusso fino a notte. Hanno deciso di togliere la cassetta.</p>
<aside>Sul muro sono rimasti i quattro buchi dei chiodi. Qualcuno, in seguito, ci ha infilato dentro un foglietto arrotolato. Uno per buco.</aside>` },

{ id: "sfere", titolo: "Turno delle sfere", sotto: "manutenzione delle luci", tipo: "registro", corpo: `
<p>Le sfere si spolverano ogni dieci giorni, con un panno asciutto. A chi chiede come fanno luce si risponde che noi spolveriamo.</p>
<table><thead><tr><th>Sfera</th><th>Stato</th></tr></thead><tbody>
<tr><td>prima, seconda</td><td>bene</td></tr>
<tr><td>terza</td><td>bene. Ci dorme accanto il gatto, che la crede il sole</td></tr>
<tr><td>quarta</td><td>un graffio. Vedi gatto</td></tr>
<tr><td>quinta</td><td>prestata al coro, che non la rende</td></tr>
<tr><td>sesta</td><td>bene</td></tr>
<tr><td>settima</td><td>manca. Il gancio c'è</td></tr>
</tbody></table>
<p>Chiede il maestro: chi ha preso la settima?</p>
<p>Si risponde: non si sa. Faceva luce, qualcuno avrebbe dovuto accorgersene.</p>
<aside>La quarta è tra i reperti. Si è crepata in viaggio.</aside>` },

{ id: "pozzo", titolo: "Murate il pozzo", sotto: "un villaggio scrive all'Ordine", tipo: "lettera", corpo: `
<p>Dal pozzo della piazza, di notte, sale una voce. Nessuno va più a prendere l'acqua, e dopo il tramonto i bambini restano in casa. Che dobbiamo fare?</p>
<p class="luogo">— Murate il pozzo.</p>
<p>Murato. Adesso si sente dalla fontana.</p>
<p class="luogo">— Murate la fontana.</p>
<p>Fatto. Abbiamo sete, e si sente dalla piazza.</p>
<p class="luogo">— Murate la piazza.</p>
<p>Vi scriviamo da un altro posto. È un po' più a valle, l'acqua è buona e sta zitta. La vecchia Cesira è voluta rimanere là. Dice che la voce non le ha mai fatto niente, e che per farla tacere abbiamo fatto noi un gran rumore.</p>` },

{ id: "consegne", titolo: "Consegne", sotto: "a chi resta per ultimo", tipo: "bando", corpo: `
<ol>
<li>Dare aria alle stanze, anche a quelle dove non entra nessuno.</li>
<li>Leggere una pagina al giorno ad alta voce. Le parole, a stare ferme, si induriscono.</li>
<li>Rispondere alle lettere. Se non arrivano lettere, rispondere a quelle vecchie.</li>
<li>La prima sera dell'anno, apparecchiare per sette.</li>
<li>Dare da mangiare al gatto, se c'è un gatto. Se non c'è, lasciare la scodella.</li>
<li>Parlare da soli è permesso. Prima, però, assicurarsi di avere cominciato voi.</li>
<li>Quando sarà il momento, le candele.</li>
</ol>
<aside>Il foglio è consumato agli angoli, e accanto al quinto punto c'è una macchia di latte.</aside>` }
]},

/* =========================== LA GENTE =========================== */
{ id: "patti", porta: "gente", nome: "Patti e liti", nota: "Se due persone si capissero al volo, questo faldone sarebbe vuoto.", carte: [

{ id: "bello", titolo: "Bello va a bottega", sotto: "contratto di apprendistato", tipo: "fascicolo", corpo: `
<p>Tra il bottaio Marzio e i genitori di Bello, che ha undici anni ed è d'accordo.</p>
<ol>
<li>Bello resta sei anni. Il primo guarda, il secondo porta, il terzo sbaglia, poi si vede.</li>
<li>Marzio gli dà da mangiare, da dormire e un paio di scarpe l'anno. Se i piedi crescono in fretta, due.</li>
<li>Non lo batte. Può alzare la voce tre volte al giorno. Se le finisce prima di mezzogiorno, aspetta domani.</li>
<li>Se Bello scappa, va a cercarlo Marzio. Se scappa di nuovo, va la moglie di Marzio, e allora torna.</li>
<li>Alla fine riceve una pialla, un vestito e il diritto di criticare le botti di Marzio.</li>
</ol>
<p>Il ragazzo firma con il suo nome. Lo scrivano ha chiesto due volte se fosse un nome o un complimento.</p>` },

{ id: "capra", titolo: "Capra smarrita", sotto: "gridato in tre mercati", tipo: "bando", corpo: `
<p>Smarrita una capra bianca. Orecchio sinistro tagliato, corno destro storto. Risponde a chi la insulta.</p>
<p>È mancata la notte della grandine, dal recinto di Osvaldo, che lo aveva chiuso e può giurarlo. La mattina il recinto era ancora chiuso. Quindi la capra qualcuno l'ha sollevata.</p>
<p>Chi l'ha trovata la riporti. Chi l'ha presa la riporti di notte, e nessuno chiederà. Chi l'ha mangiata abbia la cortesia di dirlo, perché qui si sta in pensiero.</p>
<p>Passato un anno e un giorno la capra è di chi ce l'ha. La vergogna anche.</p>
<aside>Ci vollero quarant'anni. Il seguito è nel libro delle soglie, all'ultima pagina.</aside>` },

{ id: "fosco", titolo: "Candele con l'anima", sotto: "sentenza contro un ceraiolo", tipo: "fascicolo", corpo: `
<p>Si è accertato che le candele di Fosco contengono, per due terzi, un bastoncino di legno. Bruciano fin lì e poi si spengono, di solito quando uno è a metà delle scale.</p>
<p>Fosco si difende: il legno dà sostegno.</p>
<p>Il consiglio lo condanna a illuminare la propria casa, per un inverno, con le proprie candele. È vietato ai vicini prestargliene altre.</p>
<p>A metà inverno la moglie di Fosco ha presentato una supplica. Il consiglio le ha concesso una candela buona, a condizione che la usi in un'altra stanza.</p>
<aside>L'anno dopo le candele di Fosco duravano nove ore. Una l'ho ancora. La tengo per quando dovrò fare bella figura.</aside>` },

{ id: "lavandaie", titolo: "Statuto delle lavandaie", sotto: "si impara a memoria, perché l'acqua rovina la carta", tipo: "bando", corpo: `
<ol>
<li>La pietra più a monte spetta alla più vecchia, che ha diritto all'acqua pulita. Quando manca, si scala di un posto.</li>
<li>Quello che si trova nelle tasche si rende.</li>
<li>Quello che si capisce dalle macchie si tace.</li>
<li>Se il sangue è troppo, o è troppo spesso sullo stesso colletto, non si tace: si canta la canzone del gallo, e chi sta alla pietra più a valle va a chiamare qualcuno.</li>
<li>La nuova arrivata il primo mese non paga. Si guarda come strizza.</li>
<li>I panni di chi è morto li lava chi vuole, mai da sola.</li>
</ol>
<aside>Ho cercato la canzone del gallo tra i registri della ronda. In vent'anni fu cantata quattro volte, e quattro volte arrivarono in tempo.</aside>` },

{ id: "neve", titolo: "Una palla di neve", sotto: "affitto di un mulino", tipo: "registro", corpo: `
<p>Per il mulino sul torrente si paga ogni anno, a mezz'estate, una palla di neve. È scritto così da centosessant'anni. Nessuno ricorda se fosse un regalo o un dispetto.</p>
<table><thead><tr><th>Anno</th><th>Consegnato</th><th>Esito</th></tr></thead><tbody>
<tr><td>tre anni fa</td><td>una palla di neve, tenuta in cantina nella paglia</td><td>bene</td></tr>
<tr><td>due anni fa</td><td>una tazza d'acqua</td><td>accettata: è lei</td></tr>
<tr><td>l'anno scorso</td><td>una pecora molto tonda</td><td>accettata, dopo discussione</td></tr>
<tr><td>quest'anno</td><td>il mugnaio è malato</td><td>vedi sotto</td></tr>
</tbody></table>
<p>Il proprietario è salito con un secchio fino alla neve alta, due giorni di strada. L'ha portata giù, l'ha messa in mano al mugnaio, se l'è fatta consegnare e ha firmato la ricevuta.</p>` },

{ id: "ansel", titolo: "Testamento della vedova Ansel", sotto: "scritto per tempo", tipo: "lettera", corpo: `
<p>Al forno lascio il timbro col pettine. Dicono che va rifatto quando muore il più vecchio della famiglia. Io la famiglia la sono stata da sola. Rifatelo uguale.</p>
<p>Ai Corvin lascio le galline, che tanto ci vanno già.</p>
<p>Ai fratelli Toma lascio la panca. È lunga per uno e corta per due. Si arrangino.</p>
<p>A chi passa lascio il terzo pane. Ho messo da parte di che pagarlo per undici anni. Se finiscono i soldi prima che finisca la gente, parlatene tra voi.</p>
<p>La casa, a chi ha freddo.</p>
<p class="firma">Ansel, che sta benissimo</p>
<aside>Il quaderno del fornaio va avanti per altri trent'anni, e poi passa a sua figlia. Il pettine c'è sempre.</aside>` }
]},

{ id: "corpo", porta: "gente", nome: "Il corpo e la casa", nota: "Rimedi, conti, indovinelli. Tutta roba che nessun Ordine ha mai voluto archiviare.", carte: [

{ id: "rimedi", titolo: "Rimedi", sotto: "dal quaderno di un'erborista", tipo: "registro", corpo: `
<table><thead><tr><th>Per</th><th>Si dà</th><th>Risultato</th></tr></thead><tbody>
<tr><td>la tosse</td><td>timo e miele</td><td>passa</td></tr>
<tr><td>i geloni</td><td>grasso d'oca</td><td>passano, ma arrivano i gatti</td></tr>
<tr><td>chi non dorme</td><td>luppolo sotto il cuscino</td><td>dorme chi gli sta accanto</td></tr>
<tr><td>il singhiozzo</td><td>chiedergli dei soldi</td><td>passa</td></tr>
<tr><td>il mal d'amore</td><td>una catasta di legna da spaccare</td><td>non passa, ma si sta caldi</td></tr>
<tr><td>la vergogna</td><td>niente. Raccontargli una delle nostre</td><td>passa ridendo</td></tr>
<tr><td>la paura</td><td>sedersi accanto</td><td>passa a metà. L'altra metà la tieni tu</td></tr>
</tbody></table>` },

{ id: "dente", titolo: "Conto del cerusico", sotto: "un dente, in due tentativi", tipo: "registro", corpo: `
<table><thead><tr><th>Voce</th><th>Rame</th></tr></thead><tbody>
<tr><td>dente sbagliato</td><td>omaggio</td></tr>
<tr><td>dente giusto</td><td>4</td></tr>
<tr><td>mio cugino, che ha retto la testa</td><td>2</td></tr>
<tr><td>le urla, che mi hanno fatto perdere un cliente</td><td>2</td></tr>
<tr><td>acquavite per il paziente</td><td>2</td></tr>
<tr><td>acquavite per il cerusico</td><td>2</td></tr>
<tr class="somma"><td>Totale</td><td>12</td></tr>
</tbody></table>
<p>Si fa lo sconto di quattro se il paziente non racconta in giro la storia del primo dente.</p>
<p>In fondo, con un'altra penna: <i>Pagati dodici.</i></p>` },

{ id: "indovinelli", titolo: "Indovinelli per l'inverno", sotto: "da fare con le mani occupate", tipo: "appunto", corpo: `
<ol>
<li>La do una volta sola e poi passo la vita a mantenerla.</li>
<li>Entra solo se la porta è chiusa.</li>
<li>Ha i denti e non morde, ma le bambine piangono lo stesso.</li>
<li>A mezzogiorno si nasconde sotto i miei piedi, la sera arriva a casa prima di me.</li>
<li>Cade e non si fa male. Per alzarla serve una pala.</li>
<li>Ci sta dentro tutta la famiglia e non pesa niente.</li>
</ol>
<p>Per chi si arrende: la parola, lo spiffero, il pettine, l'ombra, la neve, il cognome.</p>
<aside>C'è un settimo indovinello, senza soluzione: «Chi c'è?». Qualcuno ha scritto sotto: «Nessuno». Qualcun altro, sotto ancora: «Appunto».</aside>` },

{ id: "testimoni", titolo: "Come fate a ricordarvelo", sotto: "sei testimoni per l'età di una ragazza", tipo: "fascicolo", corpo: `
<p>Nerina chiede la sua eredità. Bisogna provare che ha ventun anni. Sei persone dicono perché si ricordano il giorno in cui è nata.</p>
<ol>
<li>Quella mattina ho comprato un cavallo nero. La sera pioveva, ed era grigio.</li>
<li>Mi si è bruciata la minestra, perché la levatrice chiamava acqua e io sono corsa.</li>
<li>Mi sono rotto il braccio cadendo dal loro tetto. Volevo vedere.</li>
<li>Mio fratello partiva per la guerra. Ho sentito piangere e ho creduto di essere io.</li>
<li>Passavo di lì. Mi hanno dato pane e formaggio e un foglietto da leggere.</li>
<li>Io non mi ricordo niente. Sono la madre: dormivo.</li>
</ol>
<p>Ventun anni. Si accetta.</p>` },

{ id: "scrivano", titolo: "Tariffe dello scrivano", sotto: "banco sotto il portico", tipo: "bando", corpo: `
<table><thead><tr><th>Lettera</th><th>Rame</th></tr></thead><tbody>
<tr><td>d'affari</td><td>3</td></tr>
<tr><td>d'affari, onesta</td><td>2, è più corta</td></tr>
<tr><td>di scuse</td><td>2</td></tr>
<tr><td>di scuse, se il motivo devo trovarlo io</td><td>4</td></tr>
<tr><td>a un figlio lontano</td><td>1</td></tr>
<tr><td>d'amore</td><td>3</td></tr>
<tr><td>d'amore, se piange mentre detta</td><td>1</td></tr>
<tr><td>d'amore, se piango io</td><td>niente</td></tr>
<tr><td>a un morto</td><td>quello che ha. Alla consegna pensa lui</td></tr>
</tbody></table>
<p>Le risposte si leggono gratis, a bassa voce, nel cortile di dietro.</p>` },

{ id: "cassapanca", titolo: "La cassapanca", sotto: "dote di una figlia, con le note della madre", tipo: "fascicolo", corpo: `
<dl><dt>Sei lenzuola</dt><dd>Una è rammendata. È la più morbida, non darla agli ospiti.</dd>
<dt>Una pentola di rame</dt><dd>Pesa. Tienila vicino al letto finché non conosci bene tuo marito.</dd>
<dt>Semi del nostro orto</dt><dd>Se la terra lì è cattiva, insisti.</dd>
<dt>Un gomitolo</dt><dd>L'ho filato la sera, da quando eri alta come la sedia. Non so a che cosa serva. È lungo.</dd>
<dt>Una chiave</dt><dd>Di casa nostra. Non l'ho detto a tuo padre. Lui te ne ha messa una in fondo e non l'ha detto a me.</dd></dl>
<aside>In fondo alla cassapanca ho trovato tre chiavi. La terza era avvolta in un biglietto, grafia da bambino: «è la mia, tanto entro dalla finestra».</aside>` }
]},

{ id: "strada", porta: "gente", nome: "Strada e osteria", nota: "Storie sentite da chi aspettava il resto.", carte: [

{ id: "osteria", titolo: "Regole della casa", sotto: "appese sopra il bancone", tipo: "bando", corpo: `
<ol>
<li>Il primo bicchiere si paga prima. L'ultimo si paga lo stesso.</li>
<li>Le armi stanno all'ingresso. I cani pure, se mordono. I poeti, vediamo.</li>
<li>Chi rompe una sedia ne porta una da casa.</li>
<li>Di chi comanda si parla in piedi, vicino alla porta.</li>
<li>Chi piange al tavolo d'angolo non va disturbato. Dopo un'ora gli si porta la zuppa.</li>
<li>Chi dice che salda domani firma sul muro.</li>
<li>Il posto accanto al camino era di Gualtiero, che è morto da nove anni. Ci si siede chi dice il suo nome.</li>
</ol>
<aside>Il muro delle firme fu imbiancato una volta sola. La mattina dopo erano tornati tutti a firmare, da persone oneste. Per Gualtiero firmò l'oste.</aside>` },

{ id: "lampionaio", titolo: "Il lampionaio", sotto: "delibera di un consiglio", tipo: "fascicolo", corpo: `
<p>Si discute del garzone che gira di notte con il lume appena spento. Multarlo non si può: lo stoppino fuma sempre.</p>
<p>Il capo della ronda riferisce che da nove mesi, nelle strade dove passa il ragazzo, nessuno è più caduto nel canale. Lui accende agli incroci, guarda, aspetta, e spegne solo quando sente arrivare noi.</p>
<p>Il ragazzo, chiamato, dice che al buio ci vede bene. Il lume serve agli altri. L'olio però lo paga lui.</p>
<p>Si delibera: gli si danno ventidue lampade, una scala e due monete al giorno. Si chiede alla ronda di tossire prima di girare l'angolo.</p>
<aside>Fece quel lavoro per cinquantun anni. Nei conti della città, ogni anno, c'è una lampada in più. Nessuno le ha mai autorizzate.</aside>` },

{ id: "ponte", titolo: "Conto del ponte", sotto: "con una nota di sessant'anni dopo", tipo: "registro", corpo: `
<table><thead><tr><th>Voce</th><th>Argento</th></tr></thead><tbody>
<tr><td>pietra</td><td>310</td></tr>
<tr><td>legname</td><td>90</td></tr>
<tr><td>muratori, due estati</td><td>240</td></tr>
<tr><td>due barche, affondate</td><td>16</td></tr>
<tr><td>vino per l'inaugurazione</td><td>9</td></tr>
<tr><td>vino per la seconda inaugurazione</td><td>9</td></tr>
</tbody></table>
<p>Per rientrare della spesa si mette un pedaggio: una moneta di rame a testa.</p>
<p class="luogo">Sessant'anni dopo</p>
<p>Rifatti i conti, il ponte è pagato da ventidue anni. Si è avvisato il gabelliere. Dice che lo sospettava. Chiede se può restare, che ormai conosce tutti.</p>
<p>Si risponde di sì. La moneta diventa facoltativa.</p>
<aside>Da quell'anno l'incasso raddoppia.</aside>` },

{ id: "cella", titolo: "Il muro della cella", sotto: "scritte copiate dall'alto in basso", tipo: "frammento", corpo: `
<p>Sono innocente.<br><i>Anch'io.</i><br>Io no, ma era buono.<br><i>Che cosa?</i><br>Un prosciutto.<br><i>Qui ci piove. Spostate il pagliericcio a destra.</i><br>Grazie del pagliericcio.<br><i>Il terzo mattone si muove. Dietro c'è il quarto.</i><br>Domani esco. Lascio il cucchiaio dietro il terzo mattone, per chi viene.<br><i>Trovato. Lo lascio anch'io.</i></p>
<p>Fuori, sullo stesso muro, all'altezza di un bambino: <i>Papà, se ti metti in mezzo alla finestra ti vedo.</i></p>
<aside>Quando buttarono giù la prigione, dietro il terzo mattone c'erano quattro cucchiai.</aside>` },

{ id: "lotteria", titolo: "La lotteria della mucca", sotto: "versi di chi ha comprato un numero", tipo: "frammento", corpo: `
<p>Chi compra un numero ci scrive sopra due versi. Si leggono in piazza, il giorno dell'estrazione.</p>
<p>Se vinco la mucca la chiamo Fortuna,<br>se perdo mi tengo la stalla e la luna.</p>
<p>Ho messo nel numero i soldi del vino:<br>comunque finisca, cammino benino.</p>
<p>La mucca la lascio e l'oca la dono:<br>mi basta che Piera mi dia il perdono.</p>
<p>Ha vinto il terzo, che è di Nanni. Piera era in piazza. Nanni ha regalato la mucca, poi ha regalato l'oca, e poi è rimasto lì con le mani vuote ad aspettare.</p>
<aside>Nel registro degli sposi, l'anno dopo, tra i doni c'è un'oca.</aside>` },

{ id: "melo", titolo: "Alla casa col melo", sotto: "consegnata, finalmente", tipo: "lettera", corpo: `
<p>Cara Betta, qui al Nord il ferro non manca e il freddo nemmeno. Torno quando ho messo via abbastanza per il tetto, cioè non presto.</p>
<p>Pensavo al melo. Se l'inverno è lungo, taglialo. So che non vuoi, perché l'ha piantato tuo padre e perché senza non saprei più qual è casa nostra. Tu taglialo. La riconosco lo stesso.</p>
<p class="firma">Duilio</p>
<p class="luogo">Sotto, un'altra mano</p>
<p>L'ho tagliato la seconda settimana di gelo, e per quattro anni mi sono sentita una ladra. Questa me l'ha portata oggi un corriere. C'era già stato, dice: cercava un melo. Stavolta ha guardato il ceppo in mezzo al cortile, poi ha guardato me. «Non mi pagano per indovinare», ha detto. «Questa la offro io.»</p>
<p>Duilio è in cortile. È tornato da due anni, ha trovato la porta al primo colpo e giura da sempre che me l'aveva scritto. Adesso esco e gliela leggo.</p>
<aside>Sulla carta più recente che possiedo, a Brannel, c'è un segno piccolo con scritto: «casa col melo». Ho chiesto al cartografo se il melo c'è. «C'è un ceppo», ha detto. «E un ramo.»</aside>` }
]},

/* =========================== I DIECI =========================== */
{ id: "templi", porta: "sigilli", nome: "I tre templi", nota: "Gli dèi non rispondono. I sacerdoti, per fortuna, sì.", carte: [

{ id: "turni", titolo: "Turni del fuoco", sotto: "tempio della Fiamma", tipo: "registro", corpo: `
<p>Il fuoco del tempio non si lascia mai solo. Quattro turni, giorno e notte.</p>
<table><thead><tr><th>Anno</th><th>Chi veglia</th></tr></thead><tbody>
<tr><td>primo</td><td>Adele, Corso, Bianca, Teo</td></tr>
<tr><td>terzo</td><td>Adele, Corso, Bianca, Adele</td></tr>
<tr><td>quinto</td><td>Adele, Corso, Adele, Corso</td></tr>
<tr><td>ottavo</td><td>Adele, Adele, Adele, Adele</td></tr>
<tr><td>nono</td><td>Adele, Adele, Adele, il fornaio</td></tr>
</tbody></table>
<p>Il fornaio non è un fedele. Era venuto a chiedere una brace, perché gli si era spento il forno. Ha visto Adele che dormiva in piedi e si è seduto.</p>
<p><b>Decimo anno.</b> Adele, il fornaio, la moglie del fornaio, uno che aveva freddo.</p>
<aside>Nessuno dei tre imparò mai le preghiere. Il fuoco non risulta essersi lamentato.</aside>` },

{ id: "saluti", titolo: "Come si saluta", sotto: "per chi sposa uno della costa", tipo: "fascicolo", corpo: `
<p>Noi dell'Abissale non diciamo addio. Se ti scappa, sputa in acqua e di' subito qualcos'altro.</p>
<dl><dt>A chi esce in barca</dt><dd>«Hai mangiato?»</dd>
<dt>A chi parte per i monti</dt><dd>«Il mare sta fermo qui.» È falso, ma consola.</dd>
<dt>A chi muore nel suo letto</dt><dd>«Vai avanti tu.»</dd>
<dt>A chi non è tornato</dt><dd>Si dice il nome, a ogni marea. Poi si aspetta il tempo di una risposta.</dd>
<dt>A chi ti lascia</dt><dd>Niente. Gli si tiene la porta.</dd></dl>
<p>Mia suocera, da trent'anni, quando vado via mi dice che piove. Ci ho messo un po' a capire che è affetto.</p>` },

{ id: "funzione", titolo: "Invito alla funzione", sotto: "tempio del Vuoto, infilato sotto le porte", tipo: "bando", corpo: `
<p>Sei stanco. Si vede dalla luce che tieni accesa.</p>
<p>Da noi non si canta. Non si porta niente. Nessuno ti chiederà in che cosa credi. C'è una stanza, ci sono delle panche, e per un'ora non devi rispondere a nessuno.</p>
<p>La maggior parte della gente si addormenta. È permesso.</p>
<p>Se mentre sei seduto senti che qualcuno risponde a te, resta seduto. Avevi fatto una domanda. Forse non te n'eri accorto.</p>
<p>Si comincia quando fa buio. Bussare non serve.</p>
<aside>È scritto bene. È questo che mi preoccupa.</aside>` },

{ id: "fumo", titolo: "Il fumo e il pesce", sotto: "lite tra due templi, composta", tipo: "lettera", corpo: `
<p class="luogo">Dal tempio dell'Abissale a quello della Fiamma</p>
<p>Il fumo del vostro fuoco entra nel nostro cortile, dove asciuga il pesce. Vi preghiamo di spostare il fuoco, o il vento.</p>
<p class="luogo">— Il fuoco è lì da trecento anni. Il pesce da quando?</p>
<p>Da trecentouno.</p>
<p class="luogo">— Siamo mortificati. Provvediamo.</p>
<p class="luogo">Una settimana dopo, dal tempio dell'Abissale</p>
<p>Abbiamo assaggiato il pesce. Vi preghiamo di non spostare niente.</p>
<p class="luogo">Accordo</p>
<p>Il fumo resta. Un pesce su dieci passa dall'altra parte del muro. Il primo giorno dell'anno si mangia insieme, e nessuno prova a convertire nessuno prima del dolce.</p>` },

{ id: "domande", titolo: "Domande a un sacerdote", sotto: "raccolte tra i bambini", tipo: "appunto", corpo: `
<p>Se la Fiamma vuole che tutto cominci, chi fa finire l'inverno?<br><i>Buona domanda. Siediti.</i></p>
<p>L'Abissale tiene anche i pesci che mangiamo?<br><i>Quelli li presta.</i></p>
<p>Che cosa fa il Vuoto tutto il giorno?<br><i>Niente. È bravissimo.</i></p>
<p>Perché non rispondono più?<br><i>Perché, quando rispondevano, litigavano.</i></p>
<p>E adesso chi ci guarda?<br><i>Io, finché non arriva tua madre.</i></p>` },

{ id: "altare", titolo: "Cose lasciate sull'altare", sotto: "inventario di fine anno", tipo: "registro", corpo: `
<table><thead><tr><th>Offerta</th><th>Biglietto</th></tr></thead><tbody>
<tr><td>una spiga</td><td>«grazie»</td></tr>
<tr><td>tre spighe</td><td>«grazie, con gli arretrati»</td></tr>
<tr><td>un mazzo di carte</td><td>«tenetelo voi, per favore»</td></tr>
<tr><td>un dente da latte</td><td>«vale?»</td></tr>
<tr><td>una torta, senza una fetta</td><td>«scusate»</td></tr>
<tr><td>un ferro da cavallo</td><td>«è guarito. Il cavallo, dico»</td></tr>
<tr><td>un paio di stivali</td><td>«li rivorrei a primavera»</td></tr>
<tr><td>un foglio piegato</td><td>niente, dentro. Era pesante lo stesso</td></tr>
</tbody></table>
<p>Gli stivali sono stati ingrassati. A primavera sono venuti a prenderli.</p>` }
]},

{ id: "viste", porta: "sigilli", nome: "Cose viste", nota: "Fatti minuti. Quando qualcosa di grande si muove, si spostano prima le cose piccole.", carte: [

{ id: "giardino", titolo: "Il cane in giardino", sotto: "diario di un malato", tipo: "appunto", corpo: `
<p><b>Primo giorno.</b> C'è un cane in giardino. Seduto. Guarda la finestra.</p>
<p><b>Terzo.</b> È tornato. Ho fatto portare un osso, non l'ha voluto. Mia figlia dice che non è un cane, è una volpe.</p>
<p><b>Nono.</b> Gli racconto la giornata. Ascolta con la testa un po' storta. Se smetto, aspetta.</p>
<p><b>Ventesimo.</b> Piove forte. È lì, asciutto.</p>
<p><b>Trentunesimo.</b> Stamattina mi sono fatto portare giù. Dove si siede, l'erba è dritta.</p>
<p class="luogo">Un'altra mano</p>
<p>Papà è morto ieri sera. L'animale era in casa, ai piedi del letto, e non so da dove sia entrato. Quando ho chiuso gli occhi a papà si è alzato, mi ha guardata e ha aspettato. Allora gli ho raccontato la giornata.</p>` },

{ id: "corda", titolo: "Uno al mare, due al mare", sotto: "filastrocca per saltare la corda", tipo: "frammento", corpo: `
<p>Uno al mare, due al mare,<br>tre sull'isola a contare,<br>quattro, cinque, sei per strada,<br>sette e otto ovunque vada,<br>nove e dieci oltre il mare:<br>chi li ha visti può saltare.</p>
<p>La corda la girano in due. Chi inciampa esce. A «può saltare» non salta mai nessuno: si fermano tutti, ridono, e ricominciano.</p>
<p>Ho chiesto a una bambina da chi l'avesse imparata. «Dalla corda», ha detto.</p>
<aside>Mettila accanto al Computo dei Sigilli e conta. L'Ordine ci mise secoli, a fare quel conto. Non pensò mai di chiedere in cortile.</aside>` },

{ id: "perche-pane", titolo: "Perché si lascia il pane", sotto: "cinque risposte, stesso passo", tipo: "appunto", corpo: `
<p>Ho fermato cinque persone che avevano appena lasciato un pezzo di pane sul mucchio di sassi, e ho chiesto perché.</p>
<p>— Per gli uccelli.<br>— Per chi passa dopo.<br>— Perché mia madre lo faceva, e mia madre non sbagliava mai.<br>— Per chiedere scusa.<br>— Quale pane?</p>
<p>L'ultimo aveva ancora le briciole sulle dita.</p>
<p>Ho passato la notte lì vicino, sotto una coperta. Gli uccelli non l'hanno toccato. Verso l'alba devo essermi appisolato un momento. Quando ho riaperto gli occhi il pane c'era ancora. Era girato dall'altra parte.</p>` },

{ id: "scaglie", titolo: "Certificato di autenticità", sotto: "di tre scaglie di drago", tipo: "fascicolo", corpo: `
<dl><dt>Prima scaglia</dt><dd>Un coccio di tegola, dipinto. Vale due monete.</dd>
<dt>Seconda scaglia</dt><dd>Una conchiglia di fiume. Vale quattro monete, perché è bella.</dd>
<dt>Terza scaglia</dt><dd>Nera, grande come una mano. Messa nel fuoco non si scalda. Provata con la lima, si è consumata la lima.</dd></dl>
<p>Il venditore, richiesto di dire dove l'avesse presa, ha detto: «Come le altre, da mio cugino». Richiesto di dire dove l'avesse presa il cugino, ha smesso di sorridere.</p>
<p>Il perito certifica che la prima e la seconda sono false. Della terza certifica che non la vuole in casa.</p>
<aside>È tra i reperti. D'estate ci tengo sopra il burro.</aside>` },

{ id: "tiepida", titolo: "Se la pietra è tiepida", sotto: "avvertenze della corporazione dei muratori", tipo: "bando", corpo: `
<ol>
<li>Scavando, può capitare una pietra tiepida. Rimettetela dov'era.</li>
<li>Se sopra c'è incisa una torre spezzata, qualcuno è già passato a chiudere. Voi non l'avete vista.</li>
<li>Non portatela a casa per i piedi di vostra madre. È già successo.</li>
<li>Se dormendoci vicino sognate una città dove non siete mai stati, cambiate cantiere.</li>
<li>Al committente si dice che il terreno è cattivo.</li>
<li>Se è tiepido anche il terreno, andate via senza gli attrezzi.</li>
</ol>
<aside>La madre del terzo punto, secondo gli atti della corporazione, la restituì dopo sei giorni. Aveva i piedi caldi, disse, ma sognava sempre le stesse strade, tutte dritte.</aside>` },

{ id: "cari-tre", titolo: "Cari Tre", sotto: "preghiera di un bambino", tipo: "lettera", corpo: `
<p>Cari Tre,</p>
<p>non so a chi di voi tocca mia nonna, così scrivo a tutti.</p>
<p>Fiamma, tu vuoi che le cose comincino. La nonna ha cominciato una calza. Falle finire almeno quella.</p>
<p>Abissale, so che a te piace tenere. Tienila pure, ma da noi.</p>
<p>Vuoto, la mamma dice di non scriverti. Volevo solo avvisarti che la nonna parla moltissimo, e che a te il rumore dà fastidio. Quindi non ti conviene.</p>
<p class="firma">Elio</p>
<aside>Insieme alla lettera c'era una calza. Finita.</aside>` }
]},

/* =========================== IL VUOTO =========================== */
{ id: "piedi", porta: "vuoto", nome: "Da leggere in piedi", nota: "Le ho legate io. Il nodo, però, l'avevo fatto diverso.", carte: [

{ id: "silenzi", titolo: "Qualità di silenzio", sotto: "elenco di un accordatore", tipo: "fascicolo", corpo: `
<dl><dt>Quello della neve</dt><dd>Largo. Ci si sta in tanti.</dd>
<dt>Quello dopo una lite</dt><dd>Ha gli spigoli.</dd>
<dt>Quello di chi ti dorme accanto</dt><dd>Il migliore. Se ne hai uno, non cercarne altri.</dd>
<dt>Quello di una stanza vuota</dt><dd>Si sente il legno.</dd>
<dt>Quello di una stanza che finge di essere vuota</dt><dd>Non si sente il legno.</dd></dl>
<p>L'ultimo l'ho incontrato due volte. La seconda ho parlato io per primo, e ho fatto male.</p>
<aside>Fermati un momento e ascolta. Senti il fuoco? Bene.</aside>` },

{ id: "lina", titolo: "Vieni a prendermi", sotto: "un fedele scrive alla moglie", tipo: "lettera", corpo: `
<p>Cara Lina, sto bene. Qui è tranquillo e la gente è gentile. Avevi torto a preoccuparti.</p>
<p>La prima settimana ho smesso di sognare l'incendio. La seconda ho smesso di avere paura del buio. La terza non mi faceva più male il ginocchio.</p>
<p>Ieri ho pensato a quando ti ammalasti, e non ho sentito niente. Ho provato con la voce della bambina. Niente. Il sacerdote dice che è la pace, che arriva così, una stanza alla volta.</p>
<p>Può darsi. Te lo scrivo finché mi sembra ancora strano.</p>
<p>Vieni a prendermi. Se dico che non voglio, non ascoltarmi.</p>
<aside>Il custode della porta annota, sei giorni dopo: entrata una donna con un mestolo. Usciti in due. Lui si lamentava del ginocchio.</aside>` },

{ id: "tolta", titolo: "La parola tolta", sotto: "leggila ad alta voce, se ci riesci", tipo: "frammento", corpo: `
<p>La casa aveva quattro <span class="abraso" role="img" aria-label="parola tolta">&emsp;&emsp;&emsp;</span> e da ognuna si vedeva il mare. La mattina mia madre le apriva e diceva che l'aria è la prima cosa da mettere in tavola.</p>
<p>D'estate si mangiava accanto alla <span class="abraso" role="img" aria-label="parola tolta">&emsp;&emsp;&emsp;</span> grande. D'inverno mio padre ci infilava la lana, e noi bambini scrivevamo il nome sul vetro, col dito.</p>
<p>Poi qualcuno ha tolto la parola. Senza rumore. Siamo rimasti seduti dov'eravamo e, a poco a poco, a mezzogiorno, abbiamo acceso i lumi.</p>
<aside>Tu la parola l'hai pensata lo stesso. Tienila stretta. Può darsi che da loro, adesso, entri un po' di luce.</aside>` },

{ id: "quaderno", titolo: "Quaderno lasciato aperto", sotto: "sul tavolo della cucina, la notte", tipo: "appunto", corpo: `
<p>Trovo la penna spostata. Stasera lascio il quaderno aperto e scrivo: <i>Chi sei?</i></p>
<p><b>Mattina.</b> Sotto c'è scritto: <i>Chi sei?</i></p>
<p>Scrivo: <i>Io qui ci abito.</i></p>
<p><b>Mattina.</b> <i>Io qui ci abito.</i></p>
<p>Scrivo: <i>Smettila di copiarmi.</i></p>
<p><b>Mattina.</b> <i>Smettila di copiarmi.</i> La grafia è la mia.</p>
<p>Non scrivo niente. Chiudo il quaderno e ci metto sopra la lampada.</p>
<p><b>Mattina.</b> La lampada è al suo posto. Dentro c'è una parola nuova: <i>Continua.</i></p>
<aside>L'Ordine aveva una regola, la sesta: posare la penna, uscire dalla stanza, tornare accompagnati. In quella casa non l'aveva mai letta nessuno.</aside>` },

{ id: "spegnere", titolo: "Per spegnere una candela", sotto: "istruzioni", tipo: "bando", corpo: `
<ol>
<li>Guarda dove sono le pareti.</li>
<li>Guarda dov'è la porta.</li>
<li>Inumidisci due dita. Non soffiare: soffiare è un modo di parlare.</li>
<li>Spegni.</li>
<li>Adesso ascolta. Se non senti niente, buonanotte.</li>
<li>Se senti il tuo nome, riaccendi. Poi chiediti chi lo sapeva.</li>
</ol>
<aside>Le prime quattro righe sono di un copista, dritte. Le ultime due scendono verso l'angolo del foglio. Le ha scritte al buio.</aside>` },

{ id: "promemoria", titolo: "Promemoria", sotto: "di mio pugno", tipo: "appunto", corpo: `
<p>Per quando resto qui sotto fino a tardi.</p>
<ol>
<li>Gli scaffali sono ventisei. Se li conti e vengono ventisette, sali a cenare.</li>
<li>I gatti vedono meglio di te. Se fissano un punto e restano sdraiati, è una falena.</li>
<li>Se fissano un punto e si alzano, alzati anche tu.</li>
<li>Non correggere le carte di questa stanza, nemmeno le virgole. Se ne trovi una corretta, non è la tua grafia.</li>
<li>Se ti senti chiamare, posa la penna ed esci. L'hai copiato cento volte, vale anche per te.</li>
<li>Scrivi di giorno.</li>
</ol>
<p>È notte fonda e sto scrivendo. Barrique si è appena alzato.</p>` }
]}
];

/* numerazione delle carte e ordine per i segnalibri: i nuovi sempre in fondo */
{
  const A = window.ARCHIVIO, nomi = { carte: "Carte", lindhaven: "Lindhaven", quattro: "Quattro", ordine: "Ordine", gente: "Gente", sigilli: "Dieci", vuoto: "Vuoto" }, ROM = ["I", "II", "III"], quale = {};
  for (const f of A.faldoni) { const k = quale[f.porta] = (quale[f.porta] ?? -1) + 1; f.numero = ROM[k]; f.carte.forEach((c, i) => { c.stato = "aperta"; c.faldone = f.id; c.segnatura = `${nomi[f.porta]} · Faldone ${ROM[k]} · ${i + 1}`; A.ordine.push(c.id); }); }
}
