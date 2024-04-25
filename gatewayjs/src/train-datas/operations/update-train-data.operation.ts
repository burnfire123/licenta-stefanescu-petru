import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import { ValidateIdOperation } from "../../generics/operations/validation/validate-id.operation";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import { Article } from "../../articles/entities/article.entity";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { WithId } from "../../generics/types/with-id.type";
import { UpdateTrainDataDto } from "../dto/update-train-data.dto";
import { TrainData } from "../entities/train-data.entity";
import { ITrainDataRepository } from "../repositories/interfaces/train-data.repository.interface";
import { GetArticleWithSeparatedContentByIdOperation } from "../../articles/operations/get-article-with-separated-content-by-id.operation";

type TInput = WithId<UpdateTrainDataDto>;
type TOutput = TrainData;

export class UpdateTrainDataOperation extends Operation<TInput, TOutput> {
	constructor(
		private readonly trainDataRepository: ITrainDataRepository,
		trainDataJoiSchema: Joi.ObjectSchema,
		articleRepository: IArticlesRepository,
	) {
		super();
		this.validateIdOperation = new ValidateIdOperation();
		this.validateInputOperation = new ValidateInputOperation(trainDataJoiSchema);
		this.findByIdOperation = new FindByIdOperation(trainDataRepository);
		this.findArticleByIdOperation = new GetArticleWithSeparatedContentByIdOperation(articleRepository);
	}
	private readonly validateIdOperation: ValidateIdOperation;
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	private readonly findByIdOperation: FindByIdOperation<TrainData>;
	private readonly findArticleByIdOperation: GetArticleWithSeparatedContentByIdOperation;
	private paragraphExistsInArticle(
		paragraph: string,
		article: Article,
	): boolean {
		const { content } = article;
		return !!content.find((p) => p === paragraph);
	}
	async execute(data: WithId<UpdateTrainDataDto>): Promise<TrainData> {
		await Promise.all([
			this.validateIdOperation.execute(data.id),
			this.validateInputOperation.execute(data),
		]);
		await this.findByIdOperation.execute(data.id);
		const article = await this.findArticleByIdOperation.execute(data.articleId);
		if (!this.paragraphExistsInArticle(data.paragraph, article)) {
			throw new ConflictException({
				error: "Paragraph doesn't exist in provided article",
				articleId: article.id,
				paragraph: data.paragraph,
			});
		}
		return this.trainDataRepository.update(data.id, data);
	}
}