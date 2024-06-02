import { Inject, Injectable } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";
import { CreateArticleDto } from "../../../articles/dto/create-article.dto";
import { EventfulArticleService } from "../../../articles/services/eventful.article.service";
import { IArticleService } from "../../../articles/services/interfaces/article.interface";
import { EVENT_NAMES } from "../../event-names";
import { IRabbitMQHandler } from "./rabbitmq.handler.interface";

@Injectable()
export class RabbitMQEventsHandler implements IRabbitMQHandler {
	constructor(@Inject(EventfulArticleService) private readonly articleService: IArticleService) {

	}
	@OnEvent(EVENT_NAMES.RABBITMQ.CREATE_ARTICLE)
	async handleCreateArticle(data: CreateArticleDto) {
		console.log(`Received request to create article from rmq: ${JSON.stringify(data)}`);
		try {
			await this.articleService.create(data);
			console.log("Article created successfully!");
		} catch (err) {
			console.error(`The following error happened: ${err}`);
		}
	}

}