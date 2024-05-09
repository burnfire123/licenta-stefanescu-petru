import { NotFoundException } from "@nestjs/common";
import { Operation } from "../../generics/operations/operation";
import { Article } from "../entities/article.entity";
import { IArticlesRepository } from "../repositories/interfaces/article.repository.interface";

type TInput = string;
type TOutput = Article;

export class GetArticleWithSeparatedContentByIdOperation extends Operation<TInput, TOutput> {
	constructor(private readonly articleRepository: IArticlesRepository) {
		super();
	}
	async execute(data: string): Promise<Article> {
		if (!data) {
			throw new NotFoundException({
				id: data,
			});
		}
		const result = await this.articleRepository.getArticleWithSeparatedContentById(data);
		if (!result) {
			throw new NotFoundException({
				id: data
			});
		}
		return result;
	}

}