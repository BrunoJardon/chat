'use client';
import { ReactNode, useEffect, useState } from 'react';
import AuthContext, { type AuthStatus } from '../context/AuthContext';
import { apiClient } from '@/shared/api/apiClient';
import { authApi } from '../api/authApi';
import type { AuthTokens, AuthUser, RegisterRequest } from '@chat/types';
import type { LoginFormValues } from '../schemas/AuthSchema';

export default function AuthProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const refreshed = await apiClient.initializeSession();

        if (!refreshed) {
          setStatus('unauthenticated');
          return;
        }

        const userData = await apiClient.get<AuthUser>('/users/me');

        setUser(userData);
        setStatus('authenticated');
      } catch (error) {
        console.error('Failed to restore session:', error);

        apiClient.clearTokens();
        setUser(null);
        setStatus('unauthenticated');
      }
    };

    checkSession();
  }, []);

  const signUp = async (data: RegisterRequest) => {
    const result = await authApi.register(data);
    const tokens: AuthTokens = {
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    };
    apiClient.setTokens(tokens);

    setUser(result.user);
    setStatus('authenticated');
  };

  const logIn = async (data: LoginFormValues) => {
    const result = await authApi.login(data);
    const tokens: AuthTokens = {
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    };
    apiClient.setTokens(tokens);

    setUser(result.user);
    setStatus('authenticated');
  };

  const logOut = async () => {
    const refreshToken = localStorage.getItem('refreshToken');

    try {
      if (refreshToken) {
        await authApi.logout(refreshToken);
      }
    } catch (error) {
      console.error('Logout request failed:', error);
    } finally {
      apiClient.clearTokens();
      setUser(null);
      setStatus('unauthenticated');
    }
  };

  return (
    <AuthContext.Provider value={{ user, status, logIn, signUp, logOut }}>
      {children}
    </AuthContext.Provider>
  );
}
