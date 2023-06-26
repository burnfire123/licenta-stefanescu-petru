import { Article, ContentFilterRule, ContentFilterRuleMatchAction, PrismaClient } from "@prisma/client";

export default class ArticleContentFilterActions {
  constructor(private dbConnection: PrismaClient) {}
  async filterArticleContent(
    { rule, article }: { rule: ContentFilterRule; article: Article },
  ): Promise<Article> {
    const { type: ruleType, value, matchAction } = rule;
    const newContent = [], rejectedContent = [];
    for (const paragraph of article.content) {
      if (
        ruleType === "exact" && paragraph === value ||
        ruleType === "regex" && new RegExp(value).test(paragraph)
      ) {
        rejectedContent.push(paragraph);
      } else {
        newContent.push(paragraph);
      }
    }
    const updatedArticle = await this.dbConnection.article.update({
      data: { ...article, content: newContent },
      where: { id: article.id },
    });
    if (matchAction === "reject") {
      await this.dbConnection.rejectedContent.createMany({
        data: rejectedContent.map((entry) => ({
          articleId: article.id,
          content: entry,
          rejectionRuleId: rule.id,
        })),
      });
    }
    return updatedArticle;
  }

    async getRulesGroupedByMatchAction() {
    const rules = await Promise.all(
      [ContentFilterRuleMatchAction.delete, ContentFilterRuleMatchAction.reject].map((action) =>
        this.dbConnection.contentFilterRule.findMany({
          where: {
            matchAction: action,
          },
        })
      ),
    );
    return rules;
  }
}
