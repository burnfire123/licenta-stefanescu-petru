import { Model } from "mongoose";
import { Article } from "../../models/article";
import { RejectedContent, RejectedContentDocument } from "../../models/rejectedcontent";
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
  private findArticleByIdOperation: FindByIdOperation<Article> =
    new FindByIdOperation(this.articleModel);
  private deleteOperation: DeleteOperation<RejectedContent> =
    new DeleteOperation(this.rejectedContentModel);
  async execute(id: string): Promise<RejectedContentDocument> {
    const rejectedContent = await this.findByIdOperation.execute(id);
    const article = await this.findArticleByIdOperation.execute(
      rejectedContent.article.id,
    );
    article.content.push(rejectedContent.content);
    await this.articleModel.updateOne(
      {
        _id: article.id,
      },
      {
        $set: article,
      },
    );
    return this.deleteOperation.execute(id);
  }
}
