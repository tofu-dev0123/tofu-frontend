import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import ResultCount from '@/components/features/public/blogs/ResultCount';

describe('ResultCount', () => {
  it('キーワードなしでは全件数を「N 件の記事」と表示する', () => {
    const { container } = render(
      <ResultCount keyword={null} totalCount={24} />
    );
    expect(container).toHaveTextContent('24 件の記事');
  });

  it('キーワードなしでは「すべての記事」リンクを出さない', () => {
    render(<ResultCount keyword={null} totalCount={24} />);
    expect(
      screen.queryByRole('link', { name: 'すべての記事' })
    ).not.toBeInTheDocument();
  });

  it('キーワードありでは「『keyword』の検索結果 N 件」と表示する', () => {
    const { container } = render(<ResultCount keyword="abc" totalCount={3} />);
    expect(container).toHaveTextContent('「abc」の検索結果 3 件');
  });

  it('0 件でも件数を表示する', () => {
    const { container } = render(<ResultCount keyword="abc" totalCount={0} />);
    expect(container).toHaveTextContent('「abc」の検索結果 0 件');
  });

  it('キーワードありでは全件に戻る「すべての記事」リンクを出す', () => {
    render(<ResultCount keyword="abc" totalCount={3} />);
    expect(screen.getByRole('link', { name: 'すべての記事' })).toHaveAttribute(
      'href',
      '/blogs'
    );
  });
});
