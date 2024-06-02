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
import { SearchContentDto } from "../dto/search-content.dto";
import { ApiNotFoundResponse, ApiOkResponse } from "@nestjs/swagger";
import { articleSwaggerSchema } from "../schemas/swagger/article.swaggerschema";
import { BasicSwaggerController } from "../../generics/controllers/basic-swagger-controller-decorators";
import { articleWithSentencesCountSwaggerSchema } from "../schemas/swagger/article-with-sentences-count.swaggerschema";

@Controller("article")
@BasicSwaggerController()
export class ArticlesController implements IArticleController {
	constructor(@Inject(ArticlesService) private articlesService: IArticleService) {

	}
	@Post("searchContent")
	@ApiOkResponse({
		schema: {
			type: 'array',
			items: articleSwaggerSchema,
		}
	})
	searchContent(@Body() payload: SearchContentDto): Promise<Article[]> {
		return this.articlesService.searchContent(payload);
	}
	@Post()
	@ApiOkResponse({
		schema: articleWithSentencesCountSwaggerSchema
	})
	async create(@Body() data: CreateArticleDto): Promise<Article & { sentencesCount: number }> {
		return this.articlesService.create(data);
	}
	@Put(":id")
	@ApiOkResponse({
		schema: articleWithSentencesCountSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Article not found"
	})
	async update(
		@Param("id") id: string,
		@Body() data: UpdateArticleDto,
	): Promise<Article & { sentencesCount: number }> {
		return this.articlesService.update(id, data);
	}
	@Get()
	@ApiOkResponse({
		schema: {
			type: "array",
			items: articleWithSentencesCountSwaggerSchema
		}
	})
	getAll(): Promise<(Article & { sentencesCount: number })[]> {
		return this.articlesService.getAll();
	}
	@Get(":id")
	@ApiOkResponse({
		schema: articleWithSentencesCountSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Article not found"
	})
	findById(@Param("id") id: string): Promise<Article & { sentencesCount: number }> {
		return this.articlesService.findById(id);
	}
	@Delete(":id")
	@ApiOkResponse({
		schema: articleWithSentencesCountSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Article not found"
	})
	delete(@Param("id") id: string): Promise<Article & { sentencesCount: number }> {
		return this.articlesService.delete(id);
	}
}
