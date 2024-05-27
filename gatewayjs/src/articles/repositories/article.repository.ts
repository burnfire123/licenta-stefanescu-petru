import { Inject, Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article, joinArticleContent, splitArticleContent } from "../entities/article.entity";
import { IArticlesRepository } from "./interfaces/article.repository.interface";

@Injectable()
export class ArticlesRepository
	implements IArticlesRepository {
	constructor(@Inject(DatabaseService) private readonly databaseService: DatabaseService) {
	}
	countAll(): Promise<number> {
		return this.databaseService.article.count();
	}
	getArticleWithSeparatedContentById(id: string): Promise<Article> {
		return this.databaseService.article.findFirst({
			where: {
				id
			},
			include: {
				rejectedContent: true,
				Publication: true,
				trainingData: true,
			}
		});
	}
	getArticlesWithSeparatedContent(): Promise<Article[]> {
		return this.databaseService.article.findMany({
			include: {
				rejectedContent: true,
				Publication: true,
				trainingData: true,
			}
		});
	}
	async findById(id: string): Promise<Omit<Article, "content"> & { content: string; sentencesCount: number; }> {
		const result = await this.databaseService.article.findFirst({
			where: {
				id
			},
			include: {
				rejectedContent: true,
				Publication: true,
				trainingData: true,
			}
		});
		if (!result) {
			return null;
		}
		return {
			id,
			content: joinArticleContent(result.content),
			sentencesCount: result.content.length,
			description: result.description,
			name: result.name,
			Publication: result.Publication,
			publicationId: result.publicationId,
			rejectedContent: result.rejectedContent,
			trainingData: result.trainingData,
			url: result.url,
		}
	}
	async getAll(): Promise<(Omit<Article, "content"> & { content: string, sentencesCount: number })[]> {
		const result = await this.databaseService.article.findMany({
			include: {
				rejectedContent: true,
				Publication: true,
				trainingData: true,
			}
		});
		return result.map(article => ({
			id: article.id,
			content: joinArticleContent(article.content),
			sentencesCount: article.content.length,
			description: article.description,
			name: article.name,
			Publication: article.Publication,
			publicationId: article.publicationId,
			rejectedContent: article.rejectedContent,
			trainingData: article.trainingData,
			url: article.url,
		}));
	}
	async delete(id: string): Promise<Omit<Article, "content"> & { content: string, sentencesCount: number }> {
		const result = await this.databaseService.article.delete({
			where: {
				id
			},
			include: {
				rejectedContent: true,
				Publication: true,
				trainingData: true,
			}
		});
		return {
			id: result.id,
			content: joinArticleContent(result.content),
			sentencesCount: result.content.length,
			description: result.description,
			name: result.name,
			Publication: result.Publication,
			publicationId: result.publicationId,
			rejectedContent: result.rejectedContent,
			trainingData: result.trainingData,
			url: result.url,
		};
	}
	async create(data: CreateArticleDto): Promise<Article> {
		const result = await this.databaseService.article.create({
			data: {
				content: splitArticleContent(data.content),
				description: data.description,
				name: data.name,
				publicationId: data.publicationId,
				url: data.url,
			},
			include: {
				rejectedContent: true,
				Publication: true,
				trainingData: true,
			}
		});
		return result;
	}
	async update(id: string, data: UpdateArticleDto): Promise<Article> {
		const result = await this.databaseService.article.update({
			where: {
				id
			},
			data: {
				content: splitArticleContent(data.content),
				description: data.description,
				name: data.name,
				publicationId: data.publicationId,
				url: data.url,
			},
			include: {
				rejectedContent: true,
				Publication: true,
				trainingData: true,
			}
		});
		return result;
	}
}
