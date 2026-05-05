/**
 * PhonemeBlock
 * Renders a single phoneme as a visual chip.
 *
 * Vowels:
 *   – Primary stress (1)   → solid blue, larger
 *   – Secondary stress (2) → medium blue
 *   – Unstressed (0)       → light blue
 *
 * Consonants: neutral gray chip.
 *
 * Hovering shows the example-word hint as a tooltip.
 */

interface Props {
  raw: string;       // e.g. "AH0"
  base: string;      // e.g. "AH"
  label: string;     // e.g. "uh"
  hint: string;      // e.g. 'as in "but"'
  stress: number;    // -1 for consonants; 0/1/2 for vowels
  isVowel: boolean;
}

export function PhonemeBlock({ raw, base, label, hint, stress, isVowel }: Props) {
  const chipClass = isVowel
    ? stress === 1
      ? 'bg-blue-500 text-white ring-2 ring-blue-400 scale-105'
      : stress === 2
      ? 'bg-blue-300 text-blue-900'
      : 'bg-blue-100 text-blue-700'
    : 'bg-gray-100 text-gray-600';

  return (
    <div
      title={hint}
      className={`
        relative flex flex-col items-center gap-0.5 rounded-xl px-3 py-2
        min-w-[48px] cursor-default select-none shadow-sm transition-transform
        ${chipClass}
      `}
    >
      {/* ARPABET code — small, muted */}
      <span className="text-[10px] font-mono opacity-50 leading-none">{raw}</span>

      {/* Human-readable label — the main content */}
      <span className="text-xl font-bold leading-none tracking-tight">{label}</span>

      {/* Tooltip rendered natively via `title` attr above — good enough for MVP */}
    </div>
  );
}
