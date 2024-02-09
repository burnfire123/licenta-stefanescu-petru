import { IsMongoId, IsString } from "class-validator";
import { Model } from "mongoose";
import { Article } from "src/src/models/article";
import { ContentFilterRule, ContentFilterRuleDocument } from "src/src/models/contentfilter";
import { RejectedContent } from "src/src/models/rejectedcontent";
import ArticleContentFilterActions from "../../article/ArticleContentFilterActions";
import FindByIdOperation from "../FindByIdOperation";
import GetAllOperation from "../GetAllOperation";
import { Operation } from "../Operation";

class IInput {
  @IsString()
  @IsMongoId()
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
    const rule: ContentFilterRuleDocument =
      await this.findContentFilterByIdOperation.execute(ruleId);
    const articles = await this.getAllArticlesOperation.execute();
    for (const article of articles) {
      await this.contentFilterActions.filterArticleContent({ rule, article });
    }
  }
}
