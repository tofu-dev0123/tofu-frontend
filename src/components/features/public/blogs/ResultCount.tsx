import Link from 'next/link';

type Props = {
  keyword: string | null;
  totalCount: number;
};

export default function ResultCount({ keyword, totalCount }: Props) {
  if (!keyword) {
    return (
      <p className="text-[13px] text-gray-500">
        <span className="font-semibold text-foreground">{totalCount}</span>{' '}
        件の記事
      </p>
    );
  }

  return (
    <div className="flex items-baseline gap-3 text-[13px] text-gray-500">
      <p>
        「<span className="font-semibold text-foreground">{keyword}</span>
        」の検索結果{' '}
        <span className="font-semibold text-foreground">{totalCount}</span> 件
      </p>
      <Link
        href="/blogs"
        className="underline underline-offset-3 hover:text-foreground transition-colors"
      >
        すべての記事
      </Link>
    </div>
  );
}

export function ResultCountSkeleton() {
  return <div className="h-3.5 w-24 rounded bg-gray-200 animate-pulse" />;
}
