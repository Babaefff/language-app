import { units } from '../build';
import { ex } from './registry';
import { IT_A1_MORE } from './units-more';
import { IT_A2_UNITS, IT_A2_UNIT_LESSONS } from './a2';
import { IT_B1_UNITS, IT_B1_UNIT_LESSONS } from './b1';

/** Italian A1. Each note shows the forms its sentences use before (or where) they first appear. */
const IT_A1_UNITS = units('A1', [
  {
    id: 'it-a1-01', title: 'Greetings & introductions', titleEs: 'I saluti', emoji: '👋',
    description: 'Say hello, introduce yourself and be polite.',
    words: [
      ['ciao', 'hi / bye (informal)', 'Ciao, Marco!', 'Hi, Marco!'], ['buongiorno', 'good morning / hello'], ['buonasera', 'good evening'],
      ['buonanotte', 'good night'], ['arrivederci', 'goodbye'], ['grazie', 'thank you'], ['prego', "you're welcome / please (go ahead)"],
      ['per favore', 'please'], ['sì', 'yes'], ['no', 'no'], ['scusi', 'excuse me (formal)'], ['piacere', 'nice to meet you'],
      ['a presto', 'see you soon'], ['signore', 'sir / Mr'], ['signora', 'madam / Mrs'], ['bene', 'well / fine'], ['male', 'badly / bad'],
      ['come stai?', 'how are you? (informal)', 'Ciao, come stai?', 'Hi, how are you?'],
    ],
    sentences: [
      ['Ciao, mi chiamo Marco.', 'Hi, my name is Marco.'],
      ['Come ti chiami?', 'What is your name?'],
      ['Io sono inglese.', 'I am English.'],
      ['Come sta?', 'How are you? (formal)'],
      ['Sto bene, grazie.', "I'm fine, thanks."],
    ],
    grammar: `
## Subject pronouns and essere (to be)
| io sono | I am |
| tu sei | you are (informal) |
| lui / lei è | he / she is |
| Lei è | you are (formal) |
| noi siamo | we are |
| voi siete | you are (plural) |
| loro sono | they are |

Italian usually **leaves the pronoun out**: the ending already says who it is. ${ex('Sono inglese.', 'I am English.')} means the same as *Io sono inglese*; *io* only adds emphasis.

## è or e?
**è** (with an accent) = **is**. **e** (no accent) = **and**. ${ex('Lei è italiana e io sono inglese.', 'She is Italian and I am English.')}

## tu or Lei?
- **tu**: friends, family, children, people your age
- **Lei** (with a capital L, the "she" form): strangers, shops, work. **Come sta?** is the Lei form of **come stai?**

## Your name: a fixed phrase for now
- **Mi chiamo…**: My name is… (literally "I call myself")
- **Come ti chiami?**: What's your name?

## How are you?
**stare** is used for how you are: **sto bene** (I'm fine), **sto male** (I'm not well). **Come stai?** (informal) · **Come sta?** (formal).
`,
    conj: { verbs: ['essere'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-02', title: 'Numbers & age', titleEs: "I numeri e l'età", emoji: '🔢',
    description: 'Count to 30 and say how old you are.',
    words: [
      ['zero', 'zero'], ['uno', 'one'], ['due', 'two'], ['tre', 'three'], ['quattro', 'four'], ['cinque', 'five'], ['sei', 'six'],
      ['sette', 'seven'], ['otto', 'eight'], ['nove', 'nine'], ['dieci', 'ten'], ['undici', 'eleven'], ['dodici', 'twelve'],
      ['quindici', 'fifteen'], ['venti', 'twenty'], ['trenta', 'thirty'], ["l'anno", 'the year', 'Ho venti anni.', 'I am twenty.'],
      ['quanti anni?', 'how old?'],
    ],
    sentences: [
      ['Ho venti anni.', 'I am twenty.'],
      ['Quanti anni hai?', 'How old are you?'],
      ['Mio fratello ha dodici anni.', 'My brother is twelve.'],
      ['Ho due gatti.', 'I have two cats.'],
      ['Lei ha quindici anni.', 'She is fifteen.'],
    ],
    grammar: `
## Numbers 0–30
| 0 zero | 1 uno | 2 due | 3 tre |
| 4 quattro | 5 cinque | 6 sei | 7 sette |
| 8 otto | 9 nove | 10 dieci | 11 undici |
| 12 dodici | 13 tredici | 14 quattordici | 15 quindici |
| 16 sedici | 17 diciassette | 18 diciotto | 19 diciannove |
| 20 venti | 21 ventuno | 22 ventidue | 30 trenta |

From 21 on: **venti + uno = ventuno**, **venti + otto = ventotto** (the vowel drops), and **ventitré** takes an accent.

## Age uses avere (to have)
Italian **has** years: ${ex('Ho venti anni.', 'I am twenty.')} Never *sono venti anni*.

| io ho | I have |
| tu hai | you have |
| lui / lei ha | he / she has |
| noi abbiamo | we have |
| voi avete | you have |
| loro hanno | they have |

The **h** is silent: *ho* sounds like "o", *hanno* like "anno". It's there to tell *ho* (I have) from *o* (or).

## mio fratello: my brother
**mio** = my (for a man or a masculine word), **mia** for a woman: **mio fratello**, **mia sorella**. With one family member there is **no article**.

## Asking
- **Quanti anni hai?**: How old are you? (literally "how many years do you have?")
`,
    conj: { verbs: ['avere'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-03', title: 'Family', titleEs: 'La famiglia', emoji: '👨‍👩‍👧',
    description: 'Talk about your family and say where you live.',
    words: [
      ['la famiglia', 'the family'], ['la madre', 'the mother'], ['il padre', 'the father'], ['i genitori', 'the parents'],
      ['il fratello', 'the brother', 'Ho un fratello.', 'I have a brother.'], ['la sorella', 'the sister'], ['il figlio', 'the son'], ['la figlia', 'the daughter'],
      ['il marito', 'the husband'], ['la moglie', 'the wife'], ['il nonno', 'the grandfather'], ['la nonna', 'the grandmother'],
      ['lo zio', 'the uncle'], ['la zia', 'the aunt'], ['il cugino', 'the cousin'], ['il cane', 'the dog'], ['il gatto', 'the cat'],
      ['la mamma', 'mum'], ['il papà', 'dad'],
    ],
    sentences: [
      ['Ho una sorella e un fratello.', 'I have a sister and a brother.'],
      ['Mia madre abita a Roma.', 'My mother lives in Rome.'],
      ['I miei genitori abitano a Milano.', 'My parents live in Milan.'],
      ['Mio zio ha un cane.', 'My uncle has a dog.'],
      ['Abiti con la tua famiglia?', 'Do you live with your family?'],
    ],
    grammar: `
## il, lo, la, l': the
Every noun is masculine or feminine. Most **-o** words are masculine, most **-a** words feminine.
| il | masculine: il padre, il cane |
| lo | masculine before s + consonant, z, gn, ps: lo zio, lo studente |
| la | feminine: la madre, la sorella |
| l' | before a vowel: l'anno, l'amica |

## Plural: i, gli, le
| il → i | il fratello → i fratelli |
| lo / l' (masc.) → gli | lo zio → gli zii |
| la / l' (fem.) → le | la sorella → le sorelle |

The noun changes too: **-o → -i**, **-a → -e**, **-e → -i**: *il padre → i padri*.

## un, uno, una, un': a / an
**un** fratello, **uno** zio, **una** sorella, **un'**amica. They follow the same pattern as il / lo / la / l'.

## Possessives: mio, tuo
With **one** family member: no article: **mia madre**, **tuo padre**. With plural or anything else: article + possessive: **i miei genitori** (my parents), **la tua famiglia** (your family).
| mio / mia | my |
| tuo / tua | your |
| i miei / le mie | my (plural) |

## -are verbs: abitare (to live)
Cut **-are** and add the ending for the person. ${ex('Abito a Roma.', 'I live in Rome.')} · ${ex('Dove abiti?', 'Where do you live?')}

**a** + a city: *a Roma, a Milano*.
`,
    conj: { verbs: ['abitare'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-04', title: 'Describing people & things', titleEs: 'Descrivere', emoji: '🧑',
    description: 'Say what people and things are like.',
    words: [
      ['alto', 'tall / high'], ['basso', 'short / low'], ['grande', 'big'], ['piccolo', 'small'], ['bello', 'beautiful / nice'],
      ['brutto', 'ugly'], ['simpatico', 'nice (a person)'], ['gentile', 'kind'], ['giovane', 'young'], ['vecchio', 'old'],
      ['nuovo', 'new'], ['bravo', 'good (at something) / well done'], ['felice', 'happy'], ['stanco', 'tired'],
      ['contento', 'glad / pleased'], ['interessante', 'interesting'], ['divertente', 'fun / funny'], ['molto', 'very / a lot'],
    ],
    sentences: [
      ['Mia sorella è alta.', 'My sister is tall.'],
      ['Il gatto è piccolo.', 'The cat is small.'],
      ['Mio fratello non è stanco.', 'My brother is not tired.'],
      ['La casa è molto bella.', 'The house is very beautiful.'],
      ['I nonni sono simpatici.', 'The grandparents are nice.'],
    ],
    grammar: `
## Adjectives agree with the noun
An adjective changes its ending to match the noun: masculine or feminine, one or many.
| | one | many |
| masculine | alto | alti |
| feminine | alta | alte |

${ex('Mio fratello è alto.', 'My brother is tall.')} · ${ex('Mia sorella è alta.', 'My sister is tall.')} · ${ex('Le ragazze sono alte.', 'The girls are tall.')}

Adjectives in **-e** have one form for both genders: **gentile → gentili**, **felice → felici**.

Words in **-co** often add an h in the plural to keep the hard sound: *stanco → stanchi*. But *simpatico → simpatici*: learn it with the word.

## Where it goes
Usually **after** the noun: *una casa grande*. A few short common ones often go before: *una bella casa*, *un piccolo gatto*.

## non: not
**non** goes before the verb: ${ex('Non sono stanco.', 'I am not tired.')}

## molto: very
**molto** before an adjective means **very**: *molto bella*, *molto simpatici*.
`,
    conj: { verbs: ['essere'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-05', title: 'At home', titleEs: 'La casa', emoji: '🏠',
    description: 'Rooms, furniture and what there is at home.',
    words: [
      ['la casa', 'the house / home'], ["l'appartamento", 'the flat / apartment'], ['la camera', 'the bedroom / room'], ['la cucina', 'the kitchen'],
      ['il bagno', 'the bathroom'], ['il soggiorno', 'the living room'], ['il giardino', 'the garden'], ['la finestra', 'the window'],
      ['la porta', 'the door'], ['il letto', 'the bed'], ['il tavolo', 'the table'], ['la sedia', 'the chair'], ['il divano', 'the sofa'],
      ['il frigorifero', 'the fridge'], ["c'è", 'there is', "C'è un giardino.", 'There is a garden.'], ['ci sono', 'there are'],
      ['dove', 'where'], ['qui', 'here'],
    ],
    sentences: [
      ['La mia casa è piccola.', 'My house is small.'],
      ["C'è un divano nel soggiorno.", 'There is a sofa in the living room.'],
      ['Ci sono tre camere.', 'There are three bedrooms.'],
      ['Dove è la cucina?', 'Where is the kitchen?'],
      ["Non c'è un giardino.", "There isn't a garden."],
    ],
    grammar: `
## c'è / ci sono: there is / there are
- **c'è** + one thing: ${ex("C'è un letto.", 'There is a bed.')}
- **ci sono** + more than one: ${ex('Ci sono due sedie.', 'There are two chairs.')}
- not there: **non c'è**, **non ci sono**.

## in + the = nel, nella…
**in** joins with the article:
| in + il | nel | nel soggiorno |
| in + la | nella | nella cucina |
| in + l' | nell' | nell'appartamento |

## la mia casa
With things (not family), the possessive keeps its article: **la mia casa**, **il mio letto**.

## dove: where
${ex('Dove è il bagno?', 'Where is the bathroom?')} In speech **dove è** often becomes **dov'è**.
`,
  },
  {
    id: 'it-a1-06', title: 'Food & drink', titleEs: 'Mangiare e bere', emoji: '🍝',
    description: 'Meals, food and saying what you like.',
    words: [
      ['il pane', 'the bread'], ["l'acqua", 'the water'], ['il vino', 'the wine'], ['il caffè', 'the coffee'], ['il tè', 'the tea'],
      ['il latte', 'the milk'], ['la pasta', 'the pasta'], ['la pizza', 'the pizza'], ['il formaggio', 'the cheese'], ['la carne', 'the meat'],
      ['il pesce', 'the fish'], ['la frutta', 'the fruit'], ['la verdura', 'the vegetables'], ['la colazione', 'the breakfast'],
      ['il pranzo', 'the lunch'], ['la cena', 'the dinner'], ['il gelato', 'the ice cream'], ['mi piace', 'I like', 'Mi piace la pizza.', 'I like pizza.'],
    ],
    sentences: [
      ['Mangio la pasta a pranzo.', 'I eat pasta at lunch.'],
      ['Bevi il caffè o il tè?', 'Do you drink coffee or tea?'],
      ['Mi piace il gelato.', 'I like ice cream.'],
      ['Non mangio la carne.', "I don't eat meat."],
      ['A colazione prendo un caffè.', 'At breakfast I have a coffee.'],
    ],
    grammar: `
## mi piace: I like
Italian says "it pleases me": the thing you like is the subject.
- one thing: **mi piace** ${ex('Mi piace la pizza.', 'I like pizza.')}
- more than one: **mi piacciono** ${ex('Mi piacciono i gelati.', 'I like ice creams.')}
- **ti piace?**: do you like? · **non mi piace**: I don't like

Things in general take the article: *mi piace **il** caffè* (I like coffee).

## Three verbs for meals
- **mangiare** (to eat): -are verb. *mangi* has one i: mangi + i → mangi.
- **bere** (to drink): **bevo, bevi, beve…** from an old stem *bev-*.
- **prendere** (to take / to have): ${ex('Prendo un caffè.', "I'll have a coffee.")} — the usual way to order.

## a colazione, a pranzo, a cena
**a** + meal: at breakfast, at lunch, at dinner. And **fare colazione** = to have breakfast.
`,
    conj: { verbs: ['mangiare', 'bere', 'prendere'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-07', title: 'Daily routine', titleEs: 'La giornata', emoji: '⏰',
    description: 'Your day from getting up to going to bed.',
    words: [
      ['la mattina', 'the morning'], ['il pomeriggio', 'the afternoon'], ['la sera', 'the evening'], ['la notte', 'the night'],
      ['presto', 'early'], ['tardi', 'late'], ['poi', 'then'], ['di solito', 'usually'], ['sempre', 'always'], ['mai', 'never / ever'],
      ['la doccia', 'the shower'], ['il lavoro', 'work / the job'], ['la scuola', 'the school'], ['a letto', 'to bed'],
      ['alle sette', "at seven (o'clock)"], ['ogni giorno', 'every day'], ['fare colazione', 'to have breakfast'],
    ],
    sentences: [
      ['Mi alzo alle sette.', 'I get up at seven.'],
      ['Poi faccio la doccia.', 'Then I have a shower.'],
      ['Di solito lavoro la mattina.', 'I usually work in the morning.'],
      ['La sera vado a letto tardi.', 'In the evening I go to bed late.'],
      ['Non mi alzo mai presto.', 'I never get up early.'],
    ],
    grammar: `
## Reflexive verbs: alzarsi (to get up)
The **-si** at the end means "oneself". It moves to the front as **mi, ti, si…**:
| mi alzo | I get up |
| ti alzi | you get up |
| si alza | he / she gets up |
| ci alziamo | we get up |
| vi alzate | you get up |
| si alzano | they get up |

That's why **mi chiamo** means "my name is": *chiamarsi* = to call oneself.

## Two irregular verbs you need now
- **fare** (to do / to make): **faccio, fai, fa…** — ${ex('Faccio la doccia.', 'I have a shower.')}
- **andare** (to go): **vado, vai, va…** — ${ex('Vado a letto.', 'I go to bed.')} The whole verb comes in Around town.

## non … mai: never
**non** before the verb, **mai** after it: ${ex('Non lavoro mai la sera.', 'I never work in the evening.')}

## The time of day
**la mattina** (in the morning), **la sera** (in the evening): no word for "in". **alle sette** = at seven.
`,
    conj: { verbs: ['alzarsi', 'lavorare'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-08', title: 'Around town', titleEs: 'In città', emoji: '🏙️',
    description: 'Places in town and finding your way.',
    words: [
      ['la città', 'the city / town'], ['la strada', 'the street / road'], ['la piazza', 'the square'], ['la chiesa', 'the church'],
      ['il museo', 'the museum'], ['la stazione', 'the station'], ['il negozio', 'the shop'], ['il supermercato', 'the supermarket'],
      ['la banca', 'the bank'], ['la farmacia', 'the pharmacy'], ['il bar', 'the café / bar'], ['il ristorante', 'the restaurant'],
      ['il cinema', 'the cinema'], ['a destra', 'on the right'], ['a sinistra', 'on the left'], ['dritto', 'straight on'],
      ['vicino', 'near / close'], ['lontano', 'far'],
    ],
    sentences: [
      ['Vado al supermercato.', "I'm going to the supermarket."],
      ['La stazione è vicino alla piazza.', 'The station is near the square.'],
      ['Il museo è a destra.', 'The museum is on the right.'],
      ['Andiamo al cinema stasera?', 'Shall we go to the cinema tonight?'],
      ['La farmacia non è lontano.', "The pharmacy isn't far."],
    ],
    grammar: `
## andare (to go)
| io vado | I go |
| tu vai | you go |
| lui / lei va | he / she goes |
| noi andiamo | we go |
| voi andate | you go |
| loro vanno | they go |

## a + the = al, alla…
**a** (to / at) joins with the article:
| a + il | al | al cinema |
| a + la | alla | alla stazione |
| a + l' | all' | all'ospedale |
| a + i | ai | ai negozi |

${ex('Vado al bar.', "I'm going to the café.")} · ${ex('Il museo è vicino alla chiesa.', 'The museum is near the church.')}

## Directions
**a destra** (right), **a sinistra** (left), **dritto** (straight on). **vicino a** = near, **lontano da** = far from.

## stasera: tonight
**stasera** = this evening (from *questa sera*).
`,
    conj: { verbs: ['andare'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-09', title: 'Free time & likes', titleEs: 'Il tempo libero', emoji: '⚽',
    description: 'Hobbies, sports and what you enjoy.',
    words: [
      ['il calcio', 'football / soccer'], ['il tennis', 'tennis'], ['la musica', 'the music'], ['il libro', 'the book'],
      ['il film', 'the film / movie'], ['lo sport', 'sport'], ['il fine settimana', 'the weekend'], ['nuotare', 'to swim'],
      ['ballare', 'to dance'], ['cantare', 'to sing'], ['giocare', 'to play (games, sports)'], ['leggere', 'to read'],
      ['anche', 'also / too'], ['neanche', 'not … either / neither'], ['spesso', 'often'], ['insieme', 'together'],
      ['la chitarra', 'the guitar'], ['suonare', 'to play (an instrument)'],
    ],
    sentences: [
      ['Mio fratello gioca a calcio.', 'My brother plays football.'],
      ['Il fine settimana leggo un libro.', 'At the weekend I read a book.'],
      ['Ti piace ballare?', 'Do you like dancing?'],
      ['Mi piacciono i film italiani.', 'I like Italian films.'],
      ['Suoni la chitarra?', 'Do you play the guitar?'],
    ],
    grammar: `
## giocare or suonare?
- **giocare a** + game or sport: ${ex('Gioco a tennis.', 'I play tennis.')}
- **suonare** + instrument: ${ex('Suono la chitarra.', 'I play the guitar.')}

**giocare** keeps its hard sound with an h: **giochi, giochiamo**.

## mi piace + a verb
After **mi piace** a verb stays in the infinitive: ${ex('Mi piace nuotare.', 'I like swimming.')}

## mi piace / mi piacciono
**piacciono** for more than one thing: *mi piacciono i film*.

## leggere (to read)
-ere verbs: cut **-ere**: **leggo, leggi, legge, leggiamo, leggete, leggono**. The *g* sounds hard in *leggo* and soft in *leggi*.

## anche / neanche
**anche** = too: *anche io*. **neanche** = not … either: *neanche io* (me neither).
`,
    conj: { verbs: ['giocare', 'leggere', 'fare'], tenses: ['presente'] },
  },
  {
    id: 'it-a1-10', title: 'Days, months & weather', titleEs: 'I giorni e il tempo', emoji: '☀️',
    description: 'Days of the week, months, seasons and the weather.',
    words: [
      ['lunedì', 'Monday'], ['martedì', 'Tuesday'], ['mercoledì', 'Wednesday'], ['giovedì', 'Thursday'], ['venerdì', 'Friday'],
      ['sabato', 'Saturday'], ['domenica', 'Sunday'], ['oggi', 'today'], ['domani', 'tomorrow'], ['ieri', 'yesterday'],
      ["l'estate", 'the summer'], ["l'inverno", 'the winter'], ['la primavera', 'the spring'], ["l'autunno", 'the autumn'],
      ['fa caldo', "it's hot"], ['fa freddo', "it's cold"], ['piove', "it's raining"], ['il sole', 'the sun'], ['il tempo', 'the weather / time'],
    ],
    sentences: [
      ['Oggi è lunedì.', 'Today is Monday.'],
      ['In estate fa caldo.', "In summer it's hot."],
      ['Domani piove.', "Tomorrow it's raining."],
      ['Il sabato gioco a tennis.', 'On Saturdays I play tennis.'],
      ['Che tempo fa?', "What's the weather like?"],
    ],
    grammar: `
## Days and months: small letters
Days and months are written **without a capital**: *lunedì, gennaio*. Most days end in **-dì** (from "day").

## il sabato = on Saturdays
- **sabato** = this Saturday
- **il sabato** = every Saturday: ${ex('Il sabato vado al mercato.', 'On Saturdays I go to the market.')}

## The weather uses fare
**fa caldo** (it's hot), **fa freddo** (it's cold), **fa bello** (it's nice). For rain: **piove**. ${ex('Che tempo fa?', "What's the weather like?")}

## in estate, in inverno
**in** + season: *in estate, in inverno, in primavera, in autunno*.
`,
  },
]);

/** Every Italian unit: A1 to B1. */
export const IT_UNITS = [...IT_A1_UNITS, ...IT_A1_MORE, ...IT_A2_UNITS, ...IT_B1_UNITS];

/** Grammar lessons that explain the grammar used in each unit. */
export const IT_UNIT_LESSONS: Record<string, string[]> = {
  ...IT_A2_UNIT_LESSONS,
  ...IT_B1_UNIT_LESSONS,
  'it-a1-01': ['it-g-essere-avere'],
  'it-a1-02': ['it-g-essere-avere'],
  'it-a1-03': ['it-g-articles', 'it-g-verbs'],
  'it-a1-04': ['it-g-adjectives'],
  'it-a1-05': ['it-g-prepositions'],
  'it-a1-06': ['it-g-piacere', 'it-g-verbs'],
  'it-a1-07': ['it-g-reflexive'],
  'it-a1-08': ['it-g-prepositions'],
  'it-a1-09': ['it-g-piacere'],
  'it-a1-11': ['it-g-verbs'],
  'it-a1-14': ['it-g-modals'],
};
