import { Author } from './author';

export interface Book {
  id: number;
  name: string;
  category: string;
  state: string;
  availableCopies: number;
  author: Author;
}

export interface BookFormData {
  name: string;
  category: string;
  state: string;
  availableCopies: number;
  authorId: number;
}

export const CATEGORIES = ['NOVEL', 'THRILLER', 'HISTORY', 'FANTASY', 'BIOGRAPHY', 'CLASSICS', 'DRAMA'] as const;
export const STATES = ['GOOD', 'BAD'] as const;