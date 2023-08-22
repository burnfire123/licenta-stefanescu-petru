import FindByIdOperation from "../FindByIdOperation";
import { Db } from "mongodb";
import UpdateOperation from "../UpdateOperation";
import { ConflictException } from "@nestjs/common";
import ArticleContentFilterActions from "../../article/ArticleContentFilterActions";
import { Article } from "../../models/Article";
import { Crawler } from "../../models/Crawler";
import { Publication } from "../../models/Publication";
import { WithId } from "src/src/models/WithId";

export default class UpdateArticleOperation extends UpdateOperation<Article> {
  private articleContentFilterActions = new ArticleContentFilterActions(
    this.dbConnection,
  );
  private findArticle: FindByIdOperation<WithId<Article>> =
    new FindByIdOperation(this.dbConnection, "article");
  private findPublication: FindByIdOperation<Publication> =
    new FindByIdOperation(this.dbConnection, "publication");
  private findCrawler: FindByIdOperation<Crawler> = new FindByIdOperation(
    this.dbConnection,
    "crawler",
  );
  constructor(dbConnection: Db) {
    super(dbConnection, "article", {
      name: {
        presence: true,
        length: {
          minimum: 6,
        },
        type: "string",
      },
      url: {
        presence: true,
        length: {
          minimum: 6,
        },
        type: "string",
        url: true,
      },
      content: {
        presence: true,
        type: "array",
      },
      publicationId: {
        presence: true,
      },
    });
  }
  async execute(data: WithId<Article>): Promise<WithId<Article>> {
    const publication = await this.findPublication.execute(data.publicationId);
    const crawler = await this.findCrawler.execute(publication?.crawlerId);
    if (!data.content || (data.content && data.content.length === 0)) {
      throw new ConflictException({
        entity: "article",
        error: "EMPTY_CONTENT",
      });
    }
    if (!crawler.active) {
      throw new ConflictException({
        error: "Crawler is disabled.",
        id: crawler._id,
      });
    }
    const article = await super.execute(data);
    const [deleteRules, rejectRules] =
      await this.articleContentFilterActions.getRulesGroupedByMatchAction();
    for (const rule of await deleteRules.toArray()) {
      await this.articleContentFilterActions.filterArticleContent({
        rule: {
          ...rule,
          _id: rule._id.toString(),
        },
        article,
      });
    }
    const newArticle = await this.findArticle.execute(article._id);
    for (const rule of await rejectRules.toArray()) {
      await this.articleContentFilterActions.filterArticleContent({
        rule: {
          ...rule,
          _id: rule._id.toString(),
        },
        article: newArticle,
      });
    }
    return newArticle;
  }
}
