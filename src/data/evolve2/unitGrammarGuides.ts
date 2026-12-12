import type { UnitGrammarGuide } from '../../types/book';
import { GRAMMAR_UNITS_1_TO_6 } from './grammarUnits1to6';
import { GRAMMAR_UNITS_7_TO_12 } from './grammarUnits7to12';

export const EVOLVE2_UNIT_GRAMMAR_GUIDES: Record<number, UnitGrammarGuide> = {
  ...GRAMMAR_UNITS_1_TO_6,
  ...GRAMMAR_UNITS_7_TO_12,
};
