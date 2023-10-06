import { Model } from "mongoose";
import { Article } from "../../models/Article";
import { RejectedContent } from "../../models/ContentFilter";
import DeleteOperation from "../DeleteOperation";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation";

export default class RevertRejectedContentOperation extends Operation<
  string,
  RejectedContent
> {
  constructor(
    private rejectedContentModel: Model<RejectedContent>,
    private articleModel: Model<Article>,
  ) {
    super();
  }
  private findByIdOperation: FindByIdOperation<RejectedContent> =
    new FindByIdOperation(this.rejectedContentModel);
  private deleteOperation: DeleteOperation<RejectedContent> =
    new DeleteOperation(this.rejectedContentModel);
  async execute(id: string): Promise<RejectedContent> {
    const content = await this.findByIdOperation.execute(id);
    const article = await this.articleModel.findOne({
      id: content.articleId,
    });
    article.content.push(content.content);
    await this.articleModel.findByIdAndUpdate(article.id, {
      $set: article,
    });
    return this.deleteOperation.execute(id);
  }
}
