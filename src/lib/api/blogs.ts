import { cache } from 'react';
import { PostDetailResponse, PostGetResponse } from '@/types/api/public/posts';
import { API_ENDPOINTS } from '@/lib/api/endpoint';
import { get } from '@/lib/api/http';

const BLOG_LIST_FALLBACK: PostGetResponse = {
  total_count: 0,
  total_pages: 0,
  page: 1,
  limit: 0,
  posts: [],
};

/**
 * 記事一覧を取得する。
 * 件数と一覧を別の Suspense で表示するため cache() で重複排除する。
 * 取得に失敗したときは 0 件として扱う（dev バックエンドは非公開のため）。
 */
export const getBlogList = cache(
  async (
    keyword: string | null,
    page: string | null
  ): Promise<PostGetResponse> => {
    const queryParams = new URLSearchParams();
    if (keyword) queryParams.append('keyword', keyword);
    if (page) queryParams.append('page', page);
    const url = queryParams.toString()
      ? `${API_ENDPOINTS.blogs.get}?${queryParams.toString()}`
      : API_ENDPOINTS.blogs.get;

    try {
      return await get<PostGetResponse>(url);
    } catch (error) {
      console.warn('[blogs] 一覧の取得に失敗:', error);
      return BLOG_LIST_FALLBACK;
    }
  }
);

/**
 * 記事詳細を取得する。
 * generateMetadata と Page で同一リクエストになるため cache() で重複排除する。
 */
export const getBlogDetail = cache(
  async (slug: string): Promise<PostDetailResponse> => {
    const response = await get<PostDetailResponse>(
      API_ENDPOINTS.blogs.detail(slug)
    );
    return response;
  }
);
