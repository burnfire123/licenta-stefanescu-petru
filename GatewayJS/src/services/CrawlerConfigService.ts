import { IService, EntityName, Service } from "./Service";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { CrawlerConfig } from "@prisma/client";
import NotFoundError from "../models/errors/NotFoundError";

export interface ICrawlerConfigService extends IService<CrawlerConfig> {
}


export class CralwerConfigService extends Service<CrawlerConfig> implements ICrawlerConfigService {
    entityName: EntityName = "crawlerConfig";
    constraints: IValidatorConstraints = {
        name: {
            presence: true,
            type: "string"
        },
        value: {
            presence: true,
            type: "string"
        },
        crawlerId: {
            presence: true,
            type: "string"
        }
    };
    includedChildren: { [key: string]: boolean; } = {
        crawler: true
    };

    async create(data: CrawlerConfig): Promise<CrawlerConfig> {
        const crawler = await this.dbConnection.crawler.findUnique({
            where: {
                id: data?.crawlerId
            }
        });
        if (!crawler) {
            throw new NotFoundError("crawler", { id: data?.crawlerId });
        }
        return super.create(data);
    }
}