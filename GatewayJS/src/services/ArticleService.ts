import { Article, PrismaClient, User } from "@prisma/client";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { CRUDService, ICRUDService } from "./CRUDService";
import IRMQService from "./IRMQService";
import { Channel } from "amqplib";
import CreateArticleOperation from "./operations/Article/CreateOperation";

export interface IArticleService extends ICRUDService<Article> {
}

export class ArticleService extends CRUDService<Article>
  implements IArticleService, IRMQService {
  mapRMQMethods(channel: Channel) {
    channel.consume("articles", async (msg) => {
      const decodedMessage = JSON.parse(msg.content.toString());
      try {
        await this.create(decodedMessage);
        console.log(`Added article from RMQ. Additional data: ${
          JSON.stringify({
            decodedMessage,
          })
        }`);
        channel.ack(msg);
      } catch (err) {
        console.error("RMQ Error:", err);
        channel.reject(msg, false);
      }
    }, {
      noAck: false,
    });
  }
  constructor(dbConnection: PrismaClient) {
    super(dbConnection, "article", {
      name: {
        presence: true,
        length: {
          minimum: 6,
        },
        type: "string",
      },
      url: {
        presence: true,
        length: {
          minimum: 6,
        },
        type: "string",
        url: true,
      },
      content: {
        presence: true,
        type: "array",
      },
    }, {
      publication: true,
      rejectedContents: true,
    });
  }
  createOperation: CreateArticleOperation = new CreateArticleOperation(
    this.dbConnection,
  );
}
