import React from 'react';
import {
  Box,
  Card,
  CardActions,
  CardContent,
  Chip,
  Button,
  IconButton,
  Typography,
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import { Book } from '../../../../api/types/book';

interface Props {
  book: Book;
  onEdit?: () => void;
  onDelete?: () => void;
}

const BookCard: React.FC<Props> = ({ book, onEdit, onDelete }) => {
  const navigate = useNavigate();

  return (
    <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6">{book.name}</Typography>
        {book.author && (
          <Typography variant="body2" color="text.secondary">
            By {book.author.name} {book.author.surname}
          </Typography>
        )}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
          <Chip label={book.category} size="small" color="primary" />
          {book.state && <Chip label={book.state} size="small" variant="outlined" />}
        </Box>
        <Typography variant="body2" sx={{ mt: 1 }}>
          Copies: {book.availableCopies}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-end', pt: 0 }}>
        <Button
          size="small"
          startIcon={<InfoIcon />}
          onClick={() => navigate(`/books/${book.id}`)}
        >
          Details
        </Button>
        {onEdit && (
          <IconButton size="small" color="warning" onClick={onEdit}>
            <EditIcon fontSize="small" />
          </IconButton>
        )}
        {onDelete && (
          <IconButton size="small" color="error" onClick={onDelete}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        )}
      </CardActions>
    </Card>
  );
};

export default BookCard;