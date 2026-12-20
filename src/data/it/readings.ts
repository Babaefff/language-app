import type { Reading } from '../types';
import { vary } from './registry';
import { READINGS_IT_A2 } from './readings-a2';
import { READINGS_IT_B1 } from './readings-b1';

/** Original A1 texts, built only from grammar taught in the A1 units. */
const READINGS_IT_A1: Reading[] = [
  {
    id: 'it-r-giulia', level: 'A1', title: 'Mi chiamo Giulia',
    paragraphs: [
      'Ciao! Mi chiamo Giulia e ho ventiquattro anni. Sono italiana, di Napoli, ma adesso abito a Milano.',
      'Sono infermiera e lavoro in un grande ospedale. La mattina mi alzo alle sei, perché comincio a lavorare alle sette.',
      'Ho un fratello, Luca. Lui è studente e abita a Napoli con i nostri genitori. Il fine settimana parliamo al telefono e a volte andiamo al cinema insieme.',
    ],
    translation: [
      'Hi! My name is Giulia and I am twenty-four. I am Italian, from Naples, but now I live in Milan.',
      'I am a nurse and I work in a big hospital. In the morning I get up at six, because I start work at seven.',
      'I have a brother, Luca. He is a student and lives in Naples with our parents. At the weekend we talk on the phone and sometimes we go to the cinema together.',
    ],
    glossary: { ventiquattro: 'twenty-four', infermiera: 'nurse (female)', nostri: 'our', telefono: 'phone', 'a volte': 'sometimes', volte: 'times (a volte = sometimes)', napoli: 'Naples', milano: 'Milan' },
    questions: [
      { q: 'Quanti anni ha Giulia?', options: ['24 anni', '20 anni', '34 anni'], answer: 0 },
      { q: 'Dove abita Giulia adesso?', options: ['A Milano', 'A Napoli', 'A Roma'], answer: 0 },
      { q: 'Che lavoro fa Giulia?', options: ['Infermiera', 'Studentessa', 'Insegnante'], answer: 0 },
      { q: 'Con chi abita Luca?', options: ['Con i genitori', 'Con Giulia', 'Da solo'], answer: 0 },
    ],
  },
  {
    id: 'it-r-mercato', level: 'A1', title: 'Al mercato',
    paragraphs: [
      'Il sabato mattina Paolo va al mercato. Fa bello e c\'è molta gente.',
      'Prima compra il pane e la frutta. Poi prende un chilo di mele e dei pomodori. Non compra la carne, perché non mangia la carne.',
      '– Buongiorno, vorrei del formaggio, per favore.\n– Certo. Questo? È molto buono.\n– Sì, grazie. Quanto costa?\n– Otto euro.',
      'Paolo paga e torna a casa. Prepara il pranzo per i suoi amici.',
    ],
    translation: [
      'On Saturday mornings Paolo goes to the market. The weather is nice and there are a lot of people.',
      "First he buys bread and fruit. Then he takes a kilo of apples and some tomatoes. He doesn't buy meat, because he doesn't eat meat.",
      "– Good morning, I'd like some cheese, please.\n– Of course. This one? It's very good.\n– Yes, thank you. How much is it?\n– Eight euros.",
      'Paolo pays and goes back home. He makes lunch for his friends.',
    ],
    glossary: { gente: 'people', prima: 'first', pomodori: 'tomatoes', dei: 'some (di + i)', del: 'some (di + il)', certo: 'of course', paga: 'pays (pagare)', torna: 'goes back (tornare)', prepara: 'makes / prepares', suoi: 'his', amici: 'friends', mele: 'apples', questo: 'this one', bello: 'nice (fa bello = the weather is nice)' },
    questions: [
      { q: 'Quando va al mercato Paolo?', options: ['Il sabato mattina', 'La domenica sera', 'Ogni giorno'], answer: 0 },
      { q: 'Perché non compra la carne?', options: ['Non mangia la carne', 'È troppo cara', 'Non c\'è'], answer: 0 },
      { q: 'Quanto costa il formaggio?', options: ['Otto euro', 'Due euro', 'Dieci euro'], answer: 0 },
      { q: 'Per chi prepara il pranzo?', options: ['Per i suoi amici', 'Per sua madre', 'Per sé'], answer: 0 },
    ],
  },
  {
    id: 'it-r-casa', level: 'A1', title: 'La nuova casa di Sara',
    paragraphs: [
      'Sara abita in un appartamento nuovo, vicino alla stazione. L\'appartamento non è grande, ma è molto bello.',
      'C\'è un soggiorno con un divano verde e una finestra grande. La cucina è piccola, ma c\'è un tavolo per quattro persone.',
      'Ci sono due camere: una per Sara e una per gli ospiti. Non c\'è un giardino, ma c\'è un balcone con molti fiori.',
    ],
    translation: [
      "Sara lives in a new flat, near the station. The flat isn't big, but it is very nice.",
      'There is a living room with a green sofa and a big window. The kitchen is small, but there is a table for four people.',
      "There are two bedrooms: one for Sara and one for guests. There isn't a garden, but there is a balcony with lots of flowers.",
    ],
    glossary: { persone: 'people', ospiti: 'guests', balcone: 'balcony', molti: 'many / lots of', fiori: 'flowers', una: 'one / a' },
    questions: [
      { q: 'Dove è l\'appartamento?', options: ['Vicino alla stazione', 'Lontano dalla città', 'Vicino al mare'], answer: 0 },
      { q: 'Com\'è la cucina?', options: ['Piccola', 'Grande', 'Nuova e grande'], answer: 0 },
      { q: 'Quante camere ci sono?', options: ['Due', 'Una', 'Tre'], answer: 0 },
      { q: 'C\'è un giardino?', options: ['No, c\'è un balcone', 'Sì, molto grande', 'Sì, con molti fiori'], answer: 0 },
    ],
  },
  {
    id: 'it-r-luca', level: 'A1', title: 'Una giornata di Luca',
    paragraphs: [
      'Luca è studente all\'università di Bologna. Di solito si alza alle otto e fa colazione con un caffè e un cornetto.',
      'Alle nove va a lezione in bicicletta. A pranzo mangia alla mensa con i suoi amici. Il pomeriggio studia in biblioteca.',
      'La sera cucina la pasta e guarda un film. Va a letto tardi, a mezzanotte, perché la sera legge molto.',
    ],
    translation: [
      'Luca is a student at the University of Bologna. He usually gets up at eight and has breakfast with a coffee and a croissant.',
      'At nine he goes to class by bike. At lunch he eats in the canteen with his friends. In the afternoon he studies in the library.',
      'In the evening he cooks pasta and watches a film. He goes to bed late, at midnight, because in the evening he reads a lot.',
    ],
    glossary: { 'università': 'university', cornetto: 'croissant', mensa: 'canteen', biblioteca: 'library', studia: 'studies (studiare)', cucina: 'cooks (cucinare)', guarda: 'watches (guardare)', suoi: 'his', amici: 'friends', bologna: 'Bologna' },
    questions: [
      { q: 'A che ora si alza Luca?', options: ['Alle otto', 'Alle nove', 'A mezzanotte'], answer: 0 },
      { q: 'Come va a lezione?', options: ['In bicicletta', 'In autobus', 'A piedi'], answer: 0 },
      { q: 'Dove studia il pomeriggio?', options: ['In biblioteca', 'A casa', 'Alla mensa'], answer: 0 },
      { q: 'Perché va a letto tardi?', options: ['Legge molto', 'Lavora la sera', 'Guarda la televisione'], answer: 0 },
    ],
  },
  {
    id: 'it-r-weekend', level: 'A1', title: 'Il fine settimana',
    paragraphs: [
      'Ciao Marta!\nCome stai? Io sto bene. Questo fine settimana sono a Firenze con mia sorella.',
      'Sabato mattina andiamo al museo e il pomeriggio facciamo una passeggiata in centro. Fa caldo e c\'è il sole!',
      'Domenica vogliamo mangiare in un ristorante tipico. Mi piace molto la cucina toscana. E tu, che cosa fai questo fine settimana?\nA presto,\nElena',
    ],
    translation: [
      "Hi Marta!\nHow are you? I'm fine. This weekend I'm in Florence with my sister.",
      "On Saturday morning we're going to the museum and in the afternoon we're going for a walk in the centre. It's hot and sunny!",
      'On Sunday we want to eat in a traditional restaurant. I really like Tuscan food. And you, what are you doing this weekend?\nSee you soon,\nElena',
    ],
    glossary: { passeggiata: 'walk (fare una passeggiata = to go for a walk)', centro: 'centre', tipico: 'typical / traditional', toscana: 'Tuscan', cucina: 'cooking / food (and kitchen)', firenze: 'Florence', questo: 'this' },
    questions: [
      { q: 'Dove è Elena?', options: ['A Firenze', 'A Roma', 'A casa'], answer: 0 },
      { q: 'Con chi è?', options: ['Con sua sorella', 'Con Marta', 'Con i genitori'], answer: 0 },
      { q: 'Che tempo fa?', options: ['Fa caldo e c\'è il sole', 'Piove', 'Fa freddo'], answer: 0 },
      { q: 'Che cosa vogliono fare domenica?', options: ['Mangiare in un ristorante', 'Andare al museo', 'Partire presto'], answer: 0 },
    ],
  },
  {
    id: 'it-r-bar', level: 'A1', title: 'Al bar',
    paragraphs: [
      '– Buongiorno! Che cosa prende?\n– Buongiorno. Vorrei un cappuccino e un cornetto, per favore.\n– Il cornetto vuoto o alla crema?\n– Alla crema, grazie.',
      '– E per Lei, signora?\n– Per me un caffè e un bicchiere d\'acqua naturale.\n– Subito!',
      '– Quanto pago?\n– Sono sei euro e cinquanta.\n– Ecco a Lei. Arrivederci!\n– Grazie, arrivederci!',
    ],
    translation: [
      "– Good morning! What will you have?\n– Good morning. I'd like a cappuccino and a croissant, please.\n– The croissant plain or with custard?\n– With custard, thank you.",
      '– And for you, madam?\n– For me a coffee and a glass of still water.\n– Right away!',
      '– How much do I pay?\n– It’s six euros fifty.\n– Here you are. Goodbye!\n– Thank you, goodbye!',
    ],
    glossary: { cappuccino: 'cappuccino', cornetto: 'croissant', vuoto: 'plain (literally: empty)', crema: 'custard', pago: 'do I pay (pagare)', 'ecco a lei': 'here you are (formal)', cinquanta: 'fifty' },
    questions: [
      { q: 'Che cosa prende l\'uomo?', options: ['Un cappuccino e un cornetto', 'Un caffè e un\'acqua', 'Un tè'], answer: 0 },
      { q: 'Com\'è il cornetto?', options: ['Alla crema', 'Vuoto', 'Al cioccolato'], answer: 0 },
      { q: 'Che cosa beve la signora?', options: ['Un caffè e un\'acqua', 'Un cappuccino', 'Un tè freddo'], answer: 0 },
      { q: 'Quanto pagano?', options: ['Sei euro e cinquanta', 'Cinque euro e sessanta', 'Sedici euro'], answer: 0 },
    ],
  },
];

