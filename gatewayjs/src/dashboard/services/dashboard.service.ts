import { Inject, Injectable } from '@nestjs/common';
import { IPublicationRepository } from '../../publications/repositories/interfaces/publication.repository.interface';
import { PublicationRepository } from '../../publications/repositories/publication.repository';
import { IDashboardService } from './dashboard.service.interface';
import { DashboardStatistics } from '../dto/dashboard-stats.dto';
import { GetDashboardStatisticsOperation } from '../operations/get-dashboard-statistics.operation';
import { ArticlesRepository } from '../../articles/repositories/article.repository';
import { IArticlesRepository } from '../../articles/repositories/interfaces/article.repository.interface';
import { ContentFilterRepository } from '../../content-filters/repositories/content-filter.repository';
import { IContentFilterRepository } from '../../content-filters/repositories/interfaces/content-filter.repository.interface';
import { CrawlerRepository } from '../../crawlers/repositories/crawler.repository';
import { ICrawlerRepository } from '../../crawlers/repositories/interfaces/crawler.repository.interface';
import { TrainDataRepository } from '../../train-datas/repositories/train-data.repository';
import { ITrainDataRepository } from '../../train-datas/repositories/interfaces/train-data.repository.interface';
import { LearnerRepository } from '../../learners/repositories/learner.repository';
import { ILearnerRepository } from '../../learners/repositories/interfaces/learner.repository.interface';

@Injectable()
export class DashboardService implements IDashboardService {
	private readonly getDashboardStatisticsOperation: GetDashboardStatisticsOperation;
	constructor(
		@Inject(PublicationRepository)
		publicationRepository: IPublicationRepository,
		@Inject(ArticlesRepository)
		articleRepository: IArticlesRepository,
		@Inject(ContentFilterRepository)
		contentFilterRepository: IContentFilterRepository,
		@Inject(CrawlerRepository)
		crawlerRepository: ICrawlerRepository,
		@Inject(TrainDataRepository)
		trainDataRepository: ITrainDataRepository,
		@Inject(LearnerRepository)
		learnerRepository: ILearnerRepository,
	) {
		this.getDashboardStatisticsOperation = new GetDashboardStatisticsOperation(
			publicationRepository,
			articleRepository,
			contentFilterRepository,
			crawlerRepository,
			trainDataRepository,
			learnerRepository
		);
	}
	getStatistics(): Promise<DashboardStatistics> {
		return this.getDashboardStatisticsOperation.execute();
	}

}
