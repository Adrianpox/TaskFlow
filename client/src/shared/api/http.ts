import axios from 'axios';

import { getAccessToken, removeAccessToken } from '@/shared/lib/token';

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

http.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

http.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      removeAccessToken();

      window.location.href = '/login';
    }

    return Promise.reject(error);
  },
);
