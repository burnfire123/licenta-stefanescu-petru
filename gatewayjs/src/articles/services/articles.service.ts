import { Inject, Injectable } from "@nestjs/common";
import Joi from "joi";
import { ContentFilterRepository } from "../../content-filters/repositories/content-filter.repository";
import { IContentFilterRepository } from "../../content-filters/repositories/interfaces/content-filter.repository.interface";
import { CrawlerRepository } from "../../crawlers/repositories/crawler.repository";
import { ICrawlerRepository } from "../../crawlers/repositories/interfaces/crawler.repository.interface";
import { IPublicationRepository } from "../../publications/repositories/interfaces/publication.repository.interface";
import { PublicationRepository } from "../../publications/repositories/publication.repository";
import { IRejectedContentRepository } from "../../rejected-contents/repositories/interfaces/rejected-content.repository.interface";
import { RejectedContentRepository } from "../../rejected-contents/repositories/rejected-content.repository";
import CRUDService from "../../generics/services/crud.service";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article } from "../entities/article.entity";
import { ArticleCreateOperation } from "../operations/create-article.operation";
import { ArticleUpdateOperation } from "../operations/update-article.operation";
import { ArticlesRepository } from "../repositories/article.repository";
import { IArticlesRepository } from "../repositories/interfaces/article.repository.interface";
import { IArticleService } from "./interfaces/article.interface";
import { articleJoiSchema } from "../schemas/joi/article.joi.schema";
import { Operation } from "../../generics/operations/operation";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import GetAllOperation from "../../generics/operations/crud/get-all.operation";
import { WithId } from "../../generics/types/with-id.type";
import DeleteOperation from "../../generics/operations/crud/delete.operation";
import { SearchContentDto } from "../dto/search-content.dto";
import { SearchContentOperation } from "../operations/search-content.operation";
import { TargetRepository } from "../../targets/repositories/target.repository";
import { ITargetRepository } from "../../targets/repositories/interfaces/target.repository.interface";
import { searchContentJoiSchema } from "../schemas/joi/search-content.joi.schema";

@Injectable()
export class ArticlesService
	implements IArticleService {
	constructor(
		@Inject(ArticlesRepository) articleRepository: IArticlesRepository,
		@Inject(PublicationRepository)
		publicationRepository: IPublicationRepository,
		@Inject(CrawlerRepository) crawlerRepository: ICrawlerRepository,
		@Inject(ContentFilterRepository)
		contentFilterRepository: IContentFilterRepository,
		@Inject(RejectedContentRepository)
		rejectedContentRepository: IRejectedContentRepository,
		@Inject(TargetRepository)
		targetRepository: ITargetRepository,
	) {
		this.createOperation = new ArticleCreateOperation(
			articleRepository,
			articleJoiSchema,
			publicationRepository,
			crawlerRepository,
			contentFilterRepository,
			rejectedContentRepository,
		);
		this.updateOperation = new ArticleUpdateOperation(
			articleRepository,
			articleJoiSchema,
			publicationRepository,
			crawlerRepository,
			contentFilterRepository,
			rejectedContentRepository,
		);
		this.findByIdOperation = new FindByIdOperation(articleRepository);
		this.getAllOperation = new GetAllOperation(articleRepository);
		this.deleteOperation = new DeleteOperation(articleRepository);
		this.searchContentOperation = new SearchContentOperation(publicationRepository, targetRepository, articleRepository, searchContentJoiSchema);
	}
	private readonly createOperation: Operation<CreateArticleDto, Article & { sentencesCount: number }>;
	private readonly updateOperation: Operation<WithId<UpdateArticleDto>, Article & { sentencesCount: number }>
	private readonly findByIdOperation: FindByIdOperation<Article & { sentencesCount: number }>;
	private readonly getAllOperation: GetAllOperation<Article & { sentencesCount: number }>;
	private readonly deleteOperation: DeleteOperation<Article & { sentencesCount: number }>;
	private readonly searchContentOperation: SearchContentOperation;
	searchContent(payload: SearchContentDto): Promise<Article[]> {
		return this.searchContentOperation.execute(payload);
	}
	create(data: CreateArticleDto): Promise<Article & { sentencesCount: number }> {
		return this.createOperation.execute(data);
	}
	update(id: string, data: UpdateArticleDto): Promise<Article & { sentencesCount: number }> {
		return this.updateOperation.execute({ ...data, id });
	}
	getAll(): Promise<(Article & { sentencesCount: number })[]> {
		return this.getAllOperation.execute();
	}
	findById(id: string): Promise<Article & { sentencesCount: number }> {
		return this.findByIdOperation.execute(id);
	}
	delete(id: string): Promise<Article & { sentencesCount: number }> {
		return this.deleteOperation.execute(id);
	}
}
