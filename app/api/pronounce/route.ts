/**
 * GET /api/pronounce?word=hello
 *
 * Looks up the word in the CMU Pronouncing Dictionary, runs it through
 * the phoneme parser and syllable splitter, and returns a structured
 * response the client can render directly.
 *
 * cmu-pronouncing-dictionary v3 is an ESM package — loaded once via
 * dynamic import and cached for subsequent requests.
 */

import { NextRequest, NextResponse } from 'next/server';
import { parsePhonemes } from '@/lib/phonemeParser';
import { mapPhoneme } from '@/lib/ipaMapper';
import { splitIntoSyllables, stressPattern } from '@/lib/syllable';

// Cached dictionary — loaded on first request to avoid re-importing each call
let cmuDict: Record<string, string> | null = null;

async function getDictionary(): Promise<Record<string, string>> {
  if (!cmuDict) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mod = await import('cmu-pronouncing-dictionary' as any);
    cmuDict = (mod.default?.dictionary ?? mod.dictionary) as Record<string, string>;
  }
  return cmuDict;
}

export async function GET(request: NextRequest) {
  const word = request.nextUrl.searchParams.get('word')?.trim().toLowerCase();

  if (!word) {
    return NextResponse.json({ error: 'No word provided.' }, { status: 400 });
  }

  const dict = await getDictionary();

  // CMU dict stores alternate pronunciations as "word(1)", "word(2)" etc.
  // We always use the primary (no suffix).
  // Some entries have inline comments after "#" — strip those.
  const entry = dict[word];
  const raw = entry ? entry.split('#')[0].trim() : undefined;

  if (!raw || raw.length === 0) {
    return NextResponse.json(
      {
        error: 'not_found',
        message: `"${word}" is not in the dictionary. Try a simpler spelling, or check for typos.`,
      },
      { status: 404 }
    );
  }

  const phonemes = parsePhonemes(raw);
  const syllables = splitIntoSyllables(phonemes);
  const pattern = stressPattern(syllables);

  // Enrich phonemes with their human-readable mapping before sending
  const enrichedPhonemes = phonemes.map((p) => ({
    ...p,
    ...mapPhoneme(p.base),
  }));

  return NextResponse.json({
    word,
    raw,                       // e.g. "HH AH0 L OW1"
    phonemes: enrichedPhonemes,
    syllables,
    stressPattern: pattern,    // e.g. [0, 1]
  });
}
