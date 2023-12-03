import { Provider } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as amqplib from "amqplib";
import { IArticleService } from "../../article/article.interface";
import { EventEmittingArticleService } from "../../article/article.service";

export const rmqProvider: Provider = {
  provide: "rmqConnection",
  inject: [ConfigService, EventEmittingArticleService],
  useFactory: async (
    configService: ConfigService,
    articleService: IArticleService,
  ) => {
    const rmqConnection = await amqplib.connect(
      configService.getOrThrow("RMQ_URL"),
    );
    const rmqChannel = await rmqConnection.createChannel();
    for (const queue of ["articles"]) {
      await rmqChannel.assertQueue(queue);
    }
    await rmqChannel.prefetch(1);
    rmqChannel.consume(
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
          rmqChannel.ack(msg);
        } catch (err) {
          console.error("RMQ Error:", err);
          rmqChannel.reject(msg, false);
        }
      },
      {
        noAck: false,
      },
    );
    return rmqChannel;
  },
};
