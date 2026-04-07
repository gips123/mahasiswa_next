"use client";

import axios from "axios";
import { create } from "zustand";
import { persist } from "zustand/middleware";

import { login } from "@/lib/sdk/auth/login/methods";
import type { LoginUser } from "@/lib/sdk/auth/login/types";
import { register } from "@/lib/sdk/auth/register/methods";

type LoginInput = {
  email: string;
  password: string;
};

type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

type AuthState = {
  token: string | null;
  user: LoginUser | null;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
  login: (payload: LoginInput) => Promise<void>;
  register: (payload: RegisterInput) => Promise<void>;
  logout: () => void;
};

function toErrorMessage(error: unknown, fallback: string) {
  if (axios.isAxiosError(error)) {
    const message = (error.response?.data as { message?: string } | undefined)?.message;
    return message ?? fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}

function setTokenCookie(token: string) {
  document.cookie = `token=${token}; Path=/; Max-Age=86400; SameSite=Lax`;
}

function clearTokenCookie() {
  document.cookie = "token=; Path=/; Max-Age=0; SameSite=Lax";
}

function setTokenLocalStorage(token: string) {
  window.localStorage.setItem("token", token);
}

function clearTokenLocalStorage() {
  window.localStorage.removeItem("token");
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isLoading: false,
      error: null,

      clearError: () => set({ error: null }),

      login: async (payload) => {
        set({ isLoading: true, error: null });

        try {
          const response = await login(payload);

          setTokenCookie(response.token);
          setTokenLocalStorage(response.token);
          set({ token: response.token, user: response.data, isLoading: false, error: null });
        } catch (error) {
          set({ isLoading: false, error: toErrorMessage(error, "Login gagal") });
          throw error;
        }
      },

      register: async (payload) => {
        set({ isLoading: true, error: null });

        try {
          await register(payload);
          set({ isLoading: false, error: null });
        } catch (error) {
          set({ isLoading: false, error: toErrorMessage(error, "Registrasi gagal") });
          throw error;
        }
      },

      logout: () => {
        clearTokenCookie();
        clearTokenLocalStorage();
        set({ token: null, user: null, error: null });
      },
    }),
    {
      name: "auth-store",
      partialize: (state) => ({ token: state.token, user: state.user }),
    },
  ),
);