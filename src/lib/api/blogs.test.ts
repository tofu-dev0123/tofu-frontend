import { afterEach, describe, expect, it, vi } from 'vitest';
import { get } from '@/lib/api/http';
import { getBlogList } from '@/lib/api/blogs';
import type { PostGetResponse } from '@/types/api/public/posts';

vi.mock('@/lib/api/http', () => ({
  get: vi.fn(),
}));

const RESPONSE: PostGetResponse = {
  total_count: 1,
  total_pages: 1,
  page: 1,
  limit: 10,
  posts: [],
};

describe('getBlogList', () => {
  afterEach(() => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
  });

  it('キーワードもページもなければクエリなしで取得する', async () => {
    vi.mocked(get).mockResolvedValue(RESPONSE);
    await getBlogList(null, null);
    expect(get).toHaveBeenCalledWith('/posts/');
  });

  it('キーワードとページをエンコードしてクエリに付ける', async () => {
    vi.mocked(get).mockResolvedValue(RESPONSE);
    await getBlogList('a&b', '2');
    expect(get).toHaveBeenCalledWith('/posts/?keyword=a%26b&page=2');
  });

  it('取得したレスポンスをそのまま返す', async () => {
    vi.mocked(get).mockResolvedValue(RESPONSE);
    await expect(getBlogList(null, null)).resolves.toEqual(RESPONSE);
  });

  it('取得に失敗したら 0 件のレスポンスを返す', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.mocked(get).mockRejectedValue(new Error('network'));
    const response = await getBlogList(null, null);
    expect(response.total_count).toBe(0);
    expect(response.posts).toEqual([]);
  });
});
