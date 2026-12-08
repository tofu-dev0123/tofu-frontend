import Book from './Book';
import type { PublicBook } from '@/types/api/public/books';

type Props = {
  books: PublicBook[];
  emptyMessage: string;
};

function BookList({ books, emptyMessage }: Props) {
  if (books.length === 0) {
    return (
      <p className="py-20 text-center text-sm text-gray-500 font-sub-logo">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-18 lg:gap-30 pt-4">
      {books.map((book, index) => (
        <Book key={book.book_id} book={book} reverse={index % 2 === 1} />
      ))}
    </div>
  );
}

export default BookList;
