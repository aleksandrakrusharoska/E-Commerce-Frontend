import axiosInstance from '../axios/axios';
import { Author, AuthorFormData } from './types/author';

export const authorApi = {
  findAll: () => axiosInstance.get<Author[]>('/authors'),
  findById: (id: number) => axiosInstance.get<Author>(`/authors/${id}`),
  create: (data: AuthorFormData) => axiosInstance.post<Author>('/authors/add', data),
  update: (id: number, data: AuthorFormData) => axiosInstance.put<Author>(`/authors/${id}/edit`, data),
  remove: (id: number) => axiosInstance.delete(`/authors/${id}/delete`),
};