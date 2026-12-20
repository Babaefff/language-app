import type { Tense } from '../data/types';
import { VERB_MAP_IT, VERBS_IT, type VerbIt } from '../data/verbs-it';

/** Italian conjugation. Tense ids are shared with Spanish; labels differ (see TENSES_IT). */
export const PERSONS_IT = ['io', 'tu', 'lui / lei / Lei', 'noi', 'voi', 'loro'];
export const IMP_PERSONS_IT = ['—', 'tu', '—', 'noi', 'voi', '—'];

export const TENSES_IT: { id: Tense; es: string; en: string; level: 'A1' | 'A2' | 'B1'; hint: string }[] = [
  { id: 'presente', es: 'Presente', en: 'Present', level: 'A1', hint: 'I speak / I am speaking' },
  { id: 'perfecto', es: 'Passato prossimo', en: 'Perfect (spoken past)', level: 'A2', hint: 'avere/essere + participle: I spoke / I have spoken' },
  { id: 'imperfecto', es: 'Imperfetto', en: 'Imperfect', level: 'A2', hint: 'Background / habit: I was speaking / I used to speak' },
  { id: 'imperativo', es: 'Imperativo', en: 'Imperative', level: 'A2', hint: 'Commands: speak!' },
  { id: 'futuro', es: 'Futuro semplice', en: 'Future', level: 'B1', hint: 'I will speak' },
  { id: 'condicional', es: 'Condizionale', en: 'Conditional', level: 'B1', hint: 'I would speak' },
  { id: 'subjuntivo', es: 'Congiuntivo presente', en: 'Present subjunctive', level: 'B1', hint: '(that) I speak — after penso che, voglio che, feelings' },
];

const END = {
  are: ['o', 'i', 'a', 'iamo', 'ate', 'ano'],
  ere: ['o', 'i', 'e', 'iamo', 'ete', 'ono'],
  ire: ['o', 'i', 'e', 'iamo', 'ite', 'ono'],
  isc: ['isco', 'isci', 'isce', 'iamo', 'ite', 'iscono'],
  imp: ['vo', 'vi', 'va', 'vamo', 'vate', 'vano'],
  fut: ['ò', 'ai', 'à', 'emo', 'ete', 'anno'],
  cond: ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero'],
};
const AVERE = ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'];
const ESSERE = ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'];
const REFL = ['mi', 'ti', 'si', 'ci', 'vi', 'si'];
const REFL_IMP = ['', 'ti', '', 'ci', 'vi', ''];

interface Parsed {
  def: VerbIt;
  reflexive: boolean;
  /** The verb without -si, as an infinitive: alzarsi → alzare. */
  base: string;
  group: 'are' | 'ere' | 'ire' | 'isc';
  stem: string;
}

function parse(def: VerbIt): Parsed {
  const reflexive = /rsi$/.test(def.inf);
  const base = reflexive ? def.inf.slice(0, -2) + 'e' : def.inf;
  const end = base.slice(-3);
  const group = end === 'are' ? 'are' : end === 'ere' ? 'ere' : def.isc ? 'isc' : 'ire';
  return { def, reflexive, base, group, stem: base.slice(0, -3) };
}

/** Spelling rules: cerc + i → cerchi (keeps the hard sound), mangi + iamo → mangiamo (no double i). */
function join(p: Parsed, stem: string, end: string): string {
  if (/(c|g)are$/.test(p.base) && /[cg]$/.test(stem) && /^[ei]/.test(end)) return stem + 'h' + end;
  if (/iare$/.test(p.base) && stem.endsWith('i') && end.startsWith('i')) return stem + end.slice(1);
  return stem + end;
}

function present(p: Parsed): string[] {
  if (p.def.pres) return p.def.pres;
  return END[p.group].map((e) => join(p, p.stem, e));
}

/** Imperfect: the infinitive without -re, plus -vo (parla-vo, prende-vo, dormi-vo). */
const impStem = (p: Parsed) => p.def.imp ?? p.base.slice(0, -2);
/** Future stem: -are becomes -er- (parler-), -ere / -ire drop the e (prender-, dormir-). */
function futStem(p: Parsed): string {
  if (p.def.fut) return p.def.fut;
  if (p.group === 'are') {
    if (/[cg]are$/.test(p.base)) return p.stem + 'her';
    if (/[cg]iare$/.test(p.base)) return p.stem.slice(0, -1) + 'er';
    return p.stem + 'er';
  }
  return p.base.slice(0, -1);
}

export function participleIt(def: VerbIt): string {
  if (def.part) return def.part;
  const p = parse(def);
  return p.stem + (p.group === 'are' ? 'ato' : p.group === 'ere' ? 'uto' : 'ito');
}

const usesEssere = (p: Parsed) => p.reflexive || !!p.def.essere;

function subjunctive(p: Parsed): string[] {
  if (p.def.subj) return p.def.subj;
  const pres = present(p);
  // io form without -o is the stem (vado → vad-, faccio → facci-, finisco → finisc-).
  const ioStem = pres[0].replace(/o$/, '');
  const regularAre = p.group === 'are' && !p.def.pres;
  const one = regularAre ? 'i' : 'a';
  const they = regularAre ? 'ino' : 'ano';
  const s = (e: string) => (regularAre ? join(p, ioStem, e) : ioStem.endsWith('i') && e.startsWith('i') ? ioStem + e.slice(1) : ioStem + e);
  const noi = pres[3];
  return [s(one), s(one), s(one), noi, noi.replace(/mo$/, 'te'), s(they)];
}

