import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import EventEmitter from "events";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import EmitEventServiceDecorator from "../business/decorators/EmitEventServiceDecorator";
import { Article, ArticleDocument } from "../models/article";
import { ArticleDTO, articleJoiSchema } from "../models/article/dto";
import { ContentFilterRule } from "../models/contentfilter";
import { Crawler } from "../models/crawler";
import { Publication } from "../models/publication";
import { RejectedContent } from "../models/rejectedcontent";
import FindByIdOperation from "../operations/FindByIdOperation";
import { idJoiSchema } from "../utils/validation/id.joischema";
import { IArticleService } from "./article.interface";
import ArticleContentFilterActions from "./ArticleContentFilterActions";

@Injectable()
export class ArticleService
  extends CRUDService<Article, ArticleDocument, ArticleDTO>
  implements IArticleService
{
  constructor(
    @InjectModel(Article.name) model: Model<ArticleDocument>,
    @InjectModel(Publication.name) private publicationModel: Model<Publication>,
    @InjectModel(Crawler.name) private crawlerModel: Model<Crawler>,
    @InjectModel(RejectedContent.name)
    private rejectedContentModel: Model<RejectedContent>,
    @InjectModel(ContentFilterRule.name)
    private contentFilterModel: Model<ContentFilterRule>,
  ) {
    super(model, articleJoiSchema);
  }

  private findPublication: FindByIdOperation<Publication> =
    new FindByIdOperation(this.publicationModel);
  private findCrawler: FindByIdOperation<Crawler> =
    new FindByIdOperation<Crawler>(this.crawlerModel);
  private articleContentFilterActions: ArticleContentFilterActions =
    new ArticleContentFilterActions(
      this.model,
      this.rejectedContentModel,
      this.contentFilterModel,
    );

  async create(data: ArticleDTO): Promise<ArticleDocument> {
    await this.validateCreateData(data);
    const publication = await this.findPublication.execute(data.publicationId);
    const crawler = await this.findCrawler.execute(
      publication.publicationCrawler?.crawler.id,
    );
    if (!data.content || (data.content && data.content.length === 0)) {
      throw new ConflictException({
        entity: "article",
        error: "EMPTY_CONTENT",
      });
    }
    if (!crawler.active) {
      throw new ConflictException({
        error: "Crawler is disabled.",
        id: crawler.id,
      });
    }
    const article = await super.createInternal({
      ...data, publication,
      rejectedContent: undefined,
      trainingData: undefined
    });
    const [deleteRules, rejectRules] =
      await this.articleContentFilterActions.getRulesGroupedByMatchAction();
    for (const rule of deleteRules) {
      await this.articleContentFilterActions.filterArticleContent({
        rule,
        article,
      });
    }
    const newArticle = await this.findById(article.id);
    for (const rule of rejectRules) {
      await this.articleContentFilterActions.filterArticleContent({
        rule,
        article: newArticle,
      });
    }
    return this.findById(article.id);
  }

  async update(id: string, data: ArticleDTO): Promise<ArticleDocument> {
    await this.validateUpdateData(id, data);
    const publication = await this.findPublication.execute(data.publicationId);
    const crawler = await this.findCrawler.execute(
      publication.publicationCrawler?.crawler.id,
    );
    if (!data.content || (data.content && data.content.length === 0)) {
      throw new ConflictException({
        entity: "article",
        error: "EMPTY_CONTENT",
      });
    }
    if (!crawler.active) {
      throw new ConflictException({
        error: "Crawler is disabled.",
        id: crawler.id,
      });
    }
    const article = await super.updateInternal(id, {
      ...data,
      publication,
      rejectedContent: undefined,
      trainingData: undefined
    });
    const [deleteRules, rejectRules] =
      await this.articleContentFilterActions.getRulesGroupedByMatchAction();
    for (const rule of deleteRules) {
      await this.articleContentFilterActions.filterArticleContent({
        rule,
        article,
      });
    }
    const newArticle = await this.findById(article.id);
    for (const rule of rejectRules) {
      await this.articleContentFilterActions.filterArticleContent({
        rule,
        article: newArticle,
      });
    }
    return this.findById(article.id);
  }
}

@Injectable()
export class EventEmittingArticleService
  extends EmitEventServiceDecorator<Article, ArticleDocument, ArticleDTO>
  implements IArticleService
{
  service: IArticleService;
  constructor(
    @Inject(ArticleService) service: ArticleService,
    @Inject("learnerEventEmitter") eventEmitter: EventEmitter,
  ) {
    super(service, eventEmitter, Article.name);
  }
}
