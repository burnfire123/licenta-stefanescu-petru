import { articles, crawlers, publications } from "@/mock/mocks";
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
			publicationsCount: publications.length,
			articlesCount: articles.length,
			contentFiltersCount: faker.number.int({
				max: 10,
			}),
			crawlersCount: crawlers.length,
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