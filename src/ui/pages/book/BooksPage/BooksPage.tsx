import React, { useState } from 'react';
import { Alert, Box, Button, CircularProgress, Grid, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useBooks } from '../../../../hooks/useBooks';
import { useAuthors } from '../../../../hooks/useAuthors';
import { useAuth } from '../../../../hooks/useAuth';
import { Book, BookFormData } from '../../../../api/types/book';
import BookCard from '../../../components/book/BookCard/BookCard';
import ViewToggle, { ViewMode } from '../../../components/shared/ViewToggle/ViewToggle';
import EntityListView from '../../../components/shared/EntityListView/EntityListView';
import BookDialog from '../../../components/book/BookDialog/BookDialog';
import ConfirmDialog from '../../../components/shared/ConfirmDialog/ConfirmDialog';

const BooksPage: React.FC = () => {
  const { books, loading, error, createBook, updateBook, deleteBook } = useBooks();
  const { authors } = useAuthors();
  const { isAdmin } = useAuth();

  const [view, setView] = useState<ViewMode>('card');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Book | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Book | undefined>();

  const handleOpenAdd = () => { setEditTarget(undefined); setDialogOpen(true); };
  const handleOpenEdit = (book: Book) => { setEditTarget(book); setDialogOpen(true); };
  const handleCloseDialog = () => setDialogOpen(false);

  const handleSubmit = async (data: BookFormData) => {
    if (editTarget) await updateBook(editTarget.id, data);
    else await createBook(data);
  };

  const handleDeleteConfirm = async () => {
    if (deleteTarget) await deleteBook(deleteTarget.id);
    setDeleteTarget(undefined);
  };

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Books</Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {isAdmin && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpenAdd}>
              Add Book
            </Button>
          )}
          <ViewToggle view={view} onChange={setView} />
        </Box>
      </Box>

      {view === 'card' ? (
        <Grid container spacing={3}>
          {books.map((book) => (
            <Grid item xs={12} sm={6} md={4} key={book.id}>
              <BookCard
                book={book}
                onEdit={isAdmin ? () => handleOpenEdit(book) : undefined}
                onDelete={isAdmin ? () => setDeleteTarget(book) : undefined}
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        <EntityListView
          items={books}
          getKey={(book) => book.id}
          getPrimary={(book) => book.name}
          getSecondary={(book) =>
            `Author: ${book.author?.name} ${book.author?.surname} | Category: ${book.category} | Copies: ${book.availableCopies}`
          }
          onEdit={isAdmin ? (book) => handleOpenEdit(book) : undefined}
          onDelete={isAdmin ? (book) => setDeleteTarget(book) : undefined}
        />
      )}

      <BookDialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
        initial={editTarget}
        authors={authors}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Book"
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(undefined)}
      />
    </>
  );
};

export default BooksPage;