import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Channel } from "amqplib";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { IRMQService } from "../business/rmqservice/rmqservice.interface";
import { Article } from "../models/Article";
import { ContentFilterRule, RejectedContent } from "../models/ContentFilter";
import { Crawler } from "../models/Crawler";
import { Publication } from "../models/Publication";
import FindByIdOperation from "../operations/FindByIdOperation";
import { IArticleService } from "./article.interface";
import ArticleContentFilterActions from "./ArticleContentFilterActions";

@Injectable()
export class ArticleService
  extends CRUDService<Article>
  implements IArticleService, IRMQService
{
  mapRMQMethods() {
    this.rmqConnection.consume(
      "articles",
      async (msg) => {
        const decodedMessage = JSON.parse(msg.content.toString());
        try {
          await this.create(decodedMessage);
          console.log(
            `Added article from RMQ. Additional data: ${JSON.stringify({
              decodedMessage,
            })}`,
          );
          this.rmqConnection.ack(msg);
        } catch (err) {
          console.error("RMQ Error:", err);
          this.rmqConnection.reject(msg, false);
        }
      },
      {
        noAck: false,
      },
    );
  }
  constructor(
    @InjectModel(Article.name) model: Model<Article>,
    @InjectModel(Publication.name) private publicationModel: Model<Publication>,
    @InjectModel(Crawler.name) private crawlerModel: Model<Crawler>,
    @InjectModel(RejectedContent.name)
    private rejectedContentModel: Model<RejectedContent>,
    @InjectModel(ContentFilterRule.name)
    private contentFilterModel: Model<ContentFilterRule>,
    @Inject("rmqConnection") public rmqConnection: Channel,
  ) {
    super(model);
    this.mapRMQMethods();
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

  async create(data: Article): Promise<Article> {
    const publication = await this.findPublication.execute(data?.publicationId);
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
    const article = await super.create(Object.assign(data, { publication }));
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

  async update(id: string, data: Article): Promise<Article> {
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
    const article = await super.update(id, data);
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
