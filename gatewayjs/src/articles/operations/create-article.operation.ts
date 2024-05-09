import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import { GetContentFiltersGroupedByMatchActionOperation } from "../../content-filters/operations/get-content-filters-grouped-by-match-action.operation";
import { IContentFilterRepository } from "../../content-filters/repositories/interfaces/content-filter.repository.interface";
import { Crawler } from "../../crawlers/entities/crawler.entity";
import { ICrawlerRepository } from "../../crawlers/repositories/interfaces/crawler.repository.interface";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import { Publication } from "../../publications/entities/publication.entity";
import { IPublicationRepository } from "../../publications/repositories/interfaces/publication.repository.interface";
import { IRejectedContentRepository } from "../../rejected-contents/repositories/interfaces/rejected-content.repository.interface";
import { Operation } from "../../generics/operations/operation";
import { CreateArticleDto } from "../dto/create-article.dto";
import { Article } from "../entities/article.entity";
import { IArticlesRepository } from "../repositories/interfaces/article.repository.interface";
import { FilterArticleContentOperation } from "./filter-article-content.operation";

export class ArticleCreateOperation extends Operation<
	CreateArticleDto,
	Omit<Article, "content"> & { content: string, sentencesCount: number }
> {
	private validateOperation: ValidateInputOperation<CreateArticleDto>;
	private findPublicationByIdOperation: FindByIdOperation<Publication>;
	private findCrawlerByIdOperation: FindByIdOperation<Crawler>;
	private getContentFiltersByMatchActionOperation: GetContentFiltersGroupedByMatchActionOperation;
	private filterArticleContentOperation: FilterArticleContentOperation;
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
	}
	async execute(data: CreateArticleDto): Promise<Omit<Article, "content"> & { content: string, sentencesCount: number }> {
		await this.validateOperation.execute(data);
		const publication = await this.findPublicationByIdOperation.execute(
			data.publicationId,
		);
		const crawler = await this.findCrawlerByIdOperation.execute(
			publication.crawlerId,
		);
		if (!crawler.active) {
			throw new ConflictException({
				error: "Crawler is disabled.",
				id: crawler.id,
			});
		}
		const article = await this.articleRepository.create(data);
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
