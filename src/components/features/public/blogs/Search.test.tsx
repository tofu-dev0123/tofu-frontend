import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import Search from '@/components/features/public/blogs/Search';

vi.mock('next/navigation', () => ({
  useRouter: vi.fn(),
}));

const push = vi.fn();

const setup = (keyword: string | null = null) => {
  const user = userEvent.setup();
  render(<Search keyword={keyword} />);
  const textbox = screen.getByRole('searchbox', { name: '記事を検索' });
  return { user, textbox };
};

const searchWith = async (input: string, keyword: string | null = null) => {
  const { user, textbox } = setup(keyword);
  await user.clear(textbox);
  if (input) await user.type(textbox, input);
  await user.type(textbox, '{Enter}');
};

describe('Search', () => {
  beforeEach(() => {
    vi.mocked(useRouter).mockReturnValue({
      push,
    } as unknown as ReturnType<typeof useRouter>);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('検索欄が最初から表示されている', () => {
    const { textbox } = setup();
    expect(textbox).toBeInTheDocument();
  });

  it('URL のキーワードが最初から入っている', () => {
    const { textbox } = setup('Next.js');
    expect(textbox).toHaveValue('Next.js');
  });

  it('キーワードを入力して Enter で遷移する', async () => {
    await searchWith('abc');
    expect(push).toHaveBeenCalledWith('/blogs?keyword=abc');
  });

  it('& を含むキーワードをエンコードして遷移する', async () => {
    await searchWith('a&b');
    expect(push).toHaveBeenCalledWith('/blogs?keyword=a%26b');
  });

  it('# を含むキーワードをエンコードして遷移する', async () => {
    await searchWith('C#');
    expect(push).toHaveBeenCalledWith('/blogs?keyword=C%23');
  });

  it('% を含むキーワードをエンコードして遷移する', async () => {
    await searchWith('100%');
    expect(push).toHaveBeenCalledWith('/blogs?keyword=100%25');
  });

  it('日本語のキーワードをエンコードして遷移する', async () => {
    await searchWith('日本語');
    expect(push).toHaveBeenCalledWith(
      '/blogs?keyword=%E6%97%A5%E6%9C%AC%E8%AA%9E'
    );
  });

  it('前後の空白を除いたキーワードで遷移する', async () => {
    await searchWith('  react  ');
    expect(push).toHaveBeenCalledWith('/blogs?keyword=react');
  });

  it('絞り込み中に空のまま Enter を押すと全件に戻る', async () => {
    await searchWith('', 'abc');
    expect(push).toHaveBeenCalledWith('/blogs');
  });

  it('絞り込み中に空白だけで Enter を押すと全件に戻る', async () => {
    await searchWith('   ', 'abc');
    expect(push).toHaveBeenCalledWith('/blogs');
  });

  it('キーワードなしで空のまま Enter を押しても遷移しない', async () => {
    await searchWith('');
    expect(push).not.toHaveBeenCalled();
  });

  it('今と同じキーワードで Enter を押しても遷移しない', async () => {
    await searchWith('abc', 'abc');
    expect(push).not.toHaveBeenCalled();
  });

  it('入力が空のときは消すボタンが出ない', () => {
    setup();
    expect(
      screen.queryByRole('button', { name: 'キーワードを消す' })
    ).not.toBeInTheDocument();
  });

  it('絞り込み中に消すボタンを押すと入力が空になり全件に戻る', async () => {
    const { user, textbox } = setup('abc');
    await user.click(screen.getByRole('button', { name: 'キーワードを消す' }));
    expect(textbox).toHaveValue('');
    expect(push).toHaveBeenCalledWith('/blogs');
  });

  it('絞り込みがなければ消すボタンは入力を空にするだけで遷移しない', async () => {
    const { user, textbox } = setup();
    await user.type(textbox, 'abc');
    await user.click(screen.getByRole('button', { name: 'キーワードを消す' }));
    expect(textbox).toHaveValue('');
    expect(push).not.toHaveBeenCalled();
  });

  it('Esc で入力が URL のキーワードに戻りフォーカスが外れる', async () => {
    const { user, textbox } = setup('abc');
    await user.clear(textbox);
    await user.type(textbox, 'xyz{Escape}');
    expect(textbox).toHaveValue('abc');
    expect(textbox).not.toHaveFocus();
    expect(push).not.toHaveBeenCalled();
  });
});
