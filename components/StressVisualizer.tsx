/**
 * StressVisualizer
 * Renders a row of circles that show the stress pattern of a word.
 *
 *   ●  primary stress   (stress = 1)
 *   ◎  secondary stress (stress = 2)
 *   ○  unstressed       (stress = 0)
 */

interface Props {
  pattern: number[];  // e.g. [0, 1, 0]
}

function StressDot({ level }: { level: number }) {
  if (level === 1) {
    return (
      <span title="Primary stress" className="text-blue-500 text-3xl leading-none select-none">
        ●
      </span>
    );
  }
  if (level === 2) {
    return (
      <span title="Secondary stress" className="text-blue-300 text-2xl leading-none select-none">
        ◎
      </span>
    );
  }
  return (
    <span title="Unstressed" className="text-gray-300 text-3xl leading-none select-none">
      ○
    </span>
  );
}

export function StressVisualizer({ pattern }: Props) {
  if (pattern.length === 0) return null;

  return (
    <div className="flex items-center gap-4">
      {pattern.map((level, i) => (
        <StressDot key={i} level={level} />
      ))}
    </div>
  );
}
