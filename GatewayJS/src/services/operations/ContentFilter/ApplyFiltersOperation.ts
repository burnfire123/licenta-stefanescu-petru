import { Article, ContentFilterRule, PrismaClient } from "@prisma/client";
import ValidationError from "../../../models/errors/ValidationError";
import ArticleContentFilterActions from "../../ArticleContentFilterActions";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation";

export default class ApplyFiltersOperation extends Operation<void, void> {
  private contentFilterActions: ArticleContentFilterActions;
  private findByIdOperation: FindByIdOperation<ContentFilterRule>;
  constructor(dbConnection: PrismaClient) {
    super(dbConnection, "contentFilterRule", {
      ruleId: {
        presence: true,
        type: "string",
      },
    });
    this.contentFilterActions = new ArticleContentFilterActions(dbConnection);
    this.findByIdOperation = new FindByIdOperation<ContentFilterRule>(
      dbConnection,
      this.entityName,
    );
  }

  async execute(data: void): Promise<void> {
    const [deleteRules, rejectRules] = await this.contentFilterActions.getRulesGroupedByMatchAction();
        const articles: Article[] = await this.dbConnection.article.findMany();
        const newArticles: Article[] = [];
        for (const rule of deleteRules) {
            for (const article of articles) {
                newArticles.push(await this.contentFilterActions.filterArticleContent({ rule, article }));
            }
        }
        for (const rule of rejectRules) {
            for (const article of newArticles) {
                await this.contentFilterActions.filterArticleContent({ rule, article });
            }
        }
  }
}
