import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article, ArticleDocument } from "../entities/article.entity";
import { IArticlesRepository } from "./interfaces/article.repository.interface";
import { Model } from "mongoose";

@Injectable()
export class ArticlesRepository implements IArticlesRepository {
	constructor(@InjectModel(Article.name) private articleModel: Model<Article>) { }
	private getArticleFromArticleDocument(document: ArticleDocument): Article {
		return {
			name: document.name,
			id: document.id,
			content: document.content,
			publication: document.publication,
			rejectedContent: document.rejectedContent,
			trainingData: document.trainingData,
			url: document.url,
			description: document.description,
			occurrences: document.occurrences,
		};
	}
	async create(data: CreateArticleDto): Promise<Article> {
		const result = await this.articleModel.create({
			content: data.content,
			description: data.description,
			name: data.name,
			publication: data.publicationId,
			url: data.url,
		});
		return this.getArticleFromArticleDocument(result);
	}
	async update(id: string, data: UpdateArticleDto): Promise<Article> {
		const result = await this.articleModel.findByIdAndUpdate(id, {
			$set: {
				content: data.content,
				description: data.description,
				name: data.name,
				publication: data.publicationId,
				url: data.url,
			}
		});
		return this.getArticleFromArticleDocument(result);
	}
	async findById(id: string): Promise<Article> {
		if (!id) {
			throw new NotFoundException({
				id,
			});
		}
		const result = await this.articleModel.findById(id);
		if (!result) {
			throw new NotFoundException({
				id,
			});
		}
		return this.getArticleFromArticleDocument(result);
	}
	async getAll(): Promise<Article[]> {
		const result = await this.articleModel.find({});
		return result.map(this.getArticleFromArticleDocument);
	}
	async delete(id: string): Promise<Article> {
		const result = await this.findById(id);
		await this.articleModel.findByIdAndDelete(id);
		return result;
	}
}