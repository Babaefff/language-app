import type { Exam } from '../types';
import { vary } from './registry';

// Original practice tasks that follow the structure of the CILS A1 exam (Università per Stranieri
// di Siena): task types and number of plays. Not official exam material.
const VF = ['Vero', 'Falso'];

const A1: Exam = {
  id: 'it-exam-a1', level: 'A1', title: 'Mock exam A1',
  basedOn: 'Format of the CILS A1 (Università per Stranieri di Siena)',
  modules: [
    {
      id: 'hoeren', title: "Test di ascolto", titleEn: 'Listening', minutes: 20,
      parts: [
        {
          title: 'Prova 1', plays: 2,
          instructions: 'Ascolta e scegli la risposta giusta.',
          instructionsEn: 'Listen and choose the right answer. Each recording plays twice.',
          items: [
            { audio: '– Buongiorno, un cappuccino e un cornetto, per favore. – Sono tre euro e venti.', q: 'Quanto costa?', options: ['3,20 €', '2,30 €', '13,20 €'], answer: 0 },
            { audio: '– A che ora parte il treno per Roma? – Alle dieci e un quarto, dal binario sei.', q: 'Il treno parte…', options: ['alle 10.15.', 'alle 10.45.', 'alle 6.15.'], answer: 0 },
            { audio: '– Vieni al cinema sabato? – Sabato non posso, lavoro. Domenica?', q: 'La persona è libera…', options: ['domenica.', 'sabato.', 'venerdì.'], answer: 0 },
            { audio: '– Scusi, dov\'è la farmacia? – Sempre dritto, poi la seconda strada a sinistra.', q: 'Per andare in farmacia…', options: ['dritto e poi a sinistra.', 'a destra.', 'dritto e poi a destra.'], answer: 0 },
            { audio: '– Quando è il tuo compleanno? – Il dodici giugno.', q: 'Il compleanno è…', options: ['il 12 giugno.', 'il 2 giugno.', 'il 12 luglio.'], answer: 0 },
          ],
        },
        {
          title: 'Prova 2', plays: 2,
          instructions: 'Ascolta i messaggi e rispondi.',
          instructionsEn: 'Listen to the messages and answer. Each plays twice.',
          items: [
            { audio: 'Ciao Marco, sono Anna. Sono malata, stasera non vengo a lezione. Mi puoi dare gli appunti? Grazie!', q: 'Perché Anna non va a lezione?', options: ['È malata.', 'Lavora.', 'È in vacanza.'], answer: 0 },
            { audio: 'Buongiorno signora, qui è lo studio del dottor Bianchi. Il suo appuntamento di lunedì è spostato a mercoledì alle quattordici.', q: 'Il nuovo appuntamento è…', options: ['mercoledì alle 14.', 'lunedì alle 14.', 'mercoledì alle 4.'], answer: 0 },
            { audio: 'Amore, sono al supermercato. Serve il latte? Compro anche le mele e il formaggio.', q: 'Dove è la persona?', options: ['Al supermercato', 'A casa', 'Al mercato'], answer: 0 },
            { audio: 'Gentili clienti, il negozio chiude tra quindici minuti. Grazie.', q: 'Il negozio chiude…', options: ['tra 15 minuti.', 'tra 50 minuti.', 'alle 15.'], answer: 0 },
          ],
        },
      ],
    },
    {
      id: 'lesen', title: 'Test di comprensione della lettura', titleEn: 'Reading', minutes: 30,
      parts: [
        {
          title: 'Prova 1',
          instructions: 'Leggi l\'email e rispondi alle domande.',
          instructionsEn: 'Read the email and answer the questions.',
          text: 'Ciao Chiara!\nSono a Perugia da una settimana. Abito con una famiglia molto simpatica: i genitori, due bambini e un cane. La mattina ho lezione di italiano all\'università e il pomeriggio visito la città. Sabato facciamo un picnic al lago con la famiglia. Vieni a trovarmi a luglio?\nUn abbraccio,\nAnna',
          items: [
            { q: 'Anna abita…', options: ['con una famiglia.', 'da sola.', 'con altri studenti.'], answer: 0 },
            { q: 'La mattina Anna…', options: ['ha lezione di italiano.', 'visita la città.', 'lavora.'], answer: 0 },
            { q: 'Sabato Anna va…', options: ['a fare un picnic.', 'al cinema.', 'a Roma.'], answer: 0 },
            { q: 'Anna invita Chiara…', options: ['a luglio.', 'sabato.', 'a giugno.'], answer: 0 },
          ],
        },
        {
          title: 'Prova 2',
          instructions: 'Leggi gli avvisi e scegli la risposta giusta.',
          instructionsEn: 'Read the notices and choose the right answer.',
          items: [
            { text: 'PANETTERIA DEL CENTRO\nAperto dal martedì alla domenica, 7.00 – 19.30.\nChiuso il lunedì.', q: 'La panetteria è chiusa…', options: ['il lunedì.', 'la domenica.', 'il martedì mattina.'], answer: 0 },
            { text: 'VENDO bicicletta da città, ottimo stato, 80 €. Chiamare Marco la sera: 333 452 3110.', q: 'Puoi chiamare Marco…', options: ['la sera.', 'la mattina.', 'a mezzogiorno.'], answer: 0 },
            { text: 'PISCINA COMUNALE\nLa cuffia è obbligatoria.\nBambini sotto gli 8 anni: con un adulto.', q: 'In piscina devi avere…', options: ['la cuffia.', 'un bambino.', 'più di 8 anni.'], answer: 0 },
            { text: 'CORSO DI CUCINA\nOgni giovedì alle 18. La prima lezione è gratis!', q: 'La prima lezione…', options: ['non costa niente.', 'è il martedì.', 'è alle 8.'], answer: 0 },
          ],
        },
        {
          title: 'Prova 3',
          instructions: 'Leggi il testo. Vero o falso?',
          instructionsEn: 'Read the text. True or false?',
          text: 'Mi chiamo Karim, ho ventotto anni e sono cuoco in un ristorante a Bari. Lavoro la sera e il fine settimana. Ho una sorella, Nadia, che è infermiera. Il lunedì, il mio giorno libero, gioco a calcio con gli amici e faccio una passeggiata sulla spiaggia. Non mi piace molto la televisione.',
          items: [
            { q: 'Karim lavora in un ristorante.', options: VF, answer: 0 },
            { q: 'Karim lavora il lunedì.', options: VF, answer: 1 },
            { q: 'Nadia è infermiera.', options: VF, answer: 0 },
            { q: 'A Karim piace molto guardare la televisione.', options: VF, answer: 1 },
          ],
        },
      ],
    },
  ],
  writing: [
    {
      title: 'Produzione scritta',
      prompt: 'Passi il fine settimana a casa del tuo amico Luca. Scrivi un messaggio: quando arrivi, che cosa vuoi fare, che cosa porti.',
      promptEn: 'You are spending the weekend at your friend Luca’s. Write him a message: when you arrive, what you want to do, what you are bringing.',
      points: ['Quando arrivi?', 'Che cosa vuoi fare?', 'Che cosa porti?'],
      words: [30, 50],
      model: 'Ciao Luca! Arrivo venerdì alle sei in treno. Sabato vorrei visitare il museo e fare una passeggiata in centro. La sera possiamo mangiare una pizza. Porto un dolce! A venerdì, Sofia',
      checklist: ['Greeting and sign-off', 'All three points', 'Verbs conjugated (arrivo, vorrei, porto)', 'Accents: è, perché, città', 'About 40 words'],
    },
  ],
};

