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

/** Spread the right answers over all positions (the data lists them first). */
const spread = (e: Exam): Exam => ({ ...e, modules: e.modules.map((m) => ({ ...m, parts: m.parts.map((p) => ({ ...p, items: vary(p.items) })) })) });

/** A1 for now; A2 and B1 come with those levels. */
export const EXAMS_IT: Exam[] = [A1].map(spread);
