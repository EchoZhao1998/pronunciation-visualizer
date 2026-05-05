/**
 * ipaMapper.ts
 * Maps ARPABET phoneme bases → human-readable labels and example hints.
 *
 * This is the core innovation layer: making phoneme structure legible
 * without requiring the user to hear the sounds.
 */

export type PhonemeType = 'vowel' | 'consonant';

export interface PhonemeMapping {
  label: string;       // short readable label, e.g. "uh", "sh"
  hint: string;        // example word hint, e.g. 'as in "but"'
  type: PhonemeType;
}

export const ARPABET_MAP: Record<string, PhonemeMapping> = {
  // ── Vowels ────────────────────────────────────────────────────────────
  AA:  { label: 'ah',  hint: 'as in "f·ah·ther"',   type: 'vowel' },
  AE:  { label: 'a',   hint: 'as in "c·a·t"',        type: 'vowel' },
  AH:  { label: 'uh',  hint: 'as in "b·u·t" / schwa',type: 'vowel' },
  AO:  { label: 'aw',  hint: 'as in "th·ough·t"',    type: 'vowel' },
  AW:  { label: 'ow',  hint: 'as in "c·ow"',         type: 'vowel' },
  AY:  { label: 'eye', hint: 'as in "m·y"',          type: 'vowel' },
  EH:  { label: 'eh',  hint: 'as in "b·e·d"',        type: 'vowel' },
  ER:  { label: 'ur',  hint: 'as in "b·ir·d"',       type: 'vowel' },
  EY:  { label: 'ay',  hint: 'as in "d·ay"',         type: 'vowel' },
  IH:  { label: 'ih',  hint: 'as in "b·i·t"',        type: 'vowel' },
  IY:  { label: 'ee',  hint: 'as in "s·ee"',         type: 'vowel' },
  OW:  { label: 'oh',  hint: 'as in "g·o"',          type: 'vowel' },
  OY:  { label: 'oy',  hint: 'as in "b·oy"',         type: 'vowel' },
  UH:  { label: 'oo',  hint: 'as in "b·oo·k"',       type: 'vowel' },
  UW:  { label: 'oo',  hint: 'as in "f·oo·d"',       type: 'vowel' },

  // ── Consonants ────────────────────────────────────────────────────────
  B:   { label: 'b',   hint: 'as in "·b·ed"',        type: 'consonant' },
  CH:  { label: 'ch',  hint: 'as in "·ch·air"',      type: 'consonant' },
  D:   { label: 'd',   hint: 'as in "·d·og"',        type: 'consonant' },
  DH:  { label: 'th',  hint: 'as in "·th·e" (voiced)',type: 'consonant' },
  F:   { label: 'f',   hint: 'as in "·f·ood"',       type: 'consonant' },
  G:   { label: 'g',   hint: 'as in "·g·o"',         type: 'consonant' },
  HH:  { label: 'h',   hint: 'as in "·h·at"',        type: 'consonant' },
  JH:  { label: 'j',   hint: 'as in "·j·ump"',       type: 'consonant' },
  K:   { label: 'k',   hint: 'as in "·k·ey"',        type: 'consonant' },
  L:   { label: 'l',   hint: 'as in "·l·eg"',        type: 'consonant' },
  M:   { label: 'm',   hint: 'as in "·m·an"',        type: 'consonant' },
  N:   { label: 'n',   hint: 'as in "·n·o"',         type: 'consonant' },
  NG:  { label: 'ng',  hint: 'as in "si·ng"',        type: 'consonant' },
  P:   { label: 'p',   hint: 'as in "·p·an"',        type: 'consonant' },
  R:   { label: 'r',   hint: 'as in "·r·ed"',        type: 'consonant' },
  S:   { label: 's',   hint: 'as in "·s·un"',        type: 'consonant' },
  SH:  { label: 'sh',  hint: 'as in "·sh·ip"',       type: 'consonant' },
  T:   { label: 't',   hint: 'as in "·t·op"',        type: 'consonant' },
  TH:  { label: 'th',  hint: 'as in "·th·ink" (unvoiced)', type: 'consonant' },
  V:   { label: 'v',   hint: 'as in "·v·an"',        type: 'consonant' },
  W:   { label: 'w',   hint: 'as in "·w·et"',        type: 'consonant' },
  Y:   { label: 'y',   hint: 'as in "·y·es"',        type: 'consonant' },
  Z:   { label: 'z',   hint: 'as in "·z·oo"',        type: 'consonant' },
  ZH:  { label: 'zh',  hint: 'as in "mea·s·ure"',    type: 'consonant' },
};

/** Look up a phoneme base; falls back gracefully for unknowns. */
export function mapPhoneme(base: string): PhonemeMapping {
  return (
    ARPABET_MAP[base] ?? {
      label: base.toLowerCase(),
      hint: '',
      type: 'consonant',
    }
  );
}
