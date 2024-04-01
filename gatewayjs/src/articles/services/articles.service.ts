import { Inject, Injectable } from "@nestjs/common";
import Joi from "joi";
import { ContentFilterRepository } from "src/src/content-filters/repositories/content-filter.repository";
import { IContentFilterRepository } from "src/src/content-filters/repositories/interfaces/content-filter.repository.interface";
import { CrawlerRepository } from "src/src/crawlers/repositories/crawler.repository";
import { ICrawlerRepository } from "src/src/crawlers/repositories/interfaces/crawler.repository.interface";
import { IPublicationRepository } from "src/src/publications/repositories/interfaces/publication.repository.interface";
import { PublicationRepository } from "src/src/publications/repositories/publication.repository";
import { IRejectedContentRepository } from "src/src/rejected-contents/repositories/interfaces/rejected-content.repository.interface";
import { RejectedContentRepository } from "src/src/rejected-contents/repositories/rejected-content.repository";
import CRUDService from "../../generics/services/crud.service";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article } from "../entities/article.entity";
import { ArticleCreateOperation } from "../operations/article.create.operation";
import { ArticleUpdateOperation } from "../operations/article.update.operation";
import { ArticlesRepository } from "../repositories/article.repository";
import { IArticlesRepository } from "../repositories/interfaces/article.repository.interface";
import { IArticleService } from "./article.interface";

@Injectable()
export class ArticlesService
  extends CRUDService<Article, CreateArticleDto, UpdateArticleDto>
  implements IArticleService {
  constructor(
    @Inject(ArticlesRepository) articleRepository: IArticlesRepository,
    articleJoiSchema: Joi.ObjectSchema,
    @Inject(PublicationRepository) publicationRepository: IPublicationRepository,
    @Inject(CrawlerRepository) crawlerRepository: ICrawlerRepository,
    @Inject(ContentFilterRepository) contentFilterRepository: IContentFilterRepository,
    @Inject(RejectedContentRepository) rejectedContentRepository: IRejectedContentRepository,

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
