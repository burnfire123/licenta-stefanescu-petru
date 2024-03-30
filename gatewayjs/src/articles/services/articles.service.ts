import { ConflictException, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import CRUDService from "../../generics/services/crud.service";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article } from "../entities/article.entity";
import { IArticleService } from "./article.interface";
import { Model } from "mongoose";
import { Publication } from "../../models/publication";
import { Crawler } from "../../models/crawler";
import { RejectedContent } from "../../models/rejectedcontent";
import { ContentFilterRule } from "../../models/contentfilter";
import { articleJoiSchema } from "../dto/article.joischema";
import FindByIdOperation from "../../operations/FindByIdOperation";

@Injectable()
export class ArticlesService
  extends CRUDService<Article, CreateArticleDto, UpdateArticleDto>
  implements IArticleService
{
  constructor(
    @InjectModel(Article.name) model: Model<Article>,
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

  async create(data: CreateArticleDto): Promise<Article> {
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
      trainingData: undefined,
      id: ""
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