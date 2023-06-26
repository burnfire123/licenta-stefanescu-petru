import { IService, EntityName, Service } from "./Service";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { Role } from "@prisma/client";
import { Express } from "express";

export interface IRoleService extends IService<Role> {
}


export class RoleService extends Service<Role> implements IRoleService {
    entityName: EntityName = "role";
    constraints: IValidatorConstraints = {
        name: {
            presence: true,
            type: "string"
        }
    };
    includedChildren: { [key: string]: boolean; } = {
        permissions: true
    };
    mapHTTPRoutes(app: Express): void {
        super.mapHTTPRoutes(app);
    }
}