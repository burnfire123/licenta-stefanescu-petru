import { Db } from "mongodb";
import { WithId } from "src/src/models/WithId";
import ArticleContentFilterActions from "../../article/ArticleContentFilterActions";
import { Article } from "../../models/Article";
import { ContentFilterRule } from "../../models/ContentFilter";
import CreateOperation from "../CreateOperation";
import GetAllOperation from "../GetAllOperation";

type IInput = ContentFilterRule;

export default class CreateContentFilterRuleOperation extends CreateOperation<IInput> {
  private contentFilterActions: ArticleContentFilterActions =
    new ArticleContentFilterActions(this.dbConnection);
  private getAllArticlesOperation: GetAllOperation<Article> =
    new GetAllOperation(this.dbConnection, "article");
  constructor(dbConnection: Db) {
    super(dbConnection, "contentFilterRule", {
      type: {
        presence: true,
        inclusion: ["exact", "regex"],
      },
      matchAction: {
        presence: true,
        inclusion: ["delete", "reject"],
      },
      value: {
        presence: true,
      },
    });
  }
  async execute(data: IInput): Promise<WithId<IInput>> {
    const rule = await super.execute(data);
    const articles = await this.getAllArticlesOperation.execute();
    for (const article of articles) {
      await this.contentFilterActions.filterArticleContent({
        rule,
        article,
      });
    }
    return rule;
  }
}
