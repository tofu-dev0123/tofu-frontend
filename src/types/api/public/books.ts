export type BookTag = {
  tag_id: number;
  name: string;
  slug: string;
};

export type PublicBook = {
  book_id: number;
  title: string;
  author: string | null;
  cover_url: string | null;
  comment: string | null;
  is_recommended: boolean;
  sort_order: number;
  tags: BookTag[];
};

export type BookListResponse = {
  recent: PublicBook[];
  recommended: PublicBook[];
};
