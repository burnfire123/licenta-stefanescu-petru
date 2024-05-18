"use client";
import { useAuth } from "@/app/providers/AuthProvider";
import AppBar from "@/app/sections/AppBar";
import React from "react";

export default function WithAppbarLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const authData = useAuth();
  return (
    <AppBar username={authData!.username!} handleLogout={authData!.logout}>
      {children}
    </AppBar>
  );
}
