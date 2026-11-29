import type { LangContent } from './content';
import { PHRASES_IT } from './phrases/it';
import { SMALL_IT } from './small/it';
import { IT_UNITS, IT_UNIT_LESSONS } from './it/units';
import { GRAMMAR_IT } from './it/grammar';
import { READINGS_IT, SONGS_IT } from './it/readings';
import { EXAMS_IT } from './it/exams';
// Italian examples register their English and "why" as the units and grammar above load.
import { IT_TRANSLATIONS, IT_WHY } from './it/registry';

/** Italian: A1 complete; A2 and B1 follow. */
export const CONTENT: LangContent = {
  units: IT_UNITS, unitLessons: IT_UNIT_LESSONS, grammar: GRAMMAR_IT,
  readings: READINGS_IT, songs: SONGS_IT, exams: EXAMS_IT, translations: IT_TRANSLATIONS, smallWords: SMALL_IT, phrases: PHRASES_IT, why: IT_WHY,
};
