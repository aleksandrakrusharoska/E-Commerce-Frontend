import React from 'react';
import { AppBar, Box, Button, Chip, Toolbar, Typography } from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../../hooks/useAuth';

const Header: React.FC = () => {
  const { isAuthenticated, isAdmin, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <MenuBookIcon sx={{ mr: 2 }} />
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Book Rental
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button color="inherit" component={RouterLink} to="/">Home</Button>
          {isAuthenticated && (
            <>
              <Button color="inherit" component={RouterLink} to="/books">Books</Button>
              <Button color="inherit" component={RouterLink} to="/authors">Authors</Button>
              <Button color="inherit" component={RouterLink} to="/countries">Countries</Button>
            </>
          )}
          {isAuthenticated ? (
            <>
              {role && (
                <Chip
                  label={role}
                  size="small"
                  sx={{ color: 'white', borderColor: 'white', mr: 1 }}
                  variant="outlined"
                />
              )}
              <Button color="inherit" onClick={handleLogout}>Logout</Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={RouterLink} to="/login">Login</Button>
              <Button color="inherit" component={RouterLink} to="/register">Register</Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;