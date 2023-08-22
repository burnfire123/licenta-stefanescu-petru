import { ConflictException } from "@nestjs/common";
import { WithId } from "src/src/models/WithId";
import { Article } from "../../models/Article";
import { TrainData } from "../../models/TrainData";
import CreateOperation from "../CreateOperation";
import FindByIdOperation from "../FindByIdOperation";

export default class CreateTrainDataOperation extends CreateOperation<TrainData> {
  private findArticleOperation: FindByIdOperation<Article> =
    new FindByIdOperation(this.dbConnection, "article");
  private paragraphExistsInArticle(
    paragraph: string,
    article: Article,
  ): boolean {
    const { content } = article;
    return !!content.find((p) => p === paragraph);
  }
  async execute(data: Partial<TrainData>): Promise<WithId<TrainData>> {
    const article = await this.findArticleOperation.execute(data.articleId);
    if (!this.paragraphExistsInArticle(data.paragraph, article)) {
      throw new ConflictException({
        error: "Paragraph doesn't exist in provided article",
        articleId: article._id,
        paragraph: data.paragraph,
      });
    }
    return super.execute(data);
  }
}
