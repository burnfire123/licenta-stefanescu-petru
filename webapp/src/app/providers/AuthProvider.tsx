"use client";

import { useContext, useState } from "react";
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
    router.push("/dashboard");
  }
  async function logout(): Promise<void> {
    setUsername("");
    router.push("/login");
  }
  const providedAuth = {
    token,
    username,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={providedAuth}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
