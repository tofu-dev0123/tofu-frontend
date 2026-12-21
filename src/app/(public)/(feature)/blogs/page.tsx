import { Suspense } from 'react';
import BlogsMain from '@/components/features/public/blogs/BlogsMain';
import BlogsSkeleton from '@/components/features/public/blogs/BlogsSkeleton';
import Search from '@/components/features/public/blogs/Search';
import ResultCount, {
  ResultCountSkeleton,
} from '@/components/features/public/blogs/ResultCount';
import { getBlogList } from '@/lib/api/blogs';

type Props = {
  searchParams: Promise<{ keyword?: string; page?: string }>;
};

type ListProps = {
  keyword: string | null;
  page: string | null;
};

async function BlogsCount({ keyword, page }: ListProps) {
  const response = await getBlogList(keyword, page);
  return <ResultCount keyword={keyword} totalCount={response.total_count} />;
}

async function BlogsList({ keyword, page }: ListProps) {
  const response = await getBlogList(keyword, page);

  return (
    <BlogsMain
      blogsList={response.posts}
      keyword={keyword}
      totalCount={response.total_count}
      page={response.page}
      totalPages={response.total_pages}
    />
  );
}

export default async function Page({ searchParams }: Props) {
  const { keyword, page } = await searchParams;
  const keywordValue = keyword ?? null;
  const pageValue = page ?? null;
  const suspenseKey = `${keywordValue ?? ''}-${pageValue ?? ''}`;

  return (
    <div className="h-full w-full px-2 relative">
      <div className="flex lg:flex-row flex-col-reverse lg:items-center items-stretch lg:justify-between gap-3 pb-3 border-b border-black/10">
        <Suspense key={suspenseKey} fallback={<ResultCountSkeleton />}>
          <BlogsCount keyword={keywordValue} page={pageValue} />
        </Suspense>
        <Search key={keywordValue ?? ''} keyword={keywordValue} />
      </div>
      <Suspense key={suspenseKey} fallback={<BlogsSkeleton />}>
        <BlogsList keyword={keywordValue} page={pageValue} />
      </Suspense>
    </div>
  );
}
