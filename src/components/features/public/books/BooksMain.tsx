'use client';

import { useState } from 'react';
import BookList from './BookList';
import type { BookListResponse } from '@/types/api/public/books';

type TabKey = 'recent' | 'recommended';

const TABS: { key: TabKey; label: string; emptyMessage: string }[] = [
  {
    key: 'recent',
    label: '最近読んだ書籍',
    emptyMessage: '登録された書籍はまだありません。',
  },
  {
    key: 'recommended',
    label: 'おすすめ書籍',
    emptyMessage: 'おすすめ書籍はまだありません。',
  },
];

type Props = BookListResponse;

function BooksMain({ recent, recommended }: Props) {
  const [activeTab, setActiveTab] = useState<TabKey>('recent');
  const books = { recent, recommended };
  const current = TABS.find((tab) => tab.key === activeTab) ?? TABS[0];

  // WAI-ARIA のタブの作法: 左右の矢印キーで隣のタブへ移り、選択とフォーカスを移す
  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const index = TABS.findIndex((tab) => tab.key === activeTab);
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const next = TABS[(index + step + TABS.length) % TABS.length];
    setActiveTab(next.key);
    document.getElementById(`books-tab-${next.key}`)?.focus();
  };

  return (
    <div className="min-h-[70vh] w-full max-w-[880px] mx-auto flex flex-col">
      <h1 className="text-2xl lg:text-4xl font-bold text-center font-sub-logo">
        Books
      </h1>
      <div
        role="tablist"
        aria-label="書籍の一覧"
        className="flex justify-center gap-8 mt-8 mb-10 border-b border-gray-200"
      >
        {TABS.map((tab) => {
          const selected = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              id={`books-tab-${tab.key}`}
              aria-selected={selected}
              aria-controls="books-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab.key)}
              onKeyDown={handleKeyDown}
              className={`-mb-px cursor-pointer border-b-2 px-1 py-2 text-sm font-sub-logo tracking-[0.02em] transition-colors duration-200 ${
                selected
                  ? 'border-[#252525] font-bold text-[#252525]'
                  : 'border-transparent text-gray-500 hover:text-[#252525]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id="books-panel"
        aria-labelledby={`books-tab-${activeTab}`}
      >
        <BookList
          key={activeTab}
          books={books[activeTab]}
          emptyMessage={current.emptyMessage}
        />
      </div>
    </div>
  );
}

export default BooksMain;
