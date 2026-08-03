import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";

import { storage } from "./storage";

const API_URL =
  process.env.EXPO_PUBLIC_API_URL ??
  "https://api.grocerypluss.in";

export const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  async (
    config: InternalAxiosRequestConfig,
  ) => {
    const token = await storage.getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

let loggingOut = false;

api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const status = error.response?.status;

    if (status === 401 && !loggingOut) {
      loggingOut = true;

      try {
        await storage.logout();
      } finally {
        setTimeout(() => {
          loggingOut = false;
        }, 500);
      }
    }

    return Promise.reject(error);
  },
);

export default api;