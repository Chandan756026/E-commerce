import axios from "axios";
import { signOut } from "next-auth/react";
import { BASE_URL } from "./api";

const axiosInstance = axios.create({ baseURL: BASE_URL });

let isRefreshing = false;
let failedQueue: {
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}[] = [];

const processQueue = (error: unknown, token: string | null) => {
  failedQueue.forEach((p) => {
    if (error) p.reject(error);
    else p.resolve(token!);
  });
  failedQueue = [];
};

axiosInstance.interceptors.request.use((config) => {
  const headers = config.headers;
  if (!headers) return config;

  const authorization =
    typeof headers.get === "function"
      ? headers.get("Authorization")
      : headers.Authorization;

  if (authorization) {
    if (typeof headers.delete === "function") {
      headers.delete("X-Guest-ID");
    } else {
      delete headers["X-Guest-ID"];
    }
  }

  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers["Authorization"] = `Bearer ${token}`;
          return axiosInstance(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshRes = await fetch("/api/auth/refresh-token", {
          method: "POST",
        });
        if (!refreshRes.ok) throw new Error("Refresh failed");

        const { accessToken: newToken } = await refreshRes.json();
        if (!newToken) throw new Error("No access token after refresh");

        processQueue(null, newToken);
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        signOut({ callbackUrl: "/login" });
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
