import BookCard from "@/components/BookCard";

export default function BookGrid({ books, emprestimos, onEmprestar }) {
  return (
    // 1 coluna no celular, 2 no tablet (sm), 3 no desktop (md)
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          emprestado={emprestimos.some((item) => item.id === book.id)}
          onEmprestar={onEmprestar}
        />
      ))}
    </div>
  );
}
