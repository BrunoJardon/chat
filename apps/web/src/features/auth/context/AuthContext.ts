import type { AuthUser, LoginRequest, RegisterRequest } from '@chat/types';
import { createContext } from 'react';

export type AuthStatus = 'loading' | 'unauthenticated' | 'authenticated';

export interface AuthContextType {
  user: AuthUser | null;
  status: AuthStatus;

  logIn: (data: LoginRequest) => Promise<void>;
  signUp: (data: RegisterRequest) => Promise<void>;
  logOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export default AuthContext;
