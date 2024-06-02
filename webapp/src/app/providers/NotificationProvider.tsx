"use client";

import { useContext } from "react";
import { NotificationContext } from "../state/NotificationContext";
import { useToast } from "@chakra-ui/react";

export function NotificationProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const toast = useToast({
    position: "top",
    duration: 3000,
    isClosable: true,
  });
  function showSuccess(message: string) {
    toast({
      title: "Success!",
      description: message,
      status: "success",
    });
  }
  function showError(message: string) {
    toast({
      title: "Error!",
      description: message,
      status: "error",
    });
  }
  const providedValue = {
    showSuccess,
    showError,
  };

  return (
    <NotificationContext.Provider value={providedValue}>
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotification = () => useContext(NotificationContext);
