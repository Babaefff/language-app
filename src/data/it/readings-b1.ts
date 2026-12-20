import type { Reading } from '../types';

/** Original B1 texts: future, conditional, congiuntivo and opinions as taught in the B1 units. */
export const READINGS_IT_B1: Reading[] = [
  {
    id: 'it-r-smart', level: 'B1', title: 'Lavorare da casa: sì o no?',
    paragraphs: [
      'Da quando è cominciato il lavoro da casa, molti italiani si chiedono se sia meglio lavorare in ufficio o a casa. Abbiamo chiesto la loro opinione a tre persone.',
      'Giulia, 34 anni, grafica: "Per me è perfetto. Non perdo due ore al giorno nel traffico e riesco a occuparmi di mia figlia. Credo che sia il futuro."',
      'Marco, 45 anni, impiegato: "Io preferirei tornare in ufficio. A casa mi sento solo e lavoro troppo, perché non c\'è un orario. Penso che i colleghi siano importanti."',
      'Elena, 28 anni, programmatrice: "Secondo me, la soluzione migliore è un po\' e un po\': due giorni in ufficio e tre a casa. Spero che la mia azienda lo capisca!"',
    ],
    translation: [
      'Since working from home began, many Italians have been wondering whether it is better to work in the office or at home. We asked three people for their opinion.',
      'Giulia, 34, graphic designer: "For me it\'s perfect. I don\'t waste two hours a day in traffic and I manage to take care of my daughter. I believe it\'s the future."',
      'Marco, 45, office worker: "I would rather go back to the office. At home I feel lonely and I work too much, because there are no set hours. I think colleagues are important."',
      'Elena, 28, programmer: "In my opinion, the best solution is a bit of both: two days in the office and three at home. I hope my company understands that!"',
    ],
    glossary: { chiedono: 'ask (si chiedono = wonder)', grafica: 'graphic designer', perdo: 'I lose / waste', traffico: 'traffic', riesco: 'I manage (riuscire)', impiegato: 'office worker', solo: 'alone / lonely', programmatrice: 'programmer (f)', soluzione: 'solution', figlia: 'daughter', 'quando': 'when (da quando = since)' },
    questions: [
      { q: 'Perché Giulia è contenta di lavorare a casa?', options: ['Non perde tempo nel traffico', 'Guadagna di più', 'Non ha colleghi'], answer: 0 },
      { q: 'Che cosa preferirebbe Marco?', options: ['Tornare in ufficio', 'Lavorare sempre a casa', 'Cambiare lavoro'], answer: 0 },
      { q: 'Perché Marco lavora troppo a casa?', options: ['Non c\'è un orario', 'Ha troppi clienti', 'Il capo lo chiama'], answer: 0 },
      { q: 'Che cosa propone Elena?', options: ['Un po\' in ufficio e un po\' a casa', 'Sempre in ufficio', 'Sempre a casa'], answer: 0 },
    ],
  },
  {
    id: 'it-r-ambiente', level: 'B1', title: 'Una città più verde',
    paragraphs: [
      'Il comune di una piccola città del Nord ha deciso di cambiare. Dal prossimo anno il centro sarà chiuso alle macchine e ci saranno nuove piste ciclabili.',
      'Il sindaco spiega: "Vogliamo che i nostri figli respirino aria pulita. Se tutti useranno di più la bicicletta e l\'autobus, l\'inquinamento diminuirà."',
      'Non tutti però sono d\'accordo. Alcuni negozianti hanno paura che i clienti non vengano più in centro. "Senza parcheggi, la gente andrà al centro commerciale," dice un commerciante.',
      'Il comune promette che il trasporto pubblico sarà gratuito per i primi sei mesi. Vedremo se il progetto funzionerà.',
    ],
    translation: [
      'The council of a small town in the North has decided to change. From next year the centre will be closed to cars and there will be new cycle lanes.',
      'The mayor explains: "We want our children to breathe clean air. If everyone uses the bike and the bus more, pollution will go down."',
      'But not everyone agrees. Some shopkeepers are afraid that customers will no longer come into the centre. "Without car parks, people will go to the shopping centre," says one shopkeeper.',
      'The council promises that public transport will be free for the first six months. We will see if the project works.',
    ],
    glossary: { 'piste ciclabili': 'cycle lanes', piste: 'lanes / tracks', ciclabili: 'for bikes (piste ciclabili = cycle lanes)', sindaco: 'mayor', spiega: 'explains', respirino: 'breathe (congiuntivo)', aria: 'air', alcuni: 'some', negozianti: 'shopkeepers', clienti: 'customers', parcheggi: 'car parks', 'commerciale': 'commercial (centro commerciale = shopping centre)', commerciante: 'shopkeeper / trader', trasporto: 'transport', pubblico: 'public', gratuito: 'free', primi: 'first', funzionerà: 'will work', nord: 'North' },
    questions: [
      { q: 'Che cosa cambierà dal prossimo anno?', options: ['Il centro sarà chiuso alle macchine', 'I negozi chiuderanno', 'Gli autobus costeranno di più'], answer: 0 },
      { q: 'Che cosa vuole il sindaco?', options: ['Che i bambini respirino aria pulita', 'Più parcheggi', 'Un nuovo centro commerciale'], answer: 0 },
      { q: 'Di che cosa hanno paura i negozianti?', options: ['Che i clienti non vengano più', 'Che piova', 'Che i prezzi aumentino'], answer: 0 },
      { q: 'Per quanto tempo l\'autobus sarà gratuito?', options: ['Sei mesi', 'Un anno', 'Sempre'], answer: 0 },
    ],
  },
  {
    id: 'it-r-lettera', level: 'B1', title: 'Caro Matteo',
    paragraphs: [
      'Caro Matteo,\nscusa se ti rispondo solo ora, ma questo mese è stato pazzesco. Ho finalmente trovato un appartamento a Bologna e la settimana prossima mi trasferirò!',
      'Il lavoro nuovo mi piace molto, anche se è faticoso. I colleghi sono gentilissimi e il capo mi ha già promesso un contratto a tempo indeterminato, se tutto andrà bene.',
      'Mi hai chiesto un consiglio per il tuo viaggio in Sicilia. Al posto tuo, noleggerei una macchina: i treni sono pochi e lenti. E ti consiglio di assaggiare gli arancini a Palermo: sono i migliori!',
      'Spero che tu stia bene e che ci possiamo vedere presto. Se vieni a trovarmi a Bologna, ti porterò nella mia osteria preferita.\nUn abbraccio,\nSofia',
    ],
    translation: [
      "Dear Matteo,\nsorry for only answering now, but this month has been crazy. I've finally found a flat in Bologna and next week I'll move!",
      "I really like the new job, even though it's tiring. My colleagues are really kind and the boss has already promised me a permanent contract, if all goes well.",
      "You asked me for advice for your trip to Sicily. If I were you, I'd rent a car: trains are few and slow. And I recommend you try the arancini in Palermo: they're the best!",
      "I hope you're well and that we can see each other soon. If you come and visit me in Bologna, I'll take you to my favourite osteria.\nA hug,\nSofia",
    ],
    glossary: { caro: 'dear', pazzesco: 'crazy', faticoso: 'tiring', gentilissimi: 'very kind', indeterminato: 'permanent (a tempo indeterminato = permanent)', pochi: 'few', lenti: 'slow', arancini: 'arancini (fried rice balls)', palermo: 'Palermo', trovarmi: 'to visit me (venire a trovare = to come and see)', porterò: 'I will take', osteria: 'osteria (a simple traditional restaurant)', preferita: 'favourite', abbraccio: 'hug', 'anche se': 'even though', sofia: 'Sofia (name)', matteo: 'Matteo (name)' },
    questions: [
      { q: 'Dove si trasferirà Sofia?', options: ['A Bologna', 'A Palermo', 'In Sicilia'], answer: 0 },
      { q: 'Che cosa le ha promesso il capo?', options: ['Un contratto a tempo indeterminato', 'Una macchina', 'Una vacanza'], answer: 0 },
      { q: 'Che cosa consiglia Sofia per la Sicilia?', options: ['Noleggiare una macchina', 'Prendere il treno', 'Andare in bicicletta'], answer: 0 },
      { q: 'Che cosa farà Sofia se Matteo va a Bologna?', options: ['Lo porterà in un\'osteria', 'Gli presterà la casa', 'Andrà in Sicilia con lui'], answer: 0 },
    ],
  },
  {
    id: 'it-r-volontari', level: 'B1', title: 'Il sabato dei volontari',
    paragraphs: [
      'Ogni sabato mattina un gruppo di ragazzi si incontra davanti alla biblioteca del quartiere. Sono volontari di un\'associazione che aiuta gli anziani che vivono da soli.',
      'Portano la spesa, fanno due chiacchiere, a volte accompagnano qualcuno dal medico. "All\'inizio pensavo che sarebbe stato noioso," racconta Luca, 19 anni, "invece è la parte più bella della mia settimana."',
      'La signora Rosa, 87 anni, aspetta il sabato con impazienza: "Questi ragazzi sono come nipoti per me. Mi raccontano la loro vita e io racconto la mia."',
      'L\'associazione cerca sempre nuovi volontari. Basta un po\' di tempo e tanta voglia di stare con gli altri.',
    ],
    translation: [
      "Every Saturday morning a group of young people meets in front of the neighbourhood library. They are volunteers from a charity that helps elderly people who live alone.",
      'They bring shopping, have a chat, and sometimes take someone to the doctor. "At first I thought it would be boring," says Luca, 19, "but it\'s the best part of my week."',
      'Mrs Rosa, 87, waits for Saturday impatiently: "These young people are like grandchildren to me. They tell me about their lives and I tell them about mine."',
      'The charity is always looking for new volunteers. All you need is a bit of time and plenty of wish to be with others.',
    ],
    glossary: { gruppo: 'group', davanti: 'in front (davanti a = in front of)', quartiere: 'neighbourhood', soli: 'alone', chiacchiere: 'chats (fare due chiacchiere = to have a chat)', accompagnano: 'they take / accompany', qualcuno: 'someone', inizio: 'beginning', invece: 'instead / but actually', parte: 'part', rosa: 'Rosa (name)', impazienza: 'impatience', nipoti: 'grandchildren', voglia: 'wish / desire', basta: 'all you need is (it is enough)', 'stato': 'been', sarebbe: 'would be' },
    questions: [
      { q: 'Chi aiutano i volontari?', options: ['Gli anziani che vivono soli', 'I bambini', 'I turisti'], answer: 0 },
      { q: 'Che cosa pensava Luca all\'inizio?', options: ['Che sarebbe stato noioso', 'Che sarebbe stato facile', 'Che avrebbe guadagnato'], answer: 0 },
      { q: 'Come considera i ragazzi la signora Rosa?', options: ['Come nipoti', 'Come medici', 'Come vicini'], answer: 0 },
      { q: 'Che cosa serve per diventare volontario?', options: ['Un po\' di tempo e voglia', 'Una laurea', 'Una macchina'], answer: 0 },
    ],
  },
  {
    id: 'it-r-sogni', level: 'B1', title: 'Se potessi…',
    paragraphs: [
      'Abbiamo chiesto ai lettori: "Che cosa fareste se aveste un anno libero e tutti i soldi necessari?" Ecco alcune risposte.',
      'Chiara: "Farei il giro del mondo in barca a vela. È il mio sogno da quando ero bambina, ma ho paura che resterà solo un sogno!"',
      'Davide: "Se potessi, tornerei all\'università e studierei storia dell\'arte. Mi piacerebbe lavorare in un museo."',
      'Paola: "Io comprerei una vecchia casa in campagna e la trasformerei in un piccolo albergo. Penso che sarebbe faticoso, ma bellissimo."',
    ],
    translation: [
      'We asked our readers: "What would you do if you had a free year and all the money you needed?" Here are some answers.',
      'Chiara: "I would sail around the world. It\'s been my dream since I was a little girl, but I\'m afraid it will stay just a dream!"',
      'Davide: "If I could, I would go back to university and study art history. I would like to work in a museum."',
      'Paola: "I would buy an old house in the countryside and turn it into a small hotel. I think it would be tiring, but wonderful."',
    ],
    glossary: { lettori: 'readers', fareste: 'you would do (voi)', aveste: 'you had (se aveste = if you had)', libero: 'free', necessari: 'necessary', alcune: 'some', risposte: 'answers', barca: 'boat', vela: 'sail (barca a vela = sailing boat)', storia: 'history', arte: 'art', trasformerei: 'I would turn / transform', faticoso: 'tiring', davide: 'Davide (name)', paola: 'Paola (name)', chiara: 'Chiara (name)' },
    questions: [
      { q: 'Qual è il sogno di Chiara?', options: ['Il giro del mondo in barca', 'Studiare storia', 'Aprire un albergo'], answer: 0 },
      { q: 'Dove vorrebbe lavorare Davide?', options: ['In un museo', 'In una scuola', 'In campagna'], answer: 0 },
      { q: 'Che cosa farebbe Paola con la casa?', options: ['Un piccolo albergo', 'Un ristorante', 'Una scuola'], answer: 0 },
      { q: 'Come pensa che sarebbe il progetto di Paola?', options: ['Faticoso ma bellissimo', 'Facile e veloce', 'Noioso'], answer: 0 },
    ],
  },
];
