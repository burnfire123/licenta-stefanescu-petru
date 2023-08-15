import { Db, WithId } from "mongodb";
import ArticleContentFilterActions from "src/article/ArticleContentFilterActions";
import { Article } from "src/models/Article";
import { ContentFilterRule } from "src/models/ContentFilter";
import CreateOperation from "../CreateOperation";

type IInput = ContentFilterRule;

export default class CreateContentFilterRuleOperation extends CreateOperation<IInput> {
  private contentFilterActions: ArticleContentFilterActions =
    new ArticleContentFilterActions(this.dbConnection);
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
    const articles = await this.dbConnection
      .collection<Article>("article")
      .find()
      .toArray();
    for (const article of articles) {
      await this.contentFilterActions.filterArticleContent({
        rule,
        article,
      });
    }
    return rule;
  }
}
