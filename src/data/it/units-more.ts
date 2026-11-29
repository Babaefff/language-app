import { units } from '../build';
import { ex } from './registry';

/** Italian A1, lessons 11–21. */
export const IT_A1_MORE = units('A1', [
  {
    id: 'it-a1-11', title: 'Countries & languages', titleEs: 'I paesi e le lingue', emoji: '🌍',
    description: 'Say where you are from and which languages you speak.',
    words: [
      ["l'Italia", 'Italy'], ['la Spagna', 'Spain'], ['la Francia', 'France'], ['la Germania', 'Germany'], ["l'Inghilterra", 'England'],
      ['italiano', 'Italian'], ['inglese', 'English'], ['spagnolo', 'Spanish'], ['francese', 'French'], ['tedesco', 'German'],
      ['la lingua', 'the language'], ['il paese', 'the country / village'], ['di dove sei?', 'where are you from?'],
      ['straniero', 'foreign / foreigner'], ["un po'", 'a little'], ['parlare', 'to speak'], ['venire', 'to come'],
    ],
    sentences: [
      ['Sono di Londra.', "I'm from London."],
      ['Parlo inglese e un po\' di italiano.', 'I speak English and a little Italian.'],
      ['Di dove sei?', 'Where are you from?'],
      ['Vengo dalla Spagna.', 'I come from Spain.'],
      ['Abito in Italia.', 'I live in Italy.'],
    ],
    grammar: `
## Where you're from: essere di + city
${ex('Sono di Roma.', 'I am from Rome.')} · ${ex('Di dove sei?', 'Where are you from?')}

## venire da: to come from
**venire** is irregular: **vengo, vieni, viene, veniamo, venite, vengono**.
**da** + article joins up: *dalla Spagna* (da + la), *dal Brasile* (da + il).

## a or in?
- **a** + a city: *a Roma, a Londra*
- **in** + a country: *in Italia, in Spagna*

## Languages and nationalities: small letters
*italiano, inglese, francese*: no capital. As adjectives they agree: *una ragazza italiana*, *due ragazzi italiani*. Words in **-ese** have one form: *inglese, francese*.

## un po' di: a little
**un po'** = a little (*po'* is short for *poco*, so it has an apostrophe, not an accent): *un po' di italiano*.
`,
    conj: { verbs: ['parlare', 'venire'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-12', title: 'Jobs & work', titleEs: 'Il lavoro', emoji: '💼',
    description: 'Jobs, workplaces and saying what you do.',
    words: [
      ['il medico', 'the doctor'], ["l'infermiere", 'the nurse'], ["l'insegnante", 'the teacher'], ['lo studente', 'the student'],
      ['la studentessa', 'the student (female)'], ['il cameriere', 'the waiter'], ["l'avvocato", 'the lawyer'], ["l'ingegnere", 'the engineer'],
      ['il cuoco', 'the cook / chef'], ['il commesso', 'the shop assistant'], ["l'ufficio", 'the office'], ["l'ospedale", 'the hospital'],
      ['il collega', 'the colleague'], ['che lavoro fai?', 'what do you do (for work)?'], ['finire', 'to finish'], ['cominciare', 'to begin'],
    ],
    sentences: [
      ['Che lavoro fai?', 'What do you do?'],
      ['Sono medico.', 'I am a doctor.'],
      ["Mia madre lavora in un ospedale.", 'My mother works in a hospital.'],
      ['Finisco di lavorare alle sei.', 'I finish work at six.'],
      ['Lui è studente.', 'He is a student.'],
    ],
    grammar: `
## No article for jobs
After **essere**, a job has **no article**: ${ex('Sono insegnante.', 'I am a teacher.')} · ${ex('Lei è avvocato.', 'She is a lawyer.')}

## Male and female jobs
Many change their ending: *il cameriere → la cameriera*, *lo studente → la studentessa*. Words in **-ista** and **-ante** are both: *il / la dentista*, *l'insegnante*.

## -ire verbs with -isc-: finire
Some -ire verbs add **-isc-** in four forms:
| io finisco | I finish |
| tu finisci | you finish |
| lui / lei finisce | he / she finishes |
| noi finiamo | we finish |
| voi finite | you finish |
| loro finiscono | they finish |

**capire** (to understand) and **preferire** (to prefer) work the same way.

## finire di + infinitive
${ex('Finisco di lavorare alle sei.', 'I finish work at six.')} · **cominciare a**: *comincio a lavorare*.
`,
    conj: { verbs: ['lavorare', 'finire'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-13', title: 'Questions & little words', titleEs: 'Le domande', emoji: '❓',
    description: 'Ask who, what, where, when, how and why.',
    words: [
      ['chi', 'who'], ['che cosa', 'what'], ['quando', 'when'], ['come', 'how / like'], ['perché', 'why / because'],
      ['quanto', 'how much'], ['quale', 'which'], ['allora', 'so / then'], ['ecco', 'here is / there you go'], ['ma', 'but'],
      ['o', 'or'], ['e', 'and'], ['con', 'with'], ['per', 'for'], ['senza', 'without'], ['tutto', 'all / everything'], ['niente', 'nothing'],
    ],
    sentences: [
      ['Chi è?', 'Who is it?'],
      ['Che cosa mangi?', 'What are you eating?'],
      ['Quando parti?', 'When are you leaving?'],
      ['Perché non vieni?', "Why aren't you coming?"],
      ['Quanto costa?', 'How much does it cost?'],
    ],
    grammar: `
## Question words
| chi? | who? |
| che cosa? / cosa? | what? |
| dove? | where? |
| quando? | when? |
| come? | how? |
| perché? | why? |
| quanto? | how much? |
| quale? | which? |

## A question is a statement with a rising voice
No helper verb, no word swap: ${ex('Parli italiano?', 'Do you speak Italian?')} is ${ex('Parli italiano.', 'You speak Italian.')} said as a question.

## perché: why and because
The same word: ${ex('Perché non mangi? Perché non ho fame.', "Why aren't you eating? Because I'm not hungry.")}

## dove è → dov'è, come è → com'è
Short words often join: ${ex("Dov'è la stazione?", 'Where is the station?')} · ${ex("Com'è la casa?", "What's the house like?")}
`,
  },
  {
    id: 'it-a1-14', title: 'Everyday verbs', titleEs: 'I verbi di tutti i giorni', emoji: '🧩',
    description: 'Can, want, must and other verbs you use every day.',
    words: [
      ['potere', 'can / to be able to'], ['volere', 'to want'], ['dovere', 'must / to have to'], ['sapere', 'to know (a fact)'],
      ['aspettare', 'to wait (for)'], ['aprire', 'to open'], ['chiudere', 'to close'], ['comprare', 'to buy'], ['cercare', 'to look for'],
      ['capire', 'to understand'], ['vorrei', "I'd like", 'Vorrei un caffè.', "I'd like a coffee."], ['adesso', 'now'],
      ['subito', 'right away'], ['qualcosa', 'something'],
    ],
    sentences: [
      ['Posso aprire la finestra?', 'Can I open the window?'],
      ['Voglio comprare un libro.', 'I want to buy a book.'],
      ['Devo lavorare domani.', 'I have to work tomorrow.'],
      ['Vorrei un caffè, per favore.', "I'd like a coffee, please."],
      ['Non capisco.', "I don't understand."],
    ],
    grammar: `
## potere, volere, dovere + infinitive
These three are followed by a verb in the infinitive: ${ex('Posso entrare?', 'May I come in?')} · ${ex('Devo partire.', 'I have to leave.')}
| | potere | volere | dovere |
| io | posso | voglio | devo |
| tu | puoi | vuoi | devi |
| lui / lei | può | vuole | deve |
| noi | possiamo | vogliamo | dobbiamo |
| voi | potete | volete | dovete |
| loro | possono | vogliono | devono |

## vorrei: I'd like
**vorrei** is the polite form of **voglio**: always use it in shops and cafés. ${ex('Vorrei un gelato.', "I'd like an ice cream.")}

## capire: -isc-
**capisco, capisci, capisce…** like *finire*. ${ex('Non capisco.', "I don't understand.")}

## cercare keeps its hard c
**cerco, cerchi, cerca, cerchiamo**: an **h** keeps the "k" sound before i and e.
`,
    conj: { verbs: ['potere', 'volere', 'dovere', 'capire'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-15', title: 'Shopping & prices', titleEs: 'Fare la spesa', emoji: '🛒',
    description: 'Big numbers, prices and buying things.',
    words: [
      ["l'euro", 'the euro'], ['il prezzo', 'the price'], ['caro', 'expensive / dear'], ['economico', 'cheap'], ['quaranta', 'forty'],
      ['cinquanta', 'fifty'], ['sessanta', 'sixty'], ['settanta', 'seventy'], ['ottanta', 'eighty'], ['novanta', 'ninety'],
      ['cento', 'a hundred'], ['mille', 'a thousand'], ['il chilo', 'the kilo'], ['la bottiglia', 'the bottle'], ['il mercato', 'the market'],
      ['quanto costa?', 'how much is it?'], ['costare', 'to cost'], ['la borsa', 'the bag'],
    ],
    sentences: [
      ['Quanto costa la borsa?', 'How much is the bag?'],
      ['Costa cinquanta euro.', 'It costs fifty euros.'],
      ['È troppo caro.', "It's too expensive."],
      ['Vorrei un chilo di mele.', "I'd like a kilo of apples."],
      ['Il sabato vado al mercato.', 'On Saturdays I go to the market.'],
    ],
    grammar: `
## Tens and hundreds
| 40 quaranta | 50 cinquanta | 60 sessanta |
| 70 settanta | 80 ottanta | 90 novanta |
| 100 cento | 200 duecento | 1000 mille |

Compounds are written as one word: *quarantadue* (42), *centocinquanta* (150). Before **uno** and **otto** the vowel drops: *quarantuno, sessantotto*.

## euro doesn't change
*un euro, cinquanta euro*: no plural -s. Prices are said with **e**: *due euro e cinquanta* (€2.50).

## Quanto costa? / Quanto costano?
**costa** for one thing, **costano** for more: ${ex('Quanto costano le scarpe?', 'How much are the shoes?')}

## un chilo di …
Amounts take **di**: *un chilo di mele, una bottiglia di acqua*. **mele** = apples.

## troppo: too
**troppo** caro = too expensive.
`,
    conj: { verbs: ['comprare', 'costare'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-16', title: 'Clothes & colours', titleEs: 'I vestiti e i colori', emoji: '👕',
    description: 'What you wear and the colours.',
    words: [
      ['la maglietta', 'the T-shirt'], ['i pantaloni', 'the trousers'], ['la gonna', 'the skirt'], ['il vestito', 'the dress / suit'],
      ['le scarpe', 'the shoes'], ['la giacca', 'the jacket'], ['il cappotto', 'the coat'], ['rosso', 'red'], ['blu', 'blue'],
      ['verde', 'green'], ['giallo', 'yellow'], ['nero', 'black'], ['bianco', 'white'], ['grigio', 'grey'], ['rosa', 'pink'],
      ['portare', 'to wear / to carry'], ['la taglia', 'the size'],
    ],
    sentences: [
      ['Porto una maglietta bianca.', "I'm wearing a white T-shirt."],
      ['Le scarpe nere sono nuove.', 'The black shoes are new.'],
      ['Mi piace la giacca rossa.', 'I like the red jacket.'],
      ['Che taglia porta?', 'What size do you take? (formal)'],
      ['In inverno porto il cappotto.', 'In winter I wear a coat.'],
    ],
    grammar: `
## Colours agree like other adjectives
*un cappotto nero, una gonna nera, le scarpe nere*. **verde** has one form for both genders: *verde → verdi*.

## Some never change
**blu, rosa, viola** stay the same: *una giacca blu, i pantaloni blu, le scarpe rosa*.

## bianco: an h in the plural
*bianco → bianchi, bianca → bianche* (the hard c stays).

## portare: to wear
${ex('Porto i pantaloni neri.', "I'm wearing black trousers.")} In shops: ${ex('Che taglia porta?', 'What size do you take? (formal)')}
`,
    conj: { verbs: ['portare'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-17', title: 'The body & health', titleEs: 'Il corpo e la salute', emoji: '🩺',
    description: 'Parts of the body and saying what hurts.',
    words: [
      ['la testa', 'the head'], ['la gola', 'the throat'], ['lo stomaco', 'the stomach'], ['il braccio', 'the arm'], ['la gamba', 'the leg'],
      ['il piede', 'the foot'], ['la mano', 'the hand'], ["l'occhio", 'the eye'], ['il dente', 'the tooth'], ['la schiena', 'the back'],
      ['la febbre', 'the fever / temperature'], ['malato', 'ill / sick'], ['la medicina', 'the medicine'], ['ho mal di', 'I have a … ache', 'Ho mal di testa.', 'I have a headache.'],
      ['riposare', 'to rest'], ['sentirsi', 'to feel (ill, well…)'],
    ],
    sentences: [
      ['Ho mal di testa.', 'I have a headache.'],
      ['Mi fa male la gamba.', 'My leg hurts.'],
      ['Mio figlio ha la febbre.', 'My son has a temperature.'],
      ['Non mi sento bene.', "I don't feel well."],
      ['Devi riposare.', 'You must rest.'],
    ],
    grammar: `
## Saying what hurts: two ways
- **avere mal di** + part: ${ex('Ho mal di gola.', 'I have a sore throat.')} No article after *di*.
- **mi fa male** + the part: ${ex('Mi fa male il piede.', 'My foot hurts.')} With more than one: **mi fanno male** *i piedi*.

## Irregular plurals of the body
| il braccio | le braccia |
| la mano | le mani |
| il dito | le dita |
| l'occhio | gli occhi |

## sentirsi: to feel
A reflexive verb: *mi sento, ti senti, si sente…* ${ex('Mi sento meglio.', 'I feel better.')}

## avere la febbre
Italian "has" a fever, like years: *ho la febbre*.
`,
    conj: { verbs: ['sentirsi', 'dovere'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-18', title: 'In the classroom', titleEs: 'In classe', emoji: '🏫',
    description: 'Words for lessons and asking for help.',
    words: [
      ['la lezione', 'the lesson'], ['la parola', 'the word'], ['la domanda', 'the question'], ['la risposta', 'the answer'],
      ['il quaderno', 'the exercise book'], ['la penna', 'the pen'], ['la matita', 'the pencil'], ['il dizionario', 'the dictionary'],
      ["l'esercizio", 'the exercise'], ['la classe', 'the class'], ['ripetere', 'to repeat'], ['scrivere', 'to write'],
      ['piano', 'slowly / quietly'], ['che cosa significa?', 'what does it mean?'], ['come si dice?', 'how do you say…?'],
    ],
    sentences: [
      ['Può ripetere, per favore?', 'Can you repeat, please? (formal)'],
      ['Come si dice "book" in italiano?', 'How do you say "book" in Italian?'],
      ['Che cosa significa questa parola?', 'What does this word mean?'],
      ['Scrivo le parole nel quaderno.', 'I write the words in the exercise book.'],
      ['Parli più piano, per favore.', 'Speak more slowly, please. (formal)'],
    ],
    grammar: `
## Polite requests with Lei
**Può** (can you, formal) + infinitive: ${ex('Può ripetere?', 'Can you repeat?')} · ${ex('Può parlare più piano?', 'Can you speak more slowly?')}

## questo, questa: this
**questo** (masculine), **questa** (feminine): *questo libro, questa parola*.

## Classroom phrases
- **Come si dice …?** How do you say …?
- **Che cosa significa …?** What does … mean?
- **più piano**: more slowly

## scrivere (to write)
A regular -ere verb: **scrivo, scrivi, scrive, scriviamo, scrivete, scrivono**.
`,
    conj: { verbs: ['scrivere', 'ripetere'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-19', title: 'Telling the time', titleEs: "L'ora", emoji: '🕒',
    description: 'Ask and say what time it is.',
    words: [
      ["l'ora", 'the hour / time'], ['il minuto', 'the minute'], ['mezzogiorno', 'midday'], ['mezzanotte', 'midnight'],
      ['e mezza', 'half past'], ['e un quarto', 'quarter past'], ['meno un quarto', 'quarter to'], ['che ore sono?', 'what time is it?'],
      ["è l'una", "it's one o'clock"], ['sono le tre', "it's three o'clock"], ['a che ora?', 'at what time?'], ['il treno', 'the train'],
      ['la partenza', 'the departure'], ['in ritardo', 'late'], ['in orario', 'on time'],
    ],
    sentences: [
      ['Che ore sono?', 'What time is it?'],
      ['Sono le tre e mezza.', "It's half past three."],
      ["È l'una e un quarto.", "It's quarter past one."],
      ['A che ora parte il treno?', 'What time does the train leave?'],
      ['Il treno è in ritardo.', 'The train is late.'],
    ],
    grammar: `
## sono le … (plural!)
Hours are plural, because Italian thinks "the hours": ${ex('Sono le quattro.', "It's four o'clock.")}
Only one o'clock, midday and midnight are singular: **è l'una**, **è mezzogiorno**, **è mezzanotte**.

## Minutes
| e un quarto | quarter past |
| e mezza | half past |
| meno un quarto | quarter to |
| e dieci | ten past |
| meno cinque | five to |

## At what time? a che ora?
**alle** + hour: *alle otto*. One o'clock: **all'una**. ${ex('A che ora comincia la lezione? Alle nove.', 'What time does the lesson start? At nine.')}

## partire: to leave
A regular -ire verb: **parto, parti, parte**. ${ex('Il treno parte alle dieci.', 'The train leaves at ten.')}
`,
    conj: { verbs: ['partire'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-20', title: 'Getting around', titleEs: 'I trasporti', emoji: '🚆',
    description: 'Trains, buses, tickets and travelling.',
    words: [
      ["l'autobus", 'the bus'], ['la macchina', 'the car'], ["l'aereo", 'the plane'], ['la bicicletta', 'the bicycle'],
      ['il biglietto', 'the ticket'], ['il binario', 'the platform'], ['il viaggio', 'the journey / trip'], ["l'aeroporto", 'the airport'],
      ['la valigia', 'the suitcase'], ['andata e ritorno', 'return (ticket)'], ['a piedi', 'on foot'], ['la fermata', 'the stop'],
      ['arrivare', 'to arrive'], ['viaggiare', 'to travel'], ['prossimo', 'next'],
    ],
    sentences: [
      ['Vado al lavoro in autobus.', 'I go to work by bus.'],
      ['Un biglietto per Firenze, per favore.', 'A ticket to Florence, please.'],
      ['Il treno arriva al binario tre.', 'The train arrives at platform three.'],
      ['Andiamo a piedi?', 'Shall we walk?'],
      ["Dov'è la fermata dell'autobus?", 'Where is the bus stop?'],
    ],
    grammar: `
## in + transport
**in** + vehicle, no article: *in treno, in autobus, in macchina, in aereo, in bicicletta*. But **a piedi** = on foot.

## di + the = del, della, dell'…
**di** (of) joins with the article, like *a* and *in*:
| di + il | del | il biglietto del treno |
| di + la | della | la porta della casa |
| di + l' | dell' | la fermata dell'autobus |

## per + place: for / to
*Un biglietto per Napoli* = a ticket to Naples.

## viaggiare: -giare
**viaggio, viaggi, viaggia, viaggiamo**: the i is not written twice (*viaggi*, not *viaggii*).
`,
    conj: { verbs: ['arrivare', 'viaggiare'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-21', title: 'At the restaurant', titleEs: 'Al ristorante', emoji: '🍽️',
    description: 'Ordering, courses and paying the bill.',
    words: [
      ['il menù', 'the menu'], ['il conto', 'the bill'], ['il primo', 'the first course (pasta, rice)'], ['il secondo', 'the main course'],
      ['il dolce', 'the dessert'], ['il bicchiere', 'the glass'], ['il piatto', 'the plate / dish'], ['il tavolo per due', 'the table for two'],
      ['ordinare', 'to order'], ['buono', 'good (food)'], ['la mancia', 'the tip'], ['naturale', 'still (water)'], ['frizzante', 'sparkling'],
      ['senza glutine', 'gluten-free'], ['gli spaghetti', 'spaghetti'], ['il contorno', 'the side dish'],
    ],
    sentences: [
      ['Un tavolo per due, per favore.', 'A table for two, please.'],
      ['Come primo prendo gli spaghetti.', "For the first course I'll have spaghetti."],
      ["Un bicchiere d'acqua naturale, per favore.", 'A glass of still water, please.'],
      ['Il conto, per favore.', 'The bill, please.'],
      ['La pasta è molto buona.', 'The pasta is very good.'],
    ],
    grammar: `
## The courses
**il primo** (pasta, rice, soup), **il secondo** (meat or fish), **il contorno** (side dish), **il dolce** (dessert). You don't have to order them all!

## Ordering
- **Vorrei** … / **Prendo** … : I'd like … / I'll have …
- **Per me** … : For me …
- ${ex('Il conto, per favore.', 'The bill, please.')}

## buono: good food
${ex('La pizza è buona.', 'The pizza is good.')} Before a noun it shortens like *un*: *un buon caffè*, *una buona pizza*.

## d'acqua
**di** becomes **d'** before a vowel: *un bicchiere d'acqua*.
`,
    conj: { verbs: ['ordinare', 'prendere'], tenses: ['presente'] },
  },
]);
