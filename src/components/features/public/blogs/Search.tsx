'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

type Props = {
  keyword: string | null;
};

const buildUrl = (keyword: string) =>
  keyword ? `/blogs?${new URLSearchParams({ keyword }).toString()}` : '/blogs';

export default function Search({ keyword }: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const current = keyword ?? '';
  const [value, setValue] = useState(current);

  const navigate = (next: string) => {
    if (next === current) return;
    router.push(buildUrl(next));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate(value.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Escape') return;
    // search 型の入力欄は Esc で中身を消す既定の動きがあるため止める
    e.preventDefault();
    setValue(current);
    e.currentTarget.blur();
  };

  const handleClear = () => {
    setValue('');
    inputRef.current?.focus();
    navigate('');
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex items-center gap-2 lg:w-70 w-full h-9 px-3 rounded-lg bg-neutral-100 transition-all duration-200 focus-within:bg-white focus-within:ring-1 focus-within:ring-black/25"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        aria-hidden="true"
        className="w-4 h-4 shrink-0 text-gray-500"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        ref={inputRef}
        type="search"
        placeholder="記事を検索"
        aria-label="記事を検索"
        autoComplete="off"
        className="flex-1 min-w-0 h-full bg-transparent text-sm outline-none border-none placeholder:text-gray-400 [&::-webkit-search-cancel-button]:hidden"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      {value && (
        <button
          type="button"
          aria-label="キーワードを消す"
          className="flex items-center justify-center text-gray-500 opacity-70 hover:opacity-100 cursor-pointer transition-opacity"
          onClick={handleClear}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            aria-hidden="true"
            className="w-3.5 h-3.5"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </form>
  );
}
