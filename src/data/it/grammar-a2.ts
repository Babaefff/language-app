import type { GrammarLesson } from '../types';
import { ex, q } from './registry';

/** Italian A2 grammar, in teaching order. Each has a logic box and a reason for every answer. */
export const GRAMMAR_IT_A2: GrammarLesson[] = [
  {
    id: 'it-g-passato-avere', level: 'A2', title: 'The passato prossimo with avere', titleEs: 'Il passato prossimo con avere',
    summary: 'The everyday past: avere + participle, and the irregular participles.',
    blocks: [
      { t: 'table', verbs: ['parlare', 'ricevere', 'finire'], tense: 'perfecto', caption: 'avere + participle' },
      { t: 'text', md: `
## Building the participle
| -are → -ato | parlare → parlato |
| -ere → -uto | ricevere → ricevuto |
| -ire → -ito | finire → finito |

${ex('Ho comprato il pane.', 'I bought the bread.')} · ${ex('Abbiamo ricevuto un messaggio.', 'We received a message.')}

## The ones to learn by heart
| fare | fatto |
| vedere | visto |
| prendere | preso |
| leggere | letto |
| scrivere | scritto |
| mettere | messo |
| aprire | aperto |
| dire | detto |

## già, appena, non … ancora, mai
They go between avere and the participle: *ho già mangiato, ho appena finito, non ho ancora letto, non ho mai visto*.` },
      { t: 'logic', md: `It's the same idea as English "I **have** eaten": a helper (**avere**) carries the person, the participle carries the meaning. The difference is that Italian also uses it where English says "I ate": one past for both.` },
      { t: 'mistakes', items: [['Ho fato colazione.', 'Ho fatto colazione.', 'fare → fatto, with a double t.'], ['Ho prenduto il treno.', 'Ho preso il treno.', 'prendere has an irregular participle: preso.'], ['Io mangiato.', 'Io ho mangiato.', 'The helper avere is needed.']] },
    ],
    practice: {
      conj: { verbs: ['parlare', 'mangiare', 'finire', 'fare', 'vedere', 'prendere'], tenses: ['perfecto'], count: 10 },
      choice: [
        q('Ieri ___ una pizza.', ['ho mangiato', 'ho mangiata', 'sono mangiato'], 'mangiare uses avere; with avere the participle stays -o.', 'Yesterday I ate a pizza.'),
        q('Che cosa ___ ieri sera?', ['hai fatto', 'hai fato', 'sei fatto'], 'fare → fatto, with avere.', 'What did you do last night?'),
        q('Abbiamo ___ un film.', ['visto', 'veduto', 'vedito'], 'vedere → visto.', 'We saw a film.'),
        q('Non ho ___ finito.', ['ancora', 'già', 'mai'], 'not yet = non … ancora.', "I haven't finished yet."),
        q('Hai ___ il libro?', ['letto', 'leggiuto', 'lessato'], 'leggere → letto.', 'Have you read the book?'),
      ],
    },
  },
  {
    id: 'it-g-passato-essere', level: 'A2', title: 'The passato prossimo with essere', titleEs: 'Il passato prossimo con essere',
    summary: 'Movement, change and reflexive verbs take essere, and the participle agrees.',
    blocks: [
      { t: 'table', verbs: ['andare', 'partire', 'alzarsi'], tense: 'perfecto', caption: 'essere + participle' },
      { t: 'text', md: `
## Which verbs?
- movement: **andare, venire, arrivare, partire, tornare, uscire, entrare, salire, scendere**
- staying and becoming: **restare, rimanere, diventare, nascere, morire, essere**
- **every reflexive verb**: *mi sono alzato, ci siamo divertiti*

## The participle agrees, like an adjective
${ex('Marco è arrivato.', 'Marco arrived.')} · ${ex('Anna è arrivata.', 'Anna arrived.')} · ${ex('I ragazzi sono arrivati.', 'The boys arrived.')} · ${ex('Le ragazze sono arrivate.', 'The girls arrived.')}

## A woman speaking
*Sono andata, mi sono alzata*: the **-a** shows the speaker is a woman.` },
      { t: 'logic', md: `With **essere** the participle behaves like an adjective after *essere*: *è stanca* → *è arrivata*. With **avere** it doesn't change. So ask: is the helper essere? Then match the subject: -o, -a, -i, -e.` },
      { t: 'mistakes', items: [['Ho andato al cinema.', 'Sono andato al cinema.', 'andare is a movement verb: essere.'], ['Anna è partito.', 'Anna è partita.', 'With essere the participle agrees: -a for Anna.'], ['Mi ho alzato.', 'Mi sono alzato.', 'Reflexive verbs always take essere.']] },
    ],
    practice: {
      conj: { verbs: ['andare', 'arrivare', 'partire', 'tornare', 'alzarsi'], tenses: ['perfecto'], count: 10 },
      choice: [
        q('Anna ___ a Roma.', ['è andata', 'ha andato', 'è andato'], 'andare takes essere; Anna is feminine: andata.', 'Anna went to Rome.'),
        q('Noi ___ tardi.', ['siamo tornati', 'abbiamo tornato', 'siamo tornato'], 'tornare takes essere; noi (masculine or mixed): -i.', 'We came back late.'),
        q('Ieri mi ___ alle sette.', ['sono alzato', 'ho alzato', 'sono alzati'], 'Reflexive: essere; io (a man): alzato.', 'Yesterday I got up at seven.'),
        q('Le ragazze ___ alle nove.', ['sono uscite', 'hanno uscito', 'sono usciti'], 'uscire takes essere; feminine plural: -e.', 'The girls went out at nine.'),
        q('Marco ___ un caffè.', ['ha preso', 'è preso', 'è presa'], 'prendere has an object (un caffè): avere.', 'Marco had a coffee.'),
      ],
    },
  },
  {
    id: 'it-g-imperfetto', level: 'A2', title: 'The imperfetto', titleEs: "L'imperfetto",
    summary: 'How things were and what used to happen.',
    blocks: [
      { t: 'table', verbs: ['parlare', 'avere', 'dormire'], tense: 'imperfecto', caption: 'The imperfetto' },
      { t: 'text', md: `
## One easy pattern
Take the infinitive, drop **-re**, add **-vo, -vi, -va, -vamo, -vate, -vano**: *parla-vo, ave-vo, dormi-vo*.

## A few old stems
| essere | ero, eri, era, eravamo, eravate, erano |
| fare | facevo |
| bere | bevevo |
| dire | dicevo |

## Use it for
- **habits**: ${ex('Da piccolo giocavo sempre a calcio.', 'When I was little I always played football.')}
- **descriptions**: ${ex('La casa era grande e aveva un giardino.', 'The house was big and had a garden.')}
- **ongoing actions**: ${ex('Mentre cucinavo, ascoltavo la radio.', 'While I was cooking, I was listening to the radio.')}
- **age, time, weather**: *avevo otto anni, erano le dieci, pioveva*` },
      { t: 'logic', md: `The imperfetto is the past seen **from the inside**: an unfinished picture, with no start or end — "used to" or "was …-ing". If you can't say exactly when it started and ended, it's probably imperfetto.` },
      { t: 'mistakes', items: [['Da bambino ho giocato sempre a calcio.', 'Da bambino giocavo sempre a calcio.', 'A childhood habit: imperfetto.'], ['Io erano stanco.', 'Io ero stanco.', 'io → ero.']] },
    ],
    practice: {
      conj: { verbs: ['parlare', 'avere', 'dormire', 'essere', 'fare', 'abitare'], tenses: ['imperfecto'], count: 10 },
      choice: [
        q('Da bambino ___ a Napoli.', ['abitavo', 'ho abitato', 'abito'], 'A situation that lasted in childhood: imperfetto.', 'As a child I lived in Naples.'),
        q('Quando ___ piccola, ero timida.', ['ero', 'sono stata', 'era'], 'Description in the past, io: ero.', 'When I was little, I was shy.'),
        q('Ogni estate ___ al mare.', ['andavamo', 'siamo andati', 'andiamo'], 'Every summer = a habit: imperfetto.', 'Every summer we used to go to the seaside.'),
        q('Che tempo ___ ieri?', ['faceva', 'fava', 'fa'], 'Weather is background: imperfetto of fare = faceva.', 'What was the weather like yesterday?'),
        q('Mentre ___, è arrivato Luca.', ['mangiavamo', 'abbiamo mangiato', 'mangiamo'], 'The action going on (while…): imperfetto.', 'While we were eating, Luca arrived.'),
      ],
    },
  },
  {
    id: 'it-g-pp-vs-imp', level: 'A2', title: 'Passato prossimo or imperfetto?', titleEs: 'Passato prossimo o imperfetto?',
    summary: 'Events and background: telling a story in the past.',
    blocks: [
      { t: 'text', md: `
## The story and the scene
| passato prossimo | imperfetto |
| what happened (events) | the background (scene) |
| finished, with a time | habits, descriptions |
| *ieri ho visto Marco* | *Marco era stanco* |

${ex('Era una bella giornata e faceva caldo. Siamo andati al lago e abbiamo fatto il bagno.', 'It was a nice day and it was hot. We went to the lake and went swimming.')}

## Interrupted actions
The longer action in the **imperfetto**, the one that interrupts in the **passato prossimo**:
${ex('Dormivo quando è suonato il telefono.', 'I was sleeping when the phone rang.')}

## Signal words
- passato prossimo: *ieri, una volta, all'improvviso, alle tre, per due ore*
- imperfetto: *sempre, ogni giorno, di solito, mentre, da bambino*` },
      { t: 'logic', md: `Think of a film: the **imperfetto** is the set and the lighting, the **passato prossimo** is what the actors do. Ask "did it happen and finish?" → passato prossimo. "Was it going on / how was it?" → imperfetto.` },
      { t: 'mistakes', items: [['Ieri ero al cinema e vedevo un film.', 'Ieri sono andato al cinema e ho visto un film.', 'Finished events yesterday: passato prossimo.'], ['Mentre ho mangiato, è arrivato Luca.', 'Mentre mangiavo, è arrivato Luca.', 'The ongoing action (mentre) is imperfetto.']] },
    ],
    practice: {
      choice: [
        q('Ieri ___ al cinema.', ['sono andato', 'andavo', 'vado'], 'A single finished event with a time (ieri): passato prossimo.', 'Yesterday I went to the cinema.'),
        q('Da piccolo ___ molto.', ['leggevo', 'ho letto', 'leggo'], 'A childhood habit: imperfetto.', 'When I was little I read a lot.'),
        q('Mentre ___, ha cominciato a piovere.', ['camminavo', 'ho camminato', 'cammino'], 'The longer, ongoing action: imperfetto.', 'While I was walking, it started to rain.'),
        q('___ le dieci quando siamo arrivati.', ['Erano', 'Sono state', 'Sono'], 'Time in the past is background: imperfetto.', 'It was ten when we arrived.'),
        q('All\'improvviso ___ un rumore.', ['ho sentito', 'sentivo', 'sento'], 'Suddenly = an event: passato prossimo.', 'Suddenly I heard a noise.'),
      ],
    },
  },
  {
    id: 'it-g-comparison', level: 'A2', title: 'Comparing: più, meno, come', titleEs: 'I comparativi',
    summary: 'Bigger, smaller, as … as, the most, and the irregular ones.',
    blocks: [
      { t: 'text', md: `
## more / less … than: più / meno … di
${ex('Il treno è più veloce del pullman.', 'The train is faster than the coach.')} · ${ex('Sono meno alto di mio fratello.', "I'm shorter than my brother.")}

## che instead of di
Comparing two adjectives, verbs or words with a preposition, use **che**: ${ex('È più bello che utile.', "It's more beautiful than useful.")} · ${ex('Mi piace più leggere che guardare la tv.', 'I like reading more than watching TV.')}

## as … as: come / quanto
${ex('Lucia è alta come sua madre.', 'Lucia is as tall as her mother.')}

## the most: il / la più … di
${ex('È il ristorante più caro della città.', "It's the most expensive restaurant in town.")}

## Irregular
| buono | migliore (better) | il migliore (the best) |
| cattivo | peggiore (worse) | il peggiore (the worst) |
| bene | meglio (better) | |
| male | peggio (worse) | |` },
      { t: 'logic', md: `Italian builds comparisons like English "more beautiful": **più / meno** + adjective, never an ending like "-er". Only a few very common words have their own form, exactly as in English (good → better): **migliore, peggiore, meglio, peggio**.` },
      { t: 'mistakes', items: [['più buono', 'migliore', 'better (adjective) = migliore.'], ['Parla più bene di me.', 'Parla meglio di me.', 'better (adverb) = meglio.'], ['È più alto che me.', 'È più alto di me.', 'Before a noun or pronoun: di.']] },
    ],
    practice: {
      choice: [
        q('Roma è più grande ___ Firenze.', ['di', 'che', 'come'], 'Before a noun: di.', 'Rome is bigger than Florence.'),
        q('Questa pizza è ___ di quella.', ['migliore', 'più buona', 'meglio'], 'better (adjective) = migliore.', 'This pizza is better than that one.'),
        q('Lui canta ___ di me.', ['meglio', 'migliore', 'più bene'], 'better (how he sings, adverb) = meglio.', 'He sings better than me.'),
        q('Sono alto ___ mio padre.', ['come', 'di', 'che'], 'as … as = come.', "I'm as tall as my father."),
        q('È la città più bella ___ mondo.', ['del', 'nel', 'che'], 'the most … in = di + article: del mondo.', "It's the most beautiful city in the world."),
      ],
    },
  },
  {
    id: 'it-g-direct-pronouns', level: 'A2', title: 'Object pronouns: lo, la, li, le', titleEs: 'I pronomi diretti',
    summary: 'Replace a thing or a person: it, him, her, them.',
    blocks: [
      { t: 'text', md: `
## The forms
| mi | me |
| ti | you |
| lo | him / it (masculine) |
| la | her / it (feminine) |
| La | you (formal) |
| ci | us |
| vi | you (plural) |
| li | them (masculine) |
| le | them (feminine) |

## Before the verb
${ex('Conosci Marco? Sì, lo conosco.', 'Do you know Marco? Yes, I know him.')} · ${ex('Le scarpe? Le compro domani.', "The shoes? I'll buy them tomorrow.")}

## In the past: agreement
With lo / la / li / le the participle agrees: ${ex("La torta? L'ho mangiata.", 'The cake? I ate it.')} · ${ex('I biglietti? Li ho comprati.', 'The tickets? I bought them.')}

## With an infinitive: on the end
${ex('Devo chiamarla.', 'I have to call her.')} = ${ex('La devo chiamare.', 'I have to call her.')}` },
      { t: 'logic', md: `The pronoun copies the **gender and number** of the noun it replaces: masculine → **lo / li**, feminine → **la / le**. And because it stands for an object, it sits right before the conjugated verb — except when it can hook onto an infinitive.` },
      { t: 'mistakes', items: [['Compro lo.', 'Lo compro.', 'The pronoun goes before the verb.'], ["La pizza? L'ho mangiato.", "La pizza? L'ho mangiata.", 'With la the participle agrees: -a.'], ['I libri? Le leggo.', 'I libri? Li leggo.', 'libri is masculine plural: li.']] },
    ],
    practice: {
      choice: [
        q('Il libro? ___ leggo stasera.', ['Lo', 'La', 'Li'], 'il libro is masculine singular: lo.', "The book? I'll read it tonight."),
        q('Le mele? ___ compro al mercato.', ['Le', 'Li', 'La'], 'le mele is feminine plural: le.', 'The apples? I buy them at the market.'),
        q('Conosci Anna? Sì, ___ conosco.', ['la', 'lo', 'le'], 'Anna is feminine singular: la.', 'Do you know Anna? Yes, I know her.'),
        q("La lettera? L'ho ___ ieri.", ['scritta', 'scritto', 'scritti'], 'With la the participle agrees: scritta.', 'The letter? I wrote it yesterday.'),
        q('I biglietti? ___ ho già comprati.', ['Li', 'Le', 'Lo'], 'i biglietti is masculine plural: li.', "The tickets? I've already bought them."),
      ],
    },
  },
  {
    id: 'it-g-indirect-pronouns', level: 'A2', title: 'To whom? gli and le', titleEs: 'I pronomi indiretti',
    summary: 'Giving, telling, phoning: to him, to her, to them.',
    blocks: [
      { t: 'text', md: `
## The forms
| mi | to me |
| ti | to you |
| gli | to him (and to them) |
| le | to her |
| Le | to you (formal) |
| ci | to us |
| vi | to you (plural) |

## Verbs that take "to someone"
**dare, regalare, dire, scrivere, telefonare, mandare, rispondere**, and **piacere**:
${ex('Gli telefono domani.', "I'll phone him tomorrow.")} · ${ex('Le ho regalato un libro.', 'I gave her a book.')} · ${ex('Ci piace il mare.', 'We like the sea.')}

## No agreement in the past
Unlike lo / la, these never change the participle: *le ho scritto* (I wrote to her).

## telefonare a, but chiamare + object
**Telefono a Marco → gli telefono.** But **chiamo Marco → lo chiamo.**` },
      { t: 'logic', md: `Ask "**to** whom?". If the verb has a hidden "to" (give **to**, write **to**, phone **to** in Italian), use **gli / le**. It's the same set as **mi piace, ti piace, gli piace**: piacere is just a verb that says "it is pleasing **to** someone".` },
      { t: 'mistakes', items: [['Lo telefono.', 'Gli telefono.', 'telefonare a → to him: gli.'], ['Le ho scritta.', 'Le ho scritto.', 'to her: no agreement.'], ['Gli piace? (for Anna)', 'Le piace?', 'to her: le.']] },
    ],
    practice: {
      choice: [
        q('Marco? ___ telefono stasera.', ['Gli', 'Lo', 'Le'], 'telefonare a Marco → to him: gli.', "Marco? I'll phone him tonight."),
        q('Anna? ___ regalo una sciarpa.', ['Le', 'La', 'Gli'], 'regalare a Anna → to her: le.', "Anna? I'm giving her a scarf."),
        q('Ai miei genitori ___ piace il mare.', ['gli', 'li', 'le'], 'In speech, to them = gli.', 'My parents like the sea.'),
        q('Signora, ___ posso offrire un caffè?', ['Le', 'La', 'Gli'], 'To you (formal) = Le.', 'Madam, may I offer you a coffee?'),
        q('Mi ___ il sale, per favore?', ['dai', 'dà', 'da'], 'tu form of dare: dai.', 'Will you pass me the salt, please?'),
      ],
    },
  },
  {
    id: 'it-g-ne-ci', level: 'A2', title: 'ne and ci', titleEs: 'Ne e ci',
    summary: 'Two little words Italian can’t do without: some of it, and there.',
    blocks: [
      { t: 'text', md: `
## ne: of it / of them (with amounts)
When you say **how much** or **how many** and don't repeat the thing, add **ne**:
${ex('Quanti fratelli hai? Ne ho due.', 'How many brothers do you have? I have two.')} · ${ex('Vuoi del pane? Sì, ne prendo un po\'.', 'Do you want some bread? Yes, I’ll have a little.')}
Also with "none": ${ex('Non ne ho.', "I haven't got any.")} (I haven't got any.)

## ci: there
**ci** replaces a place with a, in, da: ${ex('Vai spesso a Milano? Ci vado ogni mese.', 'Do you often go to Milan? I go there every month.')}
It's in **c'è / ci sono** (there is / are) too.

## Where they go
Before the verb, like the other pronouns: *ne voglio due, ci vado domani*.` },
      { t: 'logic', md: `Italian doesn't like to leave a gap. English says "I have two", Italian fills the gap: "I have two **of them**" = **ne ho due**. English says "I go every month", Italian says "I go **there**" = **ci vado**.` },
      { t: 'mistakes', items: [['Ho due.', 'Ne ho due.', 'With an amount and no noun: ne.'], ['Vado ogni giorno. (for a place)', 'Ci vado ogni giorno.', 'Italian names the place: ci.']] },
    ],
    practice: {
      choice: [
        q('Quanti anni hai? ___ ho venti.', ['Ne', 'Ci', 'Li'], 'An amount with nothing after it: ne.', 'How old are you? I’m twenty.'),
        q('Vai al mercato? Sì, ___ vado sabato.', ['ci', 'ne', 'lo'], 'Replacing a place: ci.', "Are you going to the market? Yes, I'm going there on Saturday."),
        q('Quante mele vuole? ___ vorrei sei.', ['Ne', 'Le', 'Ci'], 'How many: ne.', "How many apples do you want? I'd like six."),
        q('Hai dei soldi? No, non ___ ho.', ['ne', 'ci', 'li'], 'None of it: non ne ho.', "Have you got any money? No, I haven't got any."),
        q("___ un bar qui vicino?", ["C'è", 'Ci sono', 'Ne è'], "There is (one thing): c'è.", 'Is there a café near here?'),
      ],
    },
  },
  {
    id: 'it-g-imperative', level: 'A2', title: 'The imperative', titleEs: "L'imperativo",
    summary: 'Commands and instructions: gira!, prendete!, non girare!',
    blocks: [
      { t: 'table', verbs: ['girare', 'prendere', 'finire'], tense: 'imperativo', caption: 'The imperative: tu, noi, voi' },
      { t: 'text', md: `
## tu
- -are verbs: **-a** — **gira!, parla!, mangia!**
- -ere / -ire verbs: like the tu present — **prendi!, senti!, finisci!**

## noi and voi
The present: *giriamo!* (let's turn), *girate!*

## Negative tu: non + infinitive
${ex('Non parlare!', "Don't speak!")} · ${ex('Non mangiare troppo!', "Don't eat too much!")} For voi: **non parlate!**

## Pronouns stick to the end
${ex('Alzati!', 'Get up!')} · ${ex('Chiamami!', 'Call me!')} · *Prendilo!* (take it!)

## Short irregular forms
**va'** (go), **fa'** (do), **da'** (give), **sta'** (stay), **di'** (say). *vai, fai, dai, stai* are also fine.` },
      { t: 'logic', md: `The imperative is mostly the present without the subject: *prendi, prendete*. Only **tu** of -are verbs is special (**-a**: *gira*), and the **negative tu** borrows the infinitive (*non girare*) so it can't be confused with a statement.` },
      { t: 'mistakes', items: [['Giri a destra! (to a friend)', 'Gira a destra!', 'tu of -are verbs ends in -a.'], ['Non gira!', 'Non girare!', 'Negative tu: non + infinitive.'], ['Mi chiama! (to a friend)', 'Chiamami!', 'tu: the pronoun is attached.']] },
    ],
    practice: {
      conj: { verbs: ['girare', 'prendere', 'finire', 'sentire', 'alzarsi'], tenses: ['imperativo'], count: 8 },
      choice: [
        q('___ a sinistra al semaforo! (tu)', ['Gira', 'Giri', 'Girare'], 'tu of an -are verb: -a.', 'Turn left at the lights!'),
        q('Non ___ la strada qui! (tu)', ['attraversare', 'attraversa', 'attraversi'], 'Negative tu: non + infinitive.', "Don't cross the road here!"),
        q('___ il treno delle otto! (voi)', ['Prendete', 'Prendi', 'Prendiamo'], 'voi: like the voi present.', 'Take the eight o’clock train!'),
        q('Marco, ___, è tardi!', ['alzati', 'ti alza', 'alzarsi'], 'tu of a reflexive verb: pronoun attached: alzati.', "Marco, get up, it's late!"),
        q('___ al cinema stasera! (noi)', ['Andiamo', 'Andate', 'Vai'], "noi: let's = the noi present.", "Let's go to the cinema tonight!"),
      ],
    },
  },
];
