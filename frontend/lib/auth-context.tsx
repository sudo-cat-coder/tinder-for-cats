"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { login as apiLogin, signup as apiSignup, clearTokens, isLoggedIn, type UserData } from "./api";

interface AuthState {
  user: UserData | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, password1: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  // On mount, check if user is logged in by decoding the JWT
  useEffect(() => {
    if (isLoggedIn()) {
      // Decode JWT to get user info (no extra API call needed)
      try {
        const token = localStorage.getItem("access_token");
        if (token) {
          const payload = JSON.parse(atob(token.split(".")[1]));
          setUser({ id: payload.user_id, email: payload.email || "" });
        }
      } catch {
        clearTokens();
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const data = await apiLogin(email, password);
    const payload = JSON.parse(atob(data.access.split(".")[1]));
    setUser({ id: payload.user_id, email: payload.email || email });
  }, []);

  const signup = useCallback(async (email: string, password: string, password1: string) => {
    await apiSignup(email, password, password1);
    // Auto-login after signup
    await login(email, password);
  }, [login]);

  const logout = useCallback(() => {
    clearTokens();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
