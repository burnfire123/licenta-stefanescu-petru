import { Db } from "mongodb";
import { CrawlerConfig } from "../models/Crawler";
import { CRUDService } from "./CRUDService";
import { ICRUDService } from "./CRUDService";
import CreateCrawlerConfigOperation from "./operations/CrawlerConfig/CreateOperation";

export interface ICrawlerConfigService extends ICRUDService<CrawlerConfig> {
}


export class CralwerConfigService extends CRUDService<CrawlerConfig> implements ICrawlerConfigService {
    constructor(dbConnection: Db) {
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