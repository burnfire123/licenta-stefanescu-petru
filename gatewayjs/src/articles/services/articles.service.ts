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

@Injectable()
export class ArticlesService
	extends CRUDService<Article, CreateArticleDto, UpdateArticleDto>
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
		super(articleRepository, articleJoiSchema);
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
	}
}
