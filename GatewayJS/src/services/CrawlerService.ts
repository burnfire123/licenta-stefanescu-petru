import { IService, EntityName, Service } from "./Service";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { Crawler } from "@prisma/client";

export interface ICrawlerService extends IService<Crawler> {
}


export class CrawlerService extends Service<Crawler> implements ICrawlerService {
    entityName: EntityName = "crawler";
    constraints: IValidatorConstraints = {
        type: {
            type: "string",
            inclusion: ["programatic","robots_file","visual","manual"]
        }
    };
    includedChildren: { [key: string]: boolean; } = {
        publications: true
    };
}