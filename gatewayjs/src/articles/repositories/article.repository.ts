import { Inject, Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article } from "../entities/article.entity";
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
			}
		});
	}
	getAll(): Promise<Article[]> {
		return this.databaseService.article.findMany({});
	}
	delete(id: string): Promise<Article> {
		return this.databaseService.article.delete({
			where: {
				id
			}
		});
	}
	async create(data: CreateArticleDto): Promise<Article> {
		const result = await this.databaseService.article.create({
			data: {
				content: data.content,
				description: data.description,
				name: data.name,
				publicationId: data.publicationId,
				url: data.url,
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
				content: data.content,
				description: data.description,
				name: data.name,
				publicationId: data.publicationId,
				url: data.url,
			}
		});
		return result;
	}
}
