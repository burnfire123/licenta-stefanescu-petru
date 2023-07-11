import { IService, EntityName, Service } from "./Service";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { Publication } from "@prisma/client";
import NotFoundError from "../models/errors/NotFoundError";
import ConflictError from "../models/errors/ConflictError";

export interface IPublicationService extends IService<Publication> {
}


export class PublicationService extends Service<Publication> implements IPublicationService {
    entityName: EntityName = "publication";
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
        crawlerId: {
            presence: true,
            type: "string"
        }
    };
    includedChildren: { [key: string]: any } = {
        crawler: {
            include: {
                configs: true
            }
        },
        articles: true,
    };

    async create(data: Publication): Promise<Publication> {
        const crawler = await this.dbConnection.crawler.findUnique({
            where: {
                id: data?.crawlerId
            }
        });
        if (!crawler) {
            throw new NotFoundError("crawler", { id: data?.crawlerId });
        }
        if (!crawler.active) {
            throw new ConflictError("Crawler is disabled.", { id: crawler.id, lastUpdated: crawler.updatedAt });
        }
        return super.create(data);
    }
}