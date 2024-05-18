"use client";

import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../state/AuthContext";
import { useRouter } from "next/navigation";

export function AuthProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [username, setUsername] = useState<string>();
  const [token, setToken] = useState<string>();
  const router = useRouter();
  async function login(username: string, password: string): Promise<void> {
    setUsername(username);
    localStorage.setItem("username", username);
    localStorage.setItem("token", "");
    router.push("/dashboard");
  }
  async function logout(): Promise<void> {
    setUsername("");
    localStorage.setItem("username", "");
    localStorage.setItem("token", "");
    router.push("/login");
  }
  const providedAuth = {
    token,
    username,
    login,
    logout,
  };

  useEffect(() => {
    const username = localStorage.getItem("username");
    const token = localStorage.getItem("token");
    if (username) {
      setUsername(username);
      setToken(token!);
    }
  }, []);

  return (
    <AuthContext.Provider value={providedAuth}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
