"use client";

import { useContext, useState } from "react";
import { useNotification } from "./NotificationProvider";
import { useAuth } from "./AuthProvider";
import DashboardService from "@/services/DashboardService";
import { DashboardStatistics } from "@/dtos/DashboardStatistics";
import { DashboardContext } from "../state/DashboardContext";

export function DashboardProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [statistics, setStatistics] = useState<DashboardStatistics>();
  const notificationContext = useNotification();
  const authContext = useAuth();

  async function getStatistics() {
    setIsLoading(true);
    try {
      const result = await DashboardService.getDashboardStatistics(
        authContext?.token!
      );
      setStatistics(result);
    } catch (err) {
      if (err instanceof Error) {
        notificationContext?.showError(err.message);
      }
    }
    setIsLoading(false);
  }
  const providedValue = {
    statistics,
    isLoading,
    getStatistics,
  };

  return (
    <DashboardContext.Provider value={providedValue}>
      {children}
    </DashboardContext.Provider>
  );
}

export const useDashboard = () => useContext(DashboardContext);
