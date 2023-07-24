import { WithId } from "mongodb";
import { TrainData } from "../../../models/TrainData";
import CreateOperation from "../CreateOperation";
import FindByIdOperation from "../FindByIdOperation";
import { Article } from "../../../models/Article";
import ConflictError from "../../../models/errors/ConflictError";

export default class CreateTrainDataOperation extends CreateOperation<TrainData> {
	private findArticleOperation: FindByIdOperation<Article> = new FindByIdOperation(this.dbConnection, "article");
	private paragraphExistsInArticle(paragraph: string, article: Article): boolean {
		const { content } = article;
		return !!content.find(p => p === paragraph);
	}
	async execute(data: Partial<TrainData>): Promise<WithId<TrainData>> {
		const article = await this.findArticleOperation.execute(data.articleId);
		if (!this.paragraphExistsInArticle(data.paragraph, article)) {
			throw new ConflictError("Paragraph doesn't exist in provided article", { articleId: article._id, paragraph: data.paragraph });
		}
		return super.execute(data);
	}
}