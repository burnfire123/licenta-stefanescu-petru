import { Article, joinArticleContent } from "../../articles/entities/article.entity";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import { Operation } from "../../generics/operations/operation";
import DeleteOperation from "../../generics/operations/crud/delete.operation";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { RejectedContent } from "../entities/rejected-content.entity";
import { IRejectedContentRepository } from "../repositories/interfaces/rejected-content.repository.interface";

type TInput = string;
type TOutput = RejectedContent;

export default class RevertRejectedContentOperation extends Operation<
	TInput,
	TOutput
> {
	constructor(
		rejectedContentRepository: IRejectedContentRepository,
		private readonly articleRepository: IArticlesRepository,
	) {
		super();
		this.findRejectedContentByIdOperation = new FindByIdOperation(rejectedContentRepository);
		this.findArticleByIdOperation = new FindByIdOperation(articleRepository);
		this.deleteRejectedContentOperation = new DeleteOperation(rejectedContentRepository);
	}
	private readonly findRejectedContentByIdOperation: FindByIdOperation<RejectedContent>;
	private readonly findArticleByIdOperation: FindByIdOperation<Article>;
	private readonly deleteRejectedContentOperation: DeleteOperation<RejectedContent>;
	async execute(id: string): Promise<RejectedContent> {
		const rejectedContent = await this.findRejectedContentByIdOperation.execute(id);
		const article = await this.findArticleByIdOperation.execute(
			rejectedContent.articleId,
		);
		article.content.push(rejectedContent.content);

		await this.articleRepository.update(article.id, {
			...article,
			content: joinArticleContent(article.content),
		});
		return this.deleteRejectedContentOperation.execute(id);
	}
}
