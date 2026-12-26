/* ============================================================
   L'ARCHIVIO DEI SIGILLI — le due stanze senza porta
   I Reperti: dodici oggetti ritrovati, ognuno con il suo cartello.
   "poi" compare quando si è letta la carta indicata in "carta".
   Il Gioco: per ora un tavolo coperto e un foglio.
   ============================================================ */
window.ARCHIVIO.stanzini = [
{ id: "reperti", az: 59.2, passo: "ferro", nome: "I Reperti", dentro: "I Reperti",
  nota: "Cose trovate dove non dovevano stare. Le ho pulite poco. Lo sporco, spesso, è la parte sincera.",
  oggetti: [

  { id: "scandaglio", nome: "Lo scandaglio", dati: "Piombo e canapa. Largo un palmo. Dall'orlo dell'Abisso.", alt: "Un peso di piombo con quattro solchi paralleli, accanto a una matassa di corda.",
    corpo: "La corda fu calata per quattrocento passi. Ne tornarono su trecentonovanta. Il capo è intero: nessuno l'ha tagliata, nessuno l'ha strappata. Sul piombo ci sono quattro solchi vicini, lisci, larghi quanto un dito. Ci ho appoggiato la mano. Non combacia, per fortuna.",
    carta: "sunniva", poi: "Due tiri, piano. Lei rispose per educazione. Dieci passi di corda, secondo me, se li sono tenuti per ricordo." },

  { id: "candela", nome: "Candela consumata da un lato", dati: "Cera d'api su un piattino d'ottone. Dalla Lanterna Spenta, Lindhaven.", alt: "Una candela bruciata soltanto da una parte, alta e affilata dall'altra.",
    corpo: "Ha bruciato per una notte intera sul comodino di un viaggiatore. La finestra era chiusa. La cera è colata tutta dalla parte del letto, e il lato verso il muro è rimasto com'era. Lui lasciò scritto di avere dormito benissimo, e di essersi svegliato con la guancia calda.",
    carta: "candele-rese", poi: "L'ho accesa una volta sola, per prova. Ho chiesto a un amico di sedersi di fronte a me. La fiamma non sapeva da che parte andare." },

  { id: "sfera", nome: "Sfera di luce, spenta", dati: "Materia sconosciuta. Un palmo e mezzo. Dall'Isola dell'Archivio.", alt: "Una sfera di vetro scuro con una crepa a stella, su un piedistallo di legno.",
    corpo: "Faceva luce tra gli scaffali dell'Ordine. Come, non l'ho trovato scritto da nessuna parte: chi la spolverava, a domanda, rispondeva che spolverava. È arrivata qui su un carro, nella paglia. A metà strada il carrettiere ha sentito un rumore piccolo, come di ghiaccio, e da quel momento ha viaggiato al buio.",
    carta: "sfere", poi: "È la quarta. Accanto alla crepa c'è ancora il graffio del gatto. Un po' di colpa, secondo me, ce l'ha lui." },

  { id: "specchio", nome: "Specchio nero", dati: "Pietra lucidata. Due palmi. Dal margine della Macchia.", alt: "Un disco di pietra nera e lucida. Nel riflesso si distingue una candela accesa che nello scomparto non c'è.",
    corpo: "Riflette tutto, in ritardo di un battito. Se alzi una mano la alza anche lui, quando ha finito di pensarci. Nello scomparto non c'è nessuna candela accesa. Quella che vedi l'ho spenta poco prima che arrivassi, e lui non se n'è ancora accorto.",
    carta: "perizia", poi: "Una volta l'anno lo giro verso la stanza e rifaccio la terza prova. I battiti, adesso, sono tre." },

  { id: "campanella", nome: "Campanella senza battaglio", dati: "Bronzo. Un palmo. Il battaglio è stato tolto con una tenaglia.", alt: "Una campana di bronzo coricata: si vede l'interno vuoto, con il gancio del battaglio.",
    corpo: "Glielo tolse il campanaro in persona, e non ne diede ragione. Da allora non ha più suonato. La tengo coricata, così si vede che dentro non c'è niente. A qualcuno non basta: la prende in mano, la scuote e poi si volta a guardare la porta.",
    carta: "tolm", poi: "Fratello Tolm aveva contato tredici. Tolse il battaglio per poter dire agli altri che no, non era stata lei." },

  { id: "chiavi", nome: "Il mazzo di Brann", dati: "Ferro, ottone, legno di melo. Trentaquattro pezzi.", alt: "Un grande anello di ferro con molte chiavi: una è di legno, una è chiara e le altre le stanno lontane.",
    corpo: "Trentatré chiavi si toccano, tintinnano, si confondono. Una no. È fredda in ogni stagione, e le altre, comunque tu appenda il mazzo, le lasciano un po' di spazio. Quella di legno non apre niente ed è la più consumata di tutte.",
    carta: "brann", poi: "Il nipote voleva aiutare. Fratello Brann, a giudicare dal legno, se la rigirava tra le dita tutto il giorno." },

  { id: "venti", nome: "Corda dei tenuti", dati: "Canapa. Tre nodi, uno sciolto a metà. Da un tempio sulla costa.", alt: "Una corda appesa a due pioli, con tre nodi di grandezza diversa.",
    corpo: "Per la gente dell'Abissale chi annega non è morto: è tenuto. Per ognuno si fa un nodo. A ogni marea si prende la corda, si dice il nome e si tira, piano. Il nodo si scioglie soltanto se qualcuno torna. In tanti anni ne hanno cominciato uno, e poi si sono fermati a metà.",
    carta: "tenuti", poi: "È il nodo di Orso Lame. L'ha chiesto lui. Sciolto del tutto, dice, non insegna niente a nessuno. A metà fa vedere come si fa." },

  { id: "scarpa", nome: "Scarpa murata", dati: "Cuoio. Piede sinistro, da adulto. Trovata dentro un camino.", alt: "Una vecchia scarpa di cuoio, molto consumata, con la calce ancora attorno.",
    corpo: "Si murava una scarpa vecchia vicino al camino. Perché, chi lo faceva non lo sapeva dire: l'aveva visto fare a sua madre. L'inventario della casa dice che, quel giorno, la suola era ancora buona. Guardala adesso.",
    carta: "trovati", poi: "Ho pensato alle quattordici di Lindhaven. Questa viene da un'altra casa, da un altro paese. Anche questa, però, è sinistra." },

  { id: "bottiglia", nome: "Bottiglia da soglia", dati: "Terraglia, ceralacca, filo rosso. Sepolta sotto un gradino.", alt: "Una bottiglia di terracotta sigillata con la ceralacca rossa; accanto, sale e spilli piegati.",
    corpo: "Dentro ci sono sale, filo e spilli storti. Serve a tenere fuori la magia, che quasi nessuno ha visto e di cui tutti hanno paura. Chi arriva con cattive intenzioni, dicono, deve contare gli spilli prima di entrare, e intanto fa giorno. Una sera ho provato a contarli anch'io, da quelli rimasti fuori. Quando ho alzato la testa era mattina.",
    carta: "spegnere", poi: "Erano ventinove. O ventotto. Dovrei ricontarli." },

  { id: "lastra", nome: "La lastra dell'aula", dati: "Pietra grigia. Due palmi per tre. Una parola è stata tolta.", alt: "Una lastra di pietra incisa: si legge LA, poi una zona scalpellata, poi È CHIUSA.",
    corpo: "Stava sul muro di una scuola, sopra una soglia. Qualcuno ha tolto una parola, con lo scalpello e con molta cura. Il muratore che l'ha staccata per portarmela dice che non ha fatto fatica: dietro, dove doveva esserci il muro, passava aria.",
    carta: "lezione", poi: "«Alla terza sentivamo l'aria del corridoio.» Non ci è voluto tanto. È bastata la prima." },

  { id: "scaglia", nome: "Scaglia nera", dati: "Materia ignota. Grande come una mano. Dal banco di un ambulante.", alt: "Una grande scaglia nera su un sostegno; accanto, un piattino con un pezzo di burro.",
    corpo: "Nel fuoco non si scalda, al sole nemmeno. Per questo d'estate ci tengo vicino il burro. La sera la poso dritta e la mattina la trovo girata di qualche dito, sempre a nord. Le carte, da quella parte, segnano un'isola di montagne e nessun porto. Barolo ci passa davanti spesso. Di spalle, mai.",
    carta: "scaglie", poi: "Il perito aveva ragione su tutte e tre. Anche a non volerla in casa." },

  { id: "moneta", nome: "Moneta lasciata alla montagna", dati: "Argento. Senza più faccia. Dal mucchio di sassi del passo centrale.", alt: "Una moneta d'argento liscia, appoggiata davanti a una ciotola piena di monete scure.",
    corpo: "Le monete lasciate al passo non le prende nessuno. Ce n'erano duemila, nere di pioggia, e in mezzo questa: lucida, con la faccia consumata fino a sparire. Succede alle monete che passano di mano per cent'anni. Lassù, di mani, non ne arrivavano.",
    carta: "pane-filo", poi: "Quando la guida mi ha visto raccoglierla è impallidita. Le ho detto che la riportavo in primavera. Sono passate diverse primavere, e la guida mi scrive ancora." }
  ] },

{ id: "gioco", az: 148.9, passo: "tenda", nome: "Il Gioco", dentro: "Il Gioco",
  nota: "Ho finito di scavare da poco. Attento alle schegge.",
  carta: { id: "gioco", titolo: "Non toccare il panno", sotto: "foglietto lasciato sul bordo del tavolo", segnatura: "Il Gioco", stato: "aperta", tipo: "appunto", corpo: `
<p>Il gioco c'è. Sotto il panno i pezzi sono ancora dove li ha lasciati l'ultima partita, e la partita non era finita.</p>
<p>Le regole le sto ricopiando. Ne ho trovate due versioni, di due mani diverse, e non vanno d'accordo su chi comincia. Mi serve ancora un po' di tempo.</p>
<p>Una delle due tazze è mia. L'altra era già qui.</p>
<aside>Quando sarà pronto toglierò il panno io. Se lo trovi già tolto, esci, e di' ai gatti di uscire anche loro.</aside>` } }
];
