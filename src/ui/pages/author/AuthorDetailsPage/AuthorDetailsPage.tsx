import React from 'react';
import { Alert, Box, Button, CircularProgress, Paper, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuthor } from '../../../../hooks/useAuthors';

const AuthorDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { author, loading, error } = useAuthor(Number(id));

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!author) return <Alert severity="warning">Author not found</Alert>;

  return (
    <Paper sx={{ p: 4 }}>
      <Box sx={{ mb: 2 }}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/authors')}>
          Back to Authors
        </Button>
      </Box>
      <Typography variant="h4" gutterBottom>{author.name} {author.surname}</Typography>
      {author.country && (
        <Typography variant="h6" color="text.secondary">
          Country: {author.country.name} ({author.country.continent})
        </Typography>
      )}
    </Paper>
  );
};

export default AuthorDetailsPage;