import type { Book } from "../Types/Book";
import BookItem from "./BookItem";

interface BookListProps {
  books: Book[];
  loading: boolean;
  onUpdate: (book: Book) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, newStatus: "Read" | "Unread") => void;
}

export default function BookList({ books, loading, onUpdate, onDelete, onToggleStatus }: BookListProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-900 border-t-transparent"></div>
        <p className="ml-3 text-gray-900">Carregando...</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="py-8 sm:py-12 text-center">
        <div className="mb-3 sm:mb-4 text-4xl sm:text-6xl">📚</div>
        <p className="text-base sm:text-lg text-gray-400">Nenhum livro encontrado.</p>
        <p className="text-xs sm:text-sm text-gray-400">Comece adicionando seu primeiro livro!</p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5 sm:space-y-3">
      {books.map((book, index) => (
        <BookItem
          key={book._id}
          book={book}
          index={index}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </div>
  );
}
