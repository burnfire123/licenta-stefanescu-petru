import { DashboardStatistics } from "@/dtos/DashboardStatistics";
import { createContext } from "react";

export type DashboardContextType = {
	statistics?: DashboardStatistics;
	isLoading: boolean;
	getStatistics(): Promise<void>;
};
export const DashboardContext = createContext<DashboardContextType | undefined>(undefined);