/** Italian small words and forms not in the word lists, so every word in a sentence can be tapped. */
export const SMALL_IT: Record<string, string> = {
  // Articles
  il: 'the', lo: 'the / it', la: 'the / her / it', "l'": 'the', i: 'the (plural)', gli: 'the (plural) / to him / to them', le: 'the (plural) / to her',
  un: 'a / an', uno: 'a / an / one', una: 'a / an / one', "un'": 'a / an',
  // Prepositions and joined forms
  a: 'to / at / in', in: 'in / to / by', di: 'of / from', da: 'from / at someone’s / since', su: 'on / up', per: 'for / to', con: 'with', tra: 'between / in (time)', fra: 'between / in (time)',
  al: 'to the / at the (a + il)', allo: 'to the (a + lo)', alla: 'to the / at the (a + la)', "all'": 'to the / at the (a + l’)', ai: 'to the (a + i)', agli: 'to the (a + gli)', alle: 'to the / at (a + le)',
  nel: 'in the (in + il)', nello: 'in the (in + lo)', nella: 'in the (in + la)', "nell'": 'in the (in + l’)', nei: 'in the (in + i)', negli: 'in the (in + gli)', nelle: 'in the (in + le)',
  del: 'of the / some (di + il)', dello: 'of the / some (di + lo)', della: 'of the / some (di + la)', "dell'": 'of the (di + l’)', dei: 'of the / some (di + i)', degli: 'of the (di + gli)', delle: 'of the / some (di + le)',
  dal: 'from the (da + il)', dallo: 'from the (da + lo)', dalla: 'from the (da + la)', "dall'": 'from the (da + l’)', dai: 'from the (da + i) / come on', dalle: 'from the (da + le)',
  sul: 'on the (su + il)', sulla: 'on the (su + la)', "d'": 'of (di)',
  // Pronouns
  io: 'I', tu: 'you', lui: 'he / him', lei: 'she / her', 'Lei': 'you (formal)', noi: 'we / us', voi: 'you (plural)', loro: 'they / them',
  mi: 'me / myself / to me', ti: 'you / yourself / to you', si: 'himself / herself / oneself', ci: 'us / ourselves / there', vi: 'you / yourselves',
  me: 'me', te: 'you', sé: 'himself / herself', ne: 'of it / some',
  // Possessives
  mio: 'my', mia: 'my', miei: 'my (plural)', mie: 'my (plural)', tuo: 'your', tua: 'your', tuoi: 'your (plural)', tue: 'your (plural)',
  suo: 'his / her / your (formal)', sua: 'his / her / your (formal)', suoi: 'his / her (plural)', sue: 'his / her (plural)', nostro: 'our', nostra: 'our', nostri: 'our (plural)', vostro: 'your (plural)', vostra: 'your (plural)',
  // Little words
  non: 'not', che: 'that / what / who / than', cosa: 'what / thing', più: 'more / most', meno: 'less / minus', troppo: 'too / too much', poco: 'little / not much',
  "po'": 'a bit (un po’ = a little)', questo: 'this', questa: 'this', questi: 'these', queste: 'these', quello: 'that', quella: 'that', ancora: 'still / again / yet',
  già: 'already', sempre: 'always', mai: 'never / ever', oppure: 'or', se: 'if', quindi: 'so / therefore', stasera: 'tonight / this evening', stamattina: 'this morning',
  "c'è": 'there is', "c'": 'there (c’è = there is)', "dov'è": 'where is', "com'è": 'what is … like / how is', "cos'è": 'what is',
  "vent'anni": 'twenty years (old)', "d'acqua": 'of water', "un'altra": 'another (one)',
  // Forms and words used before their own lesson
  ho: 'I have', hai: 'you have', ha: 'has', è: 'is', sono: 'I am / they are', sei: 'you are / six', siamo: 'we are', siete: 'you are (plural)',
  sto: 'I am (stare: how I am)', stai: 'you are (stare: how you are)', sta: 'is (stare)', vado: 'I go', vai: 'you go', va: 'goes',
  faccio: 'I do / I make', fai: 'you do', fa: 'does / makes (fa caldo = it’s hot) / ago (due anni fa)', piace: 'pleases (mi piace = I like)', piacciono: 'please (mi piacciono = I like, several things)',
  chiamo: 'call (mi chiamo = my name is)', chiami: 'call (ti chiami = your name is)', chiama: 'calls / is called', può: 'can (you, formal) / he can', significa: 'means',
  dice: 'says (come si dice = how do you say)', vorrei: 'I would like', parte: 'leaves (partire)', arriva: 'arrives', costa: 'costs', costano: 'cost (plural)',
  mele: 'apples', ragazza: 'girl', ragazze: 'girls', ragazzo: 'boy', ragazzi: 'boys / young people', amica: 'friend (female)', amico: 'friend', amici: 'friends', persone: 'people',
  // Names and places
  marco: 'Marco (name)', anna: 'Anna (name)', paolo: 'Paolo (name)', luca: 'Luca (name)', giulia: 'Giulia (name)', sara: 'Sara (name)', maria: 'Maria (name)',
  roma: 'Rome', milano: 'Milan', napoli: 'Naples', firenze: 'Florence', venezia: 'Venice', torino: 'Turin', bologna: 'Bologna', londra: 'London',
  spaghetti: 'spaghetti', yoga: 'yoga', book: '“book” (the English word)',
  // Parts of multi-word items in the lessons
  anni: 'years (ho … anni = I am … years old)', solito: 'usual (di solito = usually)', destra: 'right (a destra = on the right)', sinistra: 'left (a sinistra = on the left)',
  fine: 'end (il fine settimana = the weekend)', settimana: 'week', caldo: 'hot / heat (fa caldo = it’s hot)', freddo: 'cold (fa freddo = it’s cold)', favore: 'favour (per favore = please)',
  nere: 'black (feminine plural)', mal: 'bad (mal di testa = headache)', ore: 'hours / o’clock', mezza: 'half (e mezza = half past)', quarto: 'quarter',
  ritardo: 'delay (in ritardo = late)',
  // B1
  temperature: 'temperatures', problema: 'problem', raccolta: 'collection (raccolta differenziata = recycling)', differenziata: 'sorted (raccolta differenziata = recycling)',
  dispiace: 'displeases (mi dispiace = I’m sorry; ti dispiace? = do you mind?)', posto: 'place (al posto tuo = if I were you)', idea: 'idea', ragione: 'reason (avere ragione = to be right)',
  lungo: 'long', lunga: 'long', vantaggi: 'advantages', importante: 'important', anticipo: 'advance (con anticipo = in advance)', biblioteca: 'library', ad: 'to / at (a before a vowel)',
  voce: 'voice (ad alta voce = loudly)', locali: 'places / premises (locali pubblici = public places)', pubblici: 'public', meglio: 'better', momento: 'moment', vacanza: 'holiday',
  persona: 'person', cui: 'which / whom (after a preposition)', glielo: 'it to him / it to her', gliela: 'it to him / it to her', ve: 'to you (plural, before lo / la)',
  diretta: 'live (in diretta)', sui: 'on the (su + i)', storia: 'story / history', "d'identità": 'of identity (carta d’identità = ID card)', firma: 'signature', codice: 'code (codice fiscale = tax code)',
  fiscale: 'tax (adj.)', volo: 'flight', lenta: 'slow', principale: 'main', cibo: 'food', vita: 'life', quartiere: 'neighbourhood', tipici: 'typical', cannoli: 'cannoli (Sicilian pastries)',
  solo: 'only / alone', stagione: 'season (di stagione = in season)', mondo: 'world', toscana: 'Tuscany', figurati: 'not at all / don’t mention it', vestiti: 'clothes',
  avessi: 'I had (se avessi = if I had)', fossi: 'I were (se fossi = if I were)', potessi: 'I could (se potessi = if I could)', vincessi: 'you won (se vincessi = if you won)',
  // A2
  scorsa: 'last (la settimana scorsa)', scorso: 'last (il mese scorso)', tornati: 'came back (plural)', uscita: 'gone out (a woman)', restati: 'stayed (plural)', campagna: 'countryside',
  ogni: 'every', buonissima: 'very good', buonissimo: 'very good', rex: 'Rex (a dog’s name)', temporale: 'storm', delfino: 'dolphin', economia: 'economics', "quest'": 'this (before a vowel)',
  "quest'azienda": 'this company', fuori: 'outside / out', li: 'them (masculine)', comprati: 'bought (plural)', comprata: 'bought (feminine)', giorno: 'day', giorni: 'days', passeggiata: 'walk (fare una passeggiata = to go for a walk)',
  azzurro: 'light blue / sky blue', chilometri: 'kilometres', stare: 'to stay / to be (stare per = to be about to)', forma: 'shape (in forma = fit)', peccato: 'shame (che peccato = what a shame)',
  etti: 'hundreds of grams (due etti = 200 g)', mezzo: 'half', basta: 'enough (basta così = that’s all)', 'così': 'so / like this', numero: 'number', carta: 'card / paper', mese: 'month',
  giappone: 'Japan', fronte: 'front (di fronte a = opposite)', cani: 'dogs', partire: 'to leave', sicilia: 'Sicily', volte: 'times (tre volte = three times)', orario: 'timetable (in orario = on time)', lavorare: 'to work', presto: 'soon / early (a presto = see you soon)',
};
