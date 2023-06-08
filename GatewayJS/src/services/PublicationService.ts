import { IService, EntityName, Service } from "./Service";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { Publication } from "@prisma/client";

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
    includedChildren: { [key: string]: boolean; } = {
        crawler: true,
        articles: true
    };
}