import { Article } from "../../articles/entities/article.entity";
import { FilterArticleContentOperation } from "../../articles/operations/filter-article-content.operation";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import { Operation } from "../../generics/operations/operation";
import { IRejectedContentRepository } from "../../rejected-contents/repositories/interfaces/rejected-content.repository.interface";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import GetAllOperation from "../../generics/operations/crud/get-all.operation";
import { applyFilterJoiSchema } from "../dto/apply-filter/apply-filter.joischema";
import { ContentFilter } from "../entities/content-filter.entity";
import { IContentFilterRepository } from "../repositories/interfaces/content-filter.repository.interface";

type TInput = ApplyFilterDto;

export default class ApplyFilterOperation extends Operation<TInput, void> {
	private findContentFilterByIdOperation: FindByIdOperation<ContentFilter>;
	private filterArticleContentOperation: FilterArticleContentOperation;
	private getAllArticlesOperation: GetAllOperation<Article>;
	constructor(
		articleRepository: IArticlesRepository,
		contentFilterRepository: IContentFilterRepository,
		rejectedContentRepository: IRejectedContentRepository
	) {
		super();
		this.findContentFilterByIdOperation = new FindByIdOperation(contentFilterRepository);
		this.filterArticleContentOperation = new FilterArticleContentOperation(articleRepository, rejectedContentRepository);
		this.getAllArticlesOperation = new GetAllOperation(articleRepository);
	}

	async execute(data: TInput): Promise<void> {
		await applyFilterJoiSchema.validateAsync(data, { abortEarly: false });
		const { ruleId } = data;
		const rule: ContentFilter =
			await this.findContentFilterByIdOperation.execute(ruleId);
		const articles = await this.getAllArticlesOperation.execute();
		for (const article of articles) {
			await this.filterArticleContentOperation.execute({ rule, article });
		}
	}
}
