import { useEffect, useState } from "react";
import {
  getBooks,
  addBook,
  updateBook,
  deleteBook,
} from "./Api/Books.Api";
import { searchGoogleBooks, type GoogleBook } from "./Api/GoogleBooks.Api";
import type { Book } from "./Types/Book";

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [search, setSearch] = useState("");
  const [googleResults, setGoogleResults] = useState<GoogleBook[]>([]);
  const [searchingGoogle, setSearchingGoogle] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(
    null
  );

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
  const handleAdd = async () => {
    if (!title || !author) return;

    const tempBook: Book = {
      _id: crypto.randomUUID(),
      title,
      author,
    };

    setBooks((prev) => [...prev, tempBook]);
    setTitle("");
    setAuthor("");

    try {
      const saved = await addBook({ title, author });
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
    setEditingId(null);

    try {
      await updateBook(book._id, {
        title: book.title,
        author: book.author,
      });
    } catch {
      setBooks(previous);
      setError("Falha ao atualizar livro");
    }
  };

  // ---------------- DELETE (OPTIMISTIC) ----------------
  const handleDelete = async (id?: string) => {
    if (!id) return;

    const previous = [...books];
    setBooks((prev) => prev.filter((b) => b._id !== id));

    try {
      await deleteBook(id);
    } catch {
      setBooks(previous);
      setError("Falha ao excluir livro");
    }
  };

  // ---------------- SEARCH ----------------
  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
  );

  // Google Books Search
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (search.trim().length > 2) {
        setSearchingGoogle(true);
        const results = await searchGoogleBooks(search);
        setGoogleResults(results);
        setSearchingGoogle(false);
      } else {
        setGoogleResults([]);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const handleAddFromGoogle = async (googleBook: GoogleBook) => {
    const bookTitle = googleBook.volumeInfo.title;
    const bookAuthor = googleBook.volumeInfo.authors?.[0] || "Autor Desconhecido";

    const newBook: Book = {
      _id: crypto.randomUUID(),
      title: bookTitle,
      author: bookAuthor,
    };

    setBooks((prev) => [...prev, newBook]);
    setSearch("");
    setGoogleResults([]);

    try {
      const saved = await addBook({ title: bookTitle, author: bookAuthor });
      setBooks((prev) =>
        prev.map((b) => (b._id === newBook._id ? saved : b))
      );
    } catch {
      setBooks((prev) => prev.filter((b) => b._id !== newBook._id));
      setError("Falha ao adicionar livro");
    }
  };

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
          {/* SEARCH */}
          <div className="mb-4 sm:mb-6">
            <div className="relative">
              <input
                className="w-full rounded-lg border-2 border-gray-400 py-2.5 sm:py-3 pl-10 sm:pl-12 pr-4 text-sm sm:text-base transition focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
                placeholder="Buscar por título ou autor..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <svg className="absolute left-3 sm:left-4 top-2.5 sm:top-3.5 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            
            {/* Google Books Results */}
            {searchingGoogle && (
              <div className="mt-2 rounded-lg bg-gray-50 p-3 text-center text-sm text-gray-600">
                🔍 Buscando no Google Books...
              </div>
            )}
            
            {googleResults.length > 0 && (
              <div className="mt-2 max-h-96 overflow-y-auto rounded-lg border-2 border-green-200 bg-white">
                <div className="p-2 bg-green-50 border-b border-green-200">
                  <p className="text-xs sm:text-sm font-semibold text-green-800">
                    📖 Resultados do Google Books (clique para adicionar)
                  </p>
                </div>
                <div className="divide-y">
                  {googleResults.map((book) => (
                    <button
                      key={book.id}
                      onClick={() => handleAddFromGoogle(book)}
                      className="w-full p-3 text-left transition hover:bg-green-50 flex gap-3"
                    >
                      {book.volumeInfo.imageLinks?.thumbnail && (
                        <img
                          src={book.volumeInfo.imageLinks.thumbnail}
                          alt={book.volumeInfo.title}
                          className="h-16 w-12 object-cover rounded"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-gray-900 truncate">
                          {book.volumeInfo.title}
                        </p>
                        <p className="text-xs text-gray-600 truncate">
                          {book.volumeInfo.authors?.join(", ") || "Autor Desconhecido"}
                        </p>
                        {book.volumeInfo.publishedDate && (
                          <p className="text-xs text-gray-500">
                            {book.volumeInfo.publishedDate}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center">
                        <span className="text-green-600 text-xl">+</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ADD FORM */}
          <div className="mb-6 sm:mb-8 rounded-xl bg-gradient-to-r from-green-50 to-green-100 p-4 sm:p-6">
            <h2 className="mb-3 sm:mb-4 text-base sm:text-lg font-semibold text-gray-900">Adicionar Novo Livro</h2>
            <div className="space-y-2.5 sm:space-y-3">
              <input
                className="w-full rounded-lg border-2 border-gray-400 px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base transition focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
                placeholder="Título do Livro"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <input
                className="w-full rounded-lg border-2 border-gray-400 px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base transition focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
                placeholder="Nome do Autor"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
              <button
                onClick={handleAdd}
                disabled={!title || !author}
                className="w-full rounded-lg bg-gradient-to-r from-green-600 to-green-900 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-black text-bold shadow-md transition hover:from-green-700 hover:to-green-900 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-100"
              >
                ➕ Adicionar Livro
              </button>
            </div>
          </div>

          {loading && (
            <div className="flex items-center justify-center py-8">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-900 border-t-transparent"></div>
              <p className="ml-3 text-gray-900">Carregando...</p>
            </div>
          )}
          
          {error && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-4 text-red-700">
              ⚠️ {error}
            </div>
          )}

          {/* LIST */}
          <div className="space-y-2.5 sm:space-y-3">
            {filteredBooks.map((book, index) => (
              <div
                key={book._id}
                className="group rounded-xl border-2 border-gray-200 bg-white p-3 sm:p-4 transition hover:border-green-300 hover:shadow-md"
              >
                {editingId === book._id ? (
                  <div className="space-y-2.5 sm:space-y-3">
                    <input
                      className="w-full rounded-lg border-2 border-gray-400 px-3 py-2 text-sm sm:text-base transition focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
                      value={book.title}
                      onChange={(e) =>
                        setBooks((prev) =>
                          prev.map((b) =>
                            b._id === book._id
                              ? {
                                  ...b,
                                  title: e.target.value,
                                }
                              : b
                          )
                        )
                      }
                    />
                    <input
                      className="w-full rounded-lg border-2 border-gray-400 px-3 py-2 text-sm sm:text-base transition focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
                      value={book.author}
                      onChange={(e) =>
                        setBooks((prev) =>
                          prev.map((b) =>
                            b._id === book._id
                              ? {
                                  ...b,
                                  author: e.target.value,
                                }
                              : b
                          )
                        )
                      }
                    />
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        onClick={() => handleUpdate(book)}
                        className="flex-1 rounded-lg bg-green-600 px-3 sm:px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                      >
                        ✓ Salvar
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="flex-1 rounded-lg bg-gray-300 px-3 sm:px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-400"
                      >
                        ✕ Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="flex h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 text-sm sm:text-base font-bold text-blue-600">
                        {index + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-sm sm:text-base text-gray-800">{book.title}</p>
                        <p className="truncate text-xs sm:text-sm text-gray-500">por {book.author}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 sm:opacity-0 transition sm:group-hover:opacity-100">
                      <button
                        onClick={() => setEditingId(book._id!)}
                        className="flex-1 sm:flex-none rounded-lg bg-blue-100 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-blue-600 hover:bg-blue-200"
                      >
                        ✏️ Editar
                      </button>
                      <button
                        onClick={() => handleDelete(book._id)}
                        className="flex-1 sm:flex-none rounded-lg bg-red-100 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-red-600 hover:bg-red-200"
                      >
                        🗑️ Excluir
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {!loading && filteredBooks.length === 0 && (
            <div className="py-8 sm:py-12 text-center">
              <div className="mb-3 sm:mb-4 text-4xl sm:text-6xl">📚</div>
              <p className="text-base sm:text-lg text-gray-400">Nenhum livro encontrado.</p>
              <p className="text-xs sm:text-sm text-gray-400">Comece adicionando seu primeiro livro!</p>
            </div>
          )}
        </div>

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
