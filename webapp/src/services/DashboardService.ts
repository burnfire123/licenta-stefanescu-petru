import { articles, contentFilters, crawlers, publications, trainingData } from "@/mock/mocks";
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
			contentFiltersCount: contentFilters.length,
			crawlersCount: crawlers.length,
			trainingDataCount: trainingData.length,
			learnersCount: faker.number.int({
				max: 10,
			}),
		};
	}
}

export default new DashboardService();