import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { api } from "@/lib/api";
import type { User } from "@/types";

type AuthResponse = { accessToken: string; user: User };
type AuthContextValue = {
  user: User | null;
  token: string | null;
  isDemo: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (displayName: string, email: string, password: string) => Promise<void>;
  enterDemo: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);
const TOKEN_KEY = "flowpilot.token";
const USER_KEY = "flowpilot.user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem(USER_KEY);
    return stored ? JSON.parse(stored) as User : null;
  });
  const [isDemo, setIsDemo] = useState(() => localStorage.getItem(TOKEN_KEY) === "demo");

  function persist(response: AuthResponse) {
    localStorage.setItem(TOKEN_KEY, response.accessToken);
    localStorage.setItem(USER_KEY, JSON.stringify(response.user));
    setToken(response.accessToken);
    setUser(response.user);
    setIsDemo(false);
  }

  async function login(email: string, password: string) {
    persist(await api<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }));
  }

  async function register(displayName: string, email: string, password: string) {
    persist(await api<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ displayName, email, password }),
    }));
  }

  function enterDemo() {
    const demoUser = { id: "demo", email: "alex@flowpilot.dev", displayName: "Alex Morgan", timezone: "Asia/Calcutta" };
    persist({ accessToken: "demo", user: demoUser });
    setIsDemo(true);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
    setIsDemo(false);
  }

  const value = useMemo(() => ({ user, token, isDemo, login, register, enterDemo, logout }),
    [user, token, isDemo]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}

