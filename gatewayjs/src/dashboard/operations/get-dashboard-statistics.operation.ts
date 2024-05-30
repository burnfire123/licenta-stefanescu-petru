import { Operation } from "../../generics/operations/operation";
import { DashboardStatistics } from "../dto/dashboard-stats.dto";
import { IPublicationRepository } from "../../publications/repositories/interfaces/publication.repository.interface";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import { IContentFilterRepository } from "../../content-filters/repositories/interfaces/content-filter.repository.interface";
import { ICrawlerRepository } from "../../crawlers/repositories/interfaces/crawler.repository.interface";
import { ITrainDataRepository } from "../../train-datas/repositories/interfaces/train-data.repository.interface";
import { ILearnerRepository } from "../../learners/repositories/interfaces/learner.repository.interface";

type TInput = void;
type TOutput = DashboardStatistics;

export class GetDashboardStatisticsOperation extends Operation<TInput, TOutput> {
	constructor(
		private readonly publicationRepository: IPublicationRepository,
		private readonly articleRepository: IArticlesRepository,
		private readonly contentFilterRepository: IContentFilterRepository,
		private readonly crawlerRepository: ICrawlerRepository,
		private readonly trainingDataRepository: ITrainDataRepository,
		private readonly learnerRepository: ILearnerRepository,
	) {
		super();
	}
	async execute(data: void): Promise<TOutput> {
		const [publications, articles, contentFilters, crawlers, trainingData, learners] = await Promise.all([
			this.publicationRepository.countAll(),
			this.articleRepository.countAll(),
			this.contentFilterRepository.countAll(),
			this.crawlerRepository.countAll(),
			this.trainingDataRepository.countAll(),
			this.learnerRepository.countAll(),
		]);
		return {
			counts: {
				publications,
				articles,
				contentFilters,
				crawlers,
				trainingData,
				learners
			}
		};
	}

}