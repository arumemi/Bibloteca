export interface GoogleBook {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    description?: string;
    imageLinks?: {
      thumbnail?: string;
    };
    publishedDate?: string;
  };
}

export const searchGoogleBooks = async (query: string): Promise<GoogleBook[]> => {
  if (!query.trim()) return [];
  
  try {
    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=10`
    );
    
    if (!response.ok) throw new Error("Falha ao buscar livros");
    
    const data = await response.json();
    return data.items || [];
  } catch (error) {
    console.error("Erro ao buscar no Google Books:", error);
    return [];
  }
};
