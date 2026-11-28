import axios from 'axios';
import useAuthStore from '@/common/storage/useAuthStore';
import { API_BASE_URL, API_TIMEOUT_MILLISECONDS } from '../../../config/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MILLISECONDS,
  withCredentials: true,
});
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) useAuthStore.getState().clearSession();
    return Promise.reject(error);
  },
);