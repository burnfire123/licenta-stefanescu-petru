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
        },
        userId: {
            presence: true,
            type: "string"
        }
    };
    includedChildren: { [key: string]: boolean; } = {
        publications: true
    };

    create(data: any): Promise<Crawler> {
        return super.create({ ...data, userId: data.currentUser.id, currentUser: undefined });
    }

    update(id: string, data: any): Promise<Crawler> {
        return super.update(id, { ...data, userId: data.currentUser.id, currentUser: undefined });
    } 
}