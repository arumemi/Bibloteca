import { useEffect, useState } from "react";
import {
  getBooks,
  addBook,
  updateBook,
  deleteBook,
} from "./Api/Books.Api";
import type { GoogleBook } from "./Api/GoogleBooks.Api";
import type { Book } from "./Types/Book";
import SearchBar from "./components/SearchBar";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  // ---------------- FETCH ----------------
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setBooks(await getBooks());
      } catch {
        setError("Falha ao carregar livros");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // ---------------- ADD (OPTIMISTIC) ----------------
  const handleAdd = async (title: string, author: string, status: "Read" | "Unread") => {
    const tempBook: Book = {
      _id: crypto.randomUUID(),
      title,
      author,
      status,
    };

    setBooks((prev) => [...prev, tempBook]);

    try {
      const saved = await addBook({ title, author, status });
      setBooks((prev) =>
        prev.map((b) =>
          b._id === tempBook._id ? saved : b
        )
      );
    } catch {
      setBooks((prev) =>
        prev.filter((b) => b._id !== tempBook._id)
      );
      setError("Falha ao adicionar livro");
    }
  };

  // ---------------- UPDATE (OPTIMISTIC) ----------------
  const handleUpdate = async (book: Book) => {
    if (!book._id) return;

    const previous = [...books];

    setBooks((prev) =>
      prev.map((b) =>
        b._id === book._id ? book : b
      )
    );

    try {
      await updateBook(book._id, {
        title: book.title,
        author: book.author,
        status: book.status,
      });
    } catch {
      setBooks(previous);
      setError("Falha ao atualizar livro");
    }
  };

  // ---------------- TOGGLE STATUS ----------------
  const handleToggleStatus = async (id: string, newStatus: "Read" | "Unread") => {
    const previous = [...books];
    setBooks((prev) =>
      prev.map((b) =>
        b._id === id ? { ...b, status: newStatus } : b
      )
    );
    
    try {
      await updateBook(id, { status: newStatus });
    } catch {
      setBooks(previous);
      setError("Falha ao atualizar status");
    }
  };

  // ---------------- DELETE (OPTIMISTIC) ----------------
  const handleDelete = async (id: string) => {
    const previous = [...books];
    setBooks((prev) => prev.filter((b) => b._id !== id));

    try {
      await deleteBook(id);
    } catch {
      setBooks(previous);
      setError("Falha ao excluir livro");
    }
  };

  // ---------------- ADD FROM GOOGLE ----------------
  const handleAddFromGoogle = async (googleBook: GoogleBook) => {
    const bookTitle = googleBook.volumeInfo.title;
    const bookAuthor = googleBook.volumeInfo.authors?.[0] || "Autor Desconhecido";

    const newBook: Book = {
      _id: crypto.randomUUID(),
      title: bookTitle,
      author: bookAuthor,
      status: "Unread",
    };

    setBooks((prev) => [...prev, newBook]);
    setSearch("");

    try {
      const saved = await addBook({ title: bookTitle, author: bookAuthor, status: "Unread" });
      setBooks((prev) =>
        prev.map((b) => (b._id === newBook._id ? saved : b))
      );
    } catch {
      setBooks((prev) => prev.filter((b) => b._id !== newBook._id));
      setError("Falha ao adicionar livro");
    }
  };

  // ---------------- SEARCH ----------------
  const filteredBooks = books.filter(
    (b) =>
      b.title?.toLowerCase().includes(search.toLowerCase()) ||
      b.author?.toLowerCase().includes(search.toLowerCase())
  );

  // ---------------- UI ----------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-500 via-green-50 to-green-900 p-3 sm:p-6">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-6 sm:mb-8 text-center">
          <h1 className="mb-2 text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-900 to-gray-900 bg-clip-text text-transparent">
            📚 Catálogo de Livros
          </h1>
          <p className="text-sm sm:text-base text-gray-900">Gerencie sua biblioteca pessoal</p>
        </div>

        <div className="rounded-2xl bg-white p-4 sm:p-6 md:p-8 shadow-xl">
          <SearchBar 
            search={search}
            onSearchChange={setSearch}
            onAddFromGoogle={handleAddFromGoogle}
          />

          <BookForm onAdd={handleAdd} />
          
          {error && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-4 text-red-700">
              ⚠️ {error}
            </div>
          )}

          <BookList
            books={filteredBooks}
            loading={loading}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
          />        </div>

        {/* Footer */}
        <div className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-gray-500">
          {filteredBooks.length > 0 && (
            <p>{filteredBooks.length} livro{filteredBooks.length !== 1 ? 's' : ''} na sua biblioteca</p>
          )}
        </div>
      </div>
    </div>
  );
}
