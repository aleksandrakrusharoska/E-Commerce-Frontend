import { useCallback, useEffect, useState } from 'react';
import { Country, CountryFormData } from '../api/types/country';
import { countryApi } from '../api/countryApi';

export const useCountries = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);

  const refetch = useCallback(() => setRefresh((r) => r + 1), []);

  useEffect(() => {
    setLoading(true);
    countryApi
      .findAll()
      .then((res) => setCountries(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [refresh]);

  const createCountry = async (data: CountryFormData) => {
    await countryApi.create(data);
    refetch();
  };

  const updateCountry = async (id: number, data: CountryFormData) => {
    await countryApi.update(id, data);
    refetch();
  };

  const deleteCountry = async (id: number) => {
    await countryApi.remove(id);
    refetch();
  };

  return { countries, loading, error, createCountry, updateCountry, deleteCountry, refetch };
};

export const useCountry = (id: number) => {
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    countryApi
      .findById(id)
      .then((res) => setCountry(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return { country, loading, error };
};