import React from 'react';
import { Alert, Box, Button, Chip, CircularProgress, Paper, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useParams, useNavigate } from 'react-router-dom';
import { useBook } from '../../../../hooks/useBooks';

const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { book, loading, error } = useBook(Number(id));

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!book) return <Alert severity="warning">Book not found</Alert>;

  return (
    <Paper sx={{ p: 4 }}>
      <Box sx={{ mb: 2 }}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/books')}>
          Back to Books
        </Button>
      </Box>
      <Typography variant="h4" gutterBottom>{book.name}</Typography>
      {book.author && (
        <Typography variant="h6" color="text.secondary" gutterBottom>
          By {book.author.name} {book.author.surname}
        </Typography>
      )}
      <Box sx={{ my: 2, display: 'flex', gap: 1 }}>
        <Chip label={book.category} color="primary" />
        {book.state && <Chip label={book.state} variant="outlined" />}
      </Box>
      <Typography>Available copies: {book.availableCopies}</Typography>
      {book.author?.country && (
        <Typography>Author&apos;s country: {book.author.country.name}</Typography>
      )}
    </Paper>
  );
};

export default BookDetailsPage;