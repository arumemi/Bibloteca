import { useEffect, useState } from "react";
import { searchGoogleBooks, type GoogleBook } from "../Api/GoogleBooks.Api";

interface SearchBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  onAddFromGoogle: (book: GoogleBook) => void;
}

export default function SearchBar({ search, onSearchChange, onAddFromGoogle }: SearchBarProps) {
  const [googleResults, setGoogleResults] = useState<GoogleBook[]>([]);
  const [searchingGoogle, setSearchingGoogle] = useState(false);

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

  const handleAddBook = (book: GoogleBook) => {
    onAddFromGoogle(book);
    setGoogleResults([]);
  };

  return (
    <div className="mb-4 sm:mb-6">
      <div className="relative">
        <input
          className="w-full rounded-lg border-2 border-gray-400 py-2.5 sm:py-3 pl-10 sm:pl-12 pr-4 text-sm sm:text-base transition focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
          placeholder="Buscar por título ou autor..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <svg className="absolute left-3 sm:left-4 top-2.5 sm:top-3.5 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      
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
                onClick={() => handleAddBook(book)}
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
  );
}