const A2: Exam = {
  id: 'it-exam-a2', level: 'A2', title: 'Mock exam A2',
  basedOn: 'Format of the CILS A2 (Università per Stranieri di Siena)',
  modules: [
    {
      id: 'hoeren', title: 'Test di ascolto', titleEn: 'Listening', minutes: 25,
      parts: [
        {
          title: 'Prova 1', plays: 2,
          instructions: 'Ascolta i dialoghi e scegli la risposta giusta.',
          instructionsEn: 'Listen to the dialogues and choose the right answer. Each plays twice.',
          items: [
            { audio: '– Allora, com\'è andata la vacanza? – Benissimo! Siamo andati in Sardegna. Ha fatto bel tempo tutti i giorni, tranne l\'ultimo.', q: 'Il tempo in vacanza:', options: ['Bello, tranne l\'ultimo giorno', 'Brutto tutti i giorni', 'Ha piovuto all\'inizio'], answer: 0 },
            { audio: '– Hai visto il film ieri sera? – No, ero troppo stanco, sono andato a letto alle nove.', q: 'Perché non ha visto il film?', options: ['Era stanco.', 'Lavorava.', 'Era malato.'], answer: 0 },
            { audio: '– Vorrei provare questa giacca nella 42. – Mi dispiace, è rimasta solo la 40 e la 44.', q: 'Quale taglia non c\'è più?', options: ['La 42', 'La 40', 'La 44'], answer: 0 },
            { audio: '– Da quanto tempo abiti qui? – Da tre anni. Prima abitavo a Genova.', q: 'Da quanto tempo abita qui?', options: ['Da tre anni', 'Da tre mesi', 'Abita a Genova'], answer: 0 },
          ],
        },
        {
          title: 'Prova 2', plays: 2,
          instructions: 'Ascolta e rispondi.',
          instructionsEn: 'Listen and answer. Each plays twice.',
          items: [
            { audio: 'Ciao Elena, sono Marco. Stasera non posso venire al cinema, ho un problema con la macchina. Possiamo andarci domani? Richiamami!', q: 'Perché Marco non va al cinema?', options: ['Ha un problema con la macchina.', 'È malato.', 'Deve lavorare.'], answer: 0 },
            { audio: 'Attenzione: il treno regionale per Firenze delle 14.20 partirà con quindici minuti di ritardo dal binario sette.', q: 'Il treno parte…', options: ['alle 14.35.', 'alle 14.20.', 'dal binario 15.'], answer: 0 },
            { audio: 'Buongiorno, la chiamo dalla biblioteca. Il libro che aveva chiesto è arrivato. Può venire a prenderlo fino a venerdì.', q: 'Che cosa deve fare la persona?', options: ['Prendere il libro entro venerdì', 'Restituire un libro', 'Pagare una multa'], answer: 0 },
            { audio: 'Mamma, sono arrivata all\'aeroporto, ma il mio volo è stato cancellato. Prendo quello di domani mattina e dormo in albergo.', q: 'Che cosa è successo?', options: ['Il volo è stato cancellato.', 'Ha perso il treno.', 'Ha dimenticato il passaporto.'], answer: 0 },
          ],
        },
      ],
    },
    {
      id: 'lesen', title: 'Test di comprensione della lettura', titleEn: 'Reading', minutes: 35,
      parts: [
        {
          title: 'Prova 1',
          instructions: 'Leggi il testo e rispondi alle domande.',
          instructionsEn: 'Read the text and answer the questions.',
          text: 'Mi chiamo Giorgio e ho trentacinque anni. Fino all\'anno scorso lavoravo in banca a Milano: guadagnavo bene, ma ero sempre stressato e non vedevo mai la mia famiglia. Un giorno ho deciso di cambiare vita. Ho lasciato il lavoro e con mia moglie abbiamo aperto un piccolo albergo in montagna. Adesso lavoriamo tanto, soprattutto d\'estate, però siamo più tranquilli e i nostri figli crescono nella natura.',
          items: [
            { q: 'Prima Giorgio lavorava…', options: ['in banca.', 'in un albergo.', 'in montagna.'], answer: 0 },
            { q: 'Qual era il problema?', options: ['Era stressato e non vedeva la famiglia.', 'Guadagnava poco.', 'Non gli piaceva Milano.'], answer: 0 },
            { q: 'Adesso Giorgio…', options: ['ha un albergo con la moglie.', 'lavora a Milano.', 'non lavora più.'], answer: 0 },
            { q: 'Quando lavorano di più?', options: ['D\'estate', 'D\'inverno', 'Il fine settimana'], answer: 0 },
          ],
        },
        {
          title: 'Prova 2',
          instructions: 'Leggi gli annunci e scegli la risposta giusta.',
          instructionsEn: 'Read the adverts and choose the right answer.',
          items: [
            { text: 'AFFITTASI bilocale arredato vicino all\'università. 600 € al mese, spese comprese. Solo studenti. Tel. 340 112 2345 (ore pasti).', q: 'L\'appartamento è…', options: ['per studenti.', 'per famiglie.', 'senza mobili.'], answer: 0 },
            { text: 'CERCASI cameriere/a per il fine settimana. Esperienza minima un anno. Presentarsi con il curriculum dal lunedì al venerdì, ore 15–18.', q: 'Per questo lavoro serve…', options: ['un anno di esperienza.', 'una laurea.', 'una macchina.'], answer: 0 },
            { text: 'PALESTRA "FORMA"\nOfferta di settembre: iscrizione gratis e primo mese a metà prezzo!', q: 'A settembre…', options: ['l\'iscrizione non si paga.', 'la palestra è chiusa.', 'tutti i mesi costano la metà.'], answer: 0 },
            { text: 'MUSEO CIVICO\nChiuso il lunedì. Prima domenica del mese: ingresso gratuito.', q: 'Quando si entra gratis?', options: ['La prima domenica del mese', 'Il lunedì', 'Tutte le domeniche'], answer: 0 },
          ],
        },
        {
          title: 'Prova 3',
          instructions: 'Leggi l\'email. Vero o falso?',
          instructionsEn: 'Read the email. True or false?',
          text: 'Cara Silvia,\nscusa se non ti ho scritto prima, ma ho avuto una settimana pazzesca! Lunedì ho cominciato il nuovo lavoro: i colleghi sono simpatici, ma il capo è un po\' severo. Giovedì sono andata a vedere un appartamento vicino all\'ufficio: è più piccolo di quello di adesso, ma è luminoso e costa meno. Credo di prenderlo! Ci vediamo sabato?\nUn bacio,\nFrancesca',
          items: [
            { q: 'Francesca ha cominciato un nuovo lavoro.', options: VF, answer: 0 },
            { q: 'Il capo è molto simpatico.', options: VF, answer: 1 },
            { q: 'Il nuovo appartamento è più grande.', options: VF, answer: 1 },
            { q: 'Il nuovo appartamento costa meno.', options: VF, answer: 0 },
          ],
        },
      ],
    },
  ],
  writing: [
    {
      title: 'Produzione scritta',
      prompt: 'Scrivi un\'email a un amico italiano per raccontare le tue ultime vacanze: dove sei andato, con chi, che cosa hai fatto, com\'era il tempo.',
      promptEn: 'Write an email to an Italian friend about your last holiday: where you went, who with, what you did, what the weather was like.',
      points: ['Dove sei andato/a?', 'Con chi?', 'Che cosa hai fatto?', 'Com\'era il tempo?'],
      words: [50, 80],
      model: 'Ciao Marco! A luglio sono andata in Puglia con mia sorella. Siamo partite in macchina e ci siamo fermate una settimana in un piccolo albergo vicino al mare. Ogni mattina andavamo in spiaggia e la sera mangiavamo il pesce in centro. Un giorno abbiamo visitato Alberobello: era bellissimo! Faceva molto caldo, ma il mare era fantastico. E tu, dove sei stato? Un abbraccio, Kate',
      checklist: ['Greeting and sign-off', 'All four points', 'Passato prossimo for events (siamo partite, abbiamo visitato)', 'Imperfetto for background and habits (faceva caldo, andavamo)', 'essere + agreement (sono andata)', 'About 60–80 words'],
    },
  ],
};

