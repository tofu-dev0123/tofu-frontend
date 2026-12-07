import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BooksMain from '@/components/features/public/books/BooksMain';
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
  tags: [],
  ...overrides,
});

const recent = [
  makeBook({ book_id: 1, title: '最近の本1' }),
  makeBook({ book_id: 2, title: '最近の本2' }),
];
const recommended = [
  makeBook({ book_id: 3, title: 'おすすめの本', is_recommended: true }),
];

describe('BooksMain', () => {
  it('最初は最近読んだ書籍のタブを選択して表示する', () => {
    render(<BooksMain recent={recent} recommended={recommended} />);

    expect(screen.getByRole('tab', { name: '最近読んだ書籍' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(screen.getByText('最近の本1')).toBeInTheDocument();
    expect(screen.getByText('最近の本2')).toBeInTheDocument();
    expect(screen.queryByText('おすすめの本')).not.toBeInTheDocument();
  });

  it('おすすめ書籍のタブに切り替えるとおすすめだけを表示する', async () => {
    const user = userEvent.setup();
    render(<BooksMain recent={recent} recommended={recommended} />);

    await user.click(screen.getByRole('tab', { name: 'おすすめ書籍' }));

    expect(screen.getByRole('tab', { name: 'おすすめ書籍' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(screen.getByText('おすすめの本')).toBeInTheDocument();
    expect(screen.queryByText('最近の本1')).not.toBeInTheDocument();
  });

  it('右矢印キーで隣のタブへ選択とフォーカスが移る', async () => {
    const user = userEvent.setup();
    render(<BooksMain recent={recent} recommended={recommended} />);

    await user.click(screen.getByRole('tab', { name: '最近読んだ書籍' }));
    await user.keyboard('{ArrowRight}');

    const recommendedTab = screen.getByRole('tab', { name: 'おすすめ書籍' });
    expect(recommendedTab).toHaveAttribute('aria-selected', 'true');
    expect(recommendedTab).toHaveFocus();
    expect(screen.getByText('おすすめの本')).toBeInTheDocument();
  });

  it('最近読んだ書籍が0件なら空表示を出す', () => {
    render(<BooksMain recent={[]} recommended={recommended} />);

    expect(
      screen.getByText('登録された書籍はまだありません。')
    ).toBeInTheDocument();
  });

  it('おすすめ書籍が0件なら空表示を出す', async () => {
    const user = userEvent.setup();
    render(<BooksMain recent={recent} recommended={[]} />);

    await user.click(screen.getByRole('tab', { name: 'おすすめ書籍' }));

    expect(
      screen.getByText('おすすめ書籍はまだありません。')
    ).toBeInTheDocument();
  });
});
