import { create } from "zustand";
import axios from "axios";

export type Recipe = {
  id: number;
  title: string;
  description: string | null;
  ingredients: string;
  cookingInstructions: string;
  createdAt: Date;
  updatedAt: Date;
  authorId: number;
};

export type User = {
  id: number | null;
  name: string;
  email: string;
  recipes?: Recipe[];
};

type AuthState = {
  user: User | null;
  token: string;
  isLoggedIn: boolean;

  registerUser: (data: { name: string; email: string; password: string }) => Promise<void>;
  login: (data: { email: string; password: string }) => Promise<void>;
  logout: () => void;

  setUserAndToken: (user: User, token: string) => void;
  restoreAuthFromStorage: () => void;
};

const getInitialUser = (): User | null => {
  if (typeof window === "undefined") return null; // SSR guard
  const storedUser = localStorage.getItem("authUser");
  if (!storedUser) return null;

  try {
    return JSON.parse(storedUser);
  } catch {
    return null;
  }
};

const getInitialToken = (): string => {
  if (typeof window === "undefined") return "";
  return localStorage.getItem("authToken") || "";
};

const getInitialIsLoggedIn = (): boolean => {
  if (typeof window === "undefined") return false;
  return !!localStorage.getItem("authToken");
};

export const useAuthStore = create<AuthState>((set) => ({
    user: getInitialUser(),
    token: getInitialToken(),
    isLoggedIn: getInitialIsLoggedIn(),

    setUserAndToken: (user, token) => {
        set({
            user,
            token,
            isLoggedIn: true,
        });
        localStorage.setItem("authUser", JSON.stringify(user));
        localStorage.setItem("authToken", token);
    },

    registerUser: async ({ name, email, password }) => {
        try {
            const response = await axios.post("https://flavorai.onrender.com/auth/register", { name, email, password });
            const { user, token } = response.data;
            set({
                user,
                token,
                isLoggedIn: true,
            });
            localStorage.setItem("authUser", JSON.stringify(user));
            localStorage.setItem("authToken", token);
        } catch (error) {
            console.error("Registration error:", error);
            throw error;
        }
    },

    login: async ({ email, password }) => {
        try {
            const response = await axios.post("https://flavorai.onrender.com/auth/login", { email, password });
            const { user, token } = response.data;
            set({
                user,
                token,
                isLoggedIn: true,
            });
            localStorage.setItem("authUser", JSON.stringify(user));
            localStorage.setItem("authToken", token);
        } catch (error) {
            console.error("Login error:", error);
            throw error;
        }
    },

    logout: () => {
        set({
            user: null,
            token: "",
            isLoggedIn: false,
        });
        localStorage.removeItem("authUser");
        localStorage.removeItem("authToken");
    },

    restoreAuthFromStorage: () => {
        if (typeof window === "undefined") return;

        const storedUser = localStorage.getItem("authUser");
        const storedToken = localStorage.getItem("authToken");

        if (storedUser && storedToken) {
            try {
                const user = JSON.parse(storedUser);
                set({
                    user,
                    token: storedToken,
                    isLoggedIn: true,
                });
            } catch (error) {
                console.error("Failed to parse stored user", error);
                set({
                    user: null,
                    token: "",
                    isLoggedIn: false,
                });
            }
        }
    },
}));
