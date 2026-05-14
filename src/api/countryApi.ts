import axiosInstance from '../axios/axios';
import { Country, CountryFormData } from './types/country';

export const countryApi = {
  findAll: () => axiosInstance.get<Country[]>('/countries'),
  findById: (id: number) => axiosInstance.get<Country>(`/countries/${id}`),
  create: (data: CountryFormData) => axiosInstance.post<Country>('/countries/add', data),
  update: (id: number, data: CountryFormData) => axiosInstance.put<Country>(`/countries/${id}/edit`, data),
  remove: (id: number) => axiosInstance.delete(`/countries/${id}/delete`),
};