import { ContentFilterMatchAction } from "src/src/content-filters/entities/content-filter-match-action.entity";
import { ContentFilterType } from "src/src/content-filters/entities/content-filter-type.entity";
import { ContentFilter } from "src/src/content-filters/entities/content-filter.entity";
import { Operation } from "src/src/generics/operations/operation";
import { IRejectedContentRepository } from "src/src/rejected-contents/repositories/interfaces/rejected-content.repository.interface";
import { Article } from "../entities/article.entity";
import { IArticlesRepository } from "../repositories/interfaces/article.repository.interface";

type TInput = {
	rule: ContentFilter;
	article: Article;
}

type TOutput = void;

export class FilterArticleContentOperation extends Operation<TInput, TOutput> {
	constructor(private articleRepository: IArticlesRepository, private rejectedContentRepository: IRejectedContentRepository) {
		super();
	}
	private getArticlesRejectedContent(article: Article, contentFilter: ContentFilter): { remaining: string[], rejected: string[] } {
		const remainingContent = [], rejectedContent = [];
		const { type, value } = contentFilter;
		for (const paragraph of article.content) {
			if (
				(type === ContentFilterType.exact && paragraph === value) ||
				(type === ContentFilterType.regex &&
					new RegExp(value).test(paragraph))
			) {
				rejectedContent.push(paragraph);
			} else {
				remainingContent.push(paragraph);
			}
		}
		return {
			remaining: remainingContent,
			rejected: rejectedContent
		};
	}
	async execute(data: TInput): Promise<TOutput> {
		const { article, rule } = data;
		const { remaining, rejected } = this.getArticlesRejectedContent(article, rule);
		const updatedArticle = await this.articleRepository.update(article.id,
			{
				content: remaining
			},
		);
		if (rule.matchAction === ContentFilterMatchAction.reject) {
			await Promise.all(rejected.map(content => this.rejectedContentRepository.create({
				content,
				articleId: article.id,
				rejectionRuleId: rule.id,
			})));
		}
	}

}