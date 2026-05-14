import React, { useState } from 'react';
import { Alert, Box, Button, CircularProgress, Grid, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useAuthors } from '../../../../hooks/useAuthors';
import { useCountries } from '../../../../hooks/useCountries';
import { useAuth } from '../../../../hooks/useAuth';
import { Author, AuthorFormData } from '../../../../api/types/author';
import AuthorCard from '../../../components/author/AuthorCard/AuthorCard';
import ViewToggle, { ViewMode } from '../../../components/shared/ViewToggle/ViewToggle';
import EntityListView from '../../../components/shared/EntityListView/EntityListView';
import AuthorDialog from '../../../components/author/AuthorDialog/AuthorDialog';
import ConfirmDialog from '../../../components/shared/ConfirmDialog/ConfirmDialog';

const AuthorsPage: React.FC = () => {
  const { authors, loading, error, createAuthor, updateAuthor, deleteAuthor } = useAuthors();
  const { countries } = useCountries();
  const { isAdmin } = useAuth();

  const [view, setView] = useState<ViewMode>('card');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Author | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Author | undefined>();

  const handleOpenAdd = () => { setEditTarget(undefined); setDialogOpen(true); };
  const handleOpenEdit = (author: Author) => { setEditTarget(author); setDialogOpen(true); };
  const handleCloseDialog = () => setDialogOpen(false);

  const handleSubmit = async (data: AuthorFormData) => {
    if (editTarget) await updateAuthor(editTarget.id, data);
    else await createAuthor(data);
  };

  const handleDeleteConfirm = async () => {
    if (deleteTarget) await deleteAuthor(deleteTarget.id);
    setDeleteTarget(undefined);
  };

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Authors</Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {isAdmin && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpenAdd}>
              Add Author
            </Button>
          )}
          <ViewToggle view={view} onChange={setView} />
        </Box>
      </Box>

      {view === 'card' ? (
        <Grid container spacing={3}>
          {authors.map((author) => (
            <Grid item xs={12} sm={6} md={4} key={author.id}>
              <AuthorCard
                author={author}
                onEdit={isAdmin ? () => handleOpenEdit(author) : undefined}
                onDelete={isAdmin ? () => setDeleteTarget(author) : undefined}
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        <EntityListView
          items={authors}
          getKey={(author) => author.id}
          getPrimary={(author) => `${author.name} ${author.surname}`}
          getSecondary={(author) => `Country: ${author.country?.name ?? 'Unknown'}`}
          onEdit={isAdmin ? (author) => handleOpenEdit(author) : undefined}
          onDelete={isAdmin ? (author) => setDeleteTarget(author) : undefined}
        />
      )}

      <AuthorDialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
        initial={editTarget}
        countries={countries}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Author"
        message={`Are you sure you want to delete "${deleteTarget?.name} ${deleteTarget?.surname}"?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(undefined)}
      />
    </>
  );
};

export default AuthorsPage;