import { Db, ObjectId } from "mongodb";
import {
  ContentFilterRule,
  ContentFilterRuleMatchAction,
  ContentFilterRuleType,
} from "../models/ContentFilter";
import { Article } from "../models/Article";
import { WithId } from "../models/WithId";
import FindByIdOperation from "../operations/FindByIdOperation";

export default class ArticleContentFilterActions {
  private findArticleByIdOperation: FindByIdOperation<Article> =
    new FindByIdOperation(this.dbConnection, "article");
  constructor(private dbConnection: Db) {}
  async filterArticleContent({
    rule,
    article,
  }: {
    rule: WithId<ContentFilterRule>;
    article: WithId<Article>;
  }): Promise<WithId<Article>> {
    const { type: ruleType, value, matchAction } = rule;
    const newContent = [],
      rejectedContent = [];
    const articleCollection = this.dbConnection.collection<Article>("article");
    for (const paragraph of article.content) {
      if (
        (ruleType === ContentFilterRuleType.exact && paragraph === value) ||
        (ruleType === ContentFilterRuleType.regex &&
          new RegExp(value).test(paragraph))
      ) {
        rejectedContent.push(paragraph);
      } else {
        newContent.push(paragraph);
      }
    }
    await articleCollection.updateOne(
      { _id: new ObjectId(article._id) },
      {
        $set: {
          ...article,
          content: newContent,
        },
      },
    );
    const updatedArticle = await this.findArticleByIdOperation.execute(
      article._id,
    );
    if (matchAction === ContentFilterRuleMatchAction.reject) {
      await this.dbConnection.collection("rejectedContent").insertMany(
        rejectedContent.map((entry) => ({
          articleId: article._id,
          content: entry,
          rejectionRuleId: rule._id,
        })),
      );
    }
    return updatedArticle;
  }

  async getRulesGroupedByMatchAction() {
    const rules = await Promise.all(
      [
        ContentFilterRuleMatchAction.delete,
        ContentFilterRuleMatchAction.reject,
      ].map((action) =>
        this.dbConnection
          .collection<ContentFilterRule>("contentFilterRule")
          .find({
            matchAction: action,
          }),
      ),
    );
    return rules;
  }
}
