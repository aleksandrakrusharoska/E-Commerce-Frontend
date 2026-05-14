import { useCallback, useEffect, useState } from 'react';
import { Book, BookFormData } from '../api/types/book';
import { bookApi } from '../api/bookApi';

export const useBooks = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);

  const refetch = useCallback(() => setRefresh((r) => r + 1), []);

  useEffect(() => {
    setLoading(true);
    bookApi
      .findAll()
      .then((res) => setBooks(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [refresh]);

  const createBook = async (data: BookFormData) => {
    await bookApi.create(data);
    refetch();
  };

  const updateBook = async (id: number, data: BookFormData) => {
    await bookApi.update(id, data);
    refetch();
  };

  const deleteBook = async (id: number) => {
    await bookApi.remove(id);
    refetch();
  };

  return { books, loading, error, createBook, updateBook, deleteBook, refetch };
};

export const useBook = (id: number) => {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    bookApi
      .findById(id)
      .then((res) => setBook(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return { book, loading, error };
};