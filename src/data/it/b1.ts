import { units } from '../build';
import { ex } from './registry';
import { IT_B1_MORE } from './b1-more';

/** Italian B1: the future, the conditional and the congiuntivo. Each note teaches its forms first. */
const IT_B1_FIRST = units('B1', [
  {
    id: 'it-b1-01', title: 'Plans for the future', titleEs: 'I progetti per il futuro', emoji: '🔮',
    description: 'Say what you will do with the futuro semplice.',
    words: [
      ['il futuro', 'the future'], ['il sogno', 'the dream'], ["l'obiettivo", 'the goal'], ['la carriera', 'the career'], ["all'estero", 'abroad'],
      ['un giorno', 'one day'], ['tra qualche anno', 'in a few years'], ['sicuramente', 'certainly'], ['probabilmente', 'probably'], ['forse', 'maybe'],
      ['il pensionato', 'the pensioner'], ['la pensione', 'the pension / retirement'], ['sognare', 'to dream'], ['promettere', 'to promise'],
    ],
    sentences: [
      ['Tra qualche anno andrò a vivere all\'estero.', 'In a few years I will go and live abroad.'],
      ['Quando finirò l\'università, cercherò lavoro.', 'When I finish university, I will look for a job.'],
      ['Ti prometto che sarò puntuale.', 'I promise you I will be on time.'],
      ['Forse l\'anno prossimo compreremo una casa.', 'Maybe next year we will buy a house.'],
      ['Un giorno avrò un ristorante tutto mio.', 'One day I will have a restaurant of my own.'],
    ],
    grammar: `
## The futuro semplice
Infinitive without the final **-e** + **-ò, -ai, -à, -emo, -ete, -anno**. -are verbs change **a → e**:
| parlare | parlerò, parlerai, parlerà… |
| prendere | prenderò |
| finire | finirò |

${ex('Domani partirò presto.', 'Tomorrow I will leave early.')}

## Short stems
| essere | sarò | andare | andrò |
| avere | avrò | fare | farò |
| potere | potrò | dovere | dovrò |
| venire | verrò | volere | vorrò |
| vedere | vedrò | stare | starò |

## quando + future
After **quando** and **appena** Italian keeps the future (English uses the present): ${ex('Quando arriverò, ti chiamerò.', 'When I arrive, I will call you.')}

## Spelling
-care / -gare keep the hard sound: **cercherò, pagherò**. -ciare / -giare drop the i: **comincerò, mangerò**.

## tutto mio: of my own
*Un ristorante **tutto mio*** = a restaurant all of my own.
`,
    conj: { verbs: ['essere', 'avere', 'andare', 'fare'], tenses: ['futuro'] },
  },
  {
    id: 'it-b1-02', title: 'The environment', titleEs: "L'ambiente", emoji: '🌍',
    description: 'Problems, solutions and predictions about the planet.',
    words: [
      ["l'ambiente", 'the environment'], ["l'inquinamento", 'pollution'], ['il riscaldamento globale', 'global warming'], ['il clima', 'the climate'],
      ['la raccolta differenziata', 'recycling (sorting rubbish)'], ['la plastica', 'plastic'], ["l'energia", 'energy'], ['i rifiuti', 'the rubbish / waste'],
      ['il pianeta', 'the planet'], ['sostenibile', 'sustainable'], ['inquinare', 'to pollute'], ['riciclare', 'to recycle'], ['proteggere', 'to protect'],
      ['aumentare', 'to increase'], ['diminuire', 'to decrease'],
    ],
    sentences: [
      ['Se non ricicliamo, ci saranno sempre più rifiuti.', "If we don't recycle, there will be more and more rubbish."],
      ['Le temperature aumenteranno ancora.', 'Temperatures will rise even more.'],
      ['Dobbiamo proteggere il pianeta.', 'We must protect the planet.'],
      ['In città l\'inquinamento è un grande problema.', 'In cities pollution is a big problem.'],
      ['Faccio la raccolta differenziata ogni giorno.', 'I sort my rubbish for recycling every day.'],
    ],
    grammar: `
## se + present, future
For real possibilities: **se** + present, then future (or present): ${ex('Se usiamo meno la macchina, l\'aria sarà più pulita.', 'If we use the car less, the air will be cleaner.')}

## sempre più: more and more
**sempre più** + noun or adjective: *sempre più caldo, sempre più rifiuti*. **sempre meno** = less and less.

## Nouns in -ma are often masculine
**il clima, il problema, il pianeta, il sistema**: masculine, with plural in -i (*i problemi*).

## diminuire: -isc-
**diminuisco, diminuisci, diminuisce…** · future *diminuirà*.
`,
    conj: { verbs: ['inquinare', 'riciclare', 'aumentare', 'diminuire'], tenses: ['futuro'] },
  },
  {
    id: 'it-b1-03', title: 'Polite requests & wishes', titleEs: 'Richieste e desideri', emoji: '🙏',
    description: 'Ask politely and say what you would like: the condizionale.',
    words: [
      ['il favore', 'the favour'], ['il desiderio', 'the wish'], ['gentilmente', 'kindly'], ['volentieri', 'gladly'], ['magari', 'if only / maybe'],
      ['mi piacerebbe', 'I would like'], ['sarebbe bello', 'it would be nice'], ['ti dispiace?', 'do you mind?'], ['prestare', 'to lend'],
      ['restituire', 'to give back'], ['il prestito', 'the loan'], ['la cortesia', 'the courtesy / kindness'],
    ],
    sentences: [
      ['Potresti prestarmi la macchina?', 'Could you lend me the car?'],
      ['Mi piacerebbe visitare il Giappone.', 'I would like to visit Japan.'],
      ['Vorremmo un tavolo vicino alla finestra.', 'We would like a table near the window.'],
      ['Ti dispiace chiudere la porta?', 'Do you mind closing the door?'],
      ['Sarebbe bello vivere al mare.', 'It would be nice to live by the sea.'],
    ],
    grammar: `
## The condizionale: would
The future stem + **-ei, -esti, -ebbe, -emmo, -este, -ebbero**:
| parlare | parlerei, parleresti, parlerebbe… |
| potere | potrei, potresti, potrebbe… |
| volere | vorrei, vorresti, vorrebbe… |
| essere | sarei, saresti, sarebbe… |

## Polite requests
${ex('Potrebbe ripetere?', 'Could you repeat?')} (formal) · ${ex('Mi faresti un favore?', 'Would you do me a favour?')} The condizionale is softer than the present.

## mi piacerebbe: I would like
**piacerebbe** is piacere in the condizionale: *mi piacerebbe* + infinitive. With several things: *mi piacerebbero*.

## ti dispiace + infinitive?
= do you mind …? Answer: ${ex('No, figurati!', 'No, not at all!')}

## prestarmi: pronoun on the end
After an infinitive the pronoun attaches: *prestarmi, restituirti*.
`,
    conj: { verbs: ['potere', 'volere', 'essere', 'piacere'], tenses: ['condicional'] },
  },
  {
    id: 'it-b1-04', title: 'Giving advice', titleEs: 'Dare consigli', emoji: '💡',
    description: 'Advice and suggestions: dovresti, al posto tuo…',
    words: [
      ['il consiglio', 'the piece of advice'], ['al posto tuo', 'if I were you'], ['secondo me', 'in my opinion'], ['lo stile di vita', 'the lifestyle'],
      ["l'abitudine", 'the habit'], ['sano', 'healthy'], ['la dieta', 'the diet'], ['il sonno', 'sleep'], ['dormire di più', 'to sleep more'],
      ['consigliare', 'to advise / to recommend'], ['suggerire', 'to suggest'], ['migliorare', 'to improve'], ['smettere di fumare', 'to stop smoking'],
    ],
    sentences: [
      ['Dovresti dormire di più.', 'You should sleep more.'],
      ['Al posto tuo, cambierei lavoro.', 'If I were you, I would change jobs.'],
      ['Ti consiglio di mangiare più verdura.', 'I advise you to eat more vegetables.'],
      ['Potresti fare un po\' di sport.', 'You could do a bit of sport.'],
      ['Secondo me, dovrebbe smettere di fumare.', 'In my opinion, he should stop smoking.'],
    ],
    grammar: `
## dovresti: you should
**dovere** in the condizionale gives advice: ${ex('Dovresti riposare.', 'You should rest.')} · **potresti** = you could.

## al posto tuo / io + condizionale
${ex('Al posto tuo, andrei dal medico.', 'If I were you, I would go to the doctor.')}

## consigliare di + infinitive
${ex('Ti consiglio di partire presto.', 'I advise you to leave early.')} **suggerire** works the same: *ti suggerisco di…*

## smettere di: to stop (doing)
*smettere di fumare, smettere di lavorare*. Participle: **smesso**.
`,
    conj: { verbs: ['dovere', 'consigliare', 'cambiare'], tenses: ['condicional'] },
  },
  {
    id: 'it-b1-05', title: 'Opinions', titleEs: 'Le opinioni', emoji: '🗣️',
    description: 'Give your opinion: penso che + congiuntivo.',
    words: [
      ["l'opinione", 'the opinion'], ['il punto di vista', 'the point of view'], ["d'accordo", 'agreed / in agreement'], ['il vantaggio', 'the advantage'],
      ['lo svantaggio', 'the disadvantage'], ['giusto', 'right / fair'], ['sbagliato', 'wrong'], ['vero', 'true'], ['falso', 'false'],
      ['credo che', 'I believe that'], ['mi sembra che', 'it seems to me that'], ['sembrare', 'to seem'], ['dipende', 'it depends'],
    ],
    sentences: [
      ['Penso che sia una buona idea.', 'I think it is a good idea.'],
      ['Credo che Marco abbia ragione.', 'I believe Marco is right.'],
      ['Mi sembra che il film sia troppo lungo.', 'It seems to me that the film is too long.'],
      ['Non sono d\'accordo con te.', "I don't agree with you."],
      ['Secondo me, lavorare da casa ha molti vantaggi.', 'In my opinion, working from home has many advantages.'],
    ],
    grammar: `
## The congiuntivo after opinions
After **penso che, credo che, mi sembra che**, Italian uses the **congiuntivo** (subjunctive):
${ex('Penso che sia vero.', 'I think it is true.')} · ${ex('Credo che abbiano ragione.', 'I think they are right.')}

## Forming the present congiuntivo
| -are | parlare | parli, parli, parli, parliamo, parliate, parlino |
| -ere / -ire | prendere | prenda, prenda, prenda, prendiamo, prendiate, prendano |
| essere | | sia, sia, sia, siamo, siate, siano |
| avere | | abbia, abbia, abbia, abbiamo, abbiate, abbiano |

The three singular forms are the same, so a pronoun often helps: *penso che **lui** sia…*

## No congiuntivo with secondo me
**secondo me** is followed by a normal verb: *secondo me **è** vero*.

## avere ragione / torto
= to be right / wrong (literally "to have reason").
`,
    conj: { verbs: ['essere', 'avere', 'parlare', 'prendere'], tenses: ['subjuntivo'] },
  },
  {
    id: 'it-b1-06', title: 'Hopes & feelings', titleEs: 'Speranze e sentimenti', emoji: '🤞',
    description: 'Spero che, ho paura che, sono contento che + congiuntivo.',
    words: [
      ['la speranza', 'the hope'], ['la preoccupazione', 'the worry'], ['la sorpresa', 'the surprise'], ['il dispiacere', 'the sorrow / regret'],
      ['mi dispiace che', "I'm sorry that"], ['sono contento che', "I'm glad that"], ['ho paura che', "I'm afraid that"], ['peccato che', 'a shame that'],
      ['sperare', 'to hope'], ['temere', 'to fear'], ['volere che', 'to want (someone) to'], ['il timore', 'the fear'],
    ],
    sentences: [
      ['Spero che tu stia bene.', 'I hope you are well.'],
      ['Sono contenta che siate venuti.', "I'm glad you came."],
      ['Ho paura che piova domani.', "I'm afraid it'll rain tomorrow."],
      ['Mia madre vuole che io studi medicina.', 'My mother wants me to study medicine.'],
      ['Mi dispiace che tu non possa venire.', "I'm sorry you can't come."],
    ],
    grammar: `
## Feelings, wishes, fears + che + congiuntivo
${ex('Spero che tu stia bene.', 'I hope you are well.')} · ${ex('Voglio che tu venga.', 'I want you to come.')} · ${ex('Ho paura che sia tardi.', "I'm afraid it's late.")}

## Same person? Use di + infinitive
If the subject is the same, no che: ${ex('Spero di venire.', 'I hope to come.')} (not *spero che io venga*). With volere, just the infinitive: *voglio venire*.

## Irregular congiuntivo you need
| andare | vada | fare | faccia |
| venire | venga | potere | possa |
| stare | stia | volere | voglia |
| dovere | debba | sapere | sappia |

## Past congiuntivo: sia venuto, abbia fatto
**essere / avere** in the congiuntivo + participle: *sono contenta che siate venuti*.
`,
    conj: { verbs: ['andare', 'venire', 'stare', 'potere'], tenses: ['subjuntivo'] },
  },
  {
    id: 'it-b1-07', title: 'Rules & necessity', titleEs: 'Regole e necessità', emoji: '📋',
    description: 'È importante che, bisogna che, and the impersonal si.',
    words: [
      ['la regola', 'the rule'], ['il divieto', 'the ban'], ['vietato', 'forbidden'], ['obbligatorio', 'compulsory'], ['necessario', 'necessary'],
      ['bisogna', 'one must / it is necessary'], ['è importante che', 'it is important that'], ['è meglio che', 'it is better that'], ["l'orario di apertura", 'the opening hours'],
      ['il permesso', 'the permission / permit'], ['permettere', 'to allow'], ['rispettare', 'to respect'],
    ],
    sentences: [
      ['È importante che tutti rispettino le regole.', "It's important that everyone respects the rules."],
      ['Bisogna prenotare con anticipo.', 'You have to book in advance.'],
      ['In biblioteca non si parla ad alta voce.', "In the library you don't talk loudly."],
      ['È vietato fumare nei locali pubblici.', 'Smoking is forbidden in public places.'],
      ['È meglio che tu parta presto.', "It's better that you leave early."],
    ],
    grammar: `
## Impersonal expressions + congiuntivo
**è importante che, è necessario che, bisogna che, è meglio che** + congiuntivo: ${ex('È meglio che tu vada.', "It's better that you go.")}

With no specific person: + infinitive: ${ex('Bisogna prenotare.', 'You have to book.')} · ${ex('È importante dormire bene.', "It's important to sleep well.")}

## The impersonal si: one / you / people
**si** + lui form: ${ex('In Italia si mangia bene.', 'In Italy you eat well.')} With a plural noun the verb is plural: *si vendono biglietti* (tickets are sold).

## vietato / obbligatorio
On signs: **vietato fumare** (no smoking), **casco obbligatorio** (helmet compulsory).

## rispettino
*rispettare → rispettino*: loro form of the congiuntivo.
`,
    conj: { verbs: ['parlare', 'partire', 'fare'], tenses: ['subjuntivo'] },
  },
  {
    id: 'it-b1-08', title: 'Right now: stare + gerundio', titleEs: 'Che cosa stai facendo?', emoji: '📞',
    description: 'Say what is happening at this moment.',
    words: [
      ['in questo momento', 'at the moment'], ['proprio adesso', 'right now'], ['la chiamata', 'the call'], ['la videochiamata', 'the video call'],
      ['occupato', 'busy'], ['libero', 'free'], ['richiamare', 'to call back'], ['la segreteria', 'the voicemail'],
      ['in riunione', 'in a meeting'], ['in giro', 'out and about'], ['la pausa', 'the break'], ['occuparsi', 'to take care of / to deal with'],
    ],
    sentences: [
      ['Che cosa stai facendo?', 'What are you doing?'],
      ['Sto lavorando, ti richiamo dopo.', "I'm working, I'll call you back later."],
      ['In questo momento Anna sta parlando al telefono.', 'At the moment Anna is talking on the phone.'],
      ['Stavamo mangiando quando è arrivato.', 'We were eating when he arrived.'],
      ['Mi sto occupando io della cena.', "I'm taking care of dinner."],
    ],
    grammar: `
## stare + gerundio: -ing right now
The gerundio: **-are → -ando**, **-ere / -ire → -endo**.
| parlare | parlando |
| prendere | prendendo |
| finire | finendo |
| fare | facendo |
| dire | dicendo |
| bere | bevendo |

${ex('Sto leggendo.', "I'm reading (right now).")} Only for things happening **at this moment**; for habits use the simple present.

## In the past: stavo + gerundio
${ex('Stavo dormendo quando hai chiamato.', 'I was sleeping when you called.')}

## Pronouns before stare
*Mi sto occupando* = *Sto occupandomi*. Both are correct.

## richiamare: to call back
**ri-** in front of a verb often means "again / back": *richiamare, rivedere, rileggere*.
`,
    conj: { verbs: ['stare'], tenses: ['presente', 'imperfecto'] },
  },
  {
    id: 'it-b1-09', title: 'Relationships', titleEs: 'Le relazioni', emoji: '💞',
    description: 'Friends, love and the people in your life: che and cui.',
    words: [
      ['il rapporto', 'the relationship'], ['il fidanzato', 'the boyfriend / fiancé'], ['la fidanzata', 'the girlfriend / fiancée'], ['la coppia', 'the couple'],
      ['il matrimonio', 'the wedding / marriage'], ["l'amicizia", 'the friendship'], ['il vicino di casa', 'the neighbour'], ['la fiducia', 'trust'],
      ['innamorarsi', 'to fall in love'], ['lasciarsi', 'to split up'], ['fidarsi', 'to trust'], ['sposarsi', 'to get married'],
    ],
    sentences: [
      ['Ci siamo innamorati in vacanza.', 'We fell in love on holiday.'],
      ['È la persona di cui mi fido di più.', "She's the person I trust most."],
      ['Il ragazzo che hai conosciuto è mio cugino.', 'The boy you met is my cousin.'],
      ['Si sono lasciati dopo dieci anni.', 'They split up after ten years.'],
      ['La città in cui vivo è piccola.', 'The town I live in is small.'],
    ],
    grammar: `
## che: who / which / that
**che** links a sentence about a person or thing: ${ex('La ragazza che parla è mia sorella.', 'The girl who is speaking is my sister.')} It never changes.

## cui: after a preposition
After **di, a, con, in, per…** use **cui**: ${ex('Il libro di cui ti ho parlato.', 'The book I told you about.')} · ${ex('Gli amici con cui esco.', 'The friends I go out with.')}
English often leaves the word out ("the town I live in"); Italian never does: *la città **in cui** vivo*.

## Reciprocal verbs
**ci, vi, si** can also mean **each other**: *ci vediamo* (we see each other), *si sono lasciati* (they left each other).

## fidarsi di
*Mi fido di te* = I trust you.
`,
    conj: { verbs: ['innamorarsi', 'sposarsi'], tenses: ['perfecto'] },
  },
]);

export const IT_B1_UNITS = [...IT_B1_FIRST, ...IT_B1_MORE];

/** Grammar lessons for the B1 units. */
export const IT_B1_UNIT_LESSONS: Record<string, string[]> = {
  'it-b1-01': ['it-g-futuro'],
  'it-b1-02': ['it-g-futuro', 'it-g-if'],
  'it-b1-03': ['it-g-condizionale'],
  'it-b1-04': ['it-g-condizionale'],
  'it-b1-05': ['it-g-congiuntivo'],
  'it-b1-06': ['it-g-congiuntivo-uses'],
  'it-b1-07': ['it-g-congiuntivo-uses', 'it-g-si'],
  'it-b1-08': ['it-g-gerundio'],
  'it-b1-09': ['it-g-relatives'],
  'it-b1-10': ['it-g-combined'],
  'it-b1-11': ['it-g-si'],
  'it-b1-18': ['it-g-if'],
};
