import type { InternalAxiosRequestConfig } from "axios";

import axiosInstance from "@/lib/axios";

let isInterceptorAttached = false;

export function setupInterceptors() {
  if (isInterceptorAttached) return;

  axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token =
      typeof window !== "undefined" ? window.localStorage.getItem("token") : null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error),
  );

  isInterceptorAttached = true;
}
