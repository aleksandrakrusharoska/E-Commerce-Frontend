import React, { useEffect, useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import { Country, CountryFormData } from '../../../../api/types/country';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CountryFormData) => void;
  initial?: Country;
}

const empty: CountryFormData = { name: '', continent: '' };

const CountryDialog: React.FC<Props> = ({ open, onClose, onSubmit, initial }) => {
  const [form, setForm] = useState<CountryFormData>(empty);

  useEffect(() => {
    if (open) {
      setForm(initial ? { name: initial.name, continent: initial.continent } : empty);
    }
  }, [open, initial]);

  const set = (field: keyof CountryFormData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name.trim() || !form.continent.trim()) return;
    onSubmit(form);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{initial ? 'Edit Country' : 'Add Country'}</DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
        <TextField label="Name" value={form.name} onChange={set('name')} fullWidth required />
        <TextField label="Continent" value={form.continent} onChange={set('continent')} fullWidth required />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">{initial ? 'Save' : 'Add'}</Button>
      </DialogActions>
    </Dialog>
  );
};

export default CountryDialog;