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
import { Author, AuthorFormData } from '../../../../api/types/author';
import { Country } from '../../../../api/types/country';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: AuthorFormData) => void;
  initial?: Author;
  countries: Country[];
}

const empty: AuthorFormData = { name: '', surname: '', countryId: 0 };

const AuthorDialog: React.FC<Props> = ({ open, onClose, onSubmit, initial, countries }) => {
  const [form, setForm] = useState<AuthorFormData>(empty);

  useEffect(() => {
    if (open) {
      setForm(
        initial
          ? { name: initial.name, surname: initial.surname, countryId: initial.country?.id ?? 0 }
          : empty
      );
    }
  }, [open, initial]);

  const set = (field: keyof AuthorFormData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: field === 'countryId' ? Number(e.target.value) : e.target.value }));

  const handleSubmit = () => {
    if (!form.name.trim() || !form.surname.trim() || !form.countryId) return;
    onSubmit(form);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{initial ? 'Edit Author' : 'Add Author'}</DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
        <TextField label="Name" value={form.name} onChange={set('name')} fullWidth required />
        <TextField label="Surname" value={form.surname} onChange={set('surname')} fullWidth required />
        <TextField
          select
          label="Country"
          value={form.countryId || ''}
          onChange={set('countryId')}
          fullWidth
          required
        >
          {countries.map((c) => (
            <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>
          ))}
        </TextField>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">{initial ? 'Save' : 'Add'}</Button>
      </DialogActions>
    </Dialog>
  );
};

export default AuthorDialog;