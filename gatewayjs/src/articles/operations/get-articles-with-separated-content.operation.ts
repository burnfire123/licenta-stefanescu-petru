import { NotFoundException } from "@nestjs/common";
import { Operation } from "../../generics/operations/operation";
import { Article } from "../entities/article.entity";
import { IArticlesRepository } from "../repositories/interfaces/article.repository.interface";

type TInput = void;
type TOutput = Article[];

export class GetArticlesWithSeparatedContentOperation extends Operation<TInput, TOutput> {
	constructor(private readonly articleRepository: IArticlesRepository) {
		super();
	}
	async execute(): Promise<Article[]> {
		return this.articleRepository.getArticlesWithSeparatedContent();
	}

}