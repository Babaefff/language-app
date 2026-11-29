import type { Phrase } from './types';

export const PHRASES_IT: Phrase[] = [
  { re: "c'è|ci sono|non c'è|non ci sono", phrase: "c'è / ci sono", en: 'there is / there are', literal: 'there is / there are (ci = there)', note: "c'è for one thing, ci sono for more: c'è un bar, ci sono due bar." },
  { re: '(ho|hai|ha|abbiamo|avete|hanno) (\\p{N}+|[\\p{L}]+) anni|quanti anni', phrase: 'Ho … anni.', en: 'I’m … years old.', literal: 'I have … years', note: 'Italian has years: ho venti anni. Not “sono venti anni”.' },
  { re: '(ho|hai|ha|abbiamo|avete|hanno) (fame|sete|freddo|caldo|sonno|paura|ragione)', phrase: 'avere fame / sete / freddo …', en: 'to be hungry / thirsty / cold …', literal: 'to have hunger / thirst / cold', note: 'Ho fame = I’m hungry, ho freddo = I’m cold. Not “sono fame”.' },
  { re: '(ho|hai|ha|abbiamo|avete|hanno) mal di', phrase: 'avere mal di …', en: 'to have a … ache', literal: 'to have bad of …', note: 'Ho mal di testa = I have a headache. No article after di.' },
  { re: '(mi|ti|gli|le|ci|vi) fa male|(mi|ti|gli|le|ci|vi) fanno male', phrase: 'mi fa male …', en: 'my … hurts', literal: '… does bad to me', note: 'Like piacere, the body part is the subject: mi fa male la gamba, mi fanno male i piedi.' },
  { re: '(mi|ti|si|ci|vi) chiam', phrase: 'Mi chiamo …', en: 'My name is …', literal: 'I call myself …', note: 'chiamarsi = to be called. Come ti chiami? = What’s your name?' },
  { re: '(a [\\p{L}]+ )?(mi|ti|gli|le|ci|vi) piac(e|ciono)', phrase: 'mi piace / mi piacciono', en: 'I like', literal: '… pleases me', note: 'The liked thing is the subject: mi piace la pizza, mi piacciono i film. With a name: a Marco piace il calcio.' },
  { re: 'come stai|come sta\\b|sto bene|sto male|stai bene', phrase: 'Come stai? / Sto bene.', en: 'How are you? / I’m fine.', literal: 'how do you stay? / I stay well', note: 'How you are uses stare, not essere: sto bene. Come sta? is the formal Lei form.' },
  { re: 'fa (molto )?(caldo|freddo|bello|brutto)|che tempo fa', phrase: 'Fa caldo / freddo / bello …', en: 'It’s hot / cold / nice …', literal: 'it makes hot / cold / nice', note: 'Weather uses fare. For rain: piove.' },
  { re: 'per favore', phrase: 'per favore', en: 'please', literal: 'for favour', note: 'The everyday please. Also per piacere.' },
  { re: 'fare colazione|faccio colazione|fa colazione|facciamo colazione', phrase: 'fare colazione', en: 'to have breakfast', literal: 'to make breakfast', note: 'Meals use fare: faccio colazione. Lunch and dinner: pranzare, cenare.' },
  { re: 'fare (la|una) (doccia|passeggiata)|faccio (la|una) (doccia|passeggiata)|facciamo (la|una) (doccia|passeggiata)', phrase: 'fare la doccia / una passeggiata', en: 'to have a shower / to go for a walk', literal: 'to make the shower / a walk', note: 'Many everyday actions use fare: fare la doccia, fare una passeggiata, fare la spesa.' },
  { re: 'giocare a|gioc[oa] a|giochi a|giochiamo a|giocano a', phrase: 'giocare a …', en: 'to play (a game, a sport)', literal: 'to play at …', note: 'Sports take a: gioco a calcio. Instruments use suonare: suono la chitarra.' },
  { re: 'un po\'', phrase: "un po'", en: 'a little', literal: 'a bit (po\' = poco)', note: "po' is short for poco, so it has an apostrophe, not an accent: un po' di italiano." },
  { re: 'che lavoro fai|che lavoro fa', phrase: 'Che lavoro fai?', en: 'What do you do (for a living)?', literal: 'what work do you do?', note: 'Answer without an article: sono medico, sono insegnante.' },
  { re: 'quanto cost(a|ano)', phrase: 'Quanto costa?', en: 'How much is it?', literal: 'how much does it cost?', note: 'Quanto costano? for more than one thing.' },
  { re: 'che ore sono|sono le|è l\'una', phrase: 'Che ore sono? Sono le …', en: 'What time is it? It’s …', literal: 'what hours are they? they are the …', note: 'Hours are plural: sono le tre. One o’clock is singular: è l’una.' },
  { re: 'come si dice', phrase: 'Come si dice …?', en: 'How do you say …?', literal: 'how does one say …?', note: 'si + verb = one / people: come si dice “book” in italiano?' },
  { re: 'di dove sei|di dove è|sono di', phrase: 'Di dove sei? Sono di …', en: 'Where are you from? I’m from …', literal: 'of where are you? I am of …', note: 'Origin uses essere di + city: sono di Roma.' },
  { re: '(vado|vai|va|andiamo|andate|vanno) da', phrase: 'andare da …', en: 'to go to someone’s (place)', literal: 'to go from / at …', note: 'da + a person = at their place: vado da Marco = I’m going to Marco’s.' },
];
