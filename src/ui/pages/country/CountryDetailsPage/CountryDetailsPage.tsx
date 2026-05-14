import React from 'react';
import { Alert, Box, Button, CircularProgress, Paper, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useParams, useNavigate } from 'react-router-dom';
import { useCountry } from '../../../../hooks/useCountries';

const CountryDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { country, loading, error } = useCountry(Number(id));

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!country) return <Alert severity="warning">Country not found</Alert>;

  return (
    <Paper sx={{ p: 4 }}>
      <Box sx={{ mb: 2 }}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/countries')}>
          Back to Countries
        </Button>
      </Box>
      <Typography variant="h4" gutterBottom>{country.name}</Typography>
      <Typography variant="h6" color="text.secondary">
        Continent: {country.continent}
      </Typography>
    </Paper>
  );
};

export default CountryDetailsPage;