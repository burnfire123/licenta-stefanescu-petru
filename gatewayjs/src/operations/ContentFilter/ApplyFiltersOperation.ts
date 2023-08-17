import { Db, WithId } from "mongodb";
import ArticleContentFilterActions from "../../article/ArticleContentFilterActions";
import { Article } from "../../models/Article";
import { ContentFilterRule } from "../../models/ContentFilter";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation";

export default class ApplyFiltersOperation extends Operation<void, void> {
  private contentFilterActions: ArticleContentFilterActions;
  private findByIdOperation: FindByIdOperation<ContentFilterRule>;
  constructor(dbConnection: Db) {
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

  async execute(): Promise<void> {
    const [deleteRules, rejectRules] =
      await this.contentFilterActions.getRulesGroupedByMatchAction();
    const articles: WithId<Article>[] = await this.dbConnection
      .collection<Article>("article")
      .find()
      .toArray();
    const newArticles: WithId<Article>[] = [];
    for (const rule of await deleteRules.toArray()) {
      for (const article of articles) {
        newArticles.push(
          await this.contentFilterActions.filterArticleContent({
            rule,
            article,
          }),
        );
      }
    }
    for (const rule of await rejectRules.toArray()) {
      for (const article of newArticles) {
        await this.contentFilterActions.filterArticleContent({ rule, article });
      }
    }
  }
}
