import { ObjectId } from "mongodb";
import {
  ContentFilterRule,
  ContentFilterRuleMatchAction,
  ContentFilterRuleType,
  RejectedContent,
} from "../models/ContentFilter";
import { Article } from "../models/Article";
import FindByIdOperation from "../operations/FindByIdOperation";
import { Model } from "mongoose";

export default class ArticleContentFilterActions {
  private findArticleByIdOperation: FindByIdOperation<Article> =
    new FindByIdOperation(this.articleModel);
  constructor(
    private articleModel: Model<Article>,
    private rejectedContentModel: Model<RejectedContent>,
    private contentFilterModel: Model<ContentFilterRule>,
  ) {}
  async filterArticleContent({
    rule,
    article,
  }: {
    rule: ContentFilterRule;
    article: Article;
  }): Promise<Article> {
    const { type: ruleType, value, matchAction } = rule;
    const newContent = [],
      rejectedContent = [];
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
    await this.articleModel.updateOne(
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
      await this.rejectedContentModel.insertMany(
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
        this.contentFilterModel.find({
          matchAction: action,
        }),
      ),
    );
    return rules;
  }
}
