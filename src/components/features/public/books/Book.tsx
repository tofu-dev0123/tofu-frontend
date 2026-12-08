'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import type { PublicBook } from '@/types/api/public/books';

type Props = {
  book: PublicBook;
  // true のとき書影を右（モバイルでは右寄せ）に置く
  reverse: boolean;
};

function Book({ book, reverse }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`group grid items-center gap-7 lg:gap-16 ${
        reverse ? 'lg:grid-cols-[6fr_5fr]' : 'lg:grid-cols-[5fr_6fr]'
      }`}
    >
      <div
        className={`flex lg:justify-center ${
          reverse ? 'justify-end lg:order-2' : 'justify-start'
        }`}
      >
        <div className="relative isolate w-[62%] lg:w-full lg:max-w-[300px]">
          {/* 書影の背後にずらして敷く淡い面 */}
          <span
            aria-hidden
            className={`absolute -z-10 top-[12%] -bottom-[6%] bg-gray-100 ${
              reverse ? '-left-[4%] right-[18%]' : 'left-[18%] -right-[4%]'
            }`}
          />
          <div
            className={`aspect-[2/3] w-full overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.06),0_24px_48px_-12px_rgba(0,0,0,0.28)] transition-transform duration-400 group-hover:-translate-y-1.5 ${
              reverse ? 'group-hover:rotate-1' : 'group-hover:-rotate-1'
            }`}
          >
            {book.cover_url ? (
              <Image
                src={book.cover_url}
                alt={book.title}
                width={600}
                height={900}
                unoptimized
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center border border-gray-200 bg-gray-50 p-6 text-center text-sm leading-relaxed text-gray-500">
                {book.title}
              </div>
            )}
          </div>
        </div>
      </div>

      <div
        className={`flex flex-col gap-3.5 font-sub-logo tracking-[0.02em] ${
          reverse ? 'lg:items-end lg:text-right' : ''
        }`}
      >
        <h3 className="text-lg lg:text-2xl font-bold leading-normal">
          {book.title}
        </h3>
        {book.author && <p className="text-xs text-gray-500">{book.author}</p>}
        <span aria-hidden className="my-1 h-px w-10 bg-[#252525]" />
        {book.comment && (
          <p className="max-w-[32em] text-[0.8rem] lg:text-sm leading-loose">
            {book.comment}
          </p>
        )}
        {book.tags.length > 0 && (
          <ul
            className={`flex flex-wrap gap-1.5 ${reverse ? 'lg:justify-end' : ''}`}
          >
            {book.tags.map((tag) => (
              <li
                key={tag.tag_id}
                className="text-[0.7rem] font-logo rounded-sm px-2.5 py-0.5 border border-gray-200 shadow-sm"
              >
                {tag.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  );
}

export default Book;
