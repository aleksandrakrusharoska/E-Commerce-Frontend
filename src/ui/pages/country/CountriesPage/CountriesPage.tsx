import React, { useState } from 'react';
import { Alert, Box, Button, CircularProgress, Grid, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useCountries } from '../../../../hooks/useCountries';
import { useAuth } from '../../../../hooks/useAuth';
import { Country, CountryFormData } from '../../../../api/types/country';
import CountryCard from '../../../components/country/CountryCard/CountryCard';
import ViewToggle, { ViewMode } from '../../../components/shared/ViewToggle/ViewToggle';
import EntityListView from '../../../components/shared/EntityListView/EntityListView';
import CountryDialog from '../../../components/country/CountryDialog/CountryDialog';
import ConfirmDialog from '../../../components/shared/ConfirmDialog/ConfirmDialog';

const CountriesPage: React.FC = () => {
  const { countries, loading, error, createCountry, updateCountry, deleteCountry } = useCountries();
  const { isAdmin } = useAuth();

  const [view, setView] = useState<ViewMode>('card');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Country | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Country | undefined>();

  const handleOpenAdd = () => { setEditTarget(undefined); setDialogOpen(true); };
  const handleOpenEdit = (country: Country) => { setEditTarget(country); setDialogOpen(true); };
  const handleCloseDialog = () => setDialogOpen(false);

  const handleSubmit = async (data: CountryFormData) => {
    if (editTarget) await updateCountry(editTarget.id, data);
    else await createCountry(data);
  };

  const handleDeleteConfirm = async () => {
    if (deleteTarget) await deleteCountry(deleteTarget.id);
    setDeleteTarget(undefined);
  };

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Countries</Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {isAdmin && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpenAdd}>
              Add Country
            </Button>
          )}
          <ViewToggle view={view} onChange={setView} />
        </Box>
      </Box>

      {view === 'card' ? (
        <Grid container spacing={3}>
          {countries.map((country) => (
            <Grid item xs={12} sm={6} md={4} key={country.id}>
              <CountryCard
                country={country}
                onEdit={isAdmin ? () => handleOpenEdit(country) : undefined}
                onDelete={isAdmin ? () => setDeleteTarget(country) : undefined}
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        <EntityListView
          items={countries}
          getKey={(country) => country.id}
          getPrimary={(country) => country.name}
          getSecondary={(country) => `Continent: ${country.continent}`}
          onEdit={isAdmin ? (country) => handleOpenEdit(country) : undefined}
          onDelete={isAdmin ? (country) => setDeleteTarget(country) : undefined}
        />
      )}

      <CountryDialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
        initial={editTarget}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Country"
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(undefined)}
      />
    </>
  );
};

export default CountriesPage;