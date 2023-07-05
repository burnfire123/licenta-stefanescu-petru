import { Article, PrismaClient, User } from "@prisma/client";
import ConflictError from "../../../models/errors/ConflictError";
import NotFoundError from "../../../models/errors/NotFoundError";
import ArticleContentFilterActions from "../../ArticleContentFilterActions";
import CreateOperation from "../CreateOperation";
import FindByIdOperation from "../FindByIdOperation";

export default class CreateArticleOperation
    extends CreateOperation<Article> {
    private articleContentFilterActions = new ArticleContentFilterActions(this.dbConnection);
    private findByIdOperation: FindByIdOperation<Article> = new FindByIdOperation<Article>(this.dbConnection, "article");
    constructor(dbConnection: PrismaClient) {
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
  async execute(data: Article & { currentUser?: any }): Promise<Article & { currentUser?: any }> {
    const publicationsCrawlerResult = await this.dbConnection.publication.findUnique({
        where: {
            id: data?.publicationId
        },
        select: {
            crawler: true
        }
    });
    if (!publicationsCrawlerResult) {
        throw new NotFoundError("publication", { id: data?.publicationId });
    }
    const { crawler } = publicationsCrawlerResult;
    if (!crawler.active) {
        throw new ConflictError("Crawler is disabled.", { id: crawler.id, lastUpdated: crawler.updatedAt });
    }
    const article = await super.execute(data);
    const [deleteRules, rejectRules] = await this.articleContentFilterActions.getRulesGroupedByMatchAction();
    for (const rule of deleteRules) {
        await this.articleContentFilterActions.filterArticleContent({ rule, article });
    }
    const newArticle = await this.findByIdOperation.execute(article.id);
    for (const rule of rejectRules) {
        await this.articleContentFilterActions.filterArticleContent({ rule, article: newArticle });
    }
    return newArticle;
  }
}
