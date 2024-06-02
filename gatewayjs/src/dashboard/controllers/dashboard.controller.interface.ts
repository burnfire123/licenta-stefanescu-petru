import { DashboardStatistics } from "../dto/dashboard-stats.dto";

export interface IDashboardController {
	getStatistics(): Promise<DashboardStatistics>;
}