import FindByIdOperation from "../FindByIdOperation";
import { Db, WithId } from "mongodb";
import UpdateOperation from "../UpdateOperation";
import ArticleContentFilterActions from "src/article/ArticleContentFilterActions";
import { Article } from "src/models/Article";
import { Crawler } from "src/models/Crawler";
import { Publication } from "src/models/Publication";
import ValidationError from "src/models/errors/ValidationError";
import NotFoundError from "src/models/errors/NotFoundError";
import ConflictError from "src/models/errors/ConflictError";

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
      throw new ValidationError("article", "EMPTY_CONTENT");
    }
    if (!publication) {
      throw new NotFoundError("publication", { id: data?.publicationId });
    }
    if (!crawler.active) {
      throw new ConflictError("Crawler is disabled.", {
        id: crawler._id,
        lastUpdated: crawler.updatedAt,
      });
    }
    const article = await super.execute(data);
    const [deleteRules, rejectRules] =
      await this.articleContentFilterActions.getRulesGroupedByMatchAction();
    for (const rule of await deleteRules.toArray()) {
      await this.articleContentFilterActions.filterArticleContent({
        rule,
        article,
      });
    }
    const newArticle = await this.findArticle.execute(article._id);
    for (const rule of await rejectRules.toArray()) {
      await this.articleContentFilterActions.filterArticleContent({
        rule,
        article: newArticle,
      });
    }
    return newArticle;
  }
}
