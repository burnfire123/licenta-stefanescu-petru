import { Operation } from "../../generics/operations/operation";
import GetAllOperation from "../../generics/operations/crud/get-all.operation";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import { IContentFilterRepository } from "../repositories/interfaces/content-filter.repository.interface";
import { IRejectedContentRepository } from "../../rejected-contents/repositories/interfaces/rejected-content.repository.interface";
import { Article } from "../../articles/entities/article.entity";
import { GetContentFiltersGroupedByMatchActionOperation } from "./get-content-filters-grouped-by-match-action.operation";
import { FilterArticleContentOperation } from "../../articles/operations/filter-article-content.operation";

export default class ApplyFiltersOperation extends Operation<void, void> {
	private getContentFiltersGroupedByMatchActionOperation: GetContentFiltersGroupedByMatchActionOperation;
	private getAllArticlesOperation: GetAllOperation<Article>;
	private filterArticleContentOperation: FilterArticleContentOperation;
	constructor(
		private readonly articleRepository: IArticlesRepository,
		contentFilterRepository: IContentFilterRepository,
		rejectedContentRepository: IRejectedContentRepository
	) {
		super();
		this.getContentFiltersGroupedByMatchActionOperation = new GetContentFiltersGroupedByMatchActionOperation(contentFilterRepository);
		this.filterArticleContentOperation = new FilterArticleContentOperation(articleRepository, rejectedContentRepository, contentFilterRepository);
	}

	async execute(): Promise<void> {
		const { delete: deleteRules, reject: rejectRules } =
			await this.getContentFiltersGroupedByMatchActionOperation.execute();
		const articles: Article[] =
			await this.articleRepository.getArticlesWithSeparatedContent();
		for (const rule of deleteRules) {
			for (const article of articles) {
				await this.filterArticleContentOperation.execute({
					rule,
					article,
				});
			}
		}
		const newArticles: Article[] = await this.articleRepository.getArticlesWithSeparatedContent();
		for (const rule of rejectRules) {
			for (const article of newArticles) {
				await this.filterArticleContentOperation.execute({
					rule,
					article,
				});
			}
		}
	}
}
