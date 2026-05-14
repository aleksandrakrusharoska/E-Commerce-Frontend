import React from 'react';
import {
  Card,
  CardActions,
  CardContent,
  Button,
  IconButton,
  Typography,
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import { Author } from '../../../../api/types/author';

interface Props {
  author: Author;
  onEdit?: () => void;
  onDelete?: () => void;
}

const AuthorCard: React.FC<Props> = ({ author, onEdit, onDelete }) => {
  const navigate = useNavigate();

  return (
    <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6">{author.name} {author.surname}</Typography>
        {author.country && (
          <Typography variant="body2" color="text.secondary">
            From: {author.country.name}
          </Typography>
        )}
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-end', pt: 0 }}>
        <Button
          size="small"
          startIcon={<InfoIcon />}
          onClick={() => navigate(`/authors/${author.id}`)}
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

export default AuthorCard;