const B1: Exam = {
  id: 'it-exam-b1', level: 'B1', title: 'Mock exam B1',
  basedOn: 'Format of the CILS B1 (Università per Stranieri di Siena)',
  modules: [
    {
      id: 'hoeren', title: 'Test di ascolto', titleEn: 'Listening', minutes: 30,
      parts: [
        {
          title: 'Prova 1', plays: 2,
          instructions: 'Ascolta i dialoghi e scegli la risposta giusta.',
          instructionsEn: 'Listen to the dialogues and choose the right answer. Each plays twice.',
          items: [
            { audio: '– Hai deciso dove andrai in vacanza? – Non ancora. Mi piacerebbe andare in Grecia, ma forse resterò in Italia perché costa meno.', q: 'Perché forse resterà in Italia?', options: ['Costa meno.', 'Non ha le ferie.', 'Non le piace la Grecia.'], answer: 0 },
            { audio: '– Secondo te, Marco accetterà il lavoro a Londra? – Penso di sì, anche se sua moglie preferirebbe restare qui.', q: 'Che cosa preferirebbe la moglie?', options: ['Restare in Italia', 'Andare a Londra', 'Cambiare lavoro'], answer: 0 },
            { audio: '– Dottore, che cosa mi consiglia? – Dovrebbe camminare mezz\'ora al giorno e mangiare meno sale.', q: 'Il dottore consiglia di…', options: ['camminare e mangiare meno sale.', 'correre ogni giorno.', 'prendere una medicina.'], answer: 0 },
            { audio: '– Ti dispiace se apro la finestra? – Figurati, anzi, fa proprio caldo qui.', q: 'La persona…', options: ['è d\'accordo.', 'ha freddo.', 'non vuole aprire.'], answer: 0 },
          ],
        },
        {
          title: 'Prova 2', plays: 2,
          instructions: 'Ascolta la notizia e rispondi.',
          instructionsEn: 'Listen to the news item and answer. It plays twice.',
          audio: 'Da lunedì prossimo nel centro di Firenze sarà vietato circolare in macchina dalle sette alle venti. Il comune ha deciso di aumentare il numero degli autobus elettrici e di aprire tre nuovi parcheggi fuori dal centro. Chi abita in centro potrà chiedere un permesso speciale. Secondo il sindaco, l\'inquinamento diminuirà del trenta per cento.',
          items: [
            { q: 'Da quando cambia la regola?', options: ['Da lunedì prossimo', 'Da oggi', 'Dal mese prossimo'], answer: 0 },
            { q: 'In centro non si potrà circolare…', options: ['dalle 7 alle 20.', 'tutto il giorno.', 'di notte.'], answer: 0 },
            { q: 'Chi abita in centro…', options: ['potrà chiedere un permesso.', 'dovrà vendere la macchina.', 'pagherà di più.'], answer: 0 },
            { q: 'Di quanto diminuirà l\'inquinamento?', options: ['Del 30%', 'Del 13%', 'Del 50%'], answer: 0 },
          ],
        },
      ],
    },
    {
      id: 'lesen', title: 'Test di comprensione della lettura', titleEn: 'Reading', minutes: 50,
      parts: [
        {
          title: 'Prova 1',
          instructions: 'Leggi il testo e rispondi alle domande.',
          instructionsEn: 'Read the text and answer the questions.',
          text: 'Sempre più giovani italiani scelgono di fare un\'esperienza di volontariato all\'estero dopo la laurea. Secondo un\'indagine recente, sei ragazzi su dieci pensano che sia un modo utile per imparare una lingua e conoscere altre culture. Molti, però, temono che queste esperienze non vengano considerate dalle aziende quando cercheranno lavoro. Gli esperti invece dicono il contrario: le aziende apprezzano chi sa adattarsi e lavorare in gruppo. "Al posto loro, partirei subito," dice una psicologa del lavoro.',
          items: [
            { q: 'Che cosa fanno sempre più giovani?', options: ['Volontariato all\'estero dopo la laurea', 'Un secondo corso di laurea', 'Un lavoro part-time'], answer: 0 },
            { q: 'Che cosa pensano sei ragazzi su dieci?', options: ['Che sia utile per le lingue e le culture', 'Che sia una perdita di tempo', 'Che sia troppo caro'], answer: 0 },
            { q: 'Di che cosa hanno paura molti?', options: ['Che le aziende non lo considerino', 'Di non trovare un posto', 'Di perdere gli amici'], answer: 0 },
            { q: 'Che cosa pensa la psicologa?', options: ['Che dovrebbero partire', 'Che dovrebbero restare', 'Che dipende dal paese'], answer: 0 },
          ],
        },
        {
          title: 'Prova 2',
          instructions: 'Leggi gli annunci e scegli la risposta giusta.',
          instructionsEn: 'Read the notices and choose the right answer.',
          items: [
            { text: 'CORSO SERALE DI FOTOGRAFIA\nPer partecipare è necessario che i partecipanti abbiano una macchina fotografica. Iscrizioni entro il 15 marzo.', q: 'Per il corso bisogna…', options: ['avere una macchina fotografica.', 'iscriversi dopo il 15 marzo.', 'venire di mattina.'], answer: 0 },
            { text: 'Si avvisano i condomini che giovedì l\'acqua verrà interrotta dalle 9 alle 13 per lavori.', q: 'Giovedì mattina…', options: ['non ci sarà l\'acqua.', 'ci sarà una riunione.', 'si pagherà l\'affitto.'], answer: 0 },
            { text: 'Il rimborso sarà effettuato entro 30 giorni dalla richiesta, solo se il prodotto viene restituito con lo scontrino.', q: 'Per avere il rimborso serve…', options: ['lo scontrino.', 'una lettera.', 'pagare 30 euro.'], answer: 0 },
          ],
        },
        {
          title: 'Prova 3',
          instructions: 'Leggi l\'email. Vero o falso?',
          instructionsEn: 'Read the email. True or false?',
          text: 'Gentile direttore,\nle scrivo perché sono molto delusa dal soggiorno nel vostro albergo. La camera che avevo prenotato con vista sul mare non era disponibile e ci avete dato una camera piccola sul parcheggio. Inoltre, l\'aria condizionata non funzionava. Mi aspetto che mi rimborsiate almeno una parte del prezzo. Se non riceverò una risposta entro una settimana, scriverò una recensione online.\nCordiali saluti,\nLaura Neri',
          items: [
            { q: 'Laura è soddisfatta del soggiorno.', options: VF, answer: 1 },
            { q: 'La camera non aveva la vista sul mare.', options: VF, answer: 0 },
            { q: 'L\'aria condizionata funzionava bene.', options: VF, answer: 1 },
            { q: 'Laura chiede un rimborso parziale.', options: VF, answer: 0 },
          ],
        },
      ],
    },
  ],
  writing: [
    {
      title: 'Produzione scritta',
      prompt: 'Un amico italiano vuole venire a vivere nella tua città. Scrivigli un\'email: dagli consigli su dove abitare, come trovare lavoro e che cosa fare nel tempo libero. Di\' che cosa pensi della tua città.',
      promptEn: 'An Italian friend wants to come and live in your city. Write him an email: give advice on where to live, how to find work and what to do in your free time. Say what you think of your city.',
      points: ['Dove abitare', 'Come trovare lavoro', 'Il tempo libero', 'La tua opinione sulla città'],
      words: [80, 120],
      model: "Caro Luca, che bella notizia! Se vieni a vivere a Manchester, ti consiglio di cercare casa nel quartiere nord: è vivace e gli affitti non sono troppo cari. Per il lavoro, al posto tuo mi iscriverei a qualche sito di annunci e porterei il curriculum nei ristoranti italiani del centro. Nel tempo libero potresti andare ai concerti: ce ne sono tanti! Penso che Manchester sia una città un po' grigia, ma la gente è simpatica e ci si diverte. Spero che tu venga presto! Un abbraccio, Tom",
      checklist: ['Greeting and sign-off', 'All four points', 'Advice with ti consiglio di / al posto tuo + condizionale', 'Opinion with penso che + congiuntivo', 'Future for plans (se vieni…)', 'About 100 words'],
    },
  ],
};

/** Spread the right answers over all positions (the data lists them first). */
const spread = (e: Exam): Exam => ({ ...e, modules: e.modules.map((m) => ({ ...m, parts: m.parts.map((p) => ({ ...p, items: vary(p.items) })) })) });

export const EXAMS_IT: Exam[] = [A1, A2, B1].map(spread);
