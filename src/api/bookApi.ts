import axiosInstance from '../axios/axios';
import { Book, BookFormData } from './types/book';

export const bookApi = {
  findAll: () => axiosInstance.get<Book[]>('/books/all'),
  findById: (id: number) => axiosInstance.get<Book>(`/books/${id}`),
  create: (data: BookFormData) => axiosInstance.post<Book>('/books/add', data),
  update: (id: number, data: BookFormData) => axiosInstance.put<Book>(`/books/${id}/edit`, data),
  remove: (id: number) => axiosInstance.delete(`/books/${id}/delete`),
};