function simple(p: Parsed, tense: Tense): string[] | null {
  switch (tense) {
    case 'presente': return present(p);
    case 'imperfecto': return p.def.impFull ?? END.imp.map((e) => impStem(p) + e);
    case 'futuro': return END.fut.map((e) => futStem(p) + e);
    case 'condicional': return END.cond.map((e) => futStem(p) + e);
    case 'subjuntivo': return subjunctive(p);
    default: return null;
  }
}

export function conjugateIt(inf: string, tense: Tense): (string | null)[] {
  const def = VERB_MAP_IT[inf];
  if (!def) return [null, null, null, null, null, null];
  const p = parse(def);
  if (tense === 'perfecto') {
    const part = participleIt(def);
    return (usesEssere(p) ? ESSERE : AVERE).map((aux, i) => {
      // With essere the participle agrees: andato / andati (here the masculine form).
      const pp = usesEssere(p) && i >= 3 ? part.replace(/o$/, 'i') : part;
      return p.reflexive ? `${REFL[i]} ${aux} ${pp}` : `${aux} ${pp}`;
    });
  }
  if (tense === 'imperativo') {
    const pres = present(p);
    // tu: -are verbs end in -a (parla), the others take the tu present (prendi, dormi, finisci).
    const tu = p.group === 'are' && !p.def.pres ? join(p, p.stem, 'a') : pres[1];
    const [t, n, v] = p.def.imper ?? [tu, pres[3], pres[4]];
    // Reflexive: the pronoun is attached at the end (alzati, alziamoci, alzatevi).
    const r = (f: string | null, i: number) => (f && p.reflexive ? f + REFL_IMP[i] : f);
    return [null, r(t, 1), null, r(n, 3), r(v, 4), null];
  }
  const forms = simple(p, tense);
  if (!forms) return [null, null, null, null, null, null];
  return p.reflexive ? forms.map((f, i) => `${REFL[i]} ${f}`) : forms;
}

export interface FormPartsIt {
  pre: string;
  stem: string;
  ending: string;
  changed: boolean;
  post?: string;
}

/** Splits forms into stem + ending for the teaching tables. */
export function splitFormsIt(inf: string, tense: Tense): (FormPartsIt | null)[] {
  const def = VERB_MAP_IT[inf];
  const p = parse(def);
  return conjugateIt(inf, tense).map((full, i) => {
    if (!full) return null;
    if (tense === 'perfecto') {
      const words = full.split(' ');
      const part = words.pop()!;
      return { pre: words.join(' '), stem: part, ending: '', changed: !!def.part };
    }
    let pre = '';
    let form = full;
    if (p.reflexive && tense !== 'imperativo') {
      const m = /^(\S+) (.+)$/.exec(full)!;
      pre = m[1];
      form = m[2];
    }
    if (tense === 'imperativo') {
      const post = p.reflexive ? REFL_IMP[i] : '';
      const f = post && form.endsWith(post) ? form.slice(0, -post.length) : form;
      return { pre: '', stem: f, ending: '', changed: !!def.imper, ...(post ? { post } : {}) };
    }
    const ends: Record<string, string[]> = {
      presente: END[p.group], imperfecto: END.imp, futuro: END.fut, condicional: END.cond,
      subjuntivo: p.group === 'are' ? ['i', 'i', 'i', 'iamo', 'iate', 'ino'] : ['a', 'a', 'a', 'iamo', 'iate', 'ano'],
    };
    const regular: Record<string, string> = {
      presente: p.group === 'isc' ? p.stem : p.stem, imperfecto: impStem(p), futuro: futStem(p), condicional: futStem(p), subjuntivo: p.stem,
    };
    const e0 = ends[tense]?.[i] ?? '';
    // -iare verbs lose the ending's first i (mangi-amo); irregular forms may end differently.
    const candidates = [e0, e0.slice(1), 'o', 'i', 'a', 'e', 'no', ''].filter((c, k, a) => a.indexOf(c) === k);
    const e = candidates.find((c) => c && form.endsWith(c) && form.length > c.length) ?? '';
    const stem = form.slice(0, form.length - e.length);
    const regStem = regular[tense] ?? stem;
    const irregular = !!(def.pres || def.subj || def.fut || def.imp || def.impFull);
    return { pre, stem, ending: e, changed: irregular && !stem.startsWith(regStem.replace(/h$/, '')) };
  });
}

/** Gerundio: -are → -ando, others → -endo (fare → facendo from the old stem face-). */
export function gerundIt(def: VerbIt): string {
  const p = parse(def);
  return def.imp ? def.imp + 'ndo' : p.group === 'are' ? p.stem + 'ando' : p.stem + 'endo';
}

export function allFormsIt(): { inf: string; tense: Tense | 'gerundio'; person: number; form: string }[] {
  const out: { inf: string; tense: Tense | 'gerundio'; person: number; form: string }[] = [];
  for (const v of VERBS_IT) {
    out.push({ inf: v.inf, tense: 'gerundio', person: -1, form: gerundIt(v) });
    for (const t of TENSES_IT) {
      conjugateIt(v.inf, t.id).forEach((f, person) => {
        if (!f) return;
        if (!f.includes(' ')) out.push({ inf: v.inf, tense: t.id, person, form: f });
        // Reflexive: "mi alzo" → also alzo, so the bare form can be looked up.
        else if (t.id !== 'perfecto' && /^(mi|ti|si|ci|vi) \S+$/.test(f)) out.push({ inf: v.inf, tense: t.id, person, form: f.split(' ')[1] });
      });
    }
  }
  return out;
}
