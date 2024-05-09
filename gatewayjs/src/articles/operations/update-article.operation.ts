import Joi from "joi";
import { GetContentFiltersGroupedByMatchActionOperation } from "../../content-filters/operations/get-content-filters-grouped-by-match-action.operation";
import { IContentFilterRepository } from "../../content-filters/repositories/interfaces/content-filter.repository.interface";
import { Crawler } from "../../crawlers/entities/crawler.entity";
import { ICrawlerRepository } from "../../crawlers/repositories/interfaces/crawler.repository.interface";
import { Publication } from "../../publications/entities/publication.entity";
import { IPublicationRepository } from "../../publications/repositories/interfaces/publication.repository.interface";
import { IRejectedContentRepository } from "../../rejected-contents/repositories/interfaces/rejected-content.repository.interface";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article } from "../entities/article.entity";
import { IArticlesRepository } from "../repositories/interfaces/article.repository.interface";
import { FilterArticleContentOperation } from "./filter-article-content.operation";

type TInput = UpdateArticleDto & { id: string };
type TOutput = Omit<Article, "content"> & { content: string, sentencesCount: number };

export class ArticleUpdateOperation extends Operation<TInput, TOutput> {
	private validateOperation: ValidateInputOperation<UpdateArticleDto>;
	private findPublicationByIdOperation: FindByIdOperation<Publication>;
	private findCrawlerByIdOperation: FindByIdOperation<Crawler>;
	private getContentFiltersByMatchActionOperation: GetContentFiltersGroupedByMatchActionOperation;
	private filterArticleContentOperation: FilterArticleContentOperation;
	private findArticleByIdOperation: FindByIdOperation<Omit<Article, "content"> & { content: string, sentencesCount: number }>;
	constructor(
		private readonly articleRepository: IArticlesRepository,
		articleJoiSchema: Joi.ObjectSchema,
		publicationRepository: IPublicationRepository,
		crawlerRepository: ICrawlerRepository,
		contentFilterRepository: IContentFilterRepository,
		rejectedContentRepository: IRejectedContentRepository,
	) {
		super();
		this.validateOperation = new ValidateInputOperation(articleJoiSchema);
		this.findPublicationByIdOperation = new FindByIdOperation(
			publicationRepository,
		);
		this.findCrawlerByIdOperation = new FindByIdOperation(crawlerRepository);
		this.getContentFiltersByMatchActionOperation =
			new GetContentFiltersGroupedByMatchActionOperation(
				contentFilterRepository,
			);
		this.filterArticleContentOperation = new FilterArticleContentOperation(
			articleRepository,
			rejectedContentRepository,
			contentFilterRepository
		);
		this.findArticleByIdOperation = new FindByIdOperation(articleRepository);
	}
	async execute(data: TInput): Promise<Omit<Article, "content"> & { content: string, sentencesCount: number }> {
		await this.validateOperation.execute(data);
		await this.findArticleByIdOperation.execute(data.id);
		const publication = await this.findPublicationByIdOperation.execute(
			data.publicationId,
		);
		const crawler = await this.findCrawlerByIdOperation.execute(
			publication.crawlerId,
		);
		const article = await this.articleRepository.update(data.id, data);
		const groupedContentFilters =
			await this.getContentFiltersByMatchActionOperation.execute();
		for (const rule of groupedContentFilters.delete) {
			await this.filterArticleContentOperation.execute({
				article,
				rule,
			});
		}
		for (const rule of groupedContentFilters.reject) {
			await this.filterArticleContentOperation.execute({
				article,
				rule,
			});
		}
		return this.articleRepository.findById(article.id);
	}
}
