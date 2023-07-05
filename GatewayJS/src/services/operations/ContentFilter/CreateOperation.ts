import { ContentFilterRule, PrismaClient } from "@prisma/client";
import ArticleContentFilterActions from "../../ArticleContentFilterActions";
import CreateOperation from "../CreateOperation";

type IInput = ContentFilterRule;

export default class CreateContentFilterRuleOperation
  extends CreateOperation<IInput> {
  private contentFilterActions: ArticleContentFilterActions = new ArticleContentFilterActions(this.dbConnection);
  constructor(dbConnection: PrismaClient) {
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
    const articles = await this.dbConnection.article.findMany();
    for (const article of articles) {
      await this.contentFilterActions.filterArticleContent({
        rule,
        article,
      });
    }
    return rule;
  }
}
