import { CreateArticleDto } from "../../../articles/dto/create-article.dto";
import { Article } from "../../../articles/entities/article.entity";
import { ICreateService } from "../../../generics/services/interfaces/createservice.interface";

export interface IRabbitMQInterface {
	registerArticleService(
		articleService: ICreateService<Article, CreateArticleDto>,
	): void;
}
