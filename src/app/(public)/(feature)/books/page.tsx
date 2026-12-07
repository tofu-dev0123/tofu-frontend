import type { Metadata } from 'next';
import BooksMain from '@/components/features/public/books/BooksMain';
import { get } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoint';
import type { BookListResponse } from '@/types/api/public/books';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Books | Tofu',
  description: '最近読んだ書籍と、おすすめの書籍を紹介しています。',
};

const FALLBACK: BookListResponse = { recent: [], recommended: [] };

export default async function Page() {
  let data: BookListResponse;
  try {
    data = await get<BookListResponse>(API_ENDPOINTS.books.get);
  } catch (error) {
    // バックエンド不通時はビルドを止めず ISR で後から反映させる
    console.warn('[books] 取得に失敗:', error);
    data = FALLBACK;
  }

  return (
    <div>
      <BooksMain recent={data.recent} recommended={data.recommended} />
    </div>
  );
}
