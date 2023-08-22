import { Db } from "mongodb";
import { WithId } from "src/src/models/WithId";
import ArticleContentFilterActions from "../../article/ArticleContentFilterActions";
import { Article } from "../../models/Article";
import { ContentFilterRule } from "../../models/ContentFilter";
import FindByIdOperation from "../FindByIdOperation";
import GetAllOperation from "../GetAllOperation";
import { Operation } from "../Operation";

export default class ApplyFiltersOperation extends Operation<void, void> {
  private contentFilterActions: ArticleContentFilterActions;
  private findContentFilterByIdOperation: FindByIdOperation<ContentFilterRule>;
  private getAllArticlesOperation: GetAllOperation<Article> =
    new GetAllOperation(this.dbConnection, "article");
  constructor(dbConnection: Db) {
    super(dbConnection, "contentFilterRule", {
      ruleId: {
        presence: true,
        type: "string",
      },
    });
    this.contentFilterActions = new ArticleContentFilterActions(dbConnection);
    this.findContentFilterByIdOperation =
      new FindByIdOperation<ContentFilterRule>(dbConnection, this.entityName);
  }

  async execute(): Promise<void> {
    const [deleteRules, rejectRules] =
      await this.contentFilterActions.getRulesGroupedByMatchAction();
    const articles: WithId<Article>[] =
      await this.getAllArticlesOperation.execute();
    const newArticles: WithId<Article>[] = [];
    for (const rule of await deleteRules.toArray()) {
      for (const article of articles) {
        newArticles.push(
          await this.contentFilterActions.filterArticleContent({
            rule: {
              ...rule,
              _id: rule._id.toString(),
            },
            article,
          }),
        );
      }
    }
    for (const rule of await rejectRules.toArray()) {
      for (const article of newArticles) {
        await this.contentFilterActions.filterArticleContent({
          rule: {
            ...rule,
            _id: rule._id.toString(),
          },
          article,
        });
      }
    }
  }
}
