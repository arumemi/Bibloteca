import { useState } from "react";

interface BookFormProps {
  onAdd: (title: string, author: string, status: "Read" | "Unread") => void;
}

export default function BookForm({ onAdd }: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<"Read" | "Unread">("Unread");

  const handleSubmit = () => {
    if (!title || !author) return;
    onAdd(title, author, status);
    setTitle("");
    setAuthor("");
    setStatus("Unread");
  };

  return (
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
        <select
          className="w-full rounded-lg border-2 border-gray-400 px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base transition focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100"
          value={status}
          onChange={(e) => setStatus(e.target.value as "Read" | "Unread")}
        >
          <option value="Unread">📖 Não Lido</option>
          <option value="Read">✅ Lido</option>
        </select>
        <button
          onClick={handleSubmit}
          disabled={!title || !author}
          className="w-full rounded-lg bg-gradient-to-r from-green-600 to-green-900 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-black text-bold shadow-md transition hover:from-green-700 hover:to-green-900 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-100"
        >
          ➕ Adicionar Livro
        </button>
      </div>
    </div>
  );
}
