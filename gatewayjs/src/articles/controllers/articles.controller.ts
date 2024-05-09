import {
	Body,
	Controller, Delete, Get, Inject, Param, Post, Put,
} from "@nestjs/common";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article } from "../entities/article.entity";
import { IArticleService } from "../services/interfaces/article.interface";
import { ArticlesService } from "../services/articles.service";
import { IArticleController } from "./interfaces/article.controller.interface";

@Controller("article")
export class ArticlesController implements IArticleController {
	constructor(@Inject(ArticlesService) private articlesService: IArticleService) {

	}
	@Post()
	async create(@Body() data: CreateArticleDto): Promise<Omit<Article, "content"> & { content: string, sentencesCount: number }> {
		return this.articlesService.create(data);
	}
	@Put(":id")
	async update(
		@Param("id") id: string,
		@Body() data: UpdateArticleDto,
	): Promise<Omit<Article, "content"> & { content: string, sentencesCount: number }> {
		return this.articlesService.update(id, data);
	}
	@Get()
	getAll(): Promise<(Omit<Article, "content"> & { content: string, sentencesCount: number })[]> {
		return this.articlesService.getAll();
	}
	@Get(":id")
	findById(@Param("id") id: string): Promise<Omit<Article, "content"> & { content: string, sentencesCount: number }> {
		return this.articlesService.findById(id);
	}
	@Delete(":id")
	delete(@Param("id") id: string): Promise<Omit<Article, "content"> & { content: string, sentencesCount: number }> {
		return this.articlesService.delete(id);
	}
}
