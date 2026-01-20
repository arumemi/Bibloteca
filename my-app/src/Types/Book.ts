// src/types/Book.ts
export interface Book {
  _id?: string;
  title: string;
  author: string;
  status: "Read" | "Unread";
}
