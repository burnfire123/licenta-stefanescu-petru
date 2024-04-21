import { Article } from "../../articles/entities/article.entity";
import { FilterArticleContentOperation } from "../../articles/operations/filter-article-content.operation";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import { Operation } from "../../generics/operations/operation";
import { IRejectedContentRepository } from "../../rejected-contents/repositories/interfaces/rejected-content.repository.interface";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import GetAllOperation from "../../generics/operations/crud/get-all.operation";
import { ContentFilter } from "../entities/content-filter.entity";
import { IContentFilterRepository } from "../repositories/interfaces/content-filter.repository.interface";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import { ApplyFilterDto } from "../dto/apply-filter/apply-filter.dto";
import Joi from "joi";

type TInput = ApplyFilterDto;

export default class ApplyFilterOperation extends Operation<TInput, void> {
	private findContentFilterByIdOperation: FindByIdOperation<ContentFilter>;
	private filterArticleContentOperation: FilterArticleContentOperation;
	private getAllArticlesOperation: GetAllOperation<Article>;
	private validateInputOperation: ValidateInputOperation<TInput>;
	constructor(
		articleRepository: IArticlesRepository,
		contentFilterRepository: IContentFilterRepository,
		rejectedContentRepository: IRejectedContentRepository,
		applyFilterJoiSchema: Joi.ObjectSchema
	) {
		super();
		this.findContentFilterByIdOperation = new FindByIdOperation(contentFilterRepository);
		this.filterArticleContentOperation = new FilterArticleContentOperation(articleRepository, rejectedContentRepository);
		this.getAllArticlesOperation = new GetAllOperation(articleRepository);
		this.validateInputOperation = new ValidateInputOperation(applyFilterJoiSchema);
	}

	async execute(data: TInput): Promise<void> {
		await this.validateInputOperation.execute(data);
		const { ruleId } = data;
		const rule: ContentFilter =
			await this.findContentFilterByIdOperation.execute(ruleId);
		const articles = await this.getAllArticlesOperation.execute();
		for (const article of articles) {
			await this.filterArticleContentOperation.execute({ rule, article });
		}
	}
}
