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
import { articleJoiSchema } from "../dto/article.joischema";
import { Operation } from "../../generics/operations/operation";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import GetAllOperation from "../../generics/operations/crud/get-all.operation";
import { WithId } from "../../generics/types/with-id.type";
import DeleteOperation from "../../generics/operations/crud/delete.operation";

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
	}
	private readonly createOperation: Operation<CreateArticleDto, Omit<Article, "content"> & { content: string, sentencesCount: number }>;
	private readonly updateOperation: Operation<WithId<UpdateArticleDto>, Omit<Article, "content"> & { content: string, sentencesCount: number }>
	private readonly findByIdOperation: FindByIdOperation<Omit<Article, "content"> & { content: string, sentencesCount: number }>;
	private readonly getAllOperation: GetAllOperation<Omit<Article, "content"> & { content: string, sentencesCount: number }>;
	private readonly deleteOperation: DeleteOperation<Omit<Article, "content"> & { content: string, sentencesCount: number }>;
	create(data: CreateArticleDto): Promise<Omit<Article, "content"> & { content: string, sentencesCount: number }> {
		return this.createOperation.execute(data);
	}
	update(id: string, data: UpdateArticleDto): Promise<Omit<Article, "content"> & { content: string, sentencesCount: number }> {
		return this.updateOperation.execute({ ...data, id });
	}
	getAll(): Promise<(Omit<Article, "content"> & { content: string, sentencesCount: number })[]> {
		return this.getAllOperation.execute();
	}
	findById(id: string): Promise<Omit<Article, "content"> & { content: string, sentencesCount: number }> {
		return this.findByIdOperation.execute(id);
	}
	delete(id: string): Promise<Omit<Article, "content"> & { content: string, sentencesCount: number }> {
		return this.deleteOperation.execute(id);
	}
}
