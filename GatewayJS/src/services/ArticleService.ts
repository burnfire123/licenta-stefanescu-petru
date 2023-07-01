import { PrismaClient, Prisma, Article } from "@prisma/client";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { EntityName, IService, Service } from "./Service";
import IRMQService from "./IRMQService";
import { Channel } from "amqplib";
import ArticleContentFilterActions from "./ArticleContentFilterActions";
import NotFoundError from "../models/errors/NotFoundError";
import ConflictError from "../models/errors/ConflictError";

export interface IArticleService extends IService<Article> {

}

export class ArticleService extends Service<Article> implements IArticleService, IRMQService {
    mapRMQMethods(channel: Channel) {
        channel.consume("articles", async (msg) => {
            const decodedMessage = JSON.parse(msg.content.toString());
            try {
                await this.create(decodedMessage);
                console.log(`Added article from RMQ. Additional data: ${JSON.stringify({
                    decodedMessage
                })}`);
                channel.ack(msg);
            } catch (err) {
                console.error("RMQ Error:", err);
                channel.reject(msg, false);
            }
        }, {
            noAck: false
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
    includedChildren: { [key: string]: boolean; } = {
        publication: true,
        rejectedContents: true
    };
    dbConnection: PrismaClient<Prisma.PrismaClientOptions, never, Prisma.RejectOnNotFound | Prisma.RejectPerOperation>;
    articleContentFilterActions = new ArticleContentFilterActions(this.dbConnection);
    async create(data: Article): Promise<Article> {
        const publicationsCrawlerResult = await this.dbConnection.publication.findUnique({
            where: {
                id: data?.publicationId
            },
            select: {
                crawler: true
            }
        });
        if (!publicationsCrawlerResult) {
            throw new NotFoundError("publication", { id: data?.publicationId });
        }
        const { crawler } = publicationsCrawlerResult;
        if (!crawler.active) {
            throw new ConflictError("Crawler is disabled.", { id: crawler.id, lastUpdated: crawler.updatedAt });
        }
        const article = await super.create(data);
        const [deleteRules, rejectRules] = await this.articleContentFilterActions.getRulesGroupedByMatchAction();
        for (const rule of deleteRules) {
            await this.articleContentFilterActions.filterArticleContent({ rule, article });
        }
        const newArticle = await this.findById(article.id);
        for (const rule of rejectRules) {
            await this.articleContentFilterActions.filterArticleContent({ rule, article: newArticle });
        }
        return newArticle;
    }
}