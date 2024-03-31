import { CreateArticleDto } from "src/src/articles/dto/create-article.dto";
import { Article } from "src/src/articles/entities/article.entity";
import { ICreateService } from "src/src/generics/services/interfaces/createservice.interface";

export interface IRabbitMQInterface {
	registerArticleService(articleService: ICreateService<Article, CreateArticleDto>): void;
}