/**
 * phonemeParser.ts
 * Parses ARPABET phoneme strings from the CMU Pronouncing Dictionary
 * into structured data the rest of the app can work with.
 *
 * ARPABET stress markers (on vowels only):
 *   0 = unstressed
 *   1 = primary stress
 *   2 = secondary stress
 */

const VOWEL_SET = new Set([
  'AA', 'AE', 'AH', 'AO', 'AW', 'AY',
  'EH', 'ER', 'EY',
  'IH', 'IY',
  'OW', 'OY',
  'UH', 'UW',
]);

export interface PhonemeData {
  raw: string;      // e.g. "AH0"
  base: string;     // e.g. "AH"  (stress digit stripped)
  stress: number;   // 0 | 1 | 2 for vowels; -1 for consonants
  isVowel: boolean;
}

/** Strip trailing stress digit from an ARPABET symbol. */
export function stripStress(phoneme: string): string {
  return phoneme.replace(/[012]$/, '');
}

/** Extract stress level; returns -1 for consonants (no digit). */
export function getStress(phoneme: string): number {
  const m = phoneme.match(/([012])$/);
  return m ? parseInt(m[1], 10) : -1;
}

export function isVowelBase(base: string): boolean {
  return VOWEL_SET.has(base);
}

/**
 * Convert a raw CMU phoneme string (e.g. "HH AH0 L OW1")
 * into an array of structured PhonemeData objects.
 */
export function parsePhonemes(phonemeStr: string): PhonemeData[] {
  return phonemeStr.trim().split(/\s+/).map((raw) => {
    const base = stripStress(raw);
    const stress = getStress(raw);
    const isVowel = isVowelBase(base);
    return { raw, base, stress, isVowel };
  });
}
