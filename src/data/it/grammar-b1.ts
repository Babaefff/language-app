import type { GrammarLesson } from '../types';
import { ex, q } from './registry';

/** Italian B1 grammar, in teaching order. Each has a logic box and a reason for every answer. */
export const GRAMMAR_IT_B1: GrammarLesson[] = [
  {
    id: 'it-g-futuro', level: 'B1', title: 'The future', titleEs: 'Il futuro semplice',
    summary: 'Plans, promises, predictions and guesses.',
    blocks: [
      { t: 'table', verbs: ['parlare', 'prendere', 'finire'], tense: 'futuro', caption: 'The futuro semplice' },
      { t: 'text', md: `
## One set of endings
**-ò, -ai, -à, -emo, -ete, -anno** on the infinitive without its last e. -are verbs turn **a → e**: *parlare → parlerò*.

## Short stems
| essere | sarò |
| avere | avrò |
| andare | andrò |
| fare | farò |
| potere | potrò |
| dovere | dovrò |
| venire | verrò |
| volere | vorrò |

## Uses
- plans and promises: ${ex('Ti chiamerò domani.', "I'll call you tomorrow.")}
- predictions: ${ex('Domani pioverà.', 'Tomorrow it will rain.')}
- after **quando / appena** about the future: ${ex('Appena arriverò, ti scriverò.', "As soon as I arrive, I'll write to you.")}
- **guesses** about now: ${ex('Che ore sono? Saranno le otto.', "What time is it? It must be about eight.")}` },
      { t: 'logic', md: `The future is built on the **infinitive**, like English "will + verb" packed into one word: *parler-* + *ò*. That's why -are verbs only change one vowel. And Italian often uses the plain **present** for near plans (*domani vado a Roma*); the future adds certainty, promise or prediction.` },
      { t: 'mistakes', items: [['parlarò', 'parlerò', '-are verbs change a → e in the future.'], ['Quando arrivo domani, ti chiamerò. (formal writing)', 'Quando arriverò, ti chiamerò.', 'quando about the future: future in both parts.'], ['averò', 'avrò', 'avere has a short stem: avr-.']] },
    ],
    practice: {
      conj: { verbs: ['parlare', 'prendere', 'finire', 'essere', 'avere', 'andare', 'fare'], tenses: ['futuro'], count: 10 },
      choice: [
        q('Domani ___ a Milano.', ['andrò', 'anderò', 'andarò'], 'andare has a short stem: andr-.', 'Tomorrow I will go to Milan.'),
        q('L\'anno prossimo ___ italiano.', ['studierò', 'studiarò', 'studio'], '-are verbs change a → e: studierò.', 'Next year I will study Italian.'),
        q('Quando ___ grande, farò il medico.', ['sarò', 'sono', 'sarei'], 'quando about the future: future.', "When I'm grown up, I'll be a doctor."),
        q('Non so dov\'è Marco: ___ a casa.', ['sarà', 'è stato', 'sia'], 'A guess about now: future.', "I don't know where Marco is: he's probably at home."),
        q('Noi ___ la pizza stasera.', ['mangeremo', 'mangieremo', 'mangiaremo'], '-giare drops the i in the future: mangeremo.', 'We will eat pizza tonight.'),
      ],
    },
  },
  {
    id: 'it-g-condizionale', level: 'B1', title: 'The condizionale', titleEs: 'Il condizionale',
    summary: 'Would: polite requests, wishes and advice.',
    blocks: [
      { t: 'table', verbs: ['parlare', 'potere', 'volere'], tense: 'condicional', caption: 'The condizionale presente' },
      { t: 'text', md: `
## Same stem as the future
Future stem + **-ei, -esti, -ebbe, -emmo, -este, -ebbero**: *parler-ei, potr-ei, vorr-ei, sar-ei*.

## Uses
- **politeness**: ${ex('Potrebbe aiutarmi?', 'Could you help me?')}
- **wishes**: ${ex('Vorrei andare in Sicilia.', "I'd like to go to Sicily.")} · ${ex('Mi piacerebbe imparare il cinese.', "I'd like to learn Chinese.")}
- **advice**: ${ex('Dovresti riposare.', 'You should rest.')}
- **if I were you**: ${ex('Al posto tuo, accetterei.', 'If I were you, I would accept.')}

## -emmo, not -emo
**noi** in the condizionale has a double m (*parleremmo*); the future has one (*parleremo*). The double sound tells them apart.` },
      { t: 'logic', md: `Future and condizionale share one stem: **will** and **would** are the same verb in English too. Learn *sar-, avr-, andr-, potr-* once and you have both tenses; only the endings differ.` },
      { t: 'mistakes', items: [['Io voglio un caffè. (to a waiter)', 'Vorrei un caffè.', 'Ordering: the condizionale is polite.'], ['Noi parleremo volentieri. (meaning would)', 'Noi parleremmo volentieri.', 'would = -emmo, with two m.'], ['Se avrei tempo…', 'Se avessi tempo…', 'After se, never the condizionale.']] },
    ],
    practice: {
      conj: { verbs: ['parlare', 'potere', 'volere', 'dovere', 'essere', 'fare'], tenses: ['condicional'], count: 10 },
      choice: [
        q('___ un tavolo per due, per favore.', ['Vorremmo', 'Vogliamo', 'Vorremo'], 'Polite wish, noi: vorremmo (double m).', "We'd like a table for two, please."),
        q('___ chiudere la finestra?', ['Potresti', 'Potessi', 'Potevi'], 'A polite request: condizionale.', 'Could you close the window?'),
        q('Sei stanco: ___ andare a letto.', ['dovresti', 'dovessi', 'dovevi'], 'Advice: dovresti.', "You're tired: you should go to bed."),
        q('Mi ___ vivere al mare.', ['piacerebbe', 'piacesse', 'piaceva'], 'A wish: piacerebbe.', "I'd like to live by the sea."),
        q('Al posto tuo, ___ quel lavoro.', ['accetterei', 'accetto', 'accetterò'], 'If I were you: condizionale.', 'If I were you, I would accept that job.'),
      ],
    },
  },
  {
    id: 'it-g-congiuntivo', level: 'B1', title: 'The congiuntivo: forms', titleEs: 'Il congiuntivo presente',
    summary: 'The subjunctive after opinions: penso che sia…',
    blocks: [
      { t: 'table', verbs: ['parlare', 'prendere', 'finire'], tense: 'subjuntivo', caption: 'The congiuntivo presente' },
      { t: 'text', md: `
## The vowel swaps
-are verbs take **-i**, -ere / -ire verbs take **-a**: *parli* but *prenda, dorma, finisca*. noi and voi: **-iamo, -iate** everywhere.

## From the io form
Irregular verbs start from **io** in the present: *vado → vada, faccio → faccia, vengo → venga, posso → possa, dico → dica*.

## The two you need most
| essere | sia, sia, sia, siamo, siate, siano |
| avere | abbia, abbia, abbia, abbiamo, abbiate, abbiano |

## After opinions
${ex('Penso che sia vero.', 'I think it is true.')} · ${ex('Credo che Anna abbia ragione.', 'I believe Anna is right.')} · ${ex('Non penso che venga.', "I don't think he's coming.")}` },
      { t: 'logic', md: `The congiuntivo marks something as **in someone's head** — an opinion, a wish, a doubt — rather than a plain fact. *È vero* states a fact; *penso che sia vero* is my view of it. The vowel swap (a ↔ i) is the signal.` },
      { t: 'mistakes', items: [['Penso che è vero.', 'Penso che sia vero.', 'After penso che: congiuntivo.'], ['Credo che lui parla bene.', 'Credo che lui parli bene.', '-are verbs: -i in the congiuntivo.'], ['Penso che io sia stanco.', 'Penso di essere stanco.', 'Same subject: di + infinitive.']] },
    ],
    practice: {
      conj: { verbs: ['parlare', 'prendere', 'finire', 'essere', 'avere', 'andare', 'fare'], tenses: ['subjuntivo'], count: 10 },
      choice: [
        q('Penso che Marco ___ ragione.', ['abbia', 'ha', 'avrà'], 'After penso che: congiuntivo, abbia.', 'I think Marco is right.'),
        q('Credo che il film ___ bello.', ['sia', 'è', 'sarebbe'], 'After credo che: congiuntivo of essere, sia.', 'I believe the film is good.'),
        q('Mi sembra che Anna ___ troppo.', ['lavori', 'lavora', 'lavorerà'], '-are verbs: -i in the congiuntivo.', 'It seems to me that Anna works too much.'),
        q('Non penso che loro ___ domani.', ['vengano', 'vengono', 'venire'], 'venire: from vengo → vengano.', "I don't think they're coming tomorrow."),
        q('Penso ___ stanco.', ['di essere', 'che sono', 'che io sia'], 'Same subject: penso di + infinitive.', 'I think I am tired.'),
      ],
    },
  },
  {
    id: 'it-g-congiuntivo-uses', level: 'B1', title: 'When to use the congiuntivo', titleEs: 'Quando si usa il congiuntivo',
    summary: 'Wishes, feelings, doubts and impersonal expressions.',
    blocks: [
      { t: 'text', md: `
## The triggers
| wishes | voglio che, preferisco che, spero che |
| feelings | sono contento che, mi dispiace che, ho paura che |
| opinions and doubts | penso che, credo che, non so se, dubito che |
| impersonal | è importante che, bisogna che, è meglio che, è possibile che |
| some conjunctions | perché (so that), prima che, benché |

${ex('Voglio che tu venga.', 'I want you to come.')} · ${ex('È possibile che piova.', 'It might rain.')} · ${ex('Te lo dico perché tu lo sappia.', "I'm telling you so that you know.")}

## Facts don't need it
**so che, è vero che, sono sicuro che** state facts: ${ex('So che è vero.', 'I know it is true.')}

## Same subject: infinitive
${ex('Spero di vincere.', 'I hope to win.')} (not *spero che io vinca*). With volere: *voglio vincere*.` },
      { t: 'logic', md: `Ask one question: is the second part **a fact**, or something **wished, felt, feared or doubted**? Facts take the normal verb (*so che è*); everything coloured by a person's mind takes the congiuntivo (*spero che sia*).` },
      { t: 'mistakes', items: [['Voglio che vieni.', 'Voglio che tu venga.', 'After voglio che: congiuntivo.'], ['So che sia vero.', 'So che è vero.', 'Knowing is a fact: no congiuntivo.'], ['Spero che io vinca.', 'Spero di vincere.', 'Same subject: di + infinitive.']] },
    ],
    practice: {
      choice: [
        q('Spero che tu ___ bene.', ['stia', 'stai', 'stare'], 'After spero che: congiuntivo, stia.', 'I hope you are well.'),
        q('So che Luca ___ italiano.', ['è', 'sia', 'fosse'], 'Knowing a fact: normal verb.', 'I know Luca is Italian.'),
        q('È importante che voi ___ in orario.', ['arriviate', 'arrivate', 'arriverete'], 'è importante che: congiuntivo, voi → arriviate.', "It's important that you arrive on time."),
        q('Mia madre vuole che io ___ medicina.', ['studi', 'studio', 'studiare'], 'volere che + another person: congiuntivo.', 'My mother wants me to study medicine.'),
        q('Ho paura ___ in ritardo.', ['di arrivare', 'che arrivo', 'che io arrivi'], 'Same subject: di + infinitive.', "I'm afraid of arriving late."),
      ],
    },
  },
  {
    id: 'it-g-si', level: 'B1', title: 'The impersonal si and the passive', titleEs: 'Il si impersonale e il passivo',
    summary: 'People in general, rules, and things that are done.',
    blocks: [
      { t: 'text', md: `
## si = one / you / people
**si** + lui form for people in general: ${ex('In Italia si cena tardi.', 'In Italy people have dinner late.')} · ${ex('Come si dice?', 'How do you say it?')}

## With a plural noun: plural verb
${ex('Qui si vendono biglietti.', 'Tickets are sold here.')} The noun is the real subject.

## The passive with essere (or venire)
**essere** + participle, agreeing: ${ex('Il ponte è stato costruito nel 1500.', 'The bridge was built in 1500.')} · ${ex('Le lettere vengono spedite ogni giorno.', 'The letters are sent every day.')} **da** = by.

## Reflexive verbs with si: ci si
*Ci si alza presto* = people get up early (to avoid "si si").` },
      { t: 'logic', md: `All three — **si**, **essere + participle**, **venire + participle** — move the attention from **who** does it to **what** is done. Choose *si* for general habits and rules, *essere / venire* for specific events and news.` },
      { t: 'mistakes', items: [['Qui si vende biglietti.', 'Qui si vendono biglietti.', 'With a plural noun the verb is plural.'], ['La casa è stato venduta.', 'La casa è stata venduta.', 'In the passive the participle agrees.']] },
    ],
    practice: {
      choice: [
        q('In questo ristorante si ___ bene.', ['mangia', 'mangiano', 'mangio'], 'Impersonal si + lui form.', 'You eat well in this restaurant.'),
        q('Qui si ___ appartamenti.', ['affittano', 'affitta', 'affittiamo'], 'With a plural noun: plural verb.', 'Flats are rented out here.'),
        q('La notizia è stata ___ ieri.', ['pubblicata', 'pubblicato', 'pubblicati'], 'Passive: the participle agrees with la notizia.', 'The news was published yesterday.'),
        q('Il libro è stato scritto ___ Calvino.', ['da', 'di', 'per'], 'by = da.', 'The book was written by Calvino.'),
        q('La sera ci si ___ tardi.', ['addormenta', 'addormentano', 'addormento'], 'Reflexive impersonal: ci si + lui form.', 'In the evening people fall asleep late.'),
      ],
    },
  },
  {
    id: 'it-g-gerundio', level: 'B1', title: 'The gerundio: stare + -ando', titleEs: 'Il gerundio',
    summary: 'What is happening right now, and doing two things at once.',
    blocks: [
      { t: 'text', md: `
## The forms
| -are | parlare | parlando |
| -ere | prendere | prendendo |
| -ire | finire | finendo |
| fare | | facendo |
| dire | | dicendo |
| bere | | bevendo |

## stare + gerundio: right now
${ex('Sto mangiando.', "I'm eating (right now).")} · ${ex('Che cosa stai facendo?', 'What are you doing?')} In the past: ${ex('Stavo uscendo quando hai chiamato.', 'I was going out when you called.')}

## Only for this moment
Habits use the simple present: *lavoro in banca* (I work in a bank), not *sto lavorando in banca*.

## The gerundio alone: while / by
${ex('Camminando, ho visto un cane.', 'While walking, I saw a dog.')} · ${ex('Si impara sbagliando.', 'You learn by making mistakes.')}` },
      { t: 'logic', md: `**stare** in Italian means "to be in a state", so **sto parlando** is literally "I am in the state of speaking": the action is in progress right now. English uses "-ing" much more widely; Italian keeps it for this moment.` },
      { t: 'mistakes', items: [['Sto lavorando in banca da anni.', 'Lavoro in banca da anni.', 'A long-term situation: simple present.'], ['Sono mangiando.', 'Sto mangiando.', 'The helper is stare, not essere.'], ['Sto faciendo.', 'Sto facendo.', 'fare → facendo.']] },
    ],
    practice: {
      choice: [
        q('Non posso parlare, sto ___.', ['guidando', 'guidendo', 'guidato'], '-are verbs: -ando.', "I can't talk, I'm driving."),
        q('Che cosa ___ facendo?', ['stai', 'sei', 'hai'], 'stare + gerundio.', 'What are you doing?'),
        q('Stavo ___ quando è suonato il telefono.', ['dormendo', 'dormando', 'dormito'], '-ire verbs: -endo.', 'I was sleeping when the phone rang.'),
        q('Lui ___ medico da dieci anni.', ['fa il', 'sta facendo il', 'sta facendo'], 'A long-term situation: simple present, fa il medico.', "He's been a doctor for ten years."),
        q('Si impara ___.', ['sbagliando', 'sbagliato', 'sbagliare'], 'by doing = the gerundio alone.', 'You learn by making mistakes.'),
      ],
    },
  },
  {
    id: 'it-g-relatives', level: 'B1', title: 'che and cui', titleEs: 'I pronomi relativi',
    summary: 'Joining sentences: who, which, that, where.',
    blocks: [
      { t: 'text', md: `
## che: subject or object
**che** for people and things, with no preposition: ${ex('La donna che lavora qui è simpatica.', 'The woman who works here is nice.')} · ${ex('Il film che ho visto era lungo.', 'The film I saw was long.')}

## cui: after a preposition
| di cui | about which / whom |
| a cui | to whom |
| con cui | with whom |
| in cui | in which / where |
| per cui | for which / why |

${ex('Il ragazzo con cui esco si chiama Paolo.', "The boy I'm going out with is called Paolo.")} · ${ex('La città in cui sono nato è piccola.', 'The town where I was born is small.')}

## Never leave it out
English can drop "that" ("the film I saw"); Italian always needs **che** or **cui**.` },
      { t: 'logic', md: `If the verb in the second part needs a **preposition** (parlare **di**, uscire **con**, vivere **in**), that preposition moves to the front with **cui**. No preposition? Use **che**. That one check decides every time.` },
      { t: 'mistakes', items: [['Il libro ho letto è bello.', 'Il libro che ho letto è bello.', 'Italian never drops che.'], ['La persona che ti ho parlato.', 'La persona di cui ti ho parlato.', 'parlare di → di cui.'], ['La casa dove che vivo.', 'La casa in cui vivo.', 'Use in cui (or dove), not both.']] },
    ],
    practice: {
      choice: [
        q('Il libro ___ sto leggendo è bello.', ['che', 'cui', 'di cui'], 'No preposition: che.', "The book I'm reading is good."),
        q('La ragazza ___ ti ho parlato è qui.', ['di cui', 'che', 'a che'], 'parlare di → di cui.', 'The girl I told you about is here.'),
        q('Gli amici con ___ vado in vacanza sono simpatici.', ['cui', 'che', 'quale'], 'After con: cui.', "The friends I'm going on holiday with are nice."),
        q('La città ___ abito è piccola.', ['in cui', 'che', 'cui'], 'abitare in → in cui.', 'The town I live in is small.'),
        q('Il motivo ___ sono qui è semplice.', ['per cui', 'che', 'di che'], 'the reason why = per cui.', "The reason I'm here is simple."),
      ],
    },
  },
  {
    id: 'it-g-combined', level: 'B1', title: 'Combined pronouns: me lo, glielo', titleEs: 'I pronomi combinati',
    summary: 'Two pronouns in a row: to whom + what.',
    blocks: [
      { t: 'text', md: `
## The order: to whom, then what
**mi, ti, ci, vi** → **me, te, ce, ve** before *lo, la, li, le, ne*:
| | lo | la | li | le | ne |
| a me | me lo | me la | me li | me le | me ne |
| a te | te lo | te la | te li | te le | te ne |
| a lui / lei | glielo | gliela | glieli | gliele | gliene |
| a noi | ce lo | ce la | ce li | ce le | ce ne |
| a voi | ve lo | ve la | ve li | ve le | ve ne |

${ex('Me lo dai?', 'Will you give it to me?')} · ${ex('Glielo spiego io.', "I'll explain it to him / her.")}

## In the past: agreement with the second pronoun
${ex('La lettera? Te l\'ho mandata ieri.', 'The letter? I sent it to you yesterday.')}

## With an infinitive or imperative: one word on the end
${ex('Puoi prestarmelo?', 'Can you lend it to me?')} · *Da**mmelo**!* (give it to me!)` },
      { t: 'logic', md: `It's always **person first, thing second**, and the person-pronoun changes its **i to e** so the pair is easy to say: *mi + lo = me lo*. For him and her Italian uses one form, **glie-**, glued to the thing: *glielo*.` },
      { t: 'mistakes', items: [['Lo mi dai?', 'Me lo dai?', 'Person first, and mi becomes me.'], ['Le lo do.', 'Glielo do.', 'to her + it = glielo.'], ["Te l'ho mandato. (la lettera)", "Te l'ho mandata.", 'The participle agrees with la.']] },
    ],
    practice: {
      choice: [
        q('Il libro? ___ presto io.', ['Te lo', 'Ti lo', 'Lo ti'], 'mi / ti become me / te: te lo.', "The book? I'll lend it to you."),
        q('Le chiavi? ___ ha date Marco.', ['Me le', 'Mi le', 'Le me'], 'to me + them (f.) = me le.', 'The keys? Marco gave them to me.'),
        q('Il regalo per Anna? ___ do stasera.', ['Glielo', 'Le lo', 'Gli lo'], 'to her + it = glielo, one word.', "The present for Anna? I'll give it to her tonight."),
        q('Ci prestate la macchina? Sì, ___ prestiamo.', ['ve la', 'vi la', 'la vi'], 'to you (pl.) + it (f.) = ve la.', 'Will you lend us the car? Yes, we’ll lend it to you.'),
        q("La foto? Te l'ho ___ ieri.", ['mandata', 'mandato', 'mandati'], 'The participle agrees with la (la foto).', 'The photo? I sent it to you yesterday.'),
      ],
    },
  },
  {
    id: 'it-g-if', level: 'B1', title: '"If" sentences', titleEs: 'Il periodo ipotetico',
    summary: 'Real possibilities and imaginary situations.',
    blocks: [
      { t: 'text', md: `
## Real: se + present / future
${ex('Se fa bello, andiamo al mare.', "If it's nice, we'll go to the seaside.")} · ${ex('Se studierai, passerai l\'esame.', "If you study, you'll pass the exam.")}

## Imaginary: se + congiuntivo imperfetto, condizionale
${ex('Se fossi ricco, comprerei una barca.', 'If I were rich, I would buy a boat.')} · ${ex('Se avessimo tempo, verremmo.', 'If we had time, we would come.')}

## The congiuntivo imperfetto
The imperfetto stem + **-ssi, -ssi, -sse, -ssimo, -ste, -ssero**:
| parlare | parlassi, parlassi, parlasse, parlassimo, parlaste, parlassero |
| avere | avessi, avessi, avesse… |
| essere | fossi, fossi, fosse, fossimo, foste, fossero |
| fare | facessi |
| stare | stessi |
| dare | dessi |

## Never the condizionale after se
**se** + congiuntivo, **then** condizionale: *se potessi, verrei* (not *se potrei*).` },
      { t: 'logic', md: `The more **unreal** the condition, the further the verbs move from the plain present: real → present / future; imaginary → congiuntivo imperfetto + condizionale. English does the same with "if I **am**" versus "if I **were**".` },
      { t: 'mistakes', items: [['Se avrei soldi, viaggerei.', 'Se avessi soldi, viaggerei.', 'After se: congiuntivo, not condizionale.'], ['Se ero ricco, comprerei una casa.', 'Se fossi ricco, comprerei una casa.', 'Imaginary: congiuntivo imperfetto.']] },
    ],
    practice: {
      choice: [
        q('Se piove, ___ a casa.', ['restiamo', 'resteremmo', 'restassimo'], 'Real possibility: present.', "If it rains, we'll stay at home."),
        q('Se ___ ricco, viaggerei sempre.', ['fossi', 'sarei', 'ero'], 'Imaginary: se + congiuntivo imperfetto.', 'If I were rich, I would always travel.'),
        q('Se avessi tempo, ___ il piano.', ['imparerei', 'imparo', 'imparassi'], 'Imaginary: condizionale in the result.', 'If I had time, I would learn the piano.'),
        q('Se ___, verrei con te.', ['potessi', 'potrei', 'potevo'], 'After se: congiuntivo imperfetto.', 'If I could, I would come with you.'),
        q('Che cosa ___ se vincessi alla lotteria?', ['faresti', 'facessi', 'facevi'], 'The result of an imaginary condition: condizionale.', 'What would you do if you won the lottery?'),
      ],
    },
  },
];
