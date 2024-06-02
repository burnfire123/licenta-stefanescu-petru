"use client";

import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../state/AuthContext";
import { useRouter } from "next/navigation";
import AuthService from "@/services/AuthService";
import { useNotification } from "./NotificationProvider";

export function AuthProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [username, setUsername] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();
  const notificationContext = useNotification();
  async function login(username: string, password: string): Promise<void> {
    setIsLoading(true);
    try {
      const { token } = await AuthService.login(username, password);
      setUsername(username);
      setToken(token);
      localStorage.setItem("username", username);
      localStorage.setItem("token", token);
      router.push("/dashboard");
      notificationContext?.showSuccess(`Welcome back, ${username}!`);
    } catch (err: any) {
      if (err instanceof Error) {
        notificationContext?.showError(
          "Login failed. Please check your credentials and try again!"
        );
      }
    }
    setIsLoading(false);
  }
  async function logout(): Promise<void> {
    setIsLoading(true);
    setUsername(null);
    setToken(null);
    localStorage.setItem("username", "");
    localStorage.setItem("token", "");
    router.push("/login");
    setIsLoading(false);
  }
  const providedAuth = {
    token,
    username,
    isLoading,
    login,
    logout,
  };

  useEffect(() => {
    const username = localStorage.getItem("username");
    const token = localStorage.getItem("token");
    if (username) {
      setUsername(username);
      setToken(token);
    }
  }, []);

  return (
    <AuthContext.Provider value={providedAuth}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
