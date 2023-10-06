import { Model } from "mongoose";
import ArticleContentFilterActions from "../../article/ArticleContentFilterActions";
import { Article } from "../../models/Article";
import { ContentFilterRule, RejectedContent } from "../../models/ContentFilter";
import FindByIdOperation from "../FindByIdOperation";
import GetAllOperation from "../GetAllOperation";
import { Operation } from "../Operation";

interface IInput {
  ruleId: string;
}

export default class ApplyFilterOperation extends Operation<IInput, void> {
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
    private articleModel: Model<Article>,
    private contentFilterModel: Model<ContentFilterRule>,
    private rejectedContentModel: Model<RejectedContent>,
  ) {
    super();
  }

  async execute(data: IInput): Promise<void> {
    const { ruleId } = data;
    const rule: ContentFilterRule =
      await this.findContentFilterByIdOperation.execute(ruleId);
    const articles = await this.getAllArticlesOperation.execute();
    for (const article of articles) {
      await this.contentFilterActions.filterArticleContent({ rule, article });
    }
  }
}
