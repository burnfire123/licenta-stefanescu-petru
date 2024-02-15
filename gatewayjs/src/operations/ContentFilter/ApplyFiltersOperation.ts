import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Article, ArticleDocument } from "../../models/article";
import { ContentFilterRule } from "../../models/contentfilter";
import { RejectedContent } from "../../models/rejectedcontent";
import ArticleContentFilterActions from "../../article/ArticleContentFilterActions";
import FindByIdOperation from "../FindByIdOperation";
import GetAllOperation from "../GetAllOperation";
import { Operation } from "../Operation";

export default class ApplyFiltersOperation extends Operation<void, void> {
  private contentFilterActions: ArticleContentFilterActions =
    new ArticleContentFilterActions(
      this.articleModel,
      this.rejectedContentModel,
      this.contentFilterModel,
    );
  private findContentFilterByIdOperation: FindByIdOperation<ContentFilterRule> =
    new FindByIdOperation(this.contentFilterModel);
  private getAllArticlesOperation: GetAllOperation<Article> =
    new GetAllOperation(this.articleModel);
  constructor(
    @InjectModel(Article.name) private articleModel: Model<Article>,
    @InjectModel(ContentFilterRule.name)
    private contentFilterModel: Model<ContentFilterRule>,
    @InjectModel(RejectedContent.name)
    private rejectedContentModel: Model<RejectedContent>,
  ) {
    super();
  }

  async execute(): Promise<void> {
    const [deleteRules, rejectRules] =
      await this.contentFilterActions.getRulesGroupedByMatchAction();
    const articles: ArticleDocument[] = await this.getAllArticlesOperation.execute();
    const newArticles: ArticleDocument[] = [];
    for (const rule of deleteRules) {
      for (const article of articles) {
        newArticles.push(
          await this.contentFilterActions.filterArticleContent({
            rule,
            article,
          }),
        );
      }
    }
    for (const rule of rejectRules) {
      for (const article of newArticles) {
        await this.contentFilterActions.filterArticleContent({
          rule,
          article,
        });
      }
    }
  }
}
