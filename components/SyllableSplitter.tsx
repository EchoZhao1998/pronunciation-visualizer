/**
 * SyllableSplitter
 * Renders the word broken into syllables with stress-aware styling.
 *
 * Example: "hello" → huh · LOH
 * (primary-stressed syllable is capitalised and coloured)
 */

interface Syllable {
  label: string;
  stress: number;
}

interface Props {
  syllables: Syllable[];
}

export function SyllableSplitter({ syllables }: Props) {
  if (syllables.length === 0) return null;

  return (
    <div className="flex items-center gap-1 flex-wrap justify-center">
      {syllables.map((syl, i) => {
        const isPrimary = syl.stress === 1;
        const isSecondary = syl.stress === 2;

        const textClass = isPrimary
          ? 'text-blue-600 font-bold text-3xl'
          : isSecondary
          ? 'text-blue-400 font-semibold text-2xl'
          : 'text-gray-400 font-medium text-2xl';

        const display = isPrimary
          ? syl.label.toUpperCase()
          : syl.label;

        return (
          <span key={i} className="flex items-center gap-1">
            <span className={`${textClass} tracking-wide`}>{display}</span>
            {i < syllables.length - 1 && (
              <span className="text-gray-300 text-2xl mx-1 select-none">·</span>
            )}
          </span>
        );
      })}
    </div>
  );
}
