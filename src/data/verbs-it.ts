import type { Level } from './types';

/**
 * Italian verb definition: only the irregular parts are given; everything else follows the rules
 * (-are / -ere / -ire, -isc- verbs like finire, -care / -gare spellings, -iare stems).
 */
export interface VerbIt {
  /** Reflexive verbs end in -si: "alzarsi", "chiamarsi". */
  inf: string;
  en: string;
  level: Level;
  /** -ire verb with -isc- (finire → finisco). */
  isc?: boolean;
  /** Full present (io … loro) for irregular verbs. */
  pres?: string[];
  /** Past participle (fatto, detto…). */
  part?: string;
  /** Passato prossimo with essere (movement / change of state). Reflexive verbs always use essere. */
  essere?: boolean;
  /** Future / conditional stem (sar-, avr-, andr-…). */
  fut?: string;
  /** Imperfect stem before -vo (fare → face-vo, dire → dice-vo). */
  imp?: string;
  /** Full imperfect (only essere). */
  impFull?: string[];
  /** Full present subjunctive, when it doesn't follow the io form (sia, abbia, sappia…). */
  subj?: string[];
  /** Imperative [tu, noi, voi] when it is not the regular form. null = not used. */
  imper?: (string | null)[];
}

export const VERBS_IT: VerbIt[] = [
  // --- The irregular core -------------------------------------------------------
  {
    inf: 'essere', en: 'to be', level: 'A1', pres: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], part: 'stato', essere: true, fut: 'sar',
    impFull: ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano'], subj: ['sia', 'sia', 'sia', 'siamo', 'siate', 'siano'], imper: ['sii', 'siamo', 'siate'],
  },
  {
    inf: 'avere', en: 'to have', level: 'A1', pres: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], fut: 'avr',
    subj: ['abbia', 'abbia', 'abbia', 'abbiamo', 'abbiate', 'abbiano'], imper: ['abbi', 'abbiamo', 'abbiate'],
  },
  { inf: 'andare', en: 'to go', level: 'A1', pres: ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], essere: true, fut: 'andr', imper: ['vai', 'andiamo', 'andate'] },
  { inf: 'fare', en: 'to do / to make', level: 'A1', pres: ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], part: 'fatto', fut: 'far', imp: 'face', imper: ['fai', 'facciamo', 'fate'] },
  { inf: 'stare', en: 'to stay / to be (how you are)', level: 'A1', pres: ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'], essere: true, fut: 'star', subj: ['stia', 'stia', 'stia', 'stiamo', 'stiate', 'stiano'], imper: ['stai', 'stiamo', 'state'] },
  { inf: 'dare', en: 'to give', level: 'A1', pres: ['do', 'dai', 'dà', 'diamo', 'date', 'danno'], fut: 'dar', subj: ['dia', 'dia', 'dia', 'diamo', 'diate', 'diano'], imper: ['dai', 'diamo', 'date'] },
  { inf: 'potere', en: 'can / to be able to', level: 'A1', pres: ['posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], fut: 'potr', imper: [null, null, null] },
  { inf: 'volere', en: 'to want', level: 'A1', pres: ['voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], fut: 'vorr', imper: [null, null, null] },
  { inf: 'dovere', en: 'must / to have to', level: 'A1', pres: ['devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], fut: 'dovr', subj: ['debba', 'debba', 'debba', 'dobbiamo', 'dobbiate', 'debbano'], imper: [null, null, null] },
  { inf: 'sapere', en: 'to know (a fact) / can (a skill)', level: 'A1', pres: ['so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno'], fut: 'sapr', subj: ['sappia', 'sappia', 'sappia', 'sappiamo', 'sappiate', 'sappiano'], imper: ['sappi', 'sappiamo', 'sappiate'] },
  { inf: 'venire', en: 'to come', level: 'A1', pres: ['vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'], part: 'venuto', essere: true, fut: 'verr' },
  { inf: 'uscire', en: 'to go out', level: 'A1', pres: ['esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'], essere: true },
  { inf: 'dire', en: 'to say / to tell', level: 'A1', pres: ['dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], part: 'detto', imp: 'dice', imper: ['di’', 'diciamo', 'dite'] },
  { inf: 'bere', en: 'to drink', level: 'A1', pres: ['bevo', 'bevi', 'beve', 'beviamo', 'bevete', 'bevono'], part: 'bevuto', fut: 'berr', imp: 'beve' },
  { inf: 'rimanere', en: 'to stay / to remain', level: 'A2', pres: ['rimango', 'rimani', 'rimane', 'rimaniamo', 'rimanete', 'rimangono'], part: 'rimasto', essere: true, fut: 'rimarr' },
  { inf: 'tenere', en: 'to hold / to keep', level: 'A2', pres: ['tengo', 'tieni', 'tiene', 'teniamo', 'tenete', 'tengono'], fut: 'terr' },
  { inf: 'scegliere', en: 'to choose', level: 'A2', pres: ['scelgo', 'scegli', 'sceglie', 'scegliamo', 'scegliete', 'scelgono'], part: 'scelto' },
  { inf: 'piacere', en: 'to please (mi piace = I like)', level: 'A1', pres: ['piaccio', 'piaci', 'piace', 'piacciamo', 'piacete', 'piacciono'], part: 'piaciuto', essere: true },

  // --- Irregular participles -------------------------------------------------------
  { inf: 'prendere', en: 'to take / to have (food, drink)', level: 'A1', part: 'preso' },
  { inf: 'vedere', en: 'to see', level: 'A1', part: 'visto', fut: 'vedr' },
  { inf: 'leggere', en: 'to read', level: 'A1', part: 'letto' },
  { inf: 'scrivere', en: 'to write', level: 'A1', part: 'scritto' },
  { inf: 'mettere', en: 'to put / to put on', level: 'A1', part: 'messo' },
  { inf: 'chiudere', en: 'to close', level: 'A1', part: 'chiuso' },
  { inf: 'aprire', en: 'to open', level: 'A1', part: 'aperto' },
  { inf: 'rispondere', en: 'to answer', level: 'A1', part: 'risposto' },
  { inf: 'chiedere', en: 'to ask', level: 'A1', part: 'chiesto' },
  { inf: 'perdere', en: 'to lose / to miss (a train)', level: 'A2', part: 'perso' },
  { inf: 'decidere', en: 'to decide', level: 'A2', part: 'deciso' },
  { inf: 'conoscere', en: 'to know (a person / place)', level: 'A1', part: 'conosciuto' },
  { inf: 'nascere', en: 'to be born', level: 'A2', part: 'nato', essere: true },
  { inf: 'morire', en: 'to die', level: 'A2', pres: ['muoio', 'muori', 'muore', 'moriamo', 'morite', 'muoiono'], part: 'morto', essere: true },
  { inf: 'vivere', en: 'to live', level: 'A1', part: 'vissuto', fut: 'vivr' },
  { inf: 'correre', en: 'to run', level: 'A2', part: 'corso' },
  { inf: 'spendere', en: 'to spend (money)', level: 'A2', part: 'speso' },
  { inf: 'scendere', en: 'to go down / to get off', level: 'A2', part: 'sceso', essere: true },
  { inf: 'succedere', en: 'to happen', level: 'B1', part: 'successo', essere: true },

  // --- Regular -ere and -ire --------------------------------------------------------
  { inf: 'credere', en: 'to believe', level: 'A2' },
  { inf: 'vendere', en: 'to sell', level: 'A2' },
  { inf: 'ricevere', en: 'to receive', level: 'B1' },
  { inf: 'ripetere', en: 'to repeat', level: 'A1' },
  { inf: 'dormire', en: 'to sleep', level: 'A1' },
  { inf: 'partire', en: 'to leave', level: 'A1', essere: true },
  { inf: 'sentire', en: 'to hear / to feel', level: 'A1' },
  { inf: 'offrire', en: 'to offer', level: 'A2', part: 'offerto' },
  { inf: 'seguire', en: 'to follow', level: 'B1' },
  { inf: 'finire', en: 'to finish', level: 'A1', isc: true },
  { inf: 'capire', en: 'to understand', level: 'A1', isc: true },
  { inf: 'preferire', en: 'to prefer', level: 'A1', isc: true },
  { inf: 'pulire', en: 'to clean', level: 'A1', isc: true },
  { inf: 'spedire', en: 'to send', level: 'B1', isc: true },

  // --- Regular -are -----------------------------------------------------------------
  { inf: 'parlare', en: 'to speak', level: 'A1' },
  { inf: 'abitare', en: 'to live (somewhere)', level: 'A1' },
  { inf: 'lavorare', en: 'to work', level: 'A1' },
  { inf: 'studiare', en: 'to study', level: 'A1' },
  { inf: 'mangiare', en: 'to eat', level: 'A1' },
  { inf: 'cominciare', en: 'to begin', level: 'A1' },
  { inf: 'cercare', en: 'to look for', level: 'A1' },
  { inf: 'pagare', en: 'to pay', level: 'A1' },
  { inf: 'giocare', en: 'to play (games, sports)', level: 'A1' },
  { inf: 'suonare', en: 'to play (an instrument) / to ring', level: 'A1' },
  { inf: 'ascoltare', en: 'to listen to', level: 'A1' },
  { inf: 'guardare', en: 'to watch / to look at', level: 'A1' },
  { inf: 'comprare', en: 'to buy', level: 'A1' },
  { inf: 'cucinare', en: 'to cook', level: 'A1' },
  { inf: 'arrivare', en: 'to arrive', level: 'A1', essere: true },
  { inf: 'tornare', en: 'to come back / to return', level: 'A1', essere: true },
  { inf: 'entrare', en: 'to go in / to enter', level: 'A1', essere: true },
  { inf: 'restare', en: 'to stay', level: 'A2', essere: true },
  { inf: 'aspettare', en: 'to wait (for)', level: 'A1' },
  { inf: 'amare', en: 'to love', level: 'A1' },
  { inf: 'ballare', en: 'to dance', level: 'A1' },
  { inf: 'cantare', en: 'to sing', level: 'A1' },
  { inf: 'nuotare', en: 'to swim', level: 'A1' },
  { inf: 'viaggiare', en: 'to travel', level: 'A1' },
  { inf: 'visitare', en: 'to visit', level: 'A1' },
  { inf: 'chiamare', en: 'to call', level: 'A1' },
  { inf: 'pensare', en: 'to think', level: 'A2' },
  { inf: 'portare', en: 'to bring / to wear', level: 'A1' },
  { inf: 'prenotare', en: 'to book', level: 'A2' },
  { inf: 'costare', en: 'to cost', level: 'A1', essere: true },
  { inf: 'insegnare', en: 'to teach', level: 'A1' },
  { inf: 'imparare', en: 'to learn', level: 'A1' },
  { inf: 'usare', en: 'to use', level: 'A1' },
  { inf: 'lavare', en: 'to wash', level: 'A1' },
  { inf: 'passare', en: 'to pass / to spend (time)', level: 'A2' },
  { inf: 'trovare', en: 'to find', level: 'A1' },
  { inf: 'ordinare', en: 'to order', level: 'A1' },
  { inf: 'abbracciare', en: 'to hug', level: 'A2' },
  { inf: 'dimenticare', en: 'to forget', level: 'A2' },
  { inf: 'aiutare', en: 'to help', level: 'A1' },
  { inf: 'telefonare', en: 'to phone', level: 'A1' },
  { inf: 'camminare', en: 'to walk', level: 'A1' },
  { inf: 'riposare', en: 'to rest', level: 'A2' },

  // --- Reflexive (always essere in the past) --------------------------------------
  { inf: 'chiamarsi', en: 'to be called (mi chiamo = my name is)', level: 'A1' },
  { inf: 'alzarsi', en: 'to get up', level: 'A1' },
  { inf: 'svegliarsi', en: 'to wake up', level: 'A1' },
  { inf: 'lavarsi', en: 'to wash (yourself)', level: 'A1' },
  { inf: 'vestirsi', en: 'to get dressed', level: 'A1' },
  { inf: 'riposarsi', en: 'to have a rest', level: 'A2' },
  { inf: 'divertirsi', en: 'to have fun', level: 'A2' },
  { inf: 'sentirsi', en: 'to feel (ill, well…)', level: 'A2' },
  { inf: 'sposarsi', en: 'to get married', level: 'A2' },
  { inf: 'addormentarsi', en: 'to fall asleep', level: 'A2' },
  // --- A2 ---------------------------------------------------------------------------
  { inf: 'scaricare', en: 'to download', level: 'A2' },
  { inf: 'mandare', en: 'to send', level: 'A2' },
  { inf: 'risparmiare', en: 'to save (money)', level: 'A2' },
  { inf: 'prelevare', en: 'to withdraw (money)', level: 'A2' },
  { inf: 'regalare', en: 'to give (as a present)', level: 'A2' },
  { inf: 'girare', en: 'to turn', level: 'A2' },
  { inf: 'attraversare', en: 'to cross', level: 'A2' },
  { inf: 'raccontare', en: 'to tell (a story)', level: 'A2' },
  { inf: 'incontrare', en: 'to meet', level: 'A2' },
  { inf: 'festeggiare', en: 'to celebrate', level: 'A2' },
  { inf: 'invitare', en: 'to invite', level: 'A2' },
  { inf: 'ricordare', en: 'to remember', level: 'A2' },
  { inf: 'cambiare', en: 'to change', level: 'A2' },
  { inf: 'provare', en: 'to try (on)', level: 'A2' },
  { inf: 'stirare', en: 'to iron', level: 'A2' },
  { inf: 'riordinare', en: 'to tidy up', level: 'A2' },
  { inf: 'salire', en: 'to go up / to get on', level: 'A2', pres: ['salgo', 'sali', 'sale', 'saliamo', 'salite', 'salgono'], essere: true },
  { inf: 'allenarsi', en: 'to train / to work out', level: 'A2' },
  { inf: 'annoiarsi', en: 'to get bored', level: 'A2' },
  { inf: 'arrabbiarsi', en: 'to get angry', level: 'A2' },
  { inf: 'trasferirsi', en: 'to move (house, city)', level: 'A2', isc: true },
  { inf: 'laurearsi', en: 'to graduate', level: 'A2' },
  { inf: 'diventare', en: 'to become', level: 'A2', essere: true },
  { inf: 'piovere', en: 'to rain', level: 'A2' },
  { inf: 'nevicare', en: 'to snow', level: 'A2' },
  { inf: 'fermarsi', en: 'to stop', level: 'A2' },
  { inf: 'perdersi', en: 'to get lost', level: 'A2', part: 'perso' },
  { inf: 'rompere', en: 'to break', level: 'A2', part: 'rotto' },
  { inf: 'piangere', en: 'to cry', level: 'A2', part: 'pianto' },
  { inf: 'ridere', en: 'to laugh', level: 'A2', part: 'riso' },
  { inf: 'vincere', en: 'to win', level: 'A2', part: 'vinto' },
  { inf: 'accendere', en: 'to switch on', level: 'A2', part: 'acceso' },
  { inf: 'spegnere', en: 'to switch off', level: 'A2', pres: ['spengo', 'spegni', 'spegne', 'spegniamo', 'spegnete', 'spengono'], part: 'spento' },
  // --- B1 ---------------------------------------------------------------------------
  { inf: 'sperare', en: 'to hope', level: 'B1' },
  { inf: 'temere', en: 'to fear', level: 'B1' },
  { inf: 'consigliare', en: 'to advise / to recommend', level: 'B1' },
  { inf: 'suggerire', en: 'to suggest', level: 'B1', isc: true },
  { inf: 'lamentarsi', en: 'to complain', level: 'B1' },
  { inf: 'prestare', en: 'to lend', level: 'B1' },
  { inf: 'restituire', en: 'to give back', level: 'B1', isc: true },
  { inf: 'noleggiare', en: 'to rent / to hire (a car, a bike)', level: 'B1' },
  { inf: 'iscriversi', en: 'to enrol / to sign up', level: 'B1', part: 'iscritto' },
  { inf: 'proteggere', en: 'to protect', level: 'B1', part: 'protetto' },
  { inf: 'inquinare', en: 'to pollute', level: 'B1' },
  { inf: 'riciclare', en: 'to recycle', level: 'B1' },
  { inf: 'migliorare', en: 'to improve', level: 'B1' },
  { inf: 'risolvere', en: 'to solve', level: 'B1', part: 'risolto' },
  { inf: 'sembrare', en: 'to seem', level: 'B1', essere: true },
  { inf: 'aumentare', en: 'to increase', level: 'B1' },
  { inf: 'diminuire', en: 'to decrease', level: 'B1', isc: true },
  { inf: 'sognare', en: 'to dream', level: 'B1' },
  { inf: 'promettere', en: 'to promise', level: 'B1', part: 'promesso' },
  { inf: 'permettere', en: 'to allow', level: 'B1', part: 'permesso' },
  { inf: 'trasmettere', en: 'to broadcast', level: 'B1', part: 'trasmesso' },
  { inf: 'pubblicare', en: 'to publish', level: 'B1' },
  { inf: 'raccogliere', en: 'to collect / to pick', level: 'B1', pres: ['raccolgo', 'raccogli', 'raccoglie', 'raccogliamo', 'raccogliete', 'raccolgono'], part: 'raccolto' },
  { inf: 'occuparsi', en: 'to take care of / to deal with', level: 'B1' },
  { inf: 'innamorarsi', en: 'to fall in love', level: 'B1' },
  { inf: 'lasciarsi', en: 'to split up', level: 'B1' },
  { inf: 'fidarsi', en: 'to trust', level: 'B1' },
  { inf: 'rinnovare', en: 'to renew', level: 'B1' },
  { inf: 'compilare', en: 'to fill in (a form)', level: 'B1' },
  { inf: 'prescrivere', en: 'to prescribe', level: 'B1', part: 'prescritto' },
  { inf: 'guarire', en: 'to get better / to heal', level: 'B1', isc: true, essere: true },
  { inf: 'rimborsare', en: 'to refund', level: 'B1' },
  { inf: 'annullare', en: 'to cancel', level: 'B1' },
  { inf: 'recensire', en: 'to review (a book, a film)', level: 'B1', isc: true },
  { inf: 'commuovere', en: 'to move (emotionally)', level: 'B1', part: 'commosso' },
  { inf: 'partecipare', en: 'to take part', level: 'B1' },
  { inf: 'aiutarsi', en: 'to help each other', level: 'B1' },
  { inf: 'assaggiare', en: 'to taste', level: 'B1' },
  { inf: 'condividere', en: 'to share', level: 'B1', part: 'condiviso' },
  { inf: 'rispettare', en: 'to respect', level: 'B1' },
  { inf: 'richiamare', en: 'to call back', level: 'B1' },
  { inf: 'informarsi', en: 'to find out / to keep informed', level: 'B1' },
  { inf: 'mancare', en: 'to be missing / to miss', level: 'B1', essere: true },
  { inf: 'controllare', en: 'to check', level: 'B1' },
  { inf: 'smettere', en: 'to stop (doing)', level: 'B1', part: 'smesso' },
  { inf: 'fumare', en: 'to smoke', level: 'B1' },
];

export const VERB_MAP_IT: Record<string, VerbIt> = Object.fromEntries(VERBS_IT.map((v) => [v.inf, v]));
