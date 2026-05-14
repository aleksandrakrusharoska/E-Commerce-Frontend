import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const Footer: React.FC = () => (
  <Box component="footer" sx={{ py: 3, mt: 'auto', bgcolor: 'grey.200' }}>
    <Container maxWidth="lg">
      <Typography variant="body2" color="text.secondary" align="center">
        © {new Date().getFullYear()} Book Rental App
      </Typography>
    </Container>
  </Box>
);

export default Footer;