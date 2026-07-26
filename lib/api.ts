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
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ======================
// REQUEST INTERCEPTOR
// ======================

api.interceptors.request.use(
  async (
    config: InternalAxiosRequestConfig,
  ) => {
    try {
      const token =
        await storage.getToken();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      console.log("");
      console.log(
        "======================================",
      );
      console.log(
        `🚀 ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`,
      );
      console.log(
        "Authorization:",
        token
          ? "Bearer Token Attached"
          : "No Token",
      );
      console.log(
        "======================================",
      );

      return config;
    } catch (error) {
      console.log(
        "❌ Request Interceptor Error",
        error,
      );

      return Promise.reject(error);
    }
  },
  (error) => Promise.reject(error),
);

// ======================
// RESPONSE INTERCEPTOR
// ======================

api.interceptors.response.use(
  (response) => {
    console.log("");
    console.log(
      "======================================",
    );
    console.log(
      `✅ ${response.status} ${response.config.url}`,
    );
    console.log(
      "======================================",
    );

    return response;
  },

  async (error: AxiosError<any>) => {
    console.log("");
    console.log(
      "======================================",
    );
    console.log("❌ API REQUEST FAILED");
    console.log(
      "URL:",
      `${API_URL}${error.config?.url}`,
    );
    console.log(
      "Method:",
      error.config?.method?.toUpperCase(),
    );
    console.log(
      "Status:",
      error.response?.status,
    );
    console.log(
      "Response:",
      error.response?.data,
    );
    console.log(
      "Message:",
      error.message,
    );
    console.log(
      "======================================",
    );

    // Login failed
    if (
      error.response?.status === 401 &&
      error.config?.url === "/auth/login"
    ) {
      console.log(
        "🔒 Invalid login credentials",
      );

      await storage.clear();
    }

    // Session expired
    if (
      error.response?.status === 401 &&
      error.config?.url !== "/auth/login"
    ) {
      console.log(
        "⚠️ Session expired",
      );
    }

    // Forbidden
    if (error.response?.status === 403) {
      console.log(
        "⛔ Access denied",
      );
    }

    // Not Found
    if (error.response?.status === 404) {
      console.log(
        "📄 Resource not found",
      );
    }

    // Validation Error
    if (error.response?.status === 422) {
      console.log(
        "📝 Validation failed",
      );
    }

    // Internal Server Error
    if (error.response?.status === 500) {
      console.log(
        "💥 Internal server error",
      );
    }

    // Timeout
    if (
      error.code === "ECONNABORTED"
    ) {
      console.log(
        "⌛ Request timeout",
      );
    }

    // Network Error
    if (
      error.message === "Network Error"
    ) {
      console.log(
        "🌐 Unable to connect to API server",
      );
      console.log(
        "Server:",
        API_URL,
      );
    }

    return Promise.reject(error);
  },
);

export default api;