import React from 'react';
import { Box, Button, Grid, Paper, Typography } from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import PersonIcon from '@mui/icons-material/Person';
import PublicIcon from '@mui/icons-material/Public';
import { Link as RouterLink } from 'react-router-dom';

const HomePage: React.FC = () => (
  <Box>
    <Paper sx={{ p: 4, mb: 4, textAlign: 'center' }}>
      <Typography variant="h3" gutterBottom>Welcome to Book Rental</Typography>
      <Typography variant="h6" color="text.secondary">
        Browse our collection of books, authors, and countries
      </Typography>
    </Paper>

    <Grid container spacing={3}>
      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <MenuBookIcon sx={{ fontSize: 60, color: 'primary.main' }} />
          <Typography variant="h5" sx={{ my: 2 }}>Books</Typography>
          <Button variant="contained" component={RouterLink} to="/books">View Books</Button>
        </Paper>
      </Grid>
      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <PersonIcon sx={{ fontSize: 60, color: 'primary.main' }} />
          <Typography variant="h5" sx={{ my: 2 }}>Authors</Typography>
          <Button variant="contained" component={RouterLink} to="/authors">View Authors</Button>
        </Paper>
      </Grid>
      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <PublicIcon sx={{ fontSize: 60, color: 'primary.main' }} />
          <Typography variant="h5" sx={{ my: 2 }}>Countries</Typography>
          <Button variant="contained" component={RouterLink} to="/countries">View Countries</Button>
        </Paper>
      </Grid>
    </Grid>
  </Box>
);

export default HomePage;