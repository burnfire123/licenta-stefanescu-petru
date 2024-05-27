import { articles, contentFilters, crawlers, publications, trainingData } from "@/mock/mocks";
import { faker } from "@faker-js/faker";
import { gateway } from "./Gateway";
import { DashboardStatistics } from "@/dtos/DashboardStatistics";

interface IDashboardService {
	getDashboardStatistics(token: string): Promise<DashboardStatistics>;
}

class DashboardService implements IDashboardService {
	private readonly gateway = gateway;
	async getDashboardStatistics(token: string): Promise<DashboardStatistics> {
		const result: DashboardStatistics = await this.gateway.post("/dashboard", undefined, token);
		return result;
	}
}

export default new DashboardService();