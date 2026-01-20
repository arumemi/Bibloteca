import type { Book } from "../Types/Book";

const STORAGE_KEY = "books_catalog";

// Helper to get books from localStorage
const getBooksFromStorage = (): Book[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

// Helper to save books to localStorage
const saveBooksToStorage = (books: Book[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
};

// Simulate async API calls with localStorage
export const getBooks = async (): Promise<Book[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300)); // Simulate network delay
  return getBooksFromStorage();
};

export const addBook = async (book: Book): Promise<Book> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  const books = getBooksFromStorage();
  const newBook: Book = {
    ...book,
    _id: crypto.randomUUID(),
  };
  
  books.push(newBook);
  saveBooksToStorage(books);
  
  return newBook;
};

export const updateBook = async (
  id: string,
  book: Book
): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  const books = getBooksFromStorage();
  const index = books.findIndex((b) => b._id === id);
  
  if (index === -1) throw new Error("Book not found");
  
  books[index] = { ...books[index], ...book };
  saveBooksToStorage(books);
};

export const deleteBook = async (id: string): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  const books = getBooksFromStorage();
  const filtered = books.filter((b) => b._id !== id);
  
  saveBooksToStorage(filtered);
};
