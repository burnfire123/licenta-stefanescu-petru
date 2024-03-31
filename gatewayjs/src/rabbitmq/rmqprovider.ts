import { Provider } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as amqplib from "amqplib";

export const rmqProvider: Provider = {
  provide: "rmqConnection",
  inject: [ConfigService],
  useFactory: async (
    configService: ConfigService,
  ) => {
    const rmqConnection = await amqplib.connect(
      configService.getOrThrow("RMQ_URL"),
    );
    const rmqChannel = await rmqConnection.createChannel();
    for (const queue of ["articles"]) {
      await rmqChannel.assertQueue(queue);
    }
    await rmqChannel.prefetch(1);
    return rmqChannel;
  },
};
