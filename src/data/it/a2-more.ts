import { units } from '../build';
import { ex } from './registry';

/** Italian A2, lessons 10–18. */
export const IT_A2_MORE = units('A2', [
  {
    id: 'it-a2-10', title: 'Shopping for presents', titleEs: 'I regali', emoji: '🎁',
    description: 'Talk about things without repeating them: lo, la, li, le.',
    words: [
      ['il regalo', 'the present'], ['il profumo', 'the perfume'], ['la collana', 'the necklace'], ['gli orecchini', 'the earrings'],
      ["l'orologio", 'the watch / clock'], ['il portafoglio', 'the wallet'], ['la sciarpa', 'the scarf'], ['gli occhiali da sole', 'the sunglasses'],
      ['lo scontrino', 'the receipt'], ['lo sconto', 'the discount'],
      ['provare', 'to try (on)'], ['scegliere', 'to choose'], ['cambiare', 'to change / to exchange'],
    ],
    sentences: [
      ['Questa sciarpa è bella: la prendo.', "This scarf is nice: I'll take it."],
      ['Gli orecchini? Li ho comprati ieri.', 'The earrings? I bought them yesterday.'],
      ['Posso provare il vestito? Sì, lo può provare.', 'Can I try the dress on? Yes, you can try it on.'],
      ['Ho scelto un orologio per mio padre.', "I've chosen a watch for my father."],
      ['Posso cambiarlo? Ecco lo scontrino.', 'Can I exchange it? Here is the receipt.'],
    ],
    grammar: `
## lo, la, li, le: it, them
They replace a thing (or person) and go **before the verb**:
| lo | him / it (masculine) | il profumo → lo compro |
| la | her / it (feminine) | la sciarpa → la prendo |
| li | them (masculine) | gli orecchini → li prendo |
| le | them (feminine) | le scarpe → le provo |

${ex('Il regalo? Lo compro domani.', "The present? I'll buy it tomorrow.")}

## In the past, the participle agrees
With **lo, la, li, le** the participle copies the ending: ${ex("La sciarpa? L'ho comprata ieri.", 'The scarf? I bought it yesterday.')} · *li ho comprati, le ho comprate*. **lo / la** become **l'** before *ho, hai…*.

## After an infinitive: stuck on the end
${ex('Posso cambiarlo?', 'Can I exchange it?')} (the infinitive drops its last e and takes **-lo**). Both orders are fine: *lo posso cambiare*.

## scegliere: scelgo, scelto
${ex('Ho scelto un orologio.', "I've chosen a watch.")}
`,
    conj: { verbs: ['provare', 'scegliere'], tenses: ['presente'] },
  },
  {
    id: 'it-a2-11', title: 'Animals & nature', titleEs: 'Gli animali e la natura', emoji: '🌳',
    description: 'Animals, the countryside and the weather outdoors.',
    words: [
      ["l'uccello", 'the bird'], ['il cavallo', 'the horse'], ['la mucca', 'the cow'], ['la pecora', 'the sheep'], ['il pesce rosso', 'the goldfish'],
      ['il bosco', 'the wood / forest'], ['il fiume', 'the river'], ['il prato', 'the meadow / lawn'], ["l'albero", 'the tree'], ['il fiore', 'the flower'],
      ['la neve', 'the snow'], ['il cielo', 'the sky'], ['nevicare', 'to snow'], ['piovere', 'to rain'], ['la natura', 'nature'],
    ],
    sentences: [
      ['Ieri ha piovuto tutto il giorno.', 'Yesterday it rained all day.'],
      ['In inverno nevica in montagna.', 'In winter it snows in the mountains.'],
      ['Da bambina avevo un cavallo.', 'As a child I had a horse. (a woman speaking)'],
      ['Abbiamo fatto una passeggiata nel bosco.', 'We went for a walk in the woods.'],
      ['Il cielo è azzurro e ci sono molti fiori.', 'The sky is blue and there are lots of flowers.'],
    ],
    grammar: `
## Weather verbs
**piove** (it rains), **nevica** (it snows), **tira vento** (it's windy). In the past either helper is fine: *è piovuto / ha piovuto*.

## Plurals to watch
| il fiore | i fiori |
| l'uccello | gli uccelli |
| la pecora | le pecore |
| il bosco | i boschi |

## azzurro: sky blue
**azzurro** is the light blue of the sky (and of the Italian football team), **blu** a darker blue.

## Imperfetto for nature and weather in stories
${ex('Il sole splendeva e gli uccelli cantavano.', 'The sun was shining and the birds were singing.')}
`,
    conj: { verbs: ['piovere', 'nevicare'], tenses: ['presente', 'perfecto'] },
  },
  {
    id: 'it-a2-12', title: 'Sport & fitness', titleEs: 'Lo sport', emoji: '🏃',
    description: 'Sports, training and staying fit.',
    words: [
      ['la palestra', 'the gym'], ['la squadra', 'the team'], ["l'allenatore", 'the coach'], ['la corsa', 'the run / running'], ['il nuoto', 'swimming'],
      ['la pallavolo', 'volleyball'], ['il pallone', 'the ball'], ['il campo', 'the pitch / field'], ['in forma', 'fit'], ['la gara', 'the race / competition'],
      ['correre', 'to run'], ['allenarsi', 'to train / to work out'], ['vincere', 'to win'], ['perdere', 'to lose'], ['la vittoria', 'the victory'],
    ],
    sentences: [
      ['Mi alleno in palestra tre volte alla settimana.', 'I work out at the gym three times a week.'],
      ['Domenica la mia squadra ha vinto la partita.', 'On Sunday my team won the match.'],
      ['Ho corso dieci chilometri.', 'I ran ten kilometres.'],
      ['Per stare in forma faccio nuoto.', 'To stay fit I swim.'],
      ['Abbiamo perso la gara, che peccato!', 'We lost the race, what a shame!'],
    ],
    grammar: `
## Irregular participles of sport
| correre | corso |
| vincere | vinto |
| perdere | perso |

${ex('Abbiamo vinto!', 'We won!')}

## Doing sports
- **fare** + sport: *fare nuoto, fare yoga, fare sport*
- **giocare a** + ball game: *giocare a pallavolo*
- **andare in palestra**: to go to the gym

## tre volte alla settimana
How often: **una volta al giorno** (once a day), **due volte alla settimana** (twice a week).

## che peccato!
= what a shame! A useful reaction.
`,
    conj: { verbs: ['allenarsi', 'correre', 'vincere'], tenses: ['perfecto'] },
  },
  {
    id: 'it-a2-13', title: 'At the deli', titleEs: 'Al negozio di alimentari', emoji: '🧀',
    description: 'Quantities, ne (some of it) and ci (there).',
    words: [
      ["l'etto", '100 grams'], ['mezzo chilo', 'half a kilo'], ['la fetta', 'the slice'], ['il prosciutto', 'the ham'], ['il salame', 'the salami'],
      ["l'olio", 'the oil'], ['le uova', 'the eggs'], ['il pacco', 'the packet'], ['la scatola', 'the box / tin'], ['il vasetto', 'the jar'],
      ['altro?', 'anything else?'], ['basta così', "that's all"], ['qualche', 'some / a few'], ['parecchio', 'quite a lot'],
    ],
    sentences: [
      ['Vorrei due etti di prosciutto.', "I'd like 200 grams of ham."],
      ['Quante uova vuole? Ne vorrei sei.', 'How many eggs do you want? I’d like six (of them).'],
      ['Il formaggio? Ne prendo mezzo chilo.', "The cheese? I'll take half a kilo (of it)."],
      ['Vai al mercato? Sì, ci vado domani.', 'Are you going to the market? Yes, I’m going there tomorrow.'],
      ['Altro? No, basta così, grazie.', "Anything else? No, that's all, thanks."],
    ],
    grammar: `
## ne: of it, of them
With an amount, Italian needs **ne** for the thing you don't repeat: ${ex('Quanti anni hai? Ne ho trenta.', 'How old are you? I’m thirty.')} · ${ex('Ne vorrei due.', "I'd like two (of them).")}
English often says nothing; Italian always says **ne**.

## ci: there
**ci** replaces a place: ${ex('Vai a Roma? Sì, ci vado.', 'Are you going to Rome? Yes, I’m going there.')} The same *ci* as in *c'è* (there is).

## Quantities
| un etto | 100 g |
| mezzo chilo | half a kilo |
| una fetta di | a slice of |
| una scatola di | a box / tin of |

## l'uovo → le uova
An irregular plural: masculine in the singular, feminine **-a** in the plural (like *il braccio → le braccia*).
`,
  },
  {
    id: 'it-a2-14', title: 'Celebrations', titleEs: 'Le feste', emoji: '🎉',
    description: 'Birthdays, holidays and giving: gli and le (to him, to her).',
    words: [
      ['il compleanno', 'the birthday'], ['il Natale', 'Christmas'], ['la Pasqua', 'Easter'], ['il Capodanno', "New Year's Day"], ['la festa', 'the party / holiday'],
      ['gli auguri', 'the good wishes'], ['buon compleanno!', 'happy birthday!'], ['buon Natale!', 'merry Christmas!'], ['la candelina', 'the (birthday) candle'],
      ['gli invitati', 'the guests'], ['regalare', 'to give (as a present)'], ['festeggiare', 'to celebrate'], ['invitare', 'to invite'], ['dare', 'to give'],
    ],
    sentences: [
      ['A mia madre regalo un libro.', "I'm giving my mother a book."],
      ['Le regalo un libro.', "I'm giving her a book."],
      ['Che cosa regali a Marco? Gli regalo un orologio.', 'What are you giving Marco? I’m giving him a watch.'],
      ['Abbiamo festeggiato il Capodanno a Napoli.', "We celebrated New Year's in Naples."],
      ['Mi dai il tuo numero?', 'Will you give me your number?'],
    ],
    grammar: `
## To whom? mi, ti, gli, le, ci, vi
| mi | to me |
| ti | to you |
| gli | to him (and to them, in speech) |
| le | to her |
| Le | to you (formal) |
| ci | to us |
| vi | to you (plural) |

${ex('Gli regalo un orologio.', "I'm giving him a watch.")} · ${ex('Le telefono stasera.', "I'll phone her tonight.")}
These are the same pronouns as in **mi piace**: *gli piace* = it pleases him.

## dare: to give
**do, dai, dà, diamo, date, danno**. **dà** (gives) has an accent; **da** (from) doesn't.

## Wishes
**Buon compleanno! Buon Natale! Buona Pasqua! Tanti auguri!**
`,
    conj: { verbs: ['dare', 'regalare'], tenses: ['presente'] },
  },
  {
    id: 'it-a2-15', title: 'Money & the bank', titleEs: 'I soldi e la banca', emoji: '💶',
    description: 'Paying, saving and the bank.',
    words: [
      ['i soldi', 'the money'], ['il bancomat', 'the cash machine / debit card'], ['la carta di credito', 'the credit card'], ['il conto corrente', 'the current account'],
      ['i contanti', 'cash'], ['il resto', 'the change'], ['lo sportello', 'the counter / desk'], ['il bonifico', 'the bank transfer'],
      ['in contanti', 'in cash'], ['risparmiare', 'to save (money)'], ['spendere', 'to spend'], ['prelevare', 'to withdraw (money)'], ['pagare', 'to pay'],
    ],
    sentences: [
      ['Posso pagare con la carta?', 'Can I pay by card?'],
      ['Ho speso troppo questo mese.', "I've spent too much this month."],
      ['Devo prelevare al bancomat.', 'I need to get money out at the cash machine.'],
      ['Risparmio per un viaggio in Giappone.', "I'm saving for a trip to Japan."],
      ['Ecco il resto.', "Here's your change."],
    ],
    grammar: `
## Paying
- **pagare con la carta / in contanti**: to pay by card / in cash
- ${ex('Si può pagare con la carta?', 'Can you pay by card?')} (**si può** = can one)

## spendere → speso
${ex('Quanto hai speso?', 'How much did you spend?')}

## risparmiare: -iare keeps one i
*risparmio, risparmi, risparmiamo*.

## pagare: -gare keeps the hard g
*pago, paghi, paghiamo* · *pagherò*.
`,
    conj: { verbs: ['pagare', 'spendere', 'risparmiare'], tenses: ['presente', 'perfecto'] },
  },
  {
    id: 'it-a2-16', title: 'Directions & instructions', titleEs: 'Le indicazioni', emoji: '🧭',
    description: 'Give directions and instructions with the imperative.',
    words: [
      ["l'incrocio", 'the crossroads'], ['il semaforo', 'the traffic lights'], ['la rotonda', 'the roundabout'], ['il ponte', 'the bridge'], ["l'angolo", 'the corner'],
      ['la prima a destra', 'the first (street) on the right'], ['fino a', 'as far as'], ['di fronte a', 'opposite'], ['accanto a', 'next to'], ['dietro', 'behind'],
      ['girare', 'to turn'], ['attraversare', 'to cross'], ['salire', 'to go up / to get on'], ['scendere', 'to go down / to get off'],
    ],
    sentences: [
      ['Gira a sinistra al semaforo.', 'Turn left at the lights.'],
      ['Prendi la seconda strada a destra.', 'Take the second street on the right.'],
      ['Attraversate il ponte e andate dritto.', 'Cross the bridge and go straight on.'],
      ['La farmacia è di fronte alla banca.', 'The pharmacy is opposite the bank.'],
      ['Scendi alla prossima fermata.', 'Get off at the next stop.'],
    ],
    grammar: `
## The imperative (tu, noi, voi)
| | tu | voi |
| girare | gira! | girate! |
| prendere | prendi! | prendete! |
| sentire | senti! | sentite! |
| finire | finisci! | finite! |

-are verbs: tu ends in **-a**; the others take the **tu present** (*prendi, senti*). voi = the voi present. noi = *giriamo!* (let's turn).

## Short irregular ones
**va'** / **vai** (go), **fa'** / **fai** (do), **da'** / **dai** (give), **sta'** / **stai** (stay), **di'** (say). The apostrophe forms are the classic spelling.

## Don't! non + infinitive (tu)
For **tu**, the negative uses the infinitive: ${ex('Non girare qui!', "Don't turn here!")} For voi: **non girate!**

## Places
**di fronte a**, **accanto a**, **fino a**: they join with the article: *di fronte alla banca, fino al ponte*.
`,
    conj: { verbs: ['girare', 'prendere', 'attraversare'], tenses: ['imperativo'] },
  },
  {
    id: 'it-a2-17', title: 'Moods & feelings', titleEs: 'Gli stati d’animo', emoji: '😊',
    description: 'How you feel and why.',
    words: [
      ['arrabbiato', 'angry'], ['preoccupato', 'worried'], ['annoiato', 'bored'], ['nervoso', 'nervous / irritable'], ['triste', 'sad'],
      ['sorpreso', 'surprised'], ['tranquillo', 'calm'], ['emozionato', 'excited / moved'], ['la paura', 'fear'], ['lo stress', 'stress'],
      ['arrabbiarsi', 'to get angry'], ['annoiarsi', 'to get bored'], ['ridere', 'to laugh'], ['piangere', 'to cry'],
    ],
    sentences: [
      ['Perché sei arrabbiata?', 'Why are you angry? (to a woman)'],
      ['Mi annoio quando piove.', 'I get bored when it rains.'],
      ['Ho paura dei cani.', "I'm afraid of dogs."],
      ['Abbiamo riso tutta la sera.', 'We laughed all evening.'],
      ['Ero preoccupato per l\'esame.', 'I was worried about the exam.'],
    ],
    grammar: `
## essere + feeling, avere + paura
Feelings are adjectives with **essere**: *sono triste, sono arrabbiata*. But fear is **avere**: ${ex('Ho paura del buio.', "I'm afraid of the dark.")}

## Reflexive verbs for becoming
**arrabbiarsi** (to get angry), **annoiarsi** (to get bored): ${ex('Mi arrabbio facilmente.', 'I get angry easily.')}

## preoccupato per: worried about
**per** = about, for: *preoccupato per l'esame*.

## ridere → riso, piangere → pianto
${ex('Ha pianto tutto il film.', 'She cried through the whole film.')}
`,
    conj: { verbs: ['arrabbiarsi', 'annoiarsi', 'ridere'], tenses: ['presente', 'perfecto'] },
  },
  {
    id: 'it-a2-18', title: 'Time & plans', titleEs: 'Il tempo e i progetti', emoji: '⏳',
    description: 'Ago, for, about to, just: talking about time.',
    words: [
      ['fa', 'ago'], ['da quanto tempo?', 'how long (for)?'], ['stare per', 'to be about to'], ['appena', 'just / as soon as'], ['prima', 'before / first'],
      ['dopo', 'after / later'], ['durante', 'during'], ['ancora', 'still / again'], ['di nuovo', 'again'], ['il progetto', 'the plan / project'],
      ['il mese prossimo', 'next month'], ["l'estate prossima", 'next summer'], ['fra due giorni', 'in two days'], ['ormai', 'by now'],
    ],
    sentences: [
      ['Sono arrivato tre giorni fa.', 'I arrived three days ago.'],
      ['Abito qui da cinque anni.', "I've been living here for five years."],
      ['Il treno sta per partire.', 'The train is about to leave.'],
      ['Ho appena finito di lavorare.', "I've just finished work."],
      ['Il mese prossimo vado in Sicilia.', "Next month I'm going to Sicily."],
    ],
    grammar: `
## fa: ago (after the time)
${ex('Due anni fa ho cambiato lavoro.', 'Two years ago I changed jobs.')} **fa** goes after the amount of time.

## da: for (still going on)
Present + **da**: ${ex('Studio italiano da sei mesi.', "I've been studying Italian for six months.")}

## stare per + infinitive: about to
${ex('Sto per uscire.', "I'm about to go out.")}

## appena: just
**appena** between avere / essere and the participle: *ho appena mangiato*, *è appena arrivato*.

## The near future in the present
Italian often uses the **present** for plans: *Domani vado a Roma* (I'm going to Rome tomorrow). **fra / tra** + time = in: *fra due giorni*.
`,
    conj: { verbs: ['stare', 'cambiare'], tenses: ['presente'] },
  },
]);
