import React, { useEffect, useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
} from '@mui/material';
import { Book, BookFormData, CATEGORIES, STATES } from '../../../../api/types/book';
import { Author } from '../../../../api/types/author';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: BookFormData) => void;
  initial?: Book;
  authors: Author[];
}

const empty: BookFormData = { name: '', category: '', state: '', availableCopies: 1, authorId: 0 };

const BookDialog: React.FC<Props> = ({ open, onClose, onSubmit, initial, authors }) => {
  const [form, setForm] = useState<BookFormData>(empty);

  useEffect(() => {
    if (open) {
      setForm(
        initial
          ? {
              name: initial.name,
              category: initial.category,
              state: initial.state,
              availableCopies: initial.availableCopies,
              authorId: initial.author?.id ?? 0,
            }
          : empty
      );
    }
  }, [open, initial]);

  const set = (field: keyof BookFormData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({
      ...f,
      [field]: field === 'availableCopies' || field === 'authorId' ? Number(e.target.value) : e.target.value,
    }));

  const handleSubmit = () => {
    if (!form.name.trim() || !form.category || !form.state) return;
    if (!initial && !form.authorId) return;
    onSubmit(form);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{initial ? 'Edit Book' : 'Add Book'}</DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
        <TextField label="Title" value={form.name} onChange={set('name')} fullWidth required />
        <TextField
          select
          label="Category"
          value={form.category}
          onChange={set('category')}
          fullWidth
          required
        >
          {CATEGORIES.map((c) => (
            <MenuItem key={c} value={c}>{c}</MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="State"
          value={form.state}
          onChange={set('state')}
          fullWidth
          required
        >
          {STATES.map((s) => (
            <MenuItem key={s} value={s}>{s}</MenuItem>
          ))}
        </TextField>
        <TextField
          label="Available Copies"
          type="number"
          value={form.availableCopies}
          onChange={set('availableCopies')}
          fullWidth
          required
          inputProps={{ min: 0 }}
        />
        {!initial && (
          <TextField
            select
            label="Author"
            value={form.authorId || ''}
            onChange={set('authorId')}
            fullWidth
            required
          >
            {authors.map((a) => (
              <MenuItem key={a.id} value={a.id}>
                {a.name} {a.surname}
              </MenuItem>
            ))}
          </TextField>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">{initial ? 'Save' : 'Add'}</Button>
      </DialogActions>
    </Dialog>
  );
};

export default BookDialog;