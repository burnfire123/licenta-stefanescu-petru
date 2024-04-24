import { Inject, Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article, splitArticleContent } from "../entities/article.entity";
import { IArticlesRepository } from "./interfaces/article.repository.interface";

@Injectable()
export class ArticlesRepository
	implements IArticlesRepository {
	constructor(@Inject(DatabaseService) private readonly databaseService: DatabaseService) {
	}
	findById(id: string): Promise<Article> {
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
	getAll(): Promise<Article[]> {
		return this.databaseService.article.findMany({
			include: {
				rejectedContent: true,
				Publication: true,
				trainingData: true,
			}
		});
	}
	delete(id: string): Promise<Article> {
		return this.databaseService.article.delete({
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
