import type { Book } from "../Types/Book";

const API_URL = "https://crudcrud.com/api/7b17b9efa9b14170a77c0ed94c7b0c84/books";

export const getBooks = async (): Promise<Book[]> => {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch books");
    return res.json();
  } catch (error) {
    console.error("Error fetching books:", error);
    return [];
  }
};

export const addBook = async (book: Omit<Book, "_id">): Promise<Book> => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });

  if (!res.ok) throw new Error("Failed to add book");
  return res.json();
};

export const updateBook = async (
  id: string,
  book: Partial<Omit<Book, "_id">>
): Promise<void> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });

  if (!res.ok) throw new Error("Failed to update book");
};

export const deleteBook = async (id: string): Promise<void> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete book");
};
