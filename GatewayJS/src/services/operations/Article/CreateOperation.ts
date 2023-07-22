import ConflictError from "../../../models/errors/ConflictError";
import NotFoundError from "../../../models/errors/NotFoundError";
import ArticleContentFilterActions from "../../ArticleContentFilterActions";
import CreateOperation from "../CreateOperation";
import FindByIdOperation from "../FindByIdOperation";
import { Publication } from "../../../models/Publication";
import { Article } from "../../../models/Article";
import { Db, ObjectId, WithId } from "mongodb";
import { Crawler } from "../../../models/Crawler";

export default class CreateArticleOperation
    extends CreateOperation<Article> {
    private articleContentFilterActions = new ArticleContentFilterActions(this.dbConnection);
    private findByIdOperation: FindByIdOperation<WithId<Article>> = new FindByIdOperation(this.dbConnection, "article");
    constructor(dbConnection: Db) {
        super(dbConnection, "article", {
            name: {
                presence: true,
                length: {
                    minimum: 6
                },
                type: "string"
            },
            url: {
                presence: true,
                length: {
                    minimum: 6
                },
                type: "string",
                url: true
            },
            content: {
                presence: true,
                type: "array"
            }
        });
  }
  async execute(data: Article & { _id: ObjectId, currentUser?: any }): Promise<Article & { currentUser?: any }> {
      const publication = await this.dbConnection.collection<Publication>("publication").findOne({
          _id: data?.publicationId
      });
      const crawler = await this.dbConnection.collection<Crawler>("crawler").findOne({
          _id: publication?.crawlerId
      })
    if (!publication) {
        throw new NotFoundError("publication", { id: data?.publicationId });
    }
    if (!crawler.active) {
        throw new ConflictError("Crawler is disabled.", { id: crawler._id, lastUpdated: crawler.updatedAt });
    }
    const article = await super.execute(data);
    const [deleteRules, rejectRules] = await this.articleContentFilterActions.getRulesGroupedByMatchAction();
    for (const rule of await deleteRules.toArray()) {
        await this.articleContentFilterActions.filterArticleContent({ rule, article });
    }
    const newArticle = await this.findByIdOperation.execute(article._id);
    for (const rule of await rejectRules.toArray()) {
        await this.articleContentFilterActions.filterArticleContent({ rule, article: newArticle });
    }
    return newArticle;
  }
}
