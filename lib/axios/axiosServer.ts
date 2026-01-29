import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';
import { cookies } from 'next/headers';
import { BASE_URL } from '../constants';

// Global promise to track ongoing refresh
let refreshPromise: Promise<string> | null = null;

// Create instance
export const axiosServerApi: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});



// Universal cookie getter (works on server & client)
function getCookie(name: string): string | undefined {
  if (typeof window === 'undefined') {
    const cookieStore = cookies();
    return cookieStore.get(name)?.value;
  }
  const match = document.cookie
    .split('; ')
    .find(row => row.startsWith(`${name}=`));
  return match ? match.split('=')[1] : undefined;
}

// Handle 401 by refreshing token
async function handle401Error(error: AxiosError): Promise<any> {
  const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
  
  if (!originalRequest._retry && error.response?.status === 401) {
    originalRequest._retry = true;
    
    try {
      const newToken = await getFreshAccessToken();
      originalRequest.headers!.Authorization = `Bearer ${newToken}`;
      return axiosServerApi(originalRequest); // Retry with new token
    } catch {
      return Promise.reject(error);
    }
  }
  
  return Promise.reject(error);
}

// Single promise refresh (if multiple calls, reuse same promise)
async function getFreshAccessToken(): Promise<string> {
  // If refresh already happening, wait for it
  if (refreshPromise) {
    return refreshPromise;
  }

  // Start new refresh request
  refreshPromise = axiosServerApi
    .post('/api/auth/refresh', {}, { withCredentials: true })
    .then(res => res.data.accessToken)
    .catch(err => {
      redirectToLogin();
      throw err;
    })
    .finally(() => {
      refreshPromise = null; // Clear when done
    });

  return refreshPromise;
}

// Redirect to login (SSR-safe)
function redirectToLogin(): void {
  if (typeof window !== 'undefined') {
    document.cookie = 'accessToken=; Max-Age=0; path=/';
    document.cookie = 'refreshToken=; Max-Age=0; path=/';
    window.location.href = '/login';
  }
}

// Request interceptor: add auth header
axiosServerApi.interceptors.request.use((config) => {
  const accessToken = getCookie('accessToken');
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Response interceptor: handle 401
axiosServerApi.interceptors.response.use(
  (response) => response,
  async (error) => handle401Error(error)
);