import React, { useState } from 'react';
import { Alert, Box, Button, Paper, TextField, Typography } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import axiosInstance from '../../../../axios/axios';

const RegisterPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!username.trim() || !password.trim()) {
      setError('Username and password are required');
      return;
    }
    if (password !== repeatPassword) {
      setError('Passwords do not match');
      return;
    }
    try {
      await axiosInstance.post('/auth/register', { username, password, repeatPassword, name, surname });
      setSuccess(true);
      setTimeout(() => navigate('/login'), 1500);
    } catch {
      setError('Registration failed. Username may already be taken.');
    }
  };

  return (
    <Paper sx={{ p: 4, maxWidth: 400, mx: 'auto', mt: 8 }}>
      <Typography variant="h4" gutterBottom align="center">Register</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>Registration successful! Redirecting...</Alert>}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={success}
        />
        <TextField
          label="First Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={success}
        />
        <TextField
          label="Last Name"
          value={surname}
          onChange={(e) => setSurname(e.target.value)}
          disabled={success}
        />
        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={success}
        />
        <TextField
          label="Confirm Password"
          type="password"
          value={repeatPassword}
          onChange={(e) => setRepeatPassword(e.target.value)}
          disabled={success}
        />
        <Button variant="contained" onClick={handleRegister} disabled={success}>
          Register
        </Button>
        <Typography variant="body2" align="center">
          Already have an account?{' '}
          <RouterLink to="/login" style={{ textDecoration: 'none', color: 'inherit', fontWeight: 'bold' }}>
            Login
          </RouterLink>
        </Typography>
      </Box>
    </Paper>
  );
};

export default RegisterPage;