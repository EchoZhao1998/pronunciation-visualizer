'use client';

interface Props {
  onSubmit: (word: string) => void;
  loading: boolean;
}

export function InputBox({ onSubmit, loading }: Props) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const word = (form.elements.namedItem('word') as HTMLInputElement).value.trim();
    if (word) onSubmit(word);
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-lg">
      <input
        name="word"
        type="text"
        placeholder="Type a word… e.g. schwannoma"
        autoComplete="off"
        spellCheck={false}
        className="flex-1 rounded-xl border border-gray-200 bg-white px-5 py-3 text-lg
                   shadow-sm placeholder:text-gray-400 focus:outline-none
                   focus:ring-2 focus:ring-blue-400 transition"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-blue-500 px-6 py-3 text-white font-semibold
                   shadow-sm hover:bg-blue-600 active:bg-blue-700 disabled:opacity-50
                   transition"
      >
        {loading ? '…' : '→'}
      </button>
    </form>
  );
}
