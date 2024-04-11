import { Inject, Injectable } from "@nestjs/common";
import { CreateArticleDto } from "../../articles/dto/create-article.dto";
import { Article } from "../../articles/entities/article.entity";
import { ICreateService } from "../../generics/services/interfaces/createservice.interface";
import { IRabbitMQInterface } from "./interfaces/rabbitmq.service.interface";
import { Channel } from "amqplib";

@Injectable()
export class RabbitmqService implements IRabbitMQInterface {
	constructor(@Inject("rmqConnection") private rabbitmqChannel: Channel) { }
	registerArticleService(
		articleService: ICreateService<Article, CreateArticleDto>,
	): void {
		this.rabbitmqChannel.consume(
			"articles",
			async (msg) => {
				const decodedMessage = JSON.parse(msg.content.toString());
				try {
					await articleService.create(decodedMessage);
					console.log(
						`Added article from RMQ. Additional data: ${JSON.stringify({
							decodedMessage,
						})}`,
					);
					this.rabbitmqChannel.ack(msg);
				} catch (err) {
					console.error("RMQ Error:", err);
					this.rabbitmqChannel.reject(msg, false);
				}
			},
			{
				noAck: false,
			},
		);
	}
}
