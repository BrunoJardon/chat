import type { AuthTokens, RefreshRequest } from '@chat/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
  throw new Error('NEXT_PUBLIC_API_URL is not defined');
}

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly data: unknown
  ) {
    super(
      typeof data === 'object' &&
        data !== null &&
        'message' in data &&
        typeof data.message === 'string'
        ? data.message
        : `HTTP Error ${status}`
    );

    this.name = 'ApiError';
  }
}

interface RequestOptions extends RequestInit {
  auth?: boolean;
  retryOnUnauthorized?: boolean;
}

class ApiClient {
  private accessToken: string | null = null;
  private refreshPromise: Promise<boolean> | null = null;

  private readonly refreshStorageKey = 'refreshToken';

  setTokens(tokens: AuthTokens): void {
    this.accessToken = tokens.accessToken;

    if (typeof window !== 'undefined') {
      localStorage.setItem(this.refreshStorageKey, tokens.refreshToken);
    }
  }

  clearTokens(): void {
    this.accessToken = null;

    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.refreshStorageKey);
    }
  }

  private getRefreshToken(): string | null {
    if (typeof window === 'undefined') {
      return null;
    }

    return localStorage.getItem(this.refreshStorageKey);
  }

  private async refreshAccessToken(): Promise<boolean> {
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    this.refreshPromise = this.performRefresh();

    try {
      return await this.refreshPromise;
    } finally {
      this.refreshPromise = null;
    }
  }

  private async performRefresh(): Promise<boolean> {
    const refreshToken = this.getRefreshToken();

    if (!refreshToken) {
      this.clearTokens();
      return false;
    }

    try {
      const body: RefreshRequest = { refreshToken };

      const response = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        this.clearTokens();
        return false;
      }

      const tokens: AuthTokens = await response.json();

      this.setTokens(tokens);

      return true;
    } catch {
      this.clearTokens();
      return false;
    }
  }

  async initializeSession(): Promise<boolean> {
    return this.refreshAccessToken();
  }

  async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const { auth = true, retryOnUnauthorized = true, ...fetchOptions } = options;

    const headers = new Headers(fetchOptions.headers);

    if (fetchOptions.body && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    if (auth && this.accessToken) {
      headers.set('Authorization', `Bearer ${this.accessToken}`);
    }

    let response = await fetch(`${API_URL}${endpoint}`, {
      ...fetchOptions,
      headers,
    });

    if (
      response.status === 401 &&
      auth &&
      retryOnUnauthorized &&
      endpoint !== '/auth/refresh'
    ) {
      const refreshed = await this.refreshAccessToken();

      if (refreshed) {
        headers.set('Authorization', `Bearer ${this.accessToken}`);

        response = await fetch(`${API_URL}${endpoint}`, {
          ...fetchOptions,
          headers,
        });
      } else {
        this.clearTokens();
      }
    }

    if (!response.ok) {
      const data = await response.json().catch(() => null);

      throw new ApiError(response.status, data);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return response.json() as Promise<T>;
  }

  get<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'GET',
    });
  }

  post<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  }

  patch<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PATCH',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  }

  delete<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'DELETE',
    });
  }
}

export const apiClient = new ApiClient();
