import { units } from '../build';
import { ex } from './registry';
import { IT_A2_MORE } from './a2-more';

/** Italian A2: the past, comparing, pronouns and the imperative. Each note teaches its forms first. */
const IT_A2_FIRST = units('A2', [
  {
    id: 'it-a2-01', title: 'What did you do?', titleEs: 'Che cosa hai fatto?', emoji: '📅',
    description: 'Talk about yesterday and last weekend with the passato prossimo.',
    words: [
      ['ieri sera', 'yesterday evening'], ['la settimana scorsa', 'last week'], ["l'altro ieri", 'the day before yesterday'], ['il mese scorso', 'last month'],
      ["l'anno scorso", 'last year'], ['già', 'already'], ['non … ancora', 'not … yet'], ['finalmente', 'finally'], ['tutto il giorno', 'all day'],
      ['la spesa', 'the shopping (groceries)'], ['la partita', 'the match / game'], ['la serie', 'the (TV) series'], ['il messaggio', 'the message'],
      ['il compito', 'the homework / task'], ['raccontare', 'to tell (a story)'], ['incontrare', 'to meet'],
    ],
    sentences: [
      ['Ieri sera ho mangiato una pizza.', 'Yesterday evening I ate a pizza.'],
      ['Hai già finito il compito?', 'Have you already finished the homework?'],
      ['Non ho ancora parlato con Marco.', "I haven't spoken to Marco yet."],
      ['Sabato abbiamo guardato la partita.', 'On Saturday we watched the match.'],
      ['La settimana scorsa ho incontrato Giulia.', 'Last week I met Giulia.'],
    ],
    grammar: `
## The passato prossimo: avere + participle
For finished actions in the past: **avere** in the present + the **past participle**.
| -are | parlare | ho parlato |
| -ere | ricevere | ho ricevuto |
| -ire | finire | ho finito |

${ex('Ho mangiato una pizza.', 'I ate a pizza. / I have eaten a pizza.')} One Italian tense for both English ones.

## The participle doesn't change with avere
*ho parlato, abbiamo parlato, hanno parlato*: only **avere** changes.

## già, non … ancora
- **già** (already) goes between avere and the participle: ${ex('Ho già mangiato.', 'I have already eaten.')}
- **non … ancora** (not yet): ${ex('Non ho ancora mangiato.', "I haven't eaten yet.")}

## Time words for the past
**ieri** (yesterday), **ieri sera**, **l'altro ieri**, **la settimana scorsa**, **l'anno scorso**.
`,
    conj: { verbs: ['parlare', 'mangiare', 'finire', 'incontrare'], tenses: ['perfecto'] },
  },
  {
    id: 'it-a2-02', title: 'Where did you go?', titleEs: 'Dove sei andato?', emoji: '🧳',
    description: 'Verbs of movement take essere in the past, and the participle agrees.',
    words: [
      ['in vacanza', 'on holiday'], ['il fine settimana scorso', 'last weekend'], ['la gita', 'the trip / outing'], ['il weekend', 'the weekend'],
      ['in centro', 'into town / in the centre'], ['in montagna', 'in / to the mountains'], ['al mare', 'at / to the seaside'], ['in campagna', 'in / to the countryside'],
      ['a casa', 'at / to home'], ['restare', 'to stay'], ['tornare', 'to come back'], ['uscire', 'to go out'], ['diventare', 'to become'],
      ['nascere', 'to be born'],
    ],
    sentences: [
      ['Sabato sono andato al mare.', 'On Saturday I went to the seaside.'],
      ['Anna è partita alle otto.', 'Anna left at eight.'],
      ['Siamo tornati a casa tardi.', 'We came home late.'],
      ['Ieri sera sei uscita?', 'Did you go out last night? (to a woman)'],
      ['I miei genitori sono restati in montagna.', 'My parents stayed in the mountains.'],
    ],
    grammar: `
## essere + participle
Verbs of **movement** and **change** use **essere**: *andare, venire, partire, arrivare, tornare, uscire, restare, nascere, diventare*, and *essere* itself.

## With essere the participle agrees
Like an adjective: **-o, -a, -i, -e**.
| Marco è andato | Marco went |
| Anna è andata | Anna went |
| Marco e Luca sono andati | Marco and Luca went |
| Anna e Sara sono andate | Anna and Sara went |

${ex('Anna è partita alle otto.', 'Anna left at eight.')} · ${ex('Siamo tornati tardi.', 'We came back late.')}

## avere or essere? A quick test
If the verb can take a direct object (*mangiare una pizza*), it uses **avere**. Moving or becoming with no object: **essere**.

## sono nato / nata
${ex('Sono nata a Firenze.', 'I was born in Florence.')} (a woman speaking)
`,
    conj: { verbs: ['andare', 'partire', 'tornare', 'uscire'], tenses: ['perfecto'] },
  },
  {
    id: 'it-a2-03', title: 'A weekend in Rome', titleEs: 'Un fine settimana a Roma', emoji: '🏛️',
    description: 'The irregular participles you need most: fatto, visto, preso…',
    words: [
      ['il Colosseo', 'the Colosseum'], ['la fontana', 'the fountain'], ['la foto', 'the photo'], ['la cartolina', 'the postcard'],
      ['la guida', 'the guide / guidebook'], ['il monumento', 'the monument'], ['la mostra', 'the exhibition'], ['il turista', 'the tourist'],
      ['la coda', 'the queue'], ['bellissimo', 'very beautiful'], ['stanchissimo', 'exhausted'], ['fare una foto', 'to take a photo'],
      ['il centro storico', 'the old town'],
    ],
    sentences: [
      ['Abbiamo visto il Colosseo.', 'We saw the Colosseum.'],
      ['Ho fatto molte foto.', 'I took a lot of photos.'],
      ['Hai preso il treno o l\'aereo?', 'Did you take the train or the plane?'],
      ['Ho scritto una cartolina alla nonna.', 'I wrote a postcard to grandma.'],
      ['Che cosa hai letto?', 'What did you read?'],
    ],
    grammar: `
## Irregular participles
Many common -ere verbs have their own participle:
| fare | fatto | did / made |
| vedere | visto | saw / seen |
| prendere | preso | took / taken |
| leggere | letto | read |
| scrivere | scritto | wrote / written |
| mettere | messo | put |
| aprire | aperto | opened |
| chiudere | chiuso | closed |
| dire | detto | said |
| bere | bevuto | drank / drunk |

${ex('Ho fatto colazione al bar.', 'I had breakfast at the café.')} · ${ex('Abbiamo visto una mostra.', 'We saw an exhibition.')}

## -issimo: very, very
Add **-issimo** to an adjective: *bello → bellissimo*, *stanco → stanchissimo*. It agrees: *una città bellissima*.
`,
    conj: { verbs: ['fare', 'vedere', 'prendere', 'scrivere'], tenses: ['perfecto'] },
  },
  {
    id: 'it-a2-04', title: 'When I was a child', titleEs: 'Quando ero bambino', emoji: '🧸',
    description: 'Habits and descriptions in the past with the imperfetto.',
    words: [
      ['da bambino', 'as a child'], ['il bambino', 'the child (boy)'], ['la bambina', 'the child (girl)'], ["l'infanzia", 'the childhood'],
      ['il giocattolo', 'the toy'], ['la maestra', 'the (primary school) teacher'], ['il compagno di scuola', 'the schoolmate'],
      ['timido', 'shy'], ['ogni estate', 'every summer'], ['tutti i giorni', 'every day'], ['una volta', 'once / in the old days'],
      ['ricordare', 'to remember'], ['la torta', 'the cake'],
    ],
    sentences: [
      ['Da bambino abitavo in campagna.', 'As a child I lived in the countryside.'],
      ['Ogni estate andavamo al mare.', 'Every summer we used to go to the seaside.'],
      ['Mia nonna faceva una torta buonissima.', 'My grandmother used to make a really good cake.'],
      ['Ero un bambino timido.', 'I was a shy child.'],
      ['Avevo un cane che si chiamava Rex.', 'I had a dog called Rex.'],
    ],
    grammar: `
## The imperfetto: how things were, what used to happen
Infinitive minus **-re** + **-vo, -vi, -va, -vamo, -vate, -vano**:
| parlare | parla-vo |
| avere | ave-vo |
| dormire | dormi-vo |

${ex('Abitavo a Napoli.', 'I used to live in Naples.')} · ${ex('Giocavamo in giardino.', 'We used to play in the garden.')}

## Irregular: essere, fare, bere, dire
| essere | ero, eri, era, eravamo, eravate, erano |
| fare | facevo, facevi, faceva… |
| bere | bevevo… |
| dire | dicevo… |

## When to use it
- **habits**: *ogni estate andavamo al mare*
- **descriptions**: *ero timido, la casa era grande*
- **age and time** in the past: *avevo dieci anni, erano le otto*

## che: who / which
${ex('Avevo un cane che si chiamava Rex.', 'I had a dog that was called Rex.')} **che** links two sentences.
`,
    conj: { verbs: ['essere', 'avere', 'abitare', 'fare'], tenses: ['imperfecto'] },
  },
  {
    id: 'it-a2-05', title: 'Holidays', titleEs: 'Le vacanze', emoji: '🏖️',
    description: 'Tell the story of a holiday: what happened and what it was like.',
    words: [
      ["l'albergo", 'the hotel'], ['la spiaggia', 'the beach'], ['il mare', 'the sea'], ['la montagna', 'the mountain(s)'], ["l'isola", 'the island'],
      ['il lago', 'the lake'], ['la camera doppia', 'the double room'], ['la prenotazione', 'the booking'], ['il passaporto', 'the passport'],
      ['abbronzato', 'tanned'], ["all'improvviso", 'suddenly'], ['mentre', 'while'], ['prenotare', 'to book'], ['fermarsi', 'to stop'],
    ],
    sentences: [
      ['Mentre ero in spiaggia, è arrivato un temporale.', 'While I was on the beach, a storm came.'],
      ['Faceva caldo e il mare era bellissimo.', 'It was hot and the sea was beautiful.'],
      ["All'improvviso abbiamo visto un delfino.", 'Suddenly we saw a dolphin.'],
      ["Abbiamo prenotato un albergo vicino al lago.", 'We booked a hotel near the lake.'],
      ['Ci siamo fermati due notti a Venezia.', 'We stayed two nights in Venice.'],
    ],
    grammar: `
## Passato prossimo or imperfetto?
- **imperfetto** = the background, the scene: *faceva caldo, ero in spiaggia*
- **passato prossimo** = what happened, the events: *è arrivato un temporale, abbiamo visto un delfino*

${ex('Mentre leggevo, è squillato il telefono.', 'While I was reading, the phone rang.')}

## mentre: while
**mentre** + imperfetto for the longer action that was going on.

## Reflexive verbs take essere
${ex('Ci siamo fermati a Venezia.', 'We stopped in Venice.')} *fermarsi → mi sono fermato / fermata*.

## Weather in the past
**faceva caldo / freddo**, **pioveva**, **c'era il sole**: weather is background, so imperfetto.
`,
    conj: { verbs: ['prenotare', 'fermarsi'], tenses: ['perfecto'] },
  },
  {
    id: 'it-a2-06', title: 'Work & studies', titleEs: 'Lavoro e studio', emoji: '🎓',
    description: 'Your studies, your career and job interviews.',
    words: [
      ["l'università", 'the university'], ['la laurea', 'the degree'], ['il corso', 'the course'], ["l'esame", 'the exam'],
      ['il colloquio', 'the interview'], ['il curriculum', 'the CV'], ["l'azienda", 'the company'], ['lo stipendio', 'the salary'],
      ["l'esperienza", 'the experience'], ['il capo', 'the boss'], ['a tempo pieno', 'full-time'], ['part-time', 'part-time'],
      ['laurearsi', 'to graduate'], ['trasferirsi', 'to move (house, city)'],
    ],
    sentences: [
      ['Mi sono laureata in economia nel 2020.', 'I graduated in economics in 2020.'],
      ['Ho fatto un colloquio ieri.', 'I had an interview yesterday.'],
      ["Lavoro in quest'azienda da tre anni.", "I've been working at this company for three years."],
      ['Mi sono trasferito a Torino per lavoro.', 'I moved to Turin for work.'],
      ['Domani ho un esame di inglese.', "Tomorrow I've got an English exam."],
    ],
    grammar: `
## da + time: for (and still now)
For something that started in the past and is **still going on**, Italian uses the **present** + **da**:
${ex('Studio italiano da due anni.', "I've been studying Italian for two years.")}
${ex('Da quanto tempo lavori qui?', 'How long have you been working here?')}

## laurearsi, trasferirsi: reflexive, so essere
${ex('Mi sono laureato nel 2019.', 'I graduated in 2019.')} · *si è trasferita a Milano* (she moved).

## in + year: nel
Years take the article: **nel** 2020 (in + il).

## quest': this
**questo / questa** before a vowel can become **quest'**: *quest'azienda, quest'anno*.
`,
    conj: { verbs: ['laurearsi', 'trasferirsi', 'cominciare'], tenses: ['perfecto'] },
  },
  {
    id: 'it-a2-07', title: 'Personality & comparing', titleEs: 'Il carattere', emoji: '🙂',
    description: 'Describe people’s character and compare them.',
    words: [
      ['generoso', 'generous'], ['pigro', 'lazy'], ['allegro', 'cheerful'], ['serio', 'serious'], ['sincero', 'honest'],
      ['testardo', 'stubborn'], ['paziente', 'patient'], ['socievole', 'sociable'], ['intelligente', 'intelligent'], ['sportivo', 'sporty'],
      ['il carattere', 'the character / personality'], ['più … di', 'more … than'], ['meno … di', 'less … than'],
      ['il migliore', 'the best'],
    ],
    sentences: [
      ['Mia sorella è più alta di me.', 'My sister is taller than me.'],
      ['Marco è meno paziente di Luca.', 'Marco is less patient than Luca.'],
      ['Sei testardo come tuo padre!', "You're as stubborn as your father!"],
      ['Anna è la più socievole della classe.', 'Anna is the most sociable in the class.'],
      ['Questo è il migliore gelato della città.', 'This is the best ice cream in town.'],
    ],
    grammar: `
## Comparing: più / meno … di
${ex('Roma è più grande di Firenze.', 'Rome is bigger than Florence.')} · ${ex("Il treno è meno caro dell'aereo.", 'The train is less expensive than the plane.')}
**di** joins with the article: *dell'aereo, della classe*. With a pronoun: *di me, di te*.

## The same: come / quanto
${ex('Sono alto come mio padre.', "I'm as tall as my father.")}

## The most: il più …
${ex('È la più simpatica della classe.', "She's the nicest in the class.")} **of / in** = **di**.

## Irregular: buono → migliore
| buono | migliore | il migliore |
| cattivo | peggiore | il peggiore |
| bene | meglio | |
| male | peggio | |
`,
  },
  {
    id: 'it-a2-08', title: 'Housework', titleEs: 'Le faccende di casa', emoji: '🧹',
    description: 'Chores at home and who does what.',
    words: [
      ['le faccende', 'the chores'], ['i piatti', 'the dishes'], ['la lavatrice', 'the washing machine'], ['la lavastoviglie', 'the dishwasher'],
      ['il bucato', 'the laundry'], ["l'aspirapolvere", 'the vacuum cleaner'], ['la spazzatura', 'the rubbish'], ['il pavimento', 'the floor'],
      ['sporco', 'dirty'], ['pulito', 'clean'], ['stirare', 'to iron'], ['riordinare', 'to tidy up'], ['pulire', 'to clean'], ['lavare', 'to wash'],
    ],
    sentences: [
      ['Chi lava i piatti stasera?', 'Who is washing the dishes tonight?'],
      ['Io pulisco il bagno e tu passi l\'aspirapolvere.', "I'll clean the bathroom and you do the vacuuming."],
      ['Ho già fatto il bucato.', "I've already done the laundry."],
      ['Devi portare fuori la spazzatura.', 'You have to take out the rubbish.'],
      ['La cucina è sporca, dobbiamo riordinare.', 'The kitchen is dirty, we need to tidy up.'],
    ],
    grammar: `
## Housework phrases
| fare il bucato | to do the laundry |
| lavare i piatti | to wash the dishes |
| passare l'aspirapolvere | to vacuum |
| portare fuori la spazzatura | to take out the rubbish |
| stirare | to iron |

## pulire: -isc-
**pulisco, pulisci, pulisce, puliamo, pulite, puliscono**: like *finire*.

## Who does what? chi + lui form
**chi** takes the lui form of the verb: ${ex('Chi cucina stasera?', "Who's cooking tonight?")}
`,
    conj: { verbs: ['pulire', 'lavare', 'stirare'], tenses: ['presente'] },
  },
  {
    id: 'it-a2-09', title: 'Phones & technology', titleEs: 'La tecnologia', emoji: '📱',
    description: 'Phones, apps, the internet and things that go wrong.',
    words: [
      ['il cellulare', 'the mobile phone'], ['il computer', 'the computer'], ["l'app", 'the app'], ['la password', 'the password'],
      ['il caricabatterie', 'the charger'], ['lo schermo', 'the screen'], ['la rete', 'the network / internet'], ['la batteria', 'the battery'],
      ["l'email", 'the email'], ['scaricare', 'to download'], ['mandare', 'to send'], ['accendere', 'to switch on'], ['spegnere', 'to switch off'],
      ['rompere', 'to break'], ['dimenticare', 'to forget'],
    ],
    sentences: [
      ['Ho dimenticato la password.', "I've forgotten the password."],
      ["Mi hai mandato l'email?", 'Did you send me the email?'],
      ['Ho rotto lo schermo del cellulare.', "I've broken my phone screen."],
      ["Ho scaricato una nuova app.", "I've downloaded a new app."],
      ['La batteria è scarica.', 'The battery is flat.'],
    ],
    grammar: `
## More irregular participles
| rompere | rotto |
| accendere | acceso |
| spegnere | spento |
| perdere | perso |

${ex('Ho spento il computer.', 'I switched off the computer.')}

## scaricare: -care keeps its c hard
*scarico, scarichi, scarichiamo* · future *scaricherò*.

## scarico / scarica: flat
**La batteria è scarica** = the battery is flat (*scarico* = empty, unloaded).

## mi hai mandato…: to me
**mi** before the verb can also mean **to me**: ${ex('Mi hai scritto?', 'Did you write to me?')}
`,
    conj: { verbs: ['scaricare', 'mandare', 'dimenticare'], tenses: ['perfecto'] },
  },
]);

export const IT_A2_UNITS = [...IT_A2_FIRST, ...IT_A2_MORE];

/** Grammar lessons for the A2 units. */
export const IT_A2_UNIT_LESSONS: Record<string, string[]> = {
  'it-a2-01': ['it-g-passato-avere'],
  'it-a2-02': ['it-g-passato-essere'],
  'it-a2-03': ['it-g-passato-avere'],
  'it-a2-04': ['it-g-imperfetto'],
  'it-a2-05': ['it-g-pp-vs-imp'],
  'it-a2-07': ['it-g-comparison'],
  'it-a2-10': ['it-g-direct-pronouns'],
  'it-a2-13': ['it-g-ne-ci'],
  'it-a2-14': ['it-g-indirect-pronouns'],
  'it-a2-16': ['it-g-imperative'],
};
