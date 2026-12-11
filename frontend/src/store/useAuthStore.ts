"use client";

import { create } from "zustand";
import {
  ApiError,
  api,
  type AuthResponse,
  type AuthUser,
  type LoginPayload,
  type RegisterPayload,
} from "@/services";
import {
  clearAuthToken,
  getAuthToken,
  saveAuthToken,
} from "@/services/auth-token";

type AuthStatus = "loading" | "authenticated" | "unauthenticated" | "error";

interface AuthState {
  user: AuthUser | null;
  status: AuthStatus;
  isSubmitting: boolean;
  errorMessage: string | null;
  updateUser: (user: AuthUser) => void;
  initialize: () => Promise<void>;
  signIn: (payload: LoginPayload) => Promise<void>;
  signUp: (payload: RegisterPayload) => Promise<void>;
  signOut: () => void;
}

let initialization: Promise<void> | null = null;

function setAuthenticated(response: AuthResponse) {
  saveAuthToken(response.access_token);
  useAuthStore.setState({
    user: response.user,
    status: "authenticated",
    errorMessage: null,
  });
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  status: "loading",
  isSubmitting: false,
  errorMessage: null,
  updateUser: (user) => set({ user }),

  initialize: () => {
    if (initialization) {
      return initialization;
    }

    const status = get().status;
    if (status !== "loading" && status !== "error") {
      return Promise.resolve();
    }

    initialization = (async () => {
      const token = getAuthToken();
      if (!token) {
        set({ user: null, status: "unauthenticated", errorMessage: null });
        return;
      }

      set({ status: "loading", errorMessage: null });
      try {
        const user = await api.getCurrentUser();
        set({ user, status: "authenticated" });
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          clearAuthToken();
          set({ user: null, status: "unauthenticated", errorMessage: null });
          return;
        }

        set({
          status: "error",
          errorMessage:
            "No pudimos verificar tu sesión. Revisá tu conexión e intentá de nuevo.",
        });
      } finally {
        initialization = null;
      }
    })();

    return initialization;
  },

  signIn: async (payload) => {
    set({ isSubmitting: true, errorMessage: null });
    try {
      setAuthenticated(await api.login(payload));
    } finally {
      set({ isSubmitting: false });
    }
  },

  signUp: async (payload) => {
    set({ isSubmitting: true, errorMessage: null });
    try {
      setAuthenticated(await api.register(payload));
    } finally {
      set({ isSubmitting: false });
    }
  },

  signOut: () => {
    clearAuthToken();
    set({
      user: null,
      status: "unauthenticated",
      isSubmitting: false,
      errorMessage: null,
    });
  },
}));
