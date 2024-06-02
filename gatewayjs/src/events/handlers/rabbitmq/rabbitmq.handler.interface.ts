import { CreateArticleDto } from "../../../articles/dto/create-article.dto";

export interface IRabbitMQHandler {
	handleCreateArticle(data: CreateArticleDto);
}