import { units } from '../build';
import { ex } from './registry';

/** Italian B1, lessons 10–18. */
export const IT_B1_MORE = units('B1', [
  {
    id: 'it-b1-10', title: 'Lending & borrowing', titleEs: 'Prestare e chiedere', emoji: '🔁',
    description: 'Combined pronouns: me lo, te la, glielo.',
    words: [
      ['la chiave', 'the key'], ['il caricatore', 'the charger'], ['la bici', 'the bike'], ["l'ombrello", 'the umbrella'], ['il trapano', 'the drill'],
      ['gli appunti', 'the notes'], ['in prestito', 'on loan'], ['entro', 'by / within (a time)'], ['puntuale', 'on time / punctual'], ['noleggiare', 'to rent / to hire'],
      ['la ricevuta', 'the receipt'], ['la cauzione', 'the deposit'],
    ],
    sentences: [
      ['Mi presti la bici? Sì, te la presto.', 'Will you lend me the bike? Yes, I’ll lend it to you.'],
      ['Gli appunti? Me li ha dati Marco.', 'The notes? Marco gave them to me.'],
      ['Il libro di Anna? Glielo restituisco domani.', "Anna's book? I'll give it back to her tomorrow."],
      ['Ve lo dico dopo.', "I'll tell you later."],
      ['Abbiamo noleggiato una macchina per una settimana.', 'We rented a car for a week.'],
    ],
    grammar: `
## Two pronouns together
To whom + what. **mi, ti, ci, vi** become **me, te, ce, ve** before lo / la / li / le / ne:
| me lo | it to me |
| te la | it to you |
| ce li | them to us |
| ve le | them to you |

${ex('Me lo dai?', 'Will you give it to me?')} · ${ex('Te la presto.', "I'll lend it to you.")}

## glielo: it to him / her / them
**gli** and **le** both become **glie-** and join the second pronoun in one word: **glielo, gliela, glieli, gliele, gliene**.
${ex('Glielo dico io.', "I'll tell him / her.")}

## In the past: the participle agrees with lo / la / li / le
${ex('Le chiavi? Me le ha date Luca.', 'The keys? Luca gave them to me.')}

## entro: by
*entro venerdì* = by Friday.
`,
    conj: { verbs: ['prestare', 'restituire', 'noleggiare'], tenses: ['presente'] },
  },
  {
    id: 'it-b1-11', title: 'News & media', titleEs: 'I media', emoji: '📰',
    description: 'The news, social media and the passive.',
    words: [
      ['il giornale', 'the newspaper'], ['la notizia', 'the piece of news'], ['il telegiornale', 'the TV news'], ["l'articolo", 'the article'],
      ['il giornalista', 'the journalist'], ['i social', 'social media'], ['la fonte', 'the source'], ['la pubblicità', 'advertising / the advert'],
      ['in diretta', 'live'], ['pubblicare', 'to publish'], ['trasmettere', 'to broadcast'], ['condividere', 'to share'], ['la bufala', 'the fake news / hoax'],
    ],
    sentences: [
      ['La notizia è stata pubblicata ieri.', 'The news was published yesterday.'],
      ['La partita viene trasmessa in diretta.', 'The match is broadcast live.'],
      ['Non condividere le notizie senza controllare la fonte.', "Don't share news without checking the source."],
      ['Molti giovani si informano sui social.', 'Many young people get their news on social media.'],
      ['Quella storia era una bufala.', 'That story was a hoax.'],
    ],
    grammar: `
## The passive: essere + participle
The participle agrees with the subject: ${ex('Il libro è stato scritto nel 1950.', 'The book was written in 1950.')} · ${ex('Le case sono state costruite in un anno.', 'The houses were built in a year.')}
**da** = by: *scritto **da** Calvino*.

## venire instead of essere
In simple tenses **venire** can replace essere, and makes it clear it's a passive action: ${ex('La partita viene trasmessa alle otto.', 'The match is broadcast at eight.')}

## The si passivante
*Qui si vendono giornali* = newspapers are sold here. Very common on signs and in shops.

## informarsi: to keep informed
*Mi informo sui giornali* = I get my news from newspapers.
`,
    conj: { verbs: ['pubblicare', 'trasmettere', 'condividere'], tenses: ['perfecto'] },
  },
  {
    id: 'it-b1-12', title: 'Living in Italy', titleEs: 'Vivere in Italia', emoji: '🏛️',
    description: 'Documents, offices and bureaucracy.',
    words: [
      ['il permesso di soggiorno', 'the residence permit'], ['il codice fiscale', 'the tax code'], ["l'anagrafe", 'the registry office'], ['il modulo', 'the form'],
      ['la carta d\'identità', 'the identity card'], ['la residenza', 'the residence'], ['la scadenza', 'the expiry date / deadline'], ['la fila', 'the queue'],
      ['il comune', 'the town hall / council'], ['il contratto', 'the contract'], ["l'affitto", 'the rent'], ['compilare', 'to fill in (a form)'], ['rinnovare', 'to renew'],
      ['iscriversi', 'to enrol / to sign up'],
    ],
    sentences: [
      ['Devo rinnovare la carta d\'identità prima della scadenza.', 'I have to renew my ID card before it expires.'],
      ['Ho compilato il modulo, ma mancava una firma.', 'I filled in the form, but a signature was missing.'],
      ['Per aprire un conto ci vuole il codice fiscale.', 'To open an account you need a tax code.'],
      ['Mi sono iscritto a un corso di italiano.', 'I signed up for an Italian course.'],
      ['L\'affitto si paga entro il cinque del mese.', 'The rent is paid by the fifth of the month.'],
    ],
    grammar: `
## ci vuole / ci vogliono: it takes, you need
**ci vuole** + one thing, **ci vogliono** + more: ${ex('Ci vuole un\'ora.', 'It takes an hour.')} · ${ex('Ci vogliono due documenti.', 'You need two documents.')}

## prima di + noun / infinitive
*prima della scadenza* (before the deadline) · *prima di partire* (before leaving).

## mancare: to be missing
The missing thing is the subject: *mancava una firma* (a signature was missing), *mancano due documenti*.

## iscriversi a
*mi sono iscritto a un corso* · participle **iscritto**.
`,
    conj: { verbs: ['compilare', 'rinnovare', 'iscriversi'], tenses: ['perfecto'] },
  },
  {
    id: 'it-b1-13', title: 'At the doctor’s', titleEs: 'Dal medico', emoji: '🩺',
    description: 'Symptoms, prescriptions and getting better.',
    words: [
      ['il sintomo', 'the symptom'], ['la ricetta', 'the prescription / recipe'], ['la tosse', 'the cough'], ['il raffreddore', 'the cold'],
      ["l'influenza", 'the flu'], ["l'allergia", 'the allergy'], ['lo sciroppo', 'the syrup'], ['la pastiglia', 'the tablet'], ['il pronto soccorso', 'A&E / the emergency room'],
      ["l'appuntamento", 'the appointment'], ['prescrivere', 'to prescribe'], ['guarire', 'to get better / to heal'], ['due volte al giorno', 'twice a day'],
    ],
    sentences: [
      ['Ho la tosse e il raffreddore da tre giorni.', "I've had a cough and a cold for three days."],
      ['Il medico mi ha prescritto uno sciroppo.', 'The doctor prescribed me a syrup.'],
      ['Prenda una pastiglia due volte al giorno.', 'Take one tablet twice a day. (formal)'],
      ['Sono allergico ai gatti.', "I'm allergic to cats."],
      ['Spero che tu guarisca presto.', 'I hope you get better soon.'],
    ],
    grammar: `
## The formal imperative (Lei)
The doctor speaks with **Lei**, which uses the **congiuntivo**: *prenda, beva, riposi*:
${ex('Prenda questa medicina.', 'Take this medicine.')} · ${ex('Beva molta acqua.', 'Drink lots of water.')} · ${ex('Non esca stasera.', "Don't go out tonight.")}

## da + time with illnesses
${ex('Ho la febbre da ieri.', "I've had a temperature since yesterday.")}

## allergico a
*sono allergico ai gatti / al polline*. It agrees: *allergica*.

## guarire: -isc-, essere in the past
*guarisco, guarisce* · *è guarito*.
`,
    conj: { verbs: ['prendere', 'bere', 'riposare'], tenses: ['subjuntivo'] },
  },
  {
    id: 'it-b1-14', title: 'Complaints & problems', titleEs: 'Reclami e problemi', emoji: '😤',
    description: 'Complain politely, ask for a refund and solve problems.',
    words: [
      ['il reclamo', 'the complaint'], ['il rimborso', 'the refund'], ['il guasto', 'the breakdown / fault'], ['il ritardo del volo', 'the flight delay'],
      ['il bagaglio', 'the luggage'], ['danneggiato', 'damaged'], ['difettoso', 'faulty'], ['il servizio clienti', 'customer service'],
      ['lamentarsi', 'to complain'], ['rimborsare', 'to refund'], ['annullare', 'to cancel'], ['risolvere', 'to solve'],
    ],
    sentences: [
      ['Vorrei fare un reclamo.', "I'd like to make a complaint."],
      ['Il volo è stato annullato e vorrei un rimborso.', "The flight was cancelled and I'd like a refund."],
      ['La lavatrice che ho comprato è difettosa.', 'The washing machine I bought is faulty.'],
      ['Mi hanno perso il bagaglio!', 'They lost my luggage!'],
      ['Speriamo che risolvano il problema presto.', 'Let’s hope they solve the problem soon.'],
    ],
    grammar: `
## Complaining politely
- **Vorrei fare un reclamo.** (I'd like to complain.)
- **Potrebbe** … ? (Could you …?)
- **Mi aspettavo** … (I expected …)
${ex('Mi scusi, ma la camera non è pulita.', "Excuse me, but the room isn't clean.")}

## lamentarsi di
*Mi lamento del rumore* = I'm complaining about the noise.

## risolvere → risolto
${ex('Hanno risolto il problema.', 'They solved the problem.')}

## Mi hanno perso il bagaglio
**mi** = to me / my: Italian often uses the pronoun instead of "my" for things that happen to you.
`,
    conj: { verbs: ['lamentarsi', 'risolvere', 'annullare'], tenses: ['perfecto'] },
  },
  {
    id: 'it-b1-15', title: 'Books, films & art', titleEs: 'La cultura', emoji: '🎭',
    description: 'Talk about books, films and exhibitions and give a review.',
    words: [
      ['il romanzo', 'the novel'], ["l'autore", 'the author'], ['il regista', 'the (film) director'], ['la trama', 'the plot'], ['il personaggio', 'the character'],
      ['la recensione', 'the review'], ['il quadro', 'the painting'], ['lo spettacolo', 'the show'], ['commovente', 'moving'], ['noioso', 'boring'],
      ['emozionante', 'thrilling / exciting'], ['recensire', 'to review'], ['commuovere', 'to move (emotionally)'],
    ],
    sentences: [
      ['Il romanzo che sto leggendo è molto commovente.', "The novel I'm reading is very moving."],
      ['Il film mi è piaciuto, ma la trama era un po\' lenta.', 'I liked the film, but the plot was a bit slow.'],
      ['Secondo me, il personaggio principale è il più interessante.', 'In my opinion, the main character is the most interesting.'],
      ['Ti consiglio questo spettacolo: è emozionante.', 'I recommend this show: it’s exciting.'],
      ['La fine mi ha commosso.', 'The ending moved me.'],
    ],
    grammar: `
## mi è piaciuto: piacere in the past
piacere takes **essere**, and the participle agrees with the thing liked:
${ex('Il film mi è piaciuto.', 'I liked the film.')} · ${ex('La mostra mi è piaciuta.', 'I liked the exhibition.')} · ${ex('I libri mi sono piaciuti.', 'I liked the books.')}

## Writing a short review
- **Parla di** … (It's about …)
- **Mi è piaciuto perché** … (I liked it because …)
- **Lo consiglio a** … (I recommend it to …)

## -ente adjectives
Many feelings end in **-ente**: *commovente, emozionante, divertente, interessante*. One form for both genders.
`,
    conj: { verbs: ['piacere'], tenses: ['perfecto'] },
  },
  {
    id: 'it-b1-16', title: 'Society & volunteering', titleEs: 'La società', emoji: '🤝',
    description: 'Community, volunteering and social issues.',
    words: [
      ['il volontariato', 'volunteering'], ['il volontario', 'the volunteer'], ["l'associazione", 'the association / charity'], ['la solidarietà', 'solidarity'],
      ['gli anziani', 'the elderly'], ['i senzatetto', 'the homeless'], ['la disoccupazione', 'unemployment'], ['la povertà', 'poverty'],
      ['la comunità', 'the community'], ['partecipare', 'to take part'], ['aiutarsi', 'to help each other'], ['raccogliere', 'to collect'],
    ],
    sentences: [
      ['Faccio volontariato in un\'associazione per anziani.', 'I volunteer at a charity for the elderly.'],
      ['Abbiamo raccolto cibo per i senzatetto.', 'We collected food for the homeless.'],
      ['È importante che i giovani partecipino alla vita della comunità.', "It's important that young people take part in community life."],
      ['Nel nostro quartiere i vicini si aiutano.', 'In our neighbourhood the neighbours help each other.'],
      ['La disoccupazione è diminuita quest\'anno.', 'Unemployment went down this year.'],
    ],
    grammar: `
## Abstract nouns in -tà and -zione
**-tà** words are feminine and don't change in the plural: *la città, le città; la povertà*.
**-zione** words are feminine: *l'associazione, la disoccupazione* → plural *-zioni*.

## diminuire / aumentare in the past
Changing amounts can take **essere**: *la disoccupazione è diminuita, i prezzi sono aumentati*.

## raccogliere → raccolto
${ex('Abbiamo raccolto cibo e vestiti.', 'We collected food and clothes.')}

## si aiutano: each other
${ex('I vicini si aiutano.', 'The neighbours help each other.')}
`,
    conj: { verbs: ['partecipare', 'raccogliere'], tenses: ['perfecto'] },
  },
  {
    id: 'it-b1-17', title: 'Food & the regions', titleEs: 'La cucina regionale', emoji: '🍷',
    description: 'Italian regions, typical dishes and food culture.',
    words: [
      ['la regione', 'the region'], ['il piatto tipico', 'the typical dish'], ['la ricetta di famiglia', 'the family recipe'], ["l'ingrediente", 'the ingredient'],
      ['il sapore', 'the taste / flavour'], ['saporito', 'tasty'], ['piccante', 'spicy'], ['fatto in casa', 'homemade'], ['di stagione', 'in season'],
      ['il prodotto locale', 'the local product'], ['assaggiare', 'to taste'], ['cuocere', 'to cook'],
    ],
    sentences: [
      ['Ogni regione ha i suoi piatti tipici.', 'Every region has its own typical dishes.'],
      ['In Sicilia ho assaggiato i cannoli.', 'In Sicily I tasted cannoli.'],
      ['La pasta fatta in casa è più saporita.', 'Homemade pasta is tastier.'],
      ['Usiamo solo verdure di stagione.', 'We only use vegetables in season.'],
      ['Questo piatto è un po\' piccante.', 'This dish is a bit spicy.'],
    ],
    grammar: `
## Food words
- **fatto in casa** (homemade), **di stagione** (in season), **a chilometro zero** (locally sourced)
- ${ex('Il pane è fatto in casa.', 'The bread is homemade.')}

## suo / suoi: its own
*Ogni regione ha **i suoi** piatti* = every region has its own dishes.

## cuocere: to cook (in heat)
**cuocere** = to cook something in heat (*cuocere la pasta*); **cucinare** = to cook / prepare a meal. Participle: **cotto**.

## Comparing tastes
*più saporito, meno piccante, il più buono / il migliore*.
`,
    conj: { verbs: ['assaggiare'], tenses: ['perfecto'] },
  },
  {
    id: 'it-b1-18', title: 'If I could…', titleEs: 'Se potessi…', emoji: '💭',
    description: 'Real and imaginary "if" sentences.',
    words: [
      ['la lotteria', 'the lottery'], ['il desiderio più grande', 'the biggest wish'], ['ricco', 'rich'], ['il giro del mondo', 'the trip around the world'],
      ['se fossi', 'if I were'], ['se avessi', 'if I had'], ['se potessi', 'if I could'], ['immaginare', 'to imagine'], ['vincere alla lotteria', 'to win the lottery'],
      ['la possibilità', 'the possibility'], ['realizzare', 'to make (a dream) come true'], ['la barca', 'the boat'],
    ],
    sentences: [
      ['Se piove, restiamo a casa.', "If it rains, we'll stay at home."],
      ['Se avessi più tempo, imparerei a suonare il piano.', 'If I had more time, I would learn to play the piano.'],
      ['Se fossi ricco, farei il giro del mondo.', 'If I were rich, I would travel around the world.'],
      ['Che cosa faresti se vincessi alla lotteria?', 'What would you do if you won the lottery?'],
      ['Se potessi, vivrei in Toscana.', 'If I could, I would live in Tuscany.'],
    ],
    grammar: `
## Real: se + present
Something that can really happen: **se** + present, then present or future: ${ex('Se piove, resto a casa.', "If it rains, I'll stay at home.")}

## Imaginary: se + congiuntivo imperfetto, condizionale
Something unlikely or imaginary: ${ex('Se avessi tempo, viaggerei.', 'If I had time, I would travel.')}
The congiuntivo imperfetto: the imperfetto stem + **-ssi, -ssi, -sse, -ssimo, -ste, -ssero**:
| parlare | se parlassi |
| avere | se avessi |
| potere | se potessi |
| essere | se fossi |
| fare | se facessi |
| vincere | se vincessi |

## Never condizionale after se
After **se** comes the congiuntivo, never the condizionale: *se avessi* (not *se avrei*).
`,
    conj: { verbs: ['fare', 'vivere', 'imparare'], tenses: ['condicional'] },
  },
]);
