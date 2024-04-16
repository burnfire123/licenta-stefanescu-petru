import Joi from "joi";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import { Operation } from "../../generics/operations/operation";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import { IRejectedContentRepository } from "../../rejected-contents/repositories/interfaces/rejected-content.repository.interface";
import { applyFilterJoiSchema } from "../dto/apply-filter/apply-filter.joischema";
import { CreateContentFilterDto } from "../dto/create-content-filter.dto";
import { ContentFilter } from "../entities/content-filter.entity";
import { IContentFilterRepository } from "../repositories/interfaces/content-filter.repository.interface";
import ApplyFilterOperation from "./apply-filter.operation";

type TInput = CreateContentFilterDto;
type TOutput = ContentFilter;

export class CreateContentFilterOperation extends Operation<TInput, TOutput> {
	constructor(
		private readonly contentFilterRepository: IContentFilterRepository,
		contentFilterJoiSchema: Joi.ObjectSchema,
		articleRepository: IArticlesRepository,
		rejectedContentRepository: IRejectedContentRepository,
	) {
		super();
		this.validateInputOperation = new ValidateInputOperation(contentFilterJoiSchema);
		this.applyFilterOperation = new ApplyFilterOperation(articleRepository, contentFilterRepository, rejectedContentRepository, applyFilterJoiSchema);
	}
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	private readonly applyFilterOperation: ApplyFilterOperation;
	async execute(data: CreateContentFilterDto): Promise<ContentFilter> {
		await this.validateInputOperation.execute(data);
		const rule = await this.contentFilterRepository.create(data);
		await this.applyFilterOperation.execute({ ruleId: rule.id });
		return this.contentFilterRepository.findById(rule.id);
	}

}