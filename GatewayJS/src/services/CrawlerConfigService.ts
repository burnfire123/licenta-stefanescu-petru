import { CRUDService } from "./CRUDService";
import { CrawlerConfig, PrismaClient } from "@prisma/client";
import { ICRUDService } from "./CRUDService";
import CreateCrawlerConfigOperation from "./operations/CrawlerConfig/CreateOperation";

export interface ICrawlerConfigService extends ICRUDService<CrawlerConfig> {
}


export class CralwerConfigService extends CRUDService<CrawlerConfig> implements ICrawlerConfigService {
    constructor(dbConnection: PrismaClient) {
        super(dbConnection, "crawlerConfig", {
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
        }, {
            crawler: true
        });
    }
    protected createOperation: CreateCrawlerConfigOperation = new CreateCrawlerConfigOperation(this.dbConnection);
}