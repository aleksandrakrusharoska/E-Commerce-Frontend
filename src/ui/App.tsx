import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../providers/authProvider';
import Layout from './components/layout/Layout/Layout';
import ProtectedRoute from './components/routing/ProtectedRoute/ProtectedRoute';
import HomePage from './pages/home/HomePage/HomePage';
import BooksPage from './pages/book/BooksPage/BooksPage';
import BookDetailsPage from './pages/book/BookDetailsPage/BookDetailsPage';
import AuthorsPage from './pages/author/AuthorsPage/AuthorsPage';
import AuthorDetailsPage from './pages/author/AuthorDetailsPage/AuthorDetailsPage';
import CountriesPage from './pages/country/CountriesPage/CountriesPage';
import CountryDetailsPage from './pages/country/CountryDetailsPage/CountryDetailsPage';
import LoginPage from './pages/auth/LoginPage/LoginPage';
import RegisterPage from './pages/auth/RegisterPage/RegisterPage';

const App: React.FC = () => (
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route
            path="books"
            element={<ProtectedRoute><BooksPage /></ProtectedRoute>}
          />
          <Route
            path="books/:id"
            element={<ProtectedRoute><BookDetailsPage /></ProtectedRoute>}
          />
          <Route
            path="authors"
            element={<ProtectedRoute><AuthorsPage /></ProtectedRoute>}
          />
          <Route
            path="authors/:id"
            element={<ProtectedRoute><AuthorDetailsPage /></ProtectedRoute>}
          />
          <Route
            path="countries"
            element={<ProtectedRoute><CountriesPage /></ProtectedRoute>}
          />
          <Route
            path="countries/:id"
            element={<ProtectedRoute><CountryDetailsPage /></ProtectedRoute>}
          />
        </Route>
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);

export default App;