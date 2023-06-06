import { IService, EntityName, Service } from "./Service";
import IValidatorConstraints from "../models/IValidatorConstraints";

export interface IPublicationService extends IService {
}


export class PublicationService extends Service implements IPublicationService {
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
}