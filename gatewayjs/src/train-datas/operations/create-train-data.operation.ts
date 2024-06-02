import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import { Article } from "../../articles/entities/article.entity";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import { Operation } from "../../generics/operations/operation";
import { CreateTrainDataDto } from "../dto/create-train-data.dto";
import { TrainData } from "../entities/train-data.entity";
import { ITrainDataRepository } from "../repositories/interfaces/train-data.repository.interface";
import { GetArticleWithSeparatedContentByIdOperation } from "../../articles/operations/get-article-with-separated-content-by-id.operation";

type TInput = CreateTrainDataDto;
type TOutput = TrainData;

export class CreateTrainDataOperation extends Operation<TInput, TOutput> {
	constructor(
		private readonly trainDataRepository: ITrainDataRepository,
		trainDataJoiSchema: Joi.ObjectSchema,
		articleRepository: IArticlesRepository,
	) {
		super();
		this.validateInputOperation = new ValidateInputOperation(trainDataJoiSchema);
		this.findArticleByIdOperation = new GetArticleWithSeparatedContentByIdOperation(articleRepository);
	}
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	private readonly findArticleByIdOperation: GetArticleWithSeparatedContentByIdOperation;
	private paragraphExistsInArticle(
		paragraph: string,
		article: Article,
	): boolean {
		const { content } = article;
		return !!content.find((p) => p === paragraph);
	}
	async execute(data: CreateTrainDataDto): Promise<TrainData> {
		await this.validateInputOperation.execute(data);
		const article = await this.findArticleByIdOperation.execute(data.articleId);
		if (!this.paragraphExistsInArticle(data.paragraph, article)) {
			throw new ConflictException({
				error: "Paragraph doesn't exist in provided article",
				articleId: article.id,
				paragraph: data.paragraph,
			});
		}
		return this.trainDataRepository.create(data);
	}
}