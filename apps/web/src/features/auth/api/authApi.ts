import { apiClient } from '@/shared/api/apiClient';
import { AuthResult, LoginRequest, RegisterRequest } from '@chat/types';

export const authApi = {
  login: (data: LoginRequest) =>
    apiClient.post<AuthResult>('/auth/login', data, { auth: false }),
  register: (data: RegisterRequest) =>
    apiClient.post<AuthResult>('/auth/register', data, { auth: false }),
  logout: (refreshToken: string) =>
    apiClient.post<void>('/auth/logout', { refreshToken }, { auth: false }),
};
