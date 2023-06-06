import { IService, EntityName, Service } from "./Service";
import IValidatorConstraints from "../models/IValidatorConstraints";

export interface ICrawlerService extends IService {
}


export class CrawlerService extends Service implements ICrawlerService {
    entityName: EntityName = "crawler";
    constraints: IValidatorConstraints = {
        type: {
            type: "string",
            inclusion: ["programatic","robots_file","visual","manual"]
        }
    };
}