/** Traditional Italian songs, all in the public domain (19th century or older). */
const SONGS: Reading[] = [
  {
    id: 'it-s-martino', song: true, level: 'A1', title: 'Fra Martino',
    source: 'Traditional round, the Italian version of Frère Jacques (public domain)',
    paragraphs: ['Fra Martino, campanaro,\ndormi tu? Dormi tu?\nSuona le campane, suona le campane!\nDin don dan, din don dan.'],
    translation: ['Brother Martin, bell-ringer,\nare you sleeping? Are you sleeping?\nRing the bells, ring the bells!\nDing dong dang, ding dong dang.'],
    glossary: { fra: 'brother (a monk’s title)', martino: 'Martin', campanaro: 'bell-ringer', dormi: 'are you sleeping (dormire, tu)', suona: 'ring! (suonare, command)', campane: 'bells', din: 'ding (bell sound)', don: 'dong', dan: 'dang' },
    questions: [
      { q: 'Che cosa fa Fra Martino?', options: ['Dorme', 'Canta', 'Mangia'], answer: 0 },
      { q: 'Che cosa deve suonare?', options: ['Le campane', 'La chitarra', 'Il telefono'], answer: 0 },
    ],
  },
  {
    id: 'it-s-giro', song: true, level: 'A1', title: 'Giro giro tondo',
    source: 'Traditional children’s ring game (public domain)',
    paragraphs: ['Giro giro tondo,\ncasca il mondo,\ncasca la terra,\ntutti giù per terra!'],
    translation: ['Ring-a-ring o’ roses (literally: turn, turn, round),\nthe world falls down,\nthe earth falls down,\neveryone down on the ground!'],
    glossary: { giro: 'turn / I turn', tondo: 'round', casca: 'falls (cascare)', mondo: 'world', terra: 'earth / ground', tutti: 'everyone', 'giù': 'down', per: 'onto (per terra = on the ground)' },
    questions: [
      { q: 'Che cosa casca?', options: ['Il mondo e la terra', 'Il sole', 'La casa'], answer: 0 },
      { q: 'Dove vanno tutti alla fine?', options: ['Giù per terra', 'A casa', 'A letto'], answer: 0 },
    ],
  },
  {
    id: 'it-s-tanti', song: true, level: 'A1', title: 'Tanti auguri a te',
    source: 'The Italian words of "Happy Birthday to You" (public domain)',
    paragraphs: ['Tanti auguri a te,\ntanti auguri a te,\ntanti auguri a Maria,\ntanti auguri a te!'],
    translation: ['Happy birthday to you (literally: many good wishes to you),\nhappy birthday to you,\nhappy birthday, dear Maria,\nhappy birthday to you!'],
    glossary: { tanti: 'many', auguri: 'good wishes (tanti auguri = happy birthday)', te: 'you (after a / per / con)', maria: 'Maria (a name: sing any name here)' },
    questions: [
      { q: 'Quando si canta questa canzone?', options: ['Al compleanno', 'A Natale', 'La mattina'], answer: 0 },
      { q: '"Tanti auguri" vuol dire…', options: ['Happy birthday / best wishes', 'Good night', 'Thank you'], answer: 0 },
    ],
  },
  {
    id: 'it-s-lavanderina', song: true, level: 'A1', title: 'La bella lavanderina',
    source: 'Traditional children’s song and game (public domain)',
    paragraphs: ['La bella lavanderina\nche lava i fazzoletti\nper i poveretti\ndella città.', 'Fai un salto,\nfanne un altro,\nfai la giravolta,\nfalla un\'altra volta,\nguarda in su,\nguarda in giù,\ndai un bacio a chi vuoi tu!'],
    translation: ['The pretty little washerwoman\nwho washes the handkerchiefs\nfor the poor people\nof the town.', 'Do a jump,\ndo another one,\nturn around,\ndo it once more,\nlook up,\nlook down,\ngive a kiss to whoever you like!'],
    glossary: { lavanderina: 'little washerwoman', che: 'who', lava: 'washes (lavare)', fazzoletti: 'handkerchiefs', poveretti: 'poor people', salto: 'jump', fanne: 'do (one) of them', altro: 'another (one)', altra: 'another', giravolta: 'turn (spinning round)', falla: 'do it', volta: 'time (un’altra volta = once more)', guarda: 'look! (guardare)', su: 'up', 'giù': 'down', dai: 'give! (dare)', bacio: 'kiss', chi: 'whoever / who', vuoi: 'you want (volere)' },
    questions: [
      { q: 'Che cosa lava la lavanderina?', options: ['I fazzoletti', 'I piatti', 'La macchina'], answer: 0 },
      { q: 'Per chi lava?', options: ['Per i poveretti', 'Per sua madre', 'Per i bambini'], answer: 0 },
      { q: 'Alla fine, che cosa dai?', options: ['Un bacio', 'Un fiore', 'Un libro'], answer: 0 },
    ],
  },
  {
    id: 'it-s-lucia', song: true, level: 'A1', title: 'Santa Lucia',
    source: 'Teodoro Cottrau, 1849 (public domain)',
    paragraphs: ['Sul mare luccica\nl\'astro d\'argento.\nPlacida è l\'onda,\nprospero è il vento.\nVenite all\'agile\nbarchetta mia!\nSanta Lucia! Santa Lucia!', 'Con questo zeffiro\ncosì soave,\noh, com\'è bello\nstar sulla nave!\nSu, passeggeri,\nvenite via!\nSanta Lucia! Santa Lucia!'],
    translation: ['On the sea shines\nthe silver star.\nCalm is the wave,\nfavourable is the wind.\nCome on board\nmy nimble little boat!\nSanta Lucia! Santa Lucia!', 'With this breeze\nso gentle,\noh, how lovely it is\nto be on the boat!\nCome on, passengers,\ncome away!\nSanta Lucia! Santa Lucia!'],
    glossary: { sul: 'on the (su + il)', mare: 'sea', luccica: 'shines / sparkles', astro: 'star (poetic)', argento: 'silver', placida: 'calm', onda: 'wave', prospero: 'favourable', vento: 'wind', venite: 'come! (venire, voi)', agile: 'nimble', barchetta: 'little boat', mia: 'my', santa: 'saint', lucia: 'Lucia (a district of Naples)', zeffiro: 'gentle breeze', 'così': 'so', soave: 'gentle / sweet', oh: 'oh', star: 'to be / to stay (stare)', sulla: 'on the (su + la)', nave: 'ship / boat', su: 'come on', passeggeri: 'passengers', via: 'away' },
    questions: [
      { q: 'Dove luccica l\'astro?', options: ['Sul mare', 'In città', 'In cielo sopra la casa'], answer: 0 },
      { q: 'Com\'è il vento?', options: ['Prospero', 'Freddo', 'Forte'], answer: 0 },
      { q: 'Chi deve venire?', options: ['I passeggeri', 'I bambini', 'Lucia'], answer: 0 },
    ],
  },
];

const spread = (r: Reading): Reading => ({ ...r, questions: vary(r.questions) });
export const READINGS_IT: Reading[] = [...READINGS_IT_A1, ...READINGS_IT_A2, ...READINGS_IT_B1].map(spread);
export const SONGS_IT: Reading[] = SONGS.map(spread);
