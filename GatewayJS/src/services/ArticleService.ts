import { PrismaClient, Prisma, Article } from "@prisma/client";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { EntityName, IService, Service } from "./Service";
import IRMQService from "./IRMQService";
import { Channel } from "amqplib";

export interface IArticleService extends IService<Article> {

}

export class ArticleService extends Service<Article> implements IArticleService, IRMQService {
    mapRMQMethods(channel: Channel) {
        channel.consume("articles", async (msg) => {
            const decodedMessage = JSON.parse(msg.content.toString());
            try {
                await this.create(decodedMessage);
            } catch (err) {
                console.error(err);
            }
        });
    }
    entityName: EntityName = "article";
    constraints: IValidatorConstraints = {
        name: {
            presence: true,
            length: {
                minimum: 6
            },
            type: "string"
        },
        url: {
            presence: true,
            length: {
                minimum: 6
            },
            type: "string",
            url: true
        },
        content: {
            presence: true,
            type: "array"
        }
    };
    dbConnection: PrismaClient<Prisma.PrismaClientOptions, never, Prisma.RejectOnNotFound | Prisma.RejectPerOperation>;
}