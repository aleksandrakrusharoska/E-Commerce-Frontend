import React, { useState } from 'react';
import { AuthContext } from '../contexts/authContext';

const parsePayload = (token: string): Record<string, unknown> | null => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
};

const isTokenExpired = (token: string): boolean => {
  const payload = parsePayload(token);
  if (!payload?.exp) return true;
  return (payload.exp as number) * 1000 < Date.now();
};

const parseRole = (token: string): string | null => {
  const payload = parsePayload(token);
  if (!payload) return null;
  const roles = payload.roles as string[] | undefined;
  const authorities = payload.authorities as { authority: string }[] | undefined;
  return (payload.role ?? roles?.[0] ?? authorities?.[0]?.authority ?? null) as string | null;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => {
    const stored = localStorage.getItem('token');
    if (stored && isTokenExpired(stored)) {
      localStorage.removeItem('token');
      return null;
    }
    return stored;
  });

  const role = token ? parseRole(token) : null;

  const login = (newToken: string) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        role,
        isAuthenticated: Boolean(token),
        isAdmin: role === 'ROLE_ADMIN',
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};