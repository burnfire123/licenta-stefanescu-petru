import { Inject, Injectable, OnModuleDestroy } from "@nestjs/common";
import { CreateArticleDto } from "../../articles/dto/create-article.dto";
import { Article } from "../../articles/entities/article.entity";
import { ICreateService } from "../../generics/services/interfaces/createservice.interface";
import { IRabbitMQInterface } from "./interfaces/rabbitmq.service.interface";
import { Channel, Connection } from "amqplib";

@Injectable()
export class RabbitmqService implements IRabbitMQInterface, OnModuleDestroy {
	constructor(@Inject("rmqChannel") private rabbitmqChannel: Channel, @Inject("rmqConnection") private readonly rabbitMqConnection: Connection) { }
	async onModuleDestroy() {
		await this.rabbitMqConnection.close();
	}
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
