import { IService, EntityName, Service } from "./Service";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { RejectedContent } from "@prisma/client";

export interface IRejectedContentService extends IService<RejectedContent> {
}


export class RejectedContentService extends Service<RejectedContent> implements IRejectedContentService {
    entityName: EntityName = "rejectedContent";
    constraints: IValidatorConstraints = {
    };
    includedChildren: { [key: string]: boolean; } = {
        article: true,
        rejectionRule: true
    };
}