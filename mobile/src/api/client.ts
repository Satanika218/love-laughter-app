import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT_MS } from '@constants/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS
});

apiClient.interceptors.request.use(async config => {
  // TODO: attach access token from secure storage (Keychain/Keystore abstraction)
  return config;
});

apiClient.interceptors.response.use(
  response => response,
  error => {
    // TODO: handle 401 (refresh-token flow, logout), log errors centrally
    return Promise.reject(error);
  }
);

