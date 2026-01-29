// lib/axios-client.ts
import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';
import { getCookie, setCookie, deleteCookie } from 'cookies-next';
import { SERVER_URL } from '../constants';

// Client-only axios instance
export const axiosClientApi: AxiosInstance = axios.create({
  baseURL: SERVER_URL,
  withCredentials: true,
});

// Clear cookies and redirect
function redirectToLogin(): void {
  deleteCookie('accessToken');
  deleteCookie('refreshToken');
  window.location.href = '/login';
}

// Track ongoing refresh to prevent multiple calls
let refreshPromise: Promise<void> | null = null;

// Request interceptor: Add auth header
axiosClientApi.interceptors.request.use(
  async (config) => {
    const token = getCookie('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor: Handle 401 and refresh
axiosClientApi.interceptors.response.use(
  async (response) => response,
  async (error: AxiosError) => {
    const originalConfig = error.config as AxiosRequestConfig & { _retry?: boolean };

    // Only retry on 401 and if we haven't retried yet
    if (error.response?.status === 401 && !originalConfig._retry) {
      const refreshToken = getCookie('refreshToken');

      if (refreshToken) {
        originalConfig._retry = true;

        // Wait if refresh already in progress
        if (refreshPromise) {
          try {
            await refreshPromise;
            return axiosClientApi(originalConfig);
          } catch {
            return Promise.reject(error);
          }
        }

        // Start new refresh
        refreshPromise = axiosClientApi
          .post('/api/auth/refresh', {}, { withCredentials: true })
          .then((response) => {
            const { accessToken, refreshToken } = response.data || {};
            
            if (accessToken) {
              setCookie('accessToken', accessToken);
            }
            if (refreshToken) {
              setCookie('refreshToken', refreshToken);
            }
          })
          .catch((err) => {
            redirectToLogin();
            throw err;
          })
          .finally(() => {
            refreshPromise = null;
          });

        try {
          await refreshPromise;
          return axiosClientApi(originalConfig);
        } catch {
          return Promise.reject(error);
        }
      }
    }

    return Promise.reject(error);
  },
);