import { Inject, Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import { Channel, Connection } from "amqplib";
import { EVENT_NAMES } from "../../events/event-names";
import { QUEUE_NAMES } from "../queues";

@Injectable()
export class RabbitmqService implements OnModuleDestroy, OnModuleInit {
	constructor(
		@Inject("rmqChannel") private rabbitmqChannel: Channel,
		@Inject("rmqConnection") private readonly rabbitMqConnection: Connection,
		@Inject(EventEmitter2) private readonly eventEmitter: EventEmitter2,
	) { }
	onModuleInit() {
		this.rabbitmqChannel.consume(QUEUE_NAMES.ARTICLES, (message) => {
			try {
				this.eventEmitter.emit(EVENT_NAMES.RABBITMQ.CREATE_ARTICLE, JSON.parse(message.content.toString()));
			} catch (err) {
				console.error("Couldn't handle this RMQ message", err);
			}
			this.rabbitmqChannel.ack(message);
		});
	}
	async onModuleDestroy() {
		await this.rabbitMqConnection.close();
	}
}
