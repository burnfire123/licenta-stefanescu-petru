import { Db } from "mongodb";
import { ContentFilterRule } from "../../../models/ContentFilter";
import ArticleContentFilterActions from "../../ArticleContentFilterActions";
import CreateOperation from "../CreateOperation";
import { Article } from "../../../models/Article";

type IInput = ContentFilterRule;

export default class CreateContentFilterRuleOperation
  extends CreateOperation<IInput> {
  private contentFilterActions: ArticleContentFilterActions = new ArticleContentFilterActions(this.dbConnection);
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
  async execute(data: IInput): Promise<IInput> {
    const rule = await super.execute(data);
    const articles = await this.dbConnection.collection<Article>("article").find().toArray();
    for (const article of articles) {
      await this.contentFilterActions.filterArticleContent({
        rule,
        article,
      });
    }
    return rule;
  }
}
