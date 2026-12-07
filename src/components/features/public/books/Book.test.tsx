import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Book from '@/components/features/public/books/Book';
import type { PublicBook } from '@/types/api/public/books';

// jsdom に無い IntersectionObserver を framer-motion の whileInView 用にスタブする
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', IntersectionObserverStub);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const makeBook = (overrides: Partial<PublicBook>): PublicBook => ({
  book_id: 1,
  title: 'サンプル書籍',
  author: '著者A',
  cover_url: 'https://example.com/cover.webp',
  comment: 'ひと言感想',
  is_recommended: false,
  sort_order: 0,
  tags: [{ tag_id: 1, name: 'TypeScript', slug: 'typescript' }],
  ...overrides,
});

describe('Book', () => {
  it('表紙があれば書名を alt にした画像を表示する', () => {
    render(<Book book={makeBook({})} reverse={false} />);

    expect(screen.getByRole('img', { name: 'サンプル書籍' })).toHaveAttribute(
      'src',
      'https://example.com/cover.webp'
    );
  });

  it('表紙がなければ画像を出さず、プレースホルダに書名を表示する', () => {
    render(<Book book={makeBook({ cover_url: null })} reverse={false} />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    // プレースホルダと見出しの2か所に書名が出る
    expect(screen.getAllByText('サンプル書籍')).toHaveLength(2);
  });

  it('著者・感想・タグを表示する', () => {
    render(<Book book={makeBook({})} reverse={false} />);

    expect(screen.getByText('著者A')).toBeInTheDocument();
    expect(screen.getByText('ひと言感想')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
  });

  it('感想がなければ感想を表示しない', () => {
    render(<Book book={makeBook({ comment: null })} reverse={false} />);

    expect(screen.queryByText('ひと言感想')).not.toBeInTheDocument();
  });
});
