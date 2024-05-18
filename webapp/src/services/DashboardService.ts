import { faker } from "@faker-js/faker";

interface IDashboardService {
	getDashboardStatistics(): Promise<{
		publicationsCount: number;
		articlesCount: number;
		contentFiltersCount: number;
		crawlersCount: number;
		trainingDataCount: number;
		learnersCount: number;
	}>;
}

class DashboardService implements IDashboardService {
	async getDashboardStatistics(): Promise<{ publicationsCount: number; articlesCount: number; contentFiltersCount: number; crawlersCount: number; trainingDataCount: number; learnersCount: number; }> {
		return {
			publicationsCount: faker.number.int({
				max: 100,
			}),
			articlesCount: faker.number.int({
				max: 1000,
			}),
			contentFiltersCount: faker.number.int({
				max: 10,
			}),
			crawlersCount: faker.number.int({
				max: 10,
			}),
			trainingDataCount: faker.number.int({
				max: 10000,
			}),
			learnersCount: faker.number.int({
				max: 10,
			}),
		};
	}
}

export default new DashboardService();