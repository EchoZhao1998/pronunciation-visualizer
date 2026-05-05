/**
 * syllable.ts
 * Groups a flat array of PhonemeData into syllables.
 *
 * Algorithm (onset-first, MVP-grade):
 *   – Accumulate consonants in `current`.
 *   – When a vowel is reached, close the syllable (consonants + vowel).
 *   – Any trailing consonants after the last vowel attach to the final syllable.
 *
 * This follows the Maximum Onset Principle closely enough for the MVP.
 * Edge cases (e.g. complex clusters) are acceptable for now.
 */

import { PhonemeData } from './phonemeParser';
import { mapPhoneme } from './ipaMapper';

export interface Syllable {
  phonemes: PhonemeData[];
  stress: number;   // 0=unstressed, 1=primary, 2=secondary
  label: string;    // human-readable concatenation, e.g. "huh", "loh"
}

function buildLabel(phonemes: PhonemeData[]): string {
  return phonemes.map((p) => mapPhoneme(p.base).label).join('');
}

export function splitIntoSyllables(phonemes: PhonemeData[]): Syllable[] {
  const syllables: Syllable[] = [];
  let current: PhonemeData[] = [];

  for (const p of phonemes) {
    current.push(p);

    if (p.isVowel) {
      syllables.push({
        phonemes: [...current],
        stress: p.stress,
        label: buildLabel(current),
      });
      current = [];
    }
  }

  // Attach trailing consonants (word-final coda) to the last syllable
  if (current.length > 0) {
    if (syllables.length > 0) {
      const last = syllables[syllables.length - 1];
      const merged = [...last.phonemes, ...current];
      syllables[syllables.length - 1] = {
        ...last,
        phonemes: merged,
        label: buildLabel(merged),
      };
    } else {
      // All-consonant word (rare, e.g. acronyms not in dict)
      syllables.push({ phonemes: current, stress: 0, label: buildLabel(current) });
    }
  }

  return syllables;
}

/** Returns just the stress numbers, e.g. [0, 1, 0] */
export function stressPattern(syllables: Syllable[]): number[] {
  return syllables.map((s) => s.stress);
}
