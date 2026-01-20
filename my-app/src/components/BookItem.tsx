import { useState } from "react";
import type { Book } from "../Types/Book";

interface BookItemProps {
  book: Book;
  index: number;
  onUpdate: (book: Book) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, newStatus: "Read" | "Unread") => void;
}

export default function BookItem({ book, index, onUpdate, onDelete, onToggleStatus }: BookItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedBook, setEditedBook] = useState<Book>(book);

  const handleSave = () => {
    onUpdate(editedBook);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedBook(book);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="group rounded-xl border-2 border-gray-200 bg-white p-3 sm:p-4 transition hover:border-green-300 hover:shadow-md">
        <div className="space-y-2.5 sm:space-y-3">
          <input
            className="w-full rounded-lg border-2 border-gray-400 px-3 py-2 text-sm sm:text-base transition focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
            value={editedBook.title}
            onChange={(e) => setEditedBook({ ...editedBook, title: e.target.value })}
          />
          <input
            className="w-full rounded-lg border-2 border-gray-400 px-3 py-2 text-sm sm:text-base transition focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
            value={editedBook.author}
            onChange={(e) => setEditedBook({ ...editedBook, author: e.target.value })}
          />
          <select
            className="w-full rounded-lg border-2 border-gray-400 px-3 py-2 text-sm sm:text-base transition focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
            value={editedBook.status}
            onChange={(e) => setEditedBook({ ...editedBook, status: e.target.value as "Read" | "Unread" })}
          >
            <option value="Unread">📖 Não Lido</option>
            <option value="Read">✅ Lido</option>
          </select>
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={handleSave}
              className="flex-1 rounded-lg bg-green-600 px-3 sm:px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
            >
              ✓ Salvar
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 rounded-lg bg-gray-300 px-3 sm:px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-400"
            >
              ✕ Cancelar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group rounded-xl border-2 border-gray-200 bg-white p-3 sm:p-4 transition hover:border-green-300 hover:shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-4 flex-1">
          <div className="flex h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 text-sm sm:text-base font-bold text-blue-600">
            {index + 1}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-sm sm:text-base text-gray-800">{book.title}</p>
            <p className="truncate text-xs sm:text-sm text-gray-500">por {book.author}</p>
            <button
              onClick={() => {
                const newStatus = book.status === "Read" ? "Unread" : "Read";
                onToggleStatus(book._id!, newStatus);
              }}
              className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                book.status === "Read"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {book.status === "Read" ? "✅ Lido" : "📖 Não Lido"}
            </button>
          </div>
        </div>
        <div className="flex gap-2 sm:opacity-0 transition sm:group-hover:opacity-100">
          <button
            onClick={() => setIsEditing(true)}
            className="flex-1 sm:flex-none rounded-lg bg-blue-100 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-blue-600 hover:bg-blue-200"
          >
            ✏️ Editar
          </button>
          <button
            onClick={() => onDelete(book._id!)}
            className="flex-1 sm:flex-none rounded-lg bg-red-100 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-red-600 hover:bg-red-200"
          >
            🗑️ Excluir
          </button>
        </div>
      </div>
    </div>
  );
}
