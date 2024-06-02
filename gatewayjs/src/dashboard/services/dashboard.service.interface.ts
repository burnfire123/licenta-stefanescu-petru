import { DashboardStatistics } from "../dto/dashboard-stats.dto";

export interface IDashboardService {
	getStatistics(): Promise<DashboardStatistics>;
}