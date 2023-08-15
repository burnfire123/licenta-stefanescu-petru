import { Inject, Injectable } from "@nestjs/common";
import { Channel } from "amqplib";
import { Db } from "mongodb";
import { CRUDService } from "src/business/crudservice/crudservice";
import { IRMQService } from "src/business/rmqservice/rmqservice.interface";
import { Article } from "src/models/Article";
import CreateArticleOperation from "src/operations/Article/CreateOperation";
import UpdateArticleOperation from "src/operations/Article/UpdateOperation";
import UpdateOperation from "src/operations/UpdateOperation";
import { IArticleService } from "./article.interface";

@Injectable()
export class ArticleService
  extends CRUDService<Article>
  implements IArticleService, IRMQService
{
  mapRMQMethods() {
    this.rmqConnection.consume(
      "articles",
      async (msg) => {
        const decodedMessage = JSON.parse(msg.content.toString());
        try {
          await this.create(decodedMessage);
          console.log(
            `Added article from RMQ. Additional data: ${JSON.stringify({
              decodedMessage,
            })}`,
          );
          this.rmqConnection.ack(msg);
        } catch (err) {
          console.error("RMQ Error:", err);
          this.rmqConnection.reject(msg, false);
        }
      },
      {
        noAck: false,
      },
    );
  }
  constructor(
    @Inject("dbConnection") dbConnection: Db,
    @Inject("rmqConnection") public rmqConnection: Channel,
  ) {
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
    });
  }
  createOperation: CreateArticleOperation = new CreateArticleOperation(
    this.dbConnection,
  );
  protected updateOperation: UpdateOperation<Article> =
    new UpdateArticleOperation(this.dbConnection);
}
