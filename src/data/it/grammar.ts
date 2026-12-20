import type { GrammarLesson } from '../types';
import { ex, q } from './registry';
import { GRAMMAR_IT_A2 } from './grammar-a2';
import { GRAMMAR_IT_B1 } from './grammar-b1';

/**
 * Italian grammar, in teaching order: every lesson uses only forms taught in it or before it.
 * Each has a logic box (the idea that connects it to the rest) and a reason for every answer.
 */
const GRAMMAR_IT_A1: GrammarLesson[] = [
  {
    id: 'it-g-big-picture', level: 'A1', title: 'The big picture: 6 patterns behind Italian', titleEs: 'La grammatica in 6 idee',
    summary: 'Start here: the few ideas that explain most Italian grammar.',
    blocks: [
      { t: 'text', md: `
## 1. The ending says who
A verb is a **stem** plus an **ending**, and every ending is pronounced: *parl-o, parl-i, parl-a*. So Italian usually **drops the pronoun**: ${ex('Parlo italiano.', 'I speak Italian.')}

## 2. -o, -a, -i, -e: the four endings
Nouns and adjectives end in **-o** (masculine one), **-a** (feminine one), **-i** (masculine many), **-e** (feminine many): *il ragazzo alto, la ragazza alta, i ragazzi alti, le ragazze alte*.

## 3. Every noun is masculine or feminine
The article shows it: **il / lo** (masculine), **la** (feminine). Articles and adjectives **agree** with the noun.

## 4. Little words join up
**a, da, di, in, su** melt with the article: **al** cinema, **nella** cucina, **del** treno.

## 5. non goes before the verb
That's the whole negative: ${ex('Non parlo tedesco.', "I don't speak German.")}

## 6. The past uses a helper
Like English "have spoken": **avere** or **essere** + a participle: *ho parlato, sono andato*. You'll meet it at A2.` },
      { t: 'tip', md: 'When a rule looks new, ask which of these 6 ideas it belongs to. It almost always fits one of them.' },
    ],
    practice: {
      choice: [
        q('Why can Italian leave out io, tu, lui…?', ['The verb ending shows the person', 'Verbs have no endings', 'Pronouns are rude'], 'parlo, parli, parla all sound different, so the ending already says who.'),
        q('The plural of "la ragazza alta" is…', ['le ragazze alte', 'la ragazze alta', 'i ragazzi alti'], 'Feminine singular -a becomes -e in the plural, on the article, noun and adjective.'),
        q('a + il becomes…', ['al', 'a il', 'all'], 'a and il melt into one word: al cinema.'),
        q('Where does non go?', ['Before the verb', 'After the verb', 'At the end of the sentence'], 'non goes straight before the verb: non parlo.'),
        q('In "la casa bianca", which word shows that casa is feminine?', ['la', 'bianca and la', 'casa'], 'Both the article la and the ending of bianca show the feminine.'),
      ],
    },
  },
  {
    id: 'it-g-essere-avere', level: 'A1', title: 'essere and avere: to be and to have', titleEs: 'Essere e avere',
    summary: 'The two most important verbs, and where Italian uses "have" for English "be".',
    blocks: [
      { t: 'table', verbs: ['essere', 'avere'], tense: 'presente', caption: 'essere and avere in the present' },
      { t: 'text', md: `
## essere: who and what you are
${ex('Sono studente.', 'I am a student.')} · ${ex('Lei è italiana.', 'She is Italian.')} · ${ex('Siamo stanchi.', 'We are tired.')}

## avere: what you have, and…
${ex('Ho un fratello.', 'I have a brother.')} Italian also **has** what English **is**:
| avere … anni | to be … years old |
| avere fame | to be hungry |
| avere sete | to be thirsty |
| avere freddo | to be cold |
| avere caldo | to be hot |

${ex('Ho venti anni.', 'I am twenty.')} · ${ex('Ho fame.', "I'm hungry.")}

## è and e
**è** = is, **e** = and. The accent changes the word.

## The silent h
**ho, hai, ha, hanno**: the h is never pronounced. It only tells *ho* (I have) from *o* (or) and *ha* (has) from *a* (to).` },
      { t: 'logic', md: `Italian describes hunger, thirst, cold and age as things you **have**, not things you **are**: *ho fame* is literally "I have hunger". Whenever English says "I am + a feeling of the body", try **avere**.` },
      { t: 'mistakes', items: [['Sono venti anni.', 'Ho venti anni.', 'Age uses avere.'], ['Sono fame.', 'Ho fame.', 'Hunger is something you have.'], ['Lei e italiana.', 'Lei è italiana.', 'is = è, with an accent; e means and.']] },
    ],
    practice: {
      conj: { verbs: ['essere', 'avere'], tenses: ['presente'], count: 8 },
      choice: [
        q('Io ___ vent\'anni.', ['ho', 'sono', 'ha'], 'Age uses avere: ho vent\'anni.', 'I am twenty.'),
        q('Noi ___ italiani.', ['siamo', 'abbiamo', 'sono'], 'Nationality uses essere; the noi form is siamo.', 'We are Italian.'),
        q('Loro ___ un cane.', ['hanno', 'sono', 'ha'], 'To have = avere; the loro form is hanno.', 'They have a dog.'),
        q('Tu ___ fame?', ['hai', 'sei', 'ha'], 'Hunger uses avere; the tu form is hai.', 'Are you hungry?'),
        q('Marco ___ stanco.', ['è', 'e', 'ha'], 'Tired is a state: essere, lui form è (with the accent).', 'Marco is tired.'),
      ],
    },
  },
  {
    id: 'it-g-articles', level: 'A1', title: 'il, lo, la: articles and gender', titleEs: 'Gli articoli',
    summary: 'Which "the" and "a" to use, in the singular and the plural.',
    blocks: [
      { t: 'text', md: `
## The definite article: the
| | one | many |
| masculine | il | i |
| masculine before s + consonant, z, gn, ps | lo | gli |
| masculine before a vowel | l' | gli |
| feminine | la | le |
| feminine before a vowel | l' | le |

${ex('il libro, i libri', 'the book, the books')} · ${ex('lo zaino, gli zaini', 'the backpack, the backpacks')} · ${ex("l'amico, gli amici", 'the friend, the friends')} · ${ex('la casa, le case', 'the house, the houses')}

## The indefinite article: a / an
**un** (most masculine), **uno** (where *lo* is used), **una** (feminine), **un'** (feminine before a vowel): *un libro, uno zaino, una casa, un'amica*.

## Endings change in the plural
**-o → -i**, **-a → -e**, **-e → -i**: *il ragazzo → i ragazzi, la porta → le porte, il padre → i padri*.` },
      { t: 'logic', md: `The article is chosen by **sound**, not just gender: Italian avoids awkward clusters. *il* + *zaino* is hard to say, so it becomes **lo zaino**; *la* + *amica* would make two a's meet, so it becomes **l'amica**. Say it aloud and the right article usually sounds smoothest.` },
      { t: 'mistakes', items: [['il zio', 'lo zio', 'Before z use lo.'], ['la amica', "l'amica", 'la becomes l\' before a vowel.'], ['i amici', 'gli amici', 'Masculine plural before a vowel is gli.']] },
    ],
    practice: {
      choice: [
        q('___ zio', ['lo', 'il', 'la'], 'Masculine before z: lo.', 'the uncle'),
        q('___ amica', ["l'", 'la', 'un'], 'Feminine before a vowel: l\'.', 'the friend (female)'),
        q('___ studenti', ['gli', 'i', 'le'], 'Plural of lo studente is gli studenti.', 'the students'),
        q('___ case', ['le', 'i', 'la'], 'Feminine plural: le.', 'the houses'),
        q('___ fratello', ['un', 'uno', 'una'], 'Most masculine nouns take un.', 'a brother'),
        q('The plural of "il padre" is…', ['i padri', 'i padre', 'le padri'], 'Nouns in -e make their plural in -i; il becomes i.'),
      ],
    },
  },
  {
    id: 'it-g-verbs', level: 'A1', title: 'How Italian verbs work: -are, -ere, -ire', titleEs: 'Le tre coniugazioni',
    summary: 'Three groups of verbs, one idea: stem + ending.',
    blocks: [
      { t: 'text', md: `
## Stem + ending
Cut **-are, -ere** or **-ire** off the infinitive to get the stem: *parl-are, prend-ere, dorm-ire*. Then add the ending for the person:` },
      { t: 'table', verbs: ['parlare', 'prendere', 'dormire'], tense: 'presente', caption: 'The three groups in the present' },
      { t: 'text', md: `
## Almost the same endings
Only the vowel of three forms tells the groups apart: *parl**a**, prend**e**, dorm**e**; parl**ate**, prend**ete**, dorm**ite***. **-o, -i, -iamo** are the same everywhere.

## -isc- verbs
Some -ire verbs add **-isc-** in four forms: *finisco, finisci, finisce, finiscono* (but *finiamo, finite*).

## One present for three English ones
${ex('Parlo italiano.', 'I speak Italian. / I am speaking Italian.')}

## Spelling keeps the sound
- -care / -gare add **h** before i: *cerchi, paghiamo*
- -iare drops one i: *mangi* (not *mangii*), *studiamo*` },
      { t: 'logic', md: `The endings are a **person code**: **-o** = io, **-i** = tu, **-iamo** = noi in every group, and the loro form adds **-no** to the lui form (*parla → parlano, prende → prendono*). Learn the code once and every regular verb follows.` },
      { t: 'mistakes', items: [['Io parlare italiano.', 'Io parlo italiano.', 'Always conjugate: parlare is only the dictionary form.'], ['Tu mangii.', 'Tu mangi.', '-iare verbs keep one i.'], ['Loro parlono.', 'Loro parlano.', '-are verbs take -ano.']] },
    ],
    practice: {
      conj: { verbs: ['parlare', 'abitare', 'lavorare', 'prendere', 'leggere', 'dormire', 'partire', 'finire', 'capire'], tenses: ['presente'], count: 10 },
      choice: [
        q('Noi ___ inglese.', ['parliamo', 'parlate', 'parlano'], '-iamo is the noi ending in every group.', 'We speak English.'),
        q('Voi ___ a Roma?', ['abitate', 'abitiamo', 'abita'], '-ate is the voi ending of -are verbs.', 'Do you live in Rome?'),
        q('Loro ___ il treno.', ['prendono', 'prendano', 'prendete'], '-ere verbs take -ono for loro.', 'They take the train.'),
        q('Io ___ alle sei.', ['finisco', 'fino', 'finisce'], 'finire adds -isc- for io: finisco.', 'I finish at six.'),
        q('Tu ___ la pasta?', ['mangi', 'mangii', 'mangia'], 'mangiare keeps one i in the tu form: mangi.', 'Do you eat pasta?'),
      ],
    },
  },
  {
    id: 'it-g-adjectives', level: 'A1', title: 'Adjectives and non', titleEs: 'Gli aggettivi',
    summary: 'Describing things: agreement, word order and the negative.',
    blocks: [
      { t: 'text', md: `
## Two kinds of adjective
| | one | many |
| -o adjectives, masculine | alto | alti |
| -o adjectives, feminine | alta | alte |
| -e adjectives, both | gentile | gentili |

${ex('un ragazzo alto, una ragazza alta', 'a tall boy, a tall girl')} · ${ex('un amico gentile, due amiche gentili', 'a kind friend, two kind friends')}

## After the noun, usually
*una casa grande, un film interessante*. Short, common ones (bello, piccolo, nuovo, vecchio, buono) often go before: *un bel film*.

## Mixed groups are masculine
${ex('Marco e Anna sono stanchi.', 'Marco and Anna are tired.')}

## non: not
${ex('Non sono italiano.', "I'm not Italian.")} · ${ex('Non mi piace.', "I don't like it.")} **non** goes before the verb, and before *mi, ti…* too.` },
      { t: 'logic', md: `An adjective copies the **last letter pattern** of its noun: -o / -a / -i / -e. If the noun is masculine plural (*i libri*), the adjective ends in -i too (*nuovi*). -e adjectives only change from one to many.` },
      { t: 'mistakes', items: [['una casa piccolo', 'una casa piccola', 'casa is feminine: piccola.'], ['le amiche gentile', 'le amiche gentili', '-e adjectives end in -i in the plural.'], ['Io sono non stanco.', 'Io non sono stanco.', 'non goes before the verb.']] },
    ],
    practice: {
      choice: [
        q('La casa è ___.', ['piccola', 'piccolo', 'piccole'], 'casa is feminine singular: piccola.', 'The house is small.'),
        q('I ragazzi sono ___.', ['simpatici', 'simpatico', 'simpatiche'], 'Masculine plural: -i.', 'The boys are nice.'),
        q('Le amiche sono ___.', ['gentili', 'gentile', 'gentila'], '-e adjectives have -i in the plural for both genders.', 'The friends are kind.'),
        q('Lui ___ è stanco.', ['non', 'no', 'nonè'], 'Not = non, before the verb.', "He isn't tired."),
        q('Marco e Anna sono ___.', ['alti', 'alte', 'alta'], 'A mixed group is masculine plural.', 'Marco and Anna are tall.'),
      ],
    },
  },
  {
    id: 'it-g-prepositions', level: 'A1', title: 'a, in, di, da + the: al, nel, del, dal', titleEs: 'Le preposizioni articolate',
    summary: 'How little words join the article, and where to use each one.',
    blocks: [
      { t: 'text', md: `
## The joined forms
| | il | lo | la | l' | i | gli | le |
| a | al | allo | alla | all' | ai | agli | alle |
| in | nel | nello | nella | nell' | nei | negli | nelle |
| di | del | dello | della | dell' | dei | degli | delle |
| da | dal | dallo | dalla | dall' | dai | dagli | dalle |

${ex('Vado al cinema.', "I'm going to the cinema.")} · ${ex('Il libro è nella borsa.', 'The book is in the bag.')} · ${ex('la porta della cucina', 'the kitchen door')} · ${ex('Vengo dalla stazione.', "I'm coming from the station.")}

## Which one?
- **a**: to / at a place, a city: *a Roma, al bar*
- **in**: in, and countries, rooms, transport: *in Italia, in cucina, in treno*
- **di**: of / from (a city of origin): *sono di Napoli*
- **da**: from, and **at someone's place**: *vado da Marco* (I'm going to Marco's)` },
      { t: 'logic', md: `It's always **preposition + article** stuck together: take the article (*la*), put the preposition's beginning in front (*a → al-*, *in → nel-*, *di → del-*, *da → dal-*) and you get **alla, nella, della, dalla**. One pattern, the whole table.` },
      { t: 'mistakes', items: [['Vado a il cinema.', 'Vado al cinema.', 'a + il always joins: al.'], ['in la cucina', 'nella cucina', 'in + la becomes nella.'], ['Vado a Marco.', 'Vado da Marco.', 'To someone\'s place: da.']] },
    ],
    practice: {
      choice: [
        q('Vado ___ supermercato.', ['al', 'a il', 'nel'], 'a + il = al.', "I'm going to the supermarket."),
        q('Il gatto è ___ cucina.', ['nella', 'alla', 'della'], 'in + la = nella.', 'The cat is in the kitchen.'),
        q('la fermata ___ autobus', ["dell'", 'del', "all'"], "di + l' = dell'.", 'the bus stop'),
        q('Stasera vado ___ Paolo.', ['da', 'a', 'in'], "To someone's place: da.", "Tonight I'm going to Paolo's."),
        q('Abito ___ Italia.', ['in', 'a', 'nella'], 'Countries take in, with no article.', 'I live in Italy.'),
      ],
    },
  },
  {
    id: 'it-g-piacere', level: 'A1', title: 'mi piace: saying what you like', titleEs: 'Il verbo piacere',
    summary: 'Why Italian says "it pleases me", and when to use piacciono.',
    blocks: [
      { t: 'text', md: `
## The thing you like is the subject
Italian turns "I like pizza" around: **pizza pleases me**. ${ex('Mi piace la pizza.', 'I like pizza.')}
| mi piace | I like |
| ti piace | you like |
| gli piace | he likes |
| le piace | she likes / you like (formal) |
| ci piace | we like |
| vi piace | you like (plural) |
| gli piace | they like |

## piace or piacciono?
It agrees with the **thing**, not the person:
- one thing or a verb: **piace** — ${ex('Mi piace il gelato.', 'I like ice cream.')} · ${ex('Mi piace ballare.', 'I like dancing.')}
- several things: **piacciono** — ${ex('Mi piacciono i gatti.', 'I like cats.')}

## With a name: a + person
${ex('A Marco piace il calcio.', 'Marco likes football.')} · **A me** piace = *I* like (stressed).

## Things in general take the article
*Mi piace **il** caffè* = I like coffee (in general).` },
      { t: 'logic', md: `Think "**it pleases me**": the liked thing is the subject, so the verb follows it — one thing *piace*, many things *piacciono* — and the person is the one being pleased: **mi, ti, gli, le**. The same pattern works for *mi serve* (I need) and *mi fa male* (it hurts me).` },
      { t: 'mistakes', items: [['Io piace la pizza.', 'Mi piace la pizza.', 'The person is mi (to me), not io.'], ['Mi piace i gatti.', 'Mi piacciono i gatti.', 'Several things: piacciono.'], ['Marco piace il calcio.', 'A Marco piace il calcio.', 'With a name, add a.']] },
    ],
    practice: {
      choice: [
        q('Mi ___ i film italiani.', ['piacciono', 'piace', 'piaci'], 'Several things: piacciono.', 'I like Italian films.'),
        q('Ti ___ nuotare?', ['piace', 'piacciono', 'piaci'], 'A verb counts as one thing: piace.', 'Do you like swimming?'),
        q('___ piace la musica.', ['Mi', 'Io', 'Me'], 'The person who likes is mi (to me).', 'I like music.'),
        q('___ Anna piace il tè.', ['A', 'Da', 'Di'], 'With a name: a + person.', 'Anna likes tea.'),
        q('Non ___ piace il caffè.', ['mi', 'io', 'me'], 'non + mi + piace: I don\'t like.', "I don't like coffee."),
      ],
    },
  },
  {
    id: 'it-g-reflexive', level: 'A1', title: 'Reflexive verbs: mi alzo, mi chiamo', titleEs: 'I verbi riflessivi',
    summary: 'Verbs that end in -si, and the little pronoun that goes with them.',
    blocks: [
      { t: 'table', verbs: ['alzarsi', 'chiamarsi'], tense: 'presente', caption: 'Reflexive verbs in the present' },
      { t: 'text', md: `
## -si moves to the front
**alzarsi** = to get oneself up. When you conjugate, **-si** becomes **mi, ti, si, ci, vi, si** before the verb: ${ex('Mi alzo alle sette.', 'I get up at seven.')}

## Everyday reflexive verbs
**svegliarsi** (to wake up), **alzarsi** (to get up), **lavarsi** (to wash), **vestirsi** (to get dressed), **chiamarsi** (to be called), **sentirsi** (to feel).

## With non and with dovere
- ${ex('Non mi alzo presto.', "I don't get up early.")}
- After *devo, voglio, posso* the pronoun can stick to the end: ${ex('Devo alzarmi presto.', 'I have to get up early.')}` },
      { t: 'logic', md: `The pronoun always matches the subject: **io → mi, tu → ti, noi → ci, voi → vi**, and lui / lei / loro → **si**. It's the same "myself, yourself" idea as English, but Italian uses it with many more verbs.` },
      { t: 'mistakes', items: [['Io alzo alle sette.', 'Mi alzo alle sette.', 'Getting up needs mi: alzarsi.'], ['Mi chiamo Marco e ti chiamo Anna.', 'Mi chiamo Marco e lei si chiama Anna.', 'For lei the pronoun is si.']] },
    ],
    practice: {
      conj: { verbs: ['alzarsi', 'chiamarsi', 'svegliarsi', 'lavarsi', 'vestirsi'], tenses: ['presente'], count: 8 },
      choice: [
        q('Io ___ alzo alle otto.', ['mi', 'ti', 'si'], 'io goes with mi.', 'I get up at eight.'),
        q('Come ___ chiami?', ['ti', 'mi', 'si'], 'tu goes with ti.', "What's your name?"),
        q('Noi ___ svegliamo presto.', ['ci', 'vi', 'si'], 'noi goes with ci.', 'We wake up early.'),
        q('Lei ___ chiama Giulia.', ['si', 'mi', 'ci'], 'lui / lei go with si.', 'Her name is Giulia.'),
        q('Voi ___ vestite?', ['vi', 'ci', 'si'], 'voi goes with vi.', 'Are you getting dressed?'),
      ],
    },
  },
  {
    id: 'it-g-modals', level: 'A1', title: 'potere, volere, dovere', titleEs: 'I verbi modali',
    summary: 'Can, want and must, always with an infinitive.',
    blocks: [
      { t: 'table', verbs: ['potere', 'volere', 'dovere'], tense: 'presente', caption: 'The three modal verbs' },
      { t: 'text', md: `
## + infinitive
${ex('Posso aiutare?', 'Can I help?')} · ${ex('Voglio imparare l\'italiano.', 'I want to learn Italian.')} · ${ex('Dobbiamo partire.', 'We have to leave.')}

## vorrei: the polite one
**vorrei** (I would like) is softer than **voglio** (I want). In a shop or café always say *vorrei*.

## sapere: can (a skill)
**so** = I know, and also I can (a skill I learned): ${ex('So nuotare.', 'I can swim.')} *Posso* = I'm allowed / I'm able right now.` },
      { t: 'logic', md: `Modal verbs do the conjugating, so the main verb **stays in the infinitive**: *devo lavorare, puoi venire, vogliamo mangiare*. Only one verb in the group changes.` },
      { t: 'mistakes', items: [['Posso apro la finestra?', 'Posso aprire la finestra?', 'After potere: infinitive.'], ['Voglio un caffè, per favore.', 'Vorrei un caffè, per favore.', 'Ordering: vorrei is polite.']] },
    ],
    practice: {
      conj: { verbs: ['potere', 'volere', 'dovere'], tenses: ['presente'], count: 8 },
      choice: [
        q('___ entrare?', ['Posso', 'Devo', 'Voglio'], 'Asking permission: posso.', 'May I come in?'),
        q('Domani ___ lavorare.', ['devo', 'vorrei', 'so'], 'Obligation: devo.', 'Tomorrow I have to work.'),
        q('Noi ___ mangiare una pizza.', ['vogliamo', 'voglio', 'vogliono'], 'The noi form of volere is vogliamo.', 'We want to eat a pizza.'),
        q('Lui ___ venire stasera.', ['può', 'puoi', 'posso'], 'The lui form of potere is può.', 'He can come tonight.'),
        q('___ un tè, per favore.', ['Vorrei', 'Voglio', 'Devo'], 'Ordering politely: vorrei.', "I'd like a tea, please."),
      ],
    },
  },
];

export const GRAMMAR_IT: GrammarLesson[] = [...GRAMMAR_IT_A1, ...GRAMMAR_IT_A2, ...GRAMMAR_IT_B1];
