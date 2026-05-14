import React from 'react';
import { Box, Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';

const Layout: React.FC = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <Header />
    <Container component="main" maxWidth="lg" sx={{ flexGrow: 1, py: 4 }}>
      <Outlet />
    </Container>
    <Footer />
  </Box>
);

export default Layout;