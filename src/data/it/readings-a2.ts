import type { Reading } from '../types';

/** Original A2 texts: past tenses, pronouns and comparisons as taught in the A2 units. */
export const READINGS_IT_A2: Reading[] = [
  {
    id: 'it-r-weekend-roma', level: 'A2', title: 'Un weekend a Roma',
    paragraphs: [
      'Il fine settimana scorso sono andata a Roma con la mia amica Chiara. Siamo partite venerdì sera in treno e siamo arrivate alle dieci.',
      'Sabato mattina abbiamo visto il Colosseo. C\'era una coda lunghissima, ma abbiamo aspettato e alla fine siamo entrate. Faceva caldo e il cielo era azzurro.',
      'Il pomeriggio abbiamo fatto una passeggiata in centro e abbiamo mangiato un gelato vicino alla Fontana di Trevi. Chiara ha fatto molte foto.',
      'Domenica pioveva, così siamo andate a una mostra. Siamo tornate a casa stanchissime, ma felici.',
    ],
    translation: [
      'Last weekend I went to Rome with my friend Chiara. We left on Friday evening by train and arrived at ten.',
      'On Saturday morning we saw the Colosseum. There was a very long queue, but we waited and in the end we went in. It was hot and the sky was blue.',
      'In the afternoon we went for a walk in the centre and ate an ice cream near the Trevi Fountain. Chiara took lots of photos.',
      'On Sunday it was raining, so we went to an exhibition. We came home exhausted, but happy.',
    ],
    glossary: { lunghissima: 'very long', 'così': 'so', trevi: 'Trevi (the fountain)', chiara: 'Chiara (name)', azzurro: 'sky blue', passeggiata: 'walk (fare una passeggiata = to go for a walk)', centro: 'centre', molte: 'many / lots of' },
    questions: [
      { q: 'Come sono andate a Roma?', options: ['In treno', 'In aereo', 'In macchina'], answer: 0 },
      { q: 'Che tempo faceva sabato?', options: ['Faceva caldo', 'Pioveva', 'Nevicava'], answer: 0 },
      { q: 'Dove hanno mangiato il gelato?', options: ['Vicino alla Fontana di Trevi', 'Al Colosseo', 'In albergo'], answer: 0 },
      { q: 'Perché domenica sono andate a una mostra?', options: ['Perché pioveva', 'Perché faceva caldo', 'Perché era gratis'], answer: 0 },
    ],
  },
  {
    id: 'it-r-nonno', level: 'A2', title: 'Il nonno racconta',
    paragraphs: [
      'Quando ero bambino, abitavo in un piccolo paese in campagna. Non c\'erano macchine e tutti andavano a piedi o in bicicletta.',
      'Mio padre lavorava nei campi e mia madre faceva il pane ogni mattina. Io avevo tre fratelli e giocavamo sempre nel bosco vicino a casa.',
      'La scuola era lontana: ogni giorno camminavamo un\'ora. La maestra era severa, ma molto brava.',
      'Un giorno, quando avevo dodici anni, è arrivata la prima televisione del paese. Tutti sono venuti a casa nostra a guardarla!',
    ],
    translation: [
      'When I was a child, I lived in a small village in the countryside. There were no cars and everyone went on foot or by bike.',
      'My father worked in the fields and my mother made bread every morning. I had three brothers and we always played in the woods near home.',
      'The school was far away: every day we walked for an hour. The teacher was strict, but very good.',
      'One day, when I was twelve, the first television in the village arrived. Everyone came to our house to watch it!',
    ],
    glossary: { "c'erano": 'there were', tutti: 'everyone', andavano: 'went / used to go', campi: 'fields', camminavamo: 'we walked / used to walk', severa: 'strict', 'televisione': 'television', nostra: 'our', guardarla: 'to watch it', "un'ora": 'an hour' },
    questions: [
      { q: 'Dove abitava il nonno da bambino?', options: ['In campagna', 'In città', 'Al mare'], answer: 0 },
      { q: 'Che cosa faceva la madre ogni mattina?', options: ['Il pane', 'Il bucato', 'La spesa'], answer: 0 },
      { q: 'Come andavano a scuola?', options: ['A piedi', 'In autobus', 'In bicicletta'], answer: 0 },
      { q: 'Che cosa è successo quando il nonno aveva dodici anni?', options: ['È arrivata la prima televisione', 'Si è trasferito in città', 'Ha cambiato scuola'], answer: 0 },
    ],
  },
  {
    id: 'it-r-colloquio', level: 'A2', title: 'Il colloquio di lavoro',
    paragraphs: [
      'Martedì Luca ha fatto un colloquio in un\'azienda di Bologna. Si è alzato presto, si è messo la giacca e ha preso il treno delle sette.',
      'Era un po\' nervoso, perché voleva molto quel lavoro. Il capo era una donna simpatica e gli ha fatto molte domande sulla sua esperienza.',
      'Luca le ha raccontato che lavora in un ristorante da due anni e che si è laureato in economia l\'anno scorso.',
      'Ieri gli hanno telefonato: il lavoro è suo! Comincia il mese prossimo, a tempo pieno.',
    ],
    translation: [
      'On Tuesday Luca had an interview at a company in Bologna. He got up early, put on his jacket and took the seven o’clock train.',
      'He was a bit nervous, because he really wanted that job. The boss was a nice woman and she asked him lots of questions about his experience.',
      'Luca told her that he has been working in a restaurant for two years and that he graduated in economics last year.',
      'Yesterday they phoned him: the job is his! He starts next month, full-time.',
    ],
    glossary: { messo: 'put on (mettere)', voleva: 'wanted', quel: 'that', donna: 'woman', domande: 'questions', sulla: 'about the (su + la)', economia: 'economics', suo: 'his', comincia: 'starts', bologna: 'Bologna' },
    questions: [
      { q: 'Come è andato Luca a Bologna?', options: ['In treno', 'In macchina', 'In autobus'], answer: 0 },
      { q: 'Perché era nervoso?', options: ['Voleva molto il lavoro', 'Era in ritardo', 'Non aveva la giacca'], answer: 0 },
      { q: 'Da quanto tempo lavora in un ristorante?', options: ['Da due anni', 'Da un anno', 'Da sei mesi'], answer: 0 },
      { q: 'Quando comincia il nuovo lavoro?', options: ['Il mese prossimo', 'Domani', 'Fra un anno'], answer: 0 },
    ],
  },
  {
    id: 'it-r-compleanno', level: 'A2', title: 'Una festa a sorpresa',
    paragraphs: [
      'Sabato era il compleanno di Sara. I suoi amici volevano farle una sorpresa, così hanno organizzato una festa a casa di Paolo.',
      'Paolo ha comprato le bibite e Giulia ha fatto una torta al cioccolato. Gli altri hanno portato i regali: un libro, una sciarpa e un orologio.',
      'Alle otto Sara è arrivata: pensava di cenare solo con Paolo. Quando ha aperto la porta, tutti hanno gridato "Tanti auguri!".',
      'Sara era emozionatissima e ha pianto un po\'. Hanno ballato e riso fino a mezzanotte. È stata la festa più bella dell\'anno!',
    ],
    translation: [
      "Saturday was Sara's birthday. Her friends wanted to give her a surprise, so they organised a party at Paolo's house.",
      'Paolo bought the drinks and Giulia made a chocolate cake. The others brought the presents: a book, a scarf and a watch.',
      'At eight Sara arrived: she thought she was having dinner with just Paolo. When she opened the door, everyone shouted "Happy birthday!".',
      'Sara was very moved and cried a little. They danced and laughed until midnight. It was the best party of the year!',
    ],
    glossary: { volevano: 'wanted', farle: 'to give her / to make for her', sorpresa: 'surprise', organizzato: 'organised', bibite: 'soft drinks', cioccolato: 'chocolate', altri: 'others', pensava: 'she thought', cenare: 'to have dinner', solo: 'only / just', gridato: 'shouted', emozionatissima: 'very moved', 'fino a': 'until', fino: 'until (fino a)', stata: 'been / was (essere)' },
    questions: [
      { q: 'Dove hanno fatto la festa?', options: ['A casa di Paolo', 'A casa di Sara', 'In un ristorante'], answer: 0 },
      { q: 'Chi ha fatto la torta?', options: ['Giulia', 'Paolo', 'Sara'], answer: 0 },
      { q: 'Che cosa pensava Sara?', options: ['Di cenare con Paolo', 'Di andare al cinema', 'Di restare a casa'], answer: 0 },
      { q: 'Fino a quando hanno ballato?', options: ['Fino a mezzanotte', 'Fino alle otto', 'Fino alla mattina'], answer: 0 },
    ],
  },
  {
    id: 'it-r-trasloco', level: 'A2', title: 'Città o campagna?',
    paragraphs: [
      'Due anni fa Marta e suo marito si sono trasferiti da Milano a un piccolo paese in Toscana. A Milano lavoravano tutto il giorno e non avevano mai tempo.',
      'In campagna la vita è più tranquilla. La casa è più grande e meno cara dell\'appartamento di Milano, e c\'è un giardino con molti alberi.',
      'Però ci sono anche problemi: i negozi sono lontani, l\'autobus passa solo tre volte al giorno e d\'inverno a volte nevica.',
      '"Mi manca un po\' la città," dice Marta, "ma qui siamo più felici. E i bambini giocano fuori tutti i giorni."',
    ],
    translation: [
      'Two years ago Marta and her husband moved from Milan to a small village in Tuscany. In Milan they worked all day and never had time.',
      "In the countryside life is calmer. The house is bigger and less expensive than the flat in Milan, and there's a garden with lots of trees.",
      'But there are problems too: the shops are far away, the bus only comes three times a day and in winter it sometimes snows.',
      '"I miss the city a bit," says Marta, "but here we are happier. And the children play outside every day."',
    ],
    glossary: { toscana: 'Tuscany', vita: 'life', 'però': 'but / however', problemi: 'problems', passa: 'comes / passes', volte: 'times', "d'inverno": 'in winter', manca: 'is missing (mi manca = I miss)', 'mi manca': 'I miss', fuori: 'outside', bambini: 'children', lavoravano: 'they worked', avevano: 'they had' },
    questions: [
      { q: 'Quando si sono trasferiti?', options: ['Due anni fa', 'L\'anno scorso', 'Dieci anni fa'], answer: 0 },
      { q: 'Com\'è la casa in campagna?', options: ['Più grande e meno cara', 'Più piccola e più cara', 'Uguale'], answer: 0 },
      { q: 'Qual è un problema?', options: ['I negozi sono lontani', 'Non c\'è il giardino', 'Fa troppo caldo'], answer: 0 },
      { q: 'Che cosa fanno i bambini?', options: ['Giocano fuori ogni giorno', 'Guardano la tv', 'Vanno a Milano'], answer: 0 },
    ],
  },
];
