import { Provider } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as amqplib from "amqplib";

export const rmqConnectionProvider: Provider = {
	provide: "rmqConnection",
	inject: [ConfigService],
	useFactory: async (configService: ConfigService) => {
		return amqplib.connect(
			configService.getOrThrow("RMQ_URL"),
		);
	}
};

export const rmqChannelProvider: Provider = {
	provide: "rmqChannel",
	inject: ["rmqConnection"],
	useFactory: async (connection: amqplib.Connection) => {
		const rmqChannel = await connection.createChannel();
		for (const queue of ["articles"]) {
			await rmqChannel.assertQueue(queue);
		}
		await rmqChannel.prefetch(1);
		return rmqChannel;
	},
};
