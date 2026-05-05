'use client';

import { useState } from 'react';
import { InputBox } from '@/components/InputBox';
import { PhonemeBlock } from '@/components/PhonemeBlock';
import { StressVisualizer } from '@/components/StressVisualizer';
import { SyllableSplitter } from '@/components/SyllableSplitter';

// ----- Types ---------------------------------------------------------------

interface EnrichedPhoneme {
  raw: string;
  base: string;
  stress: number;
  isVowel: boolean;
  label: string;
  hint: string;
}

interface SyllableResult {
  label: string;
  stress: number;
}

interface PronunciationResult {
  word: string;
  raw: string;
  phonemes: EnrichedPhoneme[];
  syllables: SyllableResult[];
  stressPattern: number[];
}

// ----- Main page -----------------------------------------------------------

export default function Home() {
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLookup(word: string) {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(`/api/pronounce?word=${encodeURIComponent(word)}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.message ?? 'Something went wrong.');
      } else {
        setResult(data);
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center px-6 py-16 gap-12">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Pronunciation Visualizer
        </h1>
        <p className="text-gray-500 text-base max-w-md">
          See how any English word is built — phoneme by phoneme, syllable by
          syllable — without relying on sound.
        </p>
      </div>

      {/* ── Input ──────────────────────────────────────────────────────── */}
      <InputBox onSubmit={handleLookup} loading={loading} />

      {/* ── Error ──────────────────────────────────────────────────────── */}
      {error && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-6 py-4 text-amber-800 max-w-lg text-center">
          {error}
        </div>
      )}

      {/* ── Result ─────────────────────────────────────────────────────── */}
      {result && (
        <div className="flex flex-col items-center gap-8 w-full max-w-2xl">

          {/* Word */}
          <h2 className="text-5xl font-light tracking-tight text-gray-800">
            {result.word}
          </h2>

          {/* Syllable breakdown */}
          <section className="flex flex-col items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
              Syllables
            </span>
            <SyllableSplitter syllables={result.syllables} />
          </section>

          {/* Stress pattern */}
          <section className="flex flex-col items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
              Stress pattern
            </span>
            <StressVisualizer pattern={result.stressPattern} />
            <div className="flex gap-6 text-xs text-gray-400">
              <span><span className="text-blue-500">●</span> primary</span>
              <span><span className="text-blue-300">◎</span> secondary</span>
              <span><span className="text-gray-300">○</span> unstressed</span>
            </div>
          </section>

          {/* Phoneme blocks */}
          <section className="flex flex-col items-center gap-3 w-full">
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
              Phonemes
            </span>
            <div className="flex flex-wrap justify-center gap-2">
              {result.phonemes.map((p, i) => (
                <PhonemeBlock key={i} {...p} />
              ))}
            </div>
          </section>

          {/* Raw ARPABET — for transparency / power users */}
          <p className="text-xs text-gray-300 font-mono">
            {result.raw}
          </p>

        </div>
      )}

      {/* ── Empty state ────────────────────────────────────────────────── */}
      {!result && !error && !loading && (
        <div className="text-center text-gray-300 space-y-2 mt-8">
          <p className="text-4xl">🔤</p>
          <p className="text-sm">Try: <em>hello</em>, <em>schwannoma</em>, <em>fourier</em></p>
        </div>
      )}

    </main>
  );
}
