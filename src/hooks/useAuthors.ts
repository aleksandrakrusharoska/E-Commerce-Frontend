import { useCallback, useEffect, useState } from 'react';
import { Author, AuthorFormData } from '../api/types/author';
import { authorApi } from '../api/authorApi';

export const useAuthors = () => {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);

  const refetch = useCallback(() => setRefresh((r) => r + 1), []);

  useEffect(() => {
    setLoading(true);
    authorApi
      .findAll()
      .then((res) => setAuthors(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [refresh]);

  const createAuthor = async (data: AuthorFormData) => {
    await authorApi.create(data);
    refetch();
  };

  const updateAuthor = async (id: number, data: AuthorFormData) => {
    await authorApi.update(id, data);
    refetch();
  };

  const deleteAuthor = async (id: number) => {
    await authorApi.remove(id);
    refetch();
  };

  return { authors, loading, error, createAuthor, updateAuthor, deleteAuthor, refetch };
};

export const useAuthor = (id: number) => {
  const [author, setAuthor] = useState<Author | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    authorApi
      .findById(id)
      .then((res) => setAuthor(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return { author, loading, error